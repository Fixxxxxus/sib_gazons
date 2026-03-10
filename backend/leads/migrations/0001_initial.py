# Generated migration for leads app

from django.db import migrations, models


class Migration(migrations.Migration):

    initial = True
    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Lead",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(blank=True, max_length=255)),
                ("phone", models.CharField(max_length=32)),
                ("email", models.EmailField(blank=True, max_length=254)),
                ("company_name", models.CharField(blank=True, max_length=255)),
                ("comment", models.TextField(blank=True)),
                ("page_tag", models.CharField(db_index=True, help_text="Тег страницы", max_length=64)),
                ("utm_source", models.CharField(blank=True, max_length=255)),
                ("utm_medium", models.CharField(blank=True, max_length=255)),
                ("utm_campaign", models.CharField(blank=True, max_length=255)),
                ("area_sotki", models.DecimalField(blank=True, decimal_places=2, max_digits=6, null=True)),
                ("stage", models.CharField(blank=True, max_length=64)),
                ("ground_status", models.CharField(blank=True, max_length=64)),
                ("planned_start", models.CharField(blank=True, max_length=64)),
                ("volume", models.DecimalField(blank=True, decimal_places=2, max_digits=10, null=True)),
                ("region", models.CharField(blank=True, max_length=255)),
                ("object_type", models.CharField(blank=True, max_length=128)),
                ("cooperation_format", models.CharField(blank=True, max_length=255)),
                ("budget_potential", models.DecimalField(blank=True, decimal_places=2, max_digits=12, null=True)),
                ("lead_priority", models.CharField(blank=True, max_length=32)),
                ("roll_sale_probability", models.DecimalField(blank=True, decimal_places=2, max_digits=5, null=True)),
                ("needs_visit", models.BooleanField(default=False)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("crm_synced_at", models.DateTimeField(blank=True, null=True)),
                ("crm_id", models.CharField(blank=True, max_length=64)),
            ],
            options={"ordering": ["-created_at"]},
        ),
    ]
