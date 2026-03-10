from rest_framework import generics
from .models import CatalogCategory, Plant
from .serializers import CatalogCategorySerializer, PlantDetailSerializer, PlantListSerializer


class CatalogCategoryList(generics.ListAPIView):
    """Список разделов каталога с растениями."""
    queryset = CatalogCategory.objects.prefetch_related("plants__formats")
    serializer_class = CatalogCategorySerializer


class PlantList(generics.ListAPIView):
    """Список растений с фильтром по категории."""
    serializer_class = PlantListSerializer

    def get_queryset(self):
        qs = Plant.objects.select_related("category").prefetch_related("formats")
        category = self.request.query_params.get("category")
        if category:
            qs = qs.filter(category__slug=category)
        return qs


class PlantDetail(generics.RetrieveAPIView):
    """Детальная карточка растения (для страницы и кнопки «Уточнить наличие»)."""
    queryset = Plant.objects.select_related("category").prefetch_related("formats")
    serializer_class = PlantDetailSerializer
    lookup_field = "slug"
    lookup_url_kwarg = "slug"
