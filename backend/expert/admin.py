from django.contrib import admin
from .models import ExpertTopic, Article


@admin.register(ExpertTopic)
class ExpertTopicAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "order")


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ("title", "topic", "related_section", "is_published", "published_at")
    list_filter = ("topic", "is_published")
    prepopulated_fields = {"slug": ("title",)}
