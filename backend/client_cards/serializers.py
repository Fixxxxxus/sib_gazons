from rest_framework import serializers
from .models import ClientCard


class ClientCardSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClientCard
        fields = (
            "card_number", "name", "phone", "email",
            "total_purchases", "discount_percent", "bonus_balance",
        )
        read_only_fields = fields
