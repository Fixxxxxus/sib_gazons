"""
Экспертный центр: статьи с привязкой к разделам сайта (CTA), темы, поле для поста в соцсети.
"""
from django.db import models
from pages.models import SiteSection


class ExpertTopic(models.Model):
    """Тема фильтрации: Газон, Хвойные, Цветы, Календарь работ и т.д."""

    slug = models.SlugField(unique=True, max_length=64)
    name = models.CharField(max_length=128)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["order", "name"]

    def __str__(self) -> str:
        return self.name


class Article(models.Model):
    """Статья базы знаний. Связанная страница определяет CTA-блоки внизу."""

    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True, max_length=255)
    topic = models.ForeignKey(
        ExpertTopic,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="articles",
    )
    related_section = models.ForeignKey(
        SiteSection,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="articles",
        help_text="Страница сайта для CTA внизу статьи (например /gazon)",
    )
    excerpt = models.TextField(blank=True, help_text="Краткое описание для превью")
    content = models.TextField(help_text="HTML или Markdown контент")
    video_url = models.URLField(blank=True, help_text="Ссылка на видео (YouTube и т.д.)")
    infographic = models.ImageField(upload_to="expert/", blank=True, null=True)
    # Для контент-завода: пост для соцсетей (выдержка)
    social_post = models.TextField(
        blank=True,
        help_text="Текст поста для соцсетей (генерируется при публикации или вручную)",
    )
    is_published = models.BooleanField(default=False)
    published_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-published_at", "-created_at"]

    def __str__(self) -> str:
        return self.title
