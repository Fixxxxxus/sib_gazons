"""
Модели разделов сайта. Используются для связки статей экспертного центра с лендингами (CTA).
"""
from django.db import models


class SiteSection(models.Model):
    """Раздел сайта — для ForeignKey в статьях и автоматических CTA-блоков."""

    slug = models.SlugField(unique=True, max_length=64)
    name = models.CharField(max_length=128)
    path = models.CharField(max_length=128, help_text="URL путь, например /gazon")
    cta_label = models.CharField(max_length=128, blank=True)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["order", "name"]

    def __str__(self) -> str:
        return self.name
