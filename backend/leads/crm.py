"""
Интеграция с CRM: отправка лида во внешний API.
При отсутствии CRM_API_URL лиды только сохраняются в БД.
"""
import logging
from datetime import datetime
from typing import Any

import requests
from django.conf import settings

from .models import Lead

logger = logging.getLogger(__name__)


def build_crm_payload(lead: Lead) -> dict[str, Any]:
    """Формирует тело запроса для CRM API."""
    return {
        "name": lead.name,
        "phone": lead.phone,
        "email": lead.email or "",
        "company_name": lead.company_name or "",
        "comment": lead.comment or "",
        "page_tag": lead.page_tag,
        "utm_source": lead.utm_source or "",
        "utm_medium": lead.utm_medium or "",
        "utm_campaign": lead.utm_campaign or "",
        "custom_fields": {
            "area_sotki": str(lead.area_sotki) if lead.area_sotki else "",
            "stage": lead.stage,
            "ground_status": lead.ground_status,
            "planned_start": lead.planned_start,
            "volume": str(lead.volume) if lead.volume else "",
            "region": lead.region,
            "object_type": lead.object_type,
            "cooperation_format": lead.cooperation_format,
            "budget_potential": str(lead.budget_potential) if lead.budget_potential else "",
            "lead_priority": lead.lead_priority,
            "roll_sale_probability": str(lead.roll_sale_probability) if lead.roll_sale_probability else "",
            "needs_visit": lead.needs_visit,
        },
    }


def send_lead_to_crm(lead: Lead) -> bool:
    """
    Отправляет лид в CRM. Возвращает True при успехе или при отключённом CRM.
    """
    if not getattr(settings, "CRM_API_URL", None):
        return True

    url = settings.CRM_API_URL.rstrip("/") + "/leads"
    headers = {"Content-Type": "application/json"}
    if getattr(settings, "CRM_API_KEY", None):
        headers["Authorization"] = f"Bearer {settings.CRM_API_KEY}"

    try:
        resp = requests.post(
            url,
            json=build_crm_payload(lead),
            headers=headers,
            timeout=10,
        )
        resp.raise_for_status()
        data = resp.json()
        crm_id = data.get("id") or data.get("lead_id") or ""
        Lead.objects.filter(pk=lead.pk).update(
            crm_synced_at=datetime.utcnow(),
            crm_id=crm_id,
        )
        return True
    except Exception as e:
        logger.exception("CRM sync failed for lead %s: %s", lead.pk, e)
        return False
