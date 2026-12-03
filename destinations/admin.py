"""Register destination models with the Django administration site."""

from django.contrib import admin

from .models import Attraction, Country, Destination

admin.site.register(Destination)

admin.site.register(Attraction)

admin.site.register(Country)
