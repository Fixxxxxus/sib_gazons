"""
Логика «умной» формы B2C: расчёт потенциала бюджета, приоритета лида, вероятности продажи рулона.
Используется при сохранении лида с page_tag=ozelenenie-b2c.
"""
from decimal import Decimal
from typing import Tuple


# Ориентировочная стоимость озеленения за сотку (руб) — можно вынести в настройки
PRICE_PER_SOTKA = Decimal("150000")


def compute_b2c_lead_fields(
    area_sotki: Decimal | None,
    stage: str,
    ground_status: str,
    planned_start: str,
) -> Tuple[Decimal | None, str, Decimal | None, bool]:
    """
    Вычисляет скрытые поля лида для формы озеленения B2C.

    Returns:
        (budget_potential, lead_priority, roll_sale_probability, needs_visit)
    """
    budget = None
    if area_sotki and area_sotki > 0:
        budget = (area_sotki * PRICE_PER_SOTKA).quantize(Decimal("1"))

    # Приоритет: выше при «ближайший месяц» и «строительство завершается»
    priority = "medium"
    if planned_start == "v_blizhayshiy_mesyats" and stage in ("stroyka_zavershaetsya", "gotovyy_uchastok"):
        priority = "high"
    elif planned_start == "poka_izuchayu":
        priority = "low"

    # Вероятность продажи рулона: выше при готовом участке и подготовленном грунте
    probability = Decimal("50")
    if stage == "gotovyy_uchastok":
        probability += Decimal("15")
    if ground_status == "podgotovlen":
        probability += Decimal("15")
    if planned_start == "v_blizhayshiy_mesyats":
        probability += Decimal("10")
    probability = min(Decimal("100"), max(Decimal("0"), probability))

    # Выезд: имеет смысл при большом бюджете и высокой стадии
    needs_visit = (
        (budget and budget >= Decimal("500000")) or
        (stage == "gotovyy_uchastok" and area_sotki and area_sotki >= Decimal("10"))
    )

    return budget, priority, probability, needs_visit
