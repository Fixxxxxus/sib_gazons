from django.urls import path
from . import views

urlpatterns = [
    path("leads/", views.LeadCreateView.as_view(), name="lead-create"),
    path("calculator/lawn/", views.LawnCalculatorView.as_view(), name="calculator-lawn"),
]
