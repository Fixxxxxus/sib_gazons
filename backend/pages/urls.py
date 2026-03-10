from django.urls import path
from . import views

urlpatterns = [
    path("sections/", views.SiteSectionList.as_view(), name="sections-list"),
]
