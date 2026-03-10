# Generated migration for client_cards app

from django.db import migrations, models


class Migration(migrations.Migration):

    initial = True
    dependencies = []

    operations = [
        migrations.CreateModel(
            name="ClientCard",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("phone", models.CharField(db_index=True, max_length=32, unique=True)),
                ("email", models.EmailField(blank=True, max_length=254)),
                ("name", models.CharField(blank=True, max_length=255)),
                ("card_number", models.CharField(blank=True, max_length=32, unique=True)),
                ("total_purchases", models.DecimalField(decimal_places=2, default=0, max_digits=12)),
                ("discount_percent", models.PositiveSmallIntegerField(default=0)),
                ("bonus_balance", models.DecimalField(decimal_places=2, default=0, max_digits=10)),
                ("crm_id", models.CharField(blank=True, max_length=64)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={"ordering": ["-created_at"]},
        ),
    ]
