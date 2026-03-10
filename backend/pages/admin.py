from django.contrib import admin
from .models import SiteSection


@admin.register(SiteSection)
class SiteSectionAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "path", "order")
