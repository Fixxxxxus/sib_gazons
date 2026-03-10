from rest_framework import generics
from django_filters.rest_framework import DjangoFilterBackend
from .models import Article, ExpertTopic
from .serializers import ArticleListSerializer, ArticleDetailSerializer, ExpertTopicSerializer


class ExpertTopicList(generics.ListAPIView):
    queryset = ExpertTopic.objects.all()
    serializer_class = ExpertTopicSerializer


class ArticleList(generics.ListAPIView):
    """Список статей с фильтром по теме. Только опубликованные."""
    serializer_class = ArticleListSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ["topic__slug"]

    def get_queryset(self):
        return Article.objects.filter(
            is_published=True
        ).select_related("topic", "related_section")


class ArticleDetail(generics.RetrieveAPIView):
    """Одна статья с CTA-разделом (related_section) для блока кнопок внизу."""
    queryset = Article.objects.filter(is_published=True).select_related("topic", "related_section")
    serializer_class = ArticleDetailSerializer
    lookup_field = "slug"
    lookup_url_kwarg = "slug"
