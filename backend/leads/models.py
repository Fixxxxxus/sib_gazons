"""
Модели лидов. Все формы сайта создают записи здесь; при необходимости данные отправляются в CRM.
Скрытые поля: page_tag, utm_source, бюджетный потенциал, приоритет, вероятность продажи.
"""
from django.db import models
from decimal import Decimal


class Lead(models.Model):
    """Универсальная модель лида с тегами для сегментации в CRM."""

    # Видимые поля (из форм)
    name = models.CharField(max_length=255, blank=True)
    phone = models.CharField(max_length=32)
    email = models.EmailField(blank=True)
    company_name = models.CharField(max_length=255, blank=True)
    comment = models.TextField(blank=True)

    # Скрытые поля для CRM
    page_tag = models.CharField(
        max_length=64,
        db_index=True,
        help_text="Тег страницы: gazon, b2b, ozelenenie-b2c, pitomnik, sadovye-centry, sluzhba-zaboty, expert, catalog",
    )
    utm_source = models.CharField(max_length=255, blank=True)
    utm_medium = models.CharField(max_length=255, blank=True)
    utm_campaign = models.CharField(max_length=255, blank=True)

    # Специфичные данные форм (JSON или отдельные поля — для B2C умной формы)
    area_sotki = models.DecimalField(
        max_digits=6, decimal_places=2, null=True, blank=True, help_text="Площадь в сотках"
    )
    stage = models.CharField(max_length=64, blank=True)  # стадия строительства
    ground_status = models.CharField(max_length=64, blank=True)  # грунт
    planned_start = models.CharField(max_length=64, blank=True)  # срок начала
    volume = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)  # м² для газона
    region = models.CharField(max_length=255, blank=True)
    object_type = models.CharField(max_length=128, blank=True)  # B2B: тип объекта
    cooperation_format = models.CharField(max_length=255, blank=True)

    # Вычисляемые поля (заполняются бекендом для B2C формы)
    budget_potential = models.DecimalField(
        max_digits=12, decimal_places=2, null=True, blank=True,
        help_text="Расчётный потенциал бюджета (руб)",
    )
    lead_priority = models.CharField(max_length=32, blank=True)  # high, medium, low
    roll_sale_probability = models.DecimalField(
        max_digits=5, decimal_places=2, null=True, blank=True,
        help_text="Вероятность продажи рулона 0-100",
    )
    needs_visit = models.BooleanField(default=False, help_text="Нужен ли выезд")

    created_at = models.DateTimeField(auto_now_add=True)
    crm_synced_at = models.DateTimeField(null=True, blank=True)
    crm_id = models.CharField(max_length=64, blank=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.phone} [{self.page_tag}] {self.created_at}"
