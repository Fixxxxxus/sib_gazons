"""
Цифровая карта клиента: накопительная скидка, бонусы. Синхронизация с CRM через идентификатор.
"""
from django.db import models
from decimal import Decimal


class ClientCard(models.Model):
    """Цифровая карта клиента. Создаётся после заявки или покупки."""

    phone = models.CharField(max_length=32, unique=True, db_index=True)
    email = models.EmailField(blank=True)
    name = models.CharField(max_length=255, blank=True)
    card_number = models.CharField(max_length=32, unique=True, blank=True)  # для отображения клиенту
    # Накопительная система
    total_purchases = models.DecimalField(
        max_digits=12, decimal_places=2, default=Decimal("0"),
        help_text="Сумма покупок для расчёта скидки",
    )
    discount_percent = models.PositiveSmallIntegerField(
        default=0,
        help_text="Текущий процент скидки (начисляется по правилам)",
    )
    bonus_balance = models.DecimalField(
        max_digits=10, decimal_places=2, default=Decimal("0"),
        help_text="Бонусные баллы",
    )
    crm_id = models.CharField(max_length=64, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.card_number or self.phone}"
