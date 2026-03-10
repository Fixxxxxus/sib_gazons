from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import ClientCard
from .serializers import ClientCardSerializer
from .services import get_or_create_card


class RequestCardView(APIView):
    """Заявка «Получить карту»: создаётся лид и при первом запросе — цифровая карта."""

    def post(self, request):
        phone = request.data.get("phone")
        if not phone:
            return Response(
                {"phone": ["Обязательное поле"]},
                status=status.HTTP_400_BAD_REQUEST,
            )
        name = request.data.get("name", "")
        email = request.data.get("email", "")
        page_tag = request.data.get("page_tag", "sadovye-centry")
        # Создаём карту (или возвращаем существующую)
        card = get_or_create_card(phone, name=name, email=email)
        # Лид в CRM через общий endpoint (опционально вызываем leads API из фронта отдельно)
        from leads.models import Lead
        Lead.objects.create(
            phone=phone,
            name=name,
            email=email,
            page_tag=page_tag,
            utm_source=request.data.get("utm_source", ""),
            utm_medium=request.data.get("utm_medium", ""),
            utm_campaign=request.data.get("utm_campaign", ""),
        )
        from leads.crm import send_lead_to_crm
        last_lead = Lead.objects.filter(phone=phone).order_by("-created_at").first()
        if last_lead:
            send_lead_to_crm(last_lead)
        return Response(
            ClientCardSerializer(card).data,
            status=status.HTTP_201_CREATED,
        )


class ClientCardByPhone(APIView):
    """Получение данных карты по телефону (для личного кабинета/страницы карты)."""

    def get(self, request, phone):
        phone_clean = "".join(c for c in phone if c.isdigit())
        card = ClientCard.objects.filter(phone__icontains=phone_clean).first()
        if not card:
            return Response({"detail": "Карта не найдена"}, status=status.HTTP_404_NOT_FOUND)
        return Response(ClientCardSerializer(card).data)
