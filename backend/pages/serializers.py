from rest_framework import serializers
from .models import SiteSection


class SiteSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSection
        fields = ("id", "slug", "name", "path", "cta_label", "order")
