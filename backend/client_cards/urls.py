from django.urls import path
from . import views

urlpatterns = [
    path("client-cards/request/", views.RequestCardView.as_view(), name="client-card-request"),
    path("client-cards/<str:phone>/", views.ClientCardByPhone.as_view(), name="client-card-by-phone"),
]
