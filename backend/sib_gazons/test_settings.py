"""
Настройки для тестов: SQLite, чтобы не требовать PostgreSQL.
Запуск: DJANGO_SETTINGS_MODULE=sib_gazons.test_settings python manage.py test
"""
from .settings import *  # noqa: F401, F403

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": ":memory:",
    }
}
