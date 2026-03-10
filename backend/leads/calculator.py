"""
Калькулятор стоимости рулонного газона. Используется на странице /gazon.
"""
from decimal import Decimal
from typing import Optional

# Цена за м² рулона (базовая), руб
BASE_PRICE_PER_SQM = Decimal("350")
# Коэффициент для межрегиональной поставки (упрощённо: + % от базы)
REGION_MULTIPLIER = Decimal("1.15")


def calculate_lawn_cost(
    volume_sqm: Optional[Decimal] = None,
    region: Optional[str] = None,
) -> dict:
    """
    Рассчитывает ориентировочную стоимость.
    volume_sqm — объём в м², region — для межрегиональной поставки (повышающий коэффициент).
    """
    if not volume_sqm or volume_sqm <= 0:
        return {"total": 0, "price_per_sqm": float(BASE_PRICE_PER_SQM), "volume_sqm": 0}
    mult = REGION_MULTIPLIER if region else Decimal("1")
    price_per_sqm = (BASE_PRICE_PER_SQM * mult).quantize(Decimal("1"))
    total = (volume_sqm * price_per_sqm).quantize(Decimal("1"))
    return {
        "total": int(total),
        "price_per_sqm": float(price_per_sqm),
        "volume_sqm": float(volume_sqm),
    }
