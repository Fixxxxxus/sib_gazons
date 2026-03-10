from rest_framework import serializers
from .models import Lead
from .logic import compute_b2c_lead_fields
from decimal import Decimal


class LeadCreateSerializer(serializers.ModelSerializer):
    """Создание лида с фронта. Поддерживает все типы форм."""

    page_tag = serializers.ChoiceField(
        choices=[
            "gazon", "ozelenenie-b2c", "b2b", "pitomnik",
            "sadovye-centry", "sluzhba-zaboty", "expert", "catalog",
        ]
    )
    utm_source = serializers.CharField(required=False, allow_blank=True, default="")
    utm_medium = serializers.CharField(required=False, allow_blank=True, default="")
    utm_campaign = serializers.CharField(required=False, allow_blank=True, default="")

    class Meta:
        model = Lead
        fields = [
            "name", "phone", "email", "company_name", "comment",
            "page_tag", "utm_source", "utm_medium", "utm_campaign",
            "area_sotki", "stage", "ground_status", "planned_start",
            "volume", "region", "object_type", "cooperation_format",
        ]

    def create(self, validated_data: dict):
        page_tag = validated_data.get("page_tag", "")
        instance = Lead(**validated_data)

        if page_tag == "ozelenenie-b2c":
            area = validated_data.get("area_sotki")
            stage = validated_data.get("stage", "")
            ground = validated_data.get("ground_status", "")
            start = validated_data.get("planned_start", "")
            area_dec = Decimal(str(area)) if area is not None else None
            budget, priority, prob, visit = compute_b2c_lead_fields(
                area_dec, stage, ground, start
            )
            instance.budget_potential = budget
            instance.lead_priority = priority
            instance.roll_sale_probability = prob
            instance.needs_visit = visit

        instance.save()

        # Асинхронная отправка в CRM (в проде — через Celery/таск)
        from .crm import send_lead_to_crm
        send_lead_to_crm(instance)

        return instance
