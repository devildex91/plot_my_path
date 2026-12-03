"""Register account models with the Django administration site."""

from django.contrib import admin

from .models import SavedDestination, TravelPreference

admin.site.register(TravelPreference)

admin.site.register(SavedDestination)
