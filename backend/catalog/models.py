"""
Каталог растений: разделы (Хвойные, Лиственные, Кустарники, Многолетники), карточки товаров, форматы и цены.
"""
from django.db import models


class CatalogCategory(models.Model):
    """Раздел каталога: Хвойные, Лиственные, Кустарники, Многолетники и т.д."""

    slug = models.SlugField(unique=True, max_length=64)
    name = models.CharField(max_length=128)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["order", "name"]
        verbose_name_plural = "Категории каталога"

    def __str__(self) -> str:
        return self.name


class Plant(models.Model):
    """Карточка растения."""

    category = models.ForeignKey(
        CatalogCategory,
        on_delete=models.CASCADE,
        related_name="plants",
    )
    name = models.CharField(max_length=255)
    slug = models.SlugField(max_length=255)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to="catalog/", blank=True, null=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["category", "order", "name"]
        unique_together = [["category", "slug"]]

    def __str__(self) -> str:
        return self.name


class PlantFormat(models.Model):
    """Формат поставки: контейнер С2/С5/ком, размер — с розничной ценой."""

    plant = models.ForeignKey(
        Plant,
        on_delete=models.CASCADE,
        related_name="formats",
    )
    format_label = models.CharField(
        max_length=64,
        help_text="Например: контейнер С5, ком 80 см",
    )
    price_retail = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True,
        help_text="Розничная цена",
    )
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["plant", "order"]

    def __str__(self) -> str:
        return f"{self.plant.name} — {self.format_label}"
