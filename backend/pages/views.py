from rest_framework import generics
from .models import SiteSection
from .serializers import SiteSectionSerializer


class SiteSectionList(generics.ListAPIView):
    """Список разделов сайта для CTA-блоков на фронте."""
    queryset = SiteSection.objects.all()
    serializer_class = SiteSectionSerializer
