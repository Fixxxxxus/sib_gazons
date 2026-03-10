from rest_framework import serializers
from pages.serializers import SiteSectionSerializer
from .models import Article, ExpertTopic


class ExpertTopicSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExpertTopic
        fields = ("id", "slug", "name", "order")


class ArticleListSerializer(serializers.ModelSerializer):
    topic = ExpertTopicSerializer(read_only=True)
    related_section = SiteSectionSerializer(read_only=True)

    class Meta:
        model = Article
        fields = (
            "id", "slug", "title", "excerpt", "topic",
            "related_section", "is_published", "published_at",
        )


class ArticleDetailSerializer(serializers.ModelSerializer):
    topic = ExpertTopicSerializer(read_only=True)
    related_section = SiteSectionSerializer(read_only=True)

    class Meta:
        model = Article
        fields = (
            "id", "slug", "title", "excerpt", "content",
            "video_url", "infographic", "topic", "related_section",
            "is_published", "published_at", "created_at", "updated_at",
        )
