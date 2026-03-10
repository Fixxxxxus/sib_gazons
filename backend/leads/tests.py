"""
Тесты для логики «умной» формы B2C и калькулятора.
"""
from decimal import Decimal
from django.test import TestCase
from .logic import compute_b2c_lead_fields
from .calculator import calculate_lawn_cost


class B2CLeadLogicTests(TestCase):
    def test_budget_calculation(self):
        budget, priority, prob, visit = compute_b2c_lead_fields(
            Decimal("10"), "gotovyy_uchastok", "podgotovlen", "v_blizhayshiy_mesyats"
        )
        self.assertIsNotNone(budget)
        self.assertGreater(budget, 0)
        self.assertEqual(priority, "high")
        self.assertGreaterEqual(prob, 50)

    def test_low_priority_for_exploring(self):
        _, priority, _, _ = compute_b2c_lead_fields(
            Decimal("5"), "nuzhno_vse_s_nulya", "ne_zavezen", "poka_izuchayu"
        )
        self.assertEqual(priority, "low")

    def test_needs_visit_high_budget(self):
        _, _, _, visit = compute_b2c_lead_fields(
            Decimal("20"), "gotovyy_uchastok", "podgotovlen", "v_etom_sezone"
        )
        self.assertTrue(visit)


class LawnCalculatorTests(TestCase):
    def test_calculation_basic(self):
        r = calculate_lawn_cost(volume_sqm=Decimal("100"), region=None)
        self.assertEqual(r["volume_sqm"], 100)
        self.assertGreater(r["total"], 0)
        self.assertIn("price_per_sqm", r)

    def test_calculation_interregional(self):
        r = calculate_lawn_cost(volume_sqm=Decimal("200"), region="Томск")
        self.assertGreater(r["total"], 0)
        self.assertGreater(r["price_per_sqm"], 0)

    def test_zero_volume(self):
        r = calculate_lawn_cost(volume_sqm=None)
        self.assertEqual(r["total"], 0)
