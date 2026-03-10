"""
Создание цифровой карты при заявке «Получить карту» или после покупки.
"""
import random
import string
from .models import ClientCard


def generate_card_number() -> str:
    """Генерирует уникальный номер карты (например SG-XXXXXX)."""
    while True:
        suffix = "".join(random.choices(string.digits, k=6))
        num = f"SG-{suffix}"
        if not ClientCard.objects.filter(card_number=num).exists():
            return num


def get_or_create_card(phone: str, name: str = "", email: str = "") -> ClientCard:
    """Возвращает существующую карту по телефону или создаёт новую."""
    phone_clean = "".join(c for c in phone if c.isdigit())
    card = ClientCard.objects.filter(phone__icontains=phone_clean).first()
    if card:
        return card
    return ClientCard.objects.create(
        phone=phone_clean or phone,
        name=name,
        email=email,
        card_number=generate_card_number(),
    )
