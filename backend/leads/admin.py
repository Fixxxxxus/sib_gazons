from django.contrib import admin
from .models import Lead


@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = ("phone", "name", "page_tag", "lead_priority", "budget_potential", "created_at")
    list_filter = ("page_tag", "lead_priority")
    search_fields = ("phone", "name", "email")
