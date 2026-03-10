from django.urls import path
from . import views

urlpatterns = [
    path("catalog/categories/", views.CatalogCategoryList.as_view(), name="catalog-categories"),
    path("catalog/plants/", views.PlantList.as_view(), name="catalog-plants"),
    path("catalog/plants/<slug:slug>/", views.PlantDetail.as_view(), name="catalog-plant-detail"),
]
