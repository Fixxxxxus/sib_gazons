from django.contrib import admin
from .models import CatalogCategory, Plant, PlantFormat


class PlantFormatInline(admin.TabularInline):
    model = PlantFormat
    extra = 1


@admin.register(CatalogCategory)
class CatalogCategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "order")


@admin.register(Plant)
class PlantAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "slug")
    list_filter = ("category",)
    inlines = [PlantFormatInline]
    prepopulated_fields = {"slug": ("name",)}


@admin.register(PlantFormat)
class PlantFormatAdmin(admin.ModelAdmin):
    list_display = ("plant", "format_label", "price_retail")
