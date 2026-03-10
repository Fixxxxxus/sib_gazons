from rest_framework import serializers
from .models import CatalogCategory, Plant, PlantFormat


class PlantFormatSerializer(serializers.ModelSerializer):
    class Meta:
        model = PlantFormat
        fields = ("id", "format_label", "price_retail", "order")


class PlantListSerializer(serializers.ModelSerializer):
    formats = PlantFormatSerializer(many=True, read_only=True)

    class Meta:
        model = Plant
        fields = ("id", "slug", "name", "description", "image", "formats", "order")


class PlantDetailSerializer(PlantListSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)

    class Meta(PlantListSerializer.Meta):
        fields = PlantListSerializer.Meta.fields + ("category_name",)


class CatalogCategorySerializer(serializers.ModelSerializer):
    plants = PlantListSerializer(many=True, read_only=True)

    class Meta:
        model = CatalogCategory
        fields = ("id", "slug", "name", "order", "plants")
