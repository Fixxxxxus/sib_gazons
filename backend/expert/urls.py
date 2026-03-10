from django.urls import path
from . import views

urlpatterns = [
    path("expert/topics/", views.ExpertTopicList.as_view(), name="expert-topics"),
    path("expert/articles/", views.ArticleList.as_view(), name="expert-articles"),
    path("expert/articles/<slug:slug>/", views.ArticleDetail.as_view(), name="expert-article-detail"),
]
