from django.contrib import admin
from .models import ClientCard


@admin.register(ClientCard)
class ClientCardAdmin(admin.ModelAdmin):
    list_display = ("phone", "name", "card_number", "discount_percent", "total_purchases", "created_at")
    search_fields = ("phone", "email", "name", "card_number")
