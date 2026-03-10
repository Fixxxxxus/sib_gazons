from decimal import Decimal
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import LeadCreateSerializer
from .calculator import calculate_lawn_cost


class LeadCreateView(APIView):
    """Приём лидов со всех форм сайта. Данные сохраняются в БД и при наличии настроек отправляются в CRM."""

    def post(self, request):
        serializer = LeadCreateSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        lead = serializer.save()
        return Response(
            {"id": lead.id, "message": "Заявка принята"},
            status=status.HTTP_201_CREATED,
        )


class LawnCalculatorView(APIView):
    """Калькулятор стоимости рулонного газона (страница /gazon)."""

    def post(self, request):
        try:
            volume = request.data.get("volume_sqm") or request.data.get("volume")
            volume_sqm = Decimal(str(volume)) if volume is not None else None
        except Exception:
            volume_sqm = None
        region = request.data.get("region", "").strip() or None
        result = calculate_lawn_cost(volume_sqm=volume_sqm, region=region)
        return Response(result)
