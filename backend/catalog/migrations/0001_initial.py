# Generated migration for catalog app

from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):

    initial = True
    dependencies = []

    operations = [
        migrations.CreateModel(
            name="CatalogCategory",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("slug", models.SlugField(max_length=64, unique=True)),
                ("name", models.CharField(max_length=128)),
                ("order", models.PositiveSmallIntegerField(default=0)),
            ],
            options={"ordering": ["order", "name"], "verbose_name_plural": "Категории каталога"},
        ),
        migrations.CreateModel(
            name="Plant",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=255)),
                ("slug", models.SlugField(max_length=255)),
                ("description", models.TextField(blank=True)),
                ("image", models.ImageField(blank=True, null=True, upload_to="catalog/")),
                ("order", models.PositiveIntegerField(default=0)),
                ("category", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="plants", to="catalog.catalogcategory")),
            ],
            options={"ordering": ["category", "order", "name"], "unique_together": {("category", "slug")}},
        ),
        migrations.CreateModel(
            name="PlantFormat",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("format_label", models.CharField(help_text="Например: контейнер С5, ком 80 см", max_length=64)),
                ("price_retail", models.DecimalField(blank=True, decimal_places=2, max_digits=10, null=True)),
                ("order", models.PositiveSmallIntegerField(default=0)),
                ("plant", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="formats", to="catalog.plant")),
            ],
            options={"ordering": ["plant", "order"]},
        ),
    ]
