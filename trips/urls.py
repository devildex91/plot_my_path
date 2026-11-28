from django.urls import path

from . import views

urlpatterns = [
    path(
        "",
        views.CreateTripView.as_view(),
        name="trip_builder",
    ),
    path(
        "<int:trip_id>/itinerary/",
        views.itinerary_builder,
        name="itinerary_builder",
    ),
    path(
        "upcoming_trips/",
        views.upcoming_trips,
        name="upcoming_trips",
    ),
    path("<int:trip_id>/delete/", views.delete_trip, name="delete_trip"),
    path(
        "<int:trip_id>/days/<int:day_id>/add-activity/",
        views.add_activity,
        name="add_activity",
    ),
    path(
        "<int:trip_id>/itinerary/",
        views.itinerary_builder,
        name="itinerary_builder",
    ),
    path(
        "<int:trip_id>/itinerary/activities/<int:activity_id>/delete/",
        views.delete_activity,
        name="delete_activity",
    ),
]
