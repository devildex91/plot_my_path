# Plot My Path

Plot My Path is a full-stack travel-planning application built with Django (Python) and a React frontend. It helps users discover destinations, save places they are interested in, create trips and organise attractions into day-by-day itineraries.

Users can tailor trips to their travel preferences and view practical information, including estimated costs and weather forecasts. The application also includes account management, a free first trip, a one-off premium upgrade and Stripe payment processing.

The application is designed to make trip planning easier by bringing destination discovery and itinerary organisation together in one place.

---

- [View the live site](https://plot-my-path.onrender.com/)
- [View the Django admin](https://plot-my-path.onrender.com/admin/login/?next=/admin/)

## Table of Contents

- [UX](#ux)
  - [Primary Goals](#primary-goals)
  - [Business Goals](#business-goals)
  - [User Goals](#user-goals)
  - [User Stories](#user-stories)
  - [Design Choices](#design-choices)
  - [ERD Diagram](#erd-diagram)
  - [Database Architecture](#database-architecture)
  - [Wireframes](#wireframes)
- [Features](#features)
  - [Existing Features](#existing-features)
  - [User Goals Mapping](#user-goals-mapping)
- [Technologies Used](#technologies-used)
- [Testing](#testing)
  - [Lighthouse Tests](#lighthouse-tests)
  - [HTML Tests](#html-tests)
  - [CSS Testing](#css-testing)
  - [Python Code Validation](#python-code-validation)
  - [JSX Testing](#jsx-testing)
  - [API Testing](#api-testing)
  - [Security](#security)
  - [Automated Testing](#automated-testing)
  - [Contrast Tests](#contrast-tests)
  - [Keyboard Accessibility Testing](#keyboard-accessibility-testing)
  - [Manual Features and Usability Testing](#manual-features-and-usability-testing)
  - [User Testing Results](#user-testing-results)
  - [Bugs Found and Fixed](#bugs-found-and-fixed)
  - [Known Issues and Future Improvements](#known-issues-and-future-improvements)
- [Local Development and Deployment](#local-development-and-deployment)
  - [Local Development](#local-development)
  - [Production Deployment](#production-deployment)
- [Credits](#credits)
  - [Content, Media, Code and Acknowledgements](#content-media-code-and-acknowledgements)

## UX
---

### Primary Goals
---

The primary goals for Plot My Path are:

- To simplify planning a trip by taking users from a destination idea to a day-by-day itinerary in one guided flow.
- To provide a wide selection of destinations and attractions that users can browse and search.
- To personalise trips around each user's travel style and interests.
- To bring practical information such as costs, opening times and weather together in one place.
- To get users trying destinations and attractions they may not have considered before.

[Back to top](#plot-my-path)

### Business Goals
---

The business goals for Plot My Path are:

- To let users experience the app with a free first trip before they are asked to pay.
- To convert free users into premium members through a one-off £5 payment that unlocks unlimited trips.
- To build trust by handling payments securely through Stripe and offering a fair refund policy (within 14 days and no more than 3 trips created since purchase).
- To keep accounts genuine by requiring email verification before a user can sign in.
- To keep running costs low by serving images from Cloudinary and using a third-party service for weather data.
- To give users an easy way to get help through a contact form.
- Long term business goals include recommending attractions to users based on their saved travel preferences.

[Back to top](#plot-my-path)

### User Goals
---

The user goals are:

- Save time researching and organising a trip by having everything in one place.
- Plan realistic days using attraction opening times, visit lengths and the weather forecast.
- Find inspiration from new destinations and attractions.
- Keep a shortlist of favourite destinations to come back to.
- Pay once rather than commit to a subscription, with the option of a refund if premium isn't right for them.
- Know that their trips and personal details are private.

[Back to top](#plot-my-path)

### User Stories
---

Acceptance criteria are listed beneath each user story or [click here](https://github.com/users/devildex91/projects/10/) to view the project board.

**Accounts and onboarding**

1. As a new visitor, I can create an account with my name, email and password so that I can save and manage my own trips.
    - First name and last name are required.
    - After signing up I am told to check my inbox to verify my email.
    - I cannot sign in until my email address has been verified.

2. As a visitor, I can view the landing and onboarding pages so that I understand what the app does before I sign up.
    - Both pages can be viewed without signing in.

3. As a signed-in user, I can see a personalised homepage so that I feel welcomed and get ideas straight away.
    - The greeting changes between morning, afternoon and evening.
    - A selection of featured destinations is shown.

4. As a signed-in user, I can view my profile page so that I can see my account and membership in one place.
    - Messages about my membership and refunds appear here.

**Discovering destinations**

5. As a signed-in user, I can browse destinations by continent so that I can narrow down where I want to go.
    - All destinations are shown by default.
    - Choosing a continent filters the list.

6. As a signed-in user, I can search destinations by name so that I can find a place quickly.
    - Partial matches are returned, up to a maximum of 10.
    - An empty search returns no results.

7. As a signed-in user, I can view a destination's details so that I can decide whether it suits me.
    - The page shows the description, average cost per day, image and attractions.
    - It shows whether I have already saved the destination.

8. As a signed-in user, I can see an attraction's category, visit length, entry cost, rating and opening times so that I can plan realistic days.

9. As a signed-in user, I can save and unsave destinations so that I can build a shortlist for later.
    - The same destination cannot be saved twice.
    - The heart/favourite state updates without reloading the page.

10. As a signed-in user, I can view my saved destinations so that I can quickly return to the places I liked.
    - Only my own saved destinations are shown.

**Creating a trip**

11. As a signed-in user, I can create a trip through a step-by-step form so that setting up a trip feels simple.
    - The steps are preferences, destination and name, dates and budget, and a final review.
    - When I finish I am taken straight to my itinerary page.

12. As a signed-in user, I can set my travel style and interests so that my trips reflect what I enjoy.
    - My preferences are saved to my profile and loaded into the itinerary builder.

13. As a signed-in user, I can only enter sensible dates so that I don't create an impossible trip.
    - The start date cannot be in the past.
    - The end date cannot be before the start date.
    - A trip must be at least one day long.

14. As a free user, I am told when I have used my free trip so that I understand how to create more.
    - After one trip I am redirected to my profile with a message about upgrading.
    - The limit is checked again when the form is submitted.
    - Premium members and staff are not limited.

15. As a signed-in user, I can view all of my trips so that I can pick up where I left off.
    - Trips are listed with the most recent start date first.
    - Only my own trips are shown.

16. As a signed-in user, I can delete a trip so that I can remove plans I no longer need.
    - Only my own trips can be deleted.
    - A confirmation message is shown.

**Building an itinerary**

17. As a signed-in user, I can see a day for every date of my trip so that I can plan one day at a time.
    - Days are numbered from 1 and created automatically.
    - Reopening the itinerary never creates duplicate days.

18. As a signed-in user, I can add an attraction to a day with a start and end time so that I can build a realistic plan.
    - The attraction must belong to the trip's destination.
    - The start time must be before the end time.
    - Invalid or missing information returns a clear error.

19. As a signed-in user, I can alter or remove an activity from a day so that I can change my plans.
    - The remaining activities are renumbered with no gaps.

20. As a signed-in user, I can see the weather forecast for my trip dates so that I can plan around it.
    - Daily temperatures, conditions and chance of rain are shown.
    - If the weather service is unavailable, a message is shown and the itinerary still loads.

21. As a signed-in user, I can be confident that other people cannot see or change my trips so that my plans stay private.
    - Requesting another user's trip returns "not found".

**Premium membership and payments**

22. As a free user, I can pay a one-off fee to become a premium member so that I can create unlimited trips.
    - Payment is taken through Stripe Checkout.
    - If I am already a premium member I am redirected and cannot pay twice.

23. As a user who has paid, I can have my membership activated reliably so that I get what I paid for.
    - The success page checks that the payment belongs to me and has been completed.
    - A Stripe webhook also activates the membership as a backup.
    - Duplicate callbacks do not create duplicate payments.

24. As a user whose payment fails, I can see a clear message so that I know what happened and can try again.

25. As a premium member, I can request a refund so that I am protected if premium isn't right for me.
    - Refunds are available within 14 days of purchase and when no more than 3 trips have been created since.
    - Premium access is removed and the payment is marked as refunded.

**Recommendations and support**

26. As a signed-in user, I can receive recommended attractions for my trip based on my preferences so that I can discover things I'd enjoy.
    - Each recommendation has a score and a short reason.
    - The highest scoring recommendations are shown first.

27. As a visitor or signed-in user, I can contact the team through a form so that I can get help.
    - Name, email, subject and message are required.
    - If I am signed in, my name and email are filled in for me.
    - The team receives my message by email and can reply directly to me.

[Back to top](#plot-my-path)

### Design Choices
---

Plot My Path is a mobile-first travel planning app. Its interface helps users discover destinations, create trips, organise activities and make decisions while travelling.

The design uses a clean, modern style with rounded cards, generous spacing, clear typography, imagery and using whites and blues  for the light theme with black and orange for the dark theme scheme. These choices make the app feel approachable and easy to navigate while providing customisable options, while keeping travel information the main focus.

The layout adapts progressively to larger screens rather than creating separate mobile, tablet and desktop experiences. On small screens, information is prioritised and shown one step at a time. On larger screens, related information can appear side by side, making better use of the space.

This suits a travel app because people use it in different contexts: planning at home on a desktop, researching destinations on a tablet, or checking an itinerary on a phone while travelling.

[Back to top](#plot-my-path)

### ERD Diagram
---

<details>
<summary>ERD Data flow</summary>

 | Model       	| Relationship      	| Model               	|
|-------------	|-------------------	|---------------------	|
| User        	| has               	| TravelPreference   	|
| User        	| saves             	| SavedDestination   	|
| User        	| creates           	| Trip                	|
| User        	| makes             	| Payment             	|
| User        	| holds             	| PremiumMembership 	|
| User        	| receives          	| Recommendation      	|
| Payment     	| activates         	| PremiumMembership  	|
|             	|                   	|                     	|
| Country     	| contains          	| Destination         	|
| Destination 	| has               	| Attraction          	|
| Destination 	| saved as          	| SavedDestination   	|
| Destination 	| is visited in     	| Trip                	|
|             	|                   	|                     	|
| Trip        	| is split into     	| TripDay            	|
| Trip        	| generates         	| Recommendation      	|
| TripDay    	| schedules         	| PlannedActivity    	|
| Attraction  	| is scheduled as   	| PlannedActivity    	|
| Attraction  	| is recommended in 	| Recommendation      	|
</details>

<details>
<summary>ERD Diagram</summary>

![ERD diagram](/static/images/readme-img/pmp-erd.png)
</details>

[Back to top](#plot-my-path)

### Database Architecture
---

<details>
<summary>Database Architecture</summary>

The backend uses a relational database structure managed by Django. Below is a description of the database entities shown in the ERD diagram above. The User model is provided by Django (with django-allauth handling authentication), so it is not described here.

##### TravelPreference Model

- user: A ForeignKey linking the preferences to the user's account, using models.CASCADE so they are removed if the user is deleted.
- travel_style: A CharField with a 50-character limit, restricted to a set of choices (adventure, relaxation, city break, culture, food & drink and nature).
- walking_preference, culture, food, nature, history, nightlife, family_friendly, solo_travel: BooleanFields that record the user's interests, each defaulting to False.

##### SavedDestination Model

- user: A ForeignKey linking the saved item to a user, with the related name saved_destinations and cascading deletes.
- destination: A ForeignKey linking the saved item to a Destination, with the related name saved_by_users and cascading deletes.
- created_at: A DateTimeField that records when the destination was saved, set automatically.
- Meta: A unique_together constraint on user and destination to stop the same destination being saved twice.

##### Country Model

- name: A CharField with a 100-character limit that stores the country name and is used as the natural key when loading fixtures.
- code: A CharField with a 3-character limit that stores the ISO country code.
- continent: A CharField with a 50-character limit that is used to filter destinations.

##### Destination Model

- country: A ForeignKey to the Country model with the related name destinations and cascading deletes.
- name: A CharField with a 100-character limit.
- slug: A unique SlugField used as the natural key for fixtures and to build the Cloudinary image address.
- description: A TextField holding the destination description.
- latitude and longitude: DecimalFields (9 digits, 6 decimal places) used for weather lookups.
- average_cost_per_day: A DecimalField (10 digits, 2 decimal places) storing the estimated daily cost.
- get_image_url: A property that builds the Cloudinary image address from the slug so images do not need to be stored in the database.

##### Attraction Model

- destination: A ForeignKey to the Destination model with the related name attractions and cascading deletes.
- name, slug, description: Fields storing the attraction name, its slug and a full description.
- category: A CharField with a 50-character limit.
- latitude and longitude: DecimalFields (9 digits, 6 decimal places) storing the attraction's location.
- average_visit_minutes: An IntegerField storing how long a visit usually takes.
- entry_cost: A DecimalField (10 digits, 2 decimal places) storing the entry price.
- rating: An optional DecimalField (3 digits, 2 decimal places) which can be left blank or null.
- opening_time and closing_time: TimeFields storing when the attraction is open.
- Meta: A unique_together constraint on destination and slug.
- get_image_url: A property that builds the Cloudinary image address from the slug.

##### Trip Model

- user: A ForeignKey to the user who owns the trip, with the related name trips and cascading deletes.
- destination: A ForeignKey to the Destination model with the related name trips and cascading deletes.
- name: A CharField with a 150-character limit.
- start_date and end_date: DateFields storing the trip dates.
- budget: A DecimalField (10 digits, 2 decimal places) storing the user's budget.
- created_at and updated_at: DateTimeFields set automatically when the trip is created and updated.

##### TripDay Model

- trip: A ForeignKey to the Trip model with the related name trip_days and cascading deletes.
- date: A DateField storing the calendar date of the day.
- day_number: An IntegerField storing the day's position within the trip.
- notes: An optional TextField for the user's notes.

##### PlannedActivity Model

- trip_day: A ForeignKey to the TripDay model with the related name planned_activities and cascading deletes.
- attraction: A ForeignKey to the Attraction model with the related name planned_activities and cascading deletes.
- start_time and end_time: TimeFields storing when the activity takes place.
- order: An IntegerField that sets the position of the activity within the day.
- notes: An optional TextField for the user's notes.
- status: A CharField with a 50-character limit, defaulting to "scheduled".
- Meta: Orders activities by the order field.

##### Recommendation Model

- user: A ForeignKey to the user receiving the recommendation, with the related name recommendations and cascading deletes.
- trip: A ForeignKey to the Trip model with the related name recommendations and cascading deletes.
- attraction: A ForeignKey to the Attraction model with the related name recommendations and cascading deletes.
- score: A DecimalField (5 digits, 2 decimal places) showing how well the attraction matches the user's preferences.
- reason: A TextField limited to 200 characters explaining why the attraction was recommended.
- created_at: A DateTimeField set automatically when the recommendation is created.
- Meta: Orders recommendations from the highest score to the lowest.

##### Payment Model

- user: A ForeignKey to the user who paid, with the related name payments and cascading deletes.
- stripe_payment_id: An optional, unique CharField (255 characters) storing the Stripe payment ID, which also stops the same payment being recorded twice.
- amount: A PositiveIntegerField storing the amount in pence.
- currency: A CharField with a 3-character limit, defaulting to "gbp".
- status: A CharField restricted to pending, succeeded, failed or refunded, defaulting to pending.
- created_at: A DateTimeField set automatically when the payment is recorded.
- amount_pounds: A property that converts the stored pence amount into pounds.

##### PremiumMembership Model

- user: A OneToOneField to the user with the related name membership, so each user can only have one membership.
- payment: An optional OneToOneField to the Payment model that uses models.SET_NULL so the membership remains if the payment record is removed.
- status: A CharField restricted to active, inactive, cancelled, expired or past due, defaulting to inactive.
- stripe_customer_id: An optional, unique CharField (255 characters) storing the Stripe customer ID.
- started_at: An optional DateTimeField recording when premium access began, which is used to work out refund eligibility.
- created_at: A DateTimeField set automatically when the membership record is created.
- is_active: A property that returns True when the status is active.

</details>

[Back to top](#plot-my-path)

### Wireframes

<details>
<summary><strong>Landing Page</strong></summary>

![Landing page mobile wireframe](/static/images/readme-img/landing-page-mobile-wireframe.png)

Only a mobile wireframe has been provided, as the layout is the same across all screen sizes. The page uses a background image that expands as the screen gets larger, while the title, logo, text and button remain centred regardless of screen size. The only difference is the navigation: on mobile the navbar sits at the bottom of the screen, while on tablet and larger screens it moves to the top and a footer is displayed, as shown in the `base.html` wireframes below.

</details>

<details>
<summary><strong>Onboarding Pages</strong></summary>

![Onboarding mobile wireframe](/static/images/readme-img/onboarding-mobile-wireframe.png)

Like the landing page, the layout of these pages is identical across screen sizes, expanding to make the most of the space available. For this reason, the mobile wireframe applies to all screen sizes. The only difference is the navigation: on mobile the navbar sits at the bottom of the screen, while on tablet and larger screens it moves to the top and a footer is displayed, as shown in the `base.html` wireframes below.

</details>

<details>
<summary><strong>Login, Register and All Allauth Pages</strong></summary>

![Login/register mobile wireframe](/static/images/readme-img/sign-in-wireframe-mobile.png)

All django-allauth pages, including sign-in and registration, inherit from the same allauth `base.html` template and sit within the same daisyUI card, so the layout is identical across screen sizes. Once the card reaches a certain width, the screen and background expand around it. For this reason, the mobile wireframe applies to all screen sizes. The only differences are the content of the card, which displays a different allauth form depending on the URL, and the navigation: on mobile the navbar sits at the bottom of the screen, while on tablet and larger screens it moves to the top and a footer is displayed, as shown in the `base.html` wireframes below.

</details>

<details>
<summary><strong>Home Page</strong></summary>

![Home mobile wireframe](/static/images/readme-img/home-mobile-wireframe.png)
![Home tablet wireframe](/static/images/readme-img/home-tablet-wireframe.png)

On mobile screens, cards are stacked vertically to make the best use of the available space. As the screen gets larger, the hero image with the instructions overlaid expands to fill the top half of the screen, and the popular destination cards sit side by side instead of stacking. The tablet layout expands to fill the available space, which is why no desktop wireframe is provided.

</details>

<details>
<summary><strong>Destinations Page</strong></summary>

![Destinations mobile wireframe](/static/images/readme-img/destinations-mobile-wireframe.png)
![Destinations tablet wireframe](/static/images/readme-img/destinations-tablet-wireframe.png)
![Destinations desktop wireframe](/static/images/readme-img/destinations-desktop-wireframe.png)

The title and search bar remain consistent across screen sizes, while the filter-by-continent tabs gradually unwrap and expand to fill the space as the screen gets larger. Beneath the tabs, destinations are stacked vertically on mobile, then move to a two-column grid on tablet and a three then four-column grid on desktop to make the best use of the available space.

</details>

<details>
<summary><strong>Destination Detail Page</strong></summary>

![Destination detail mobile wireframe](/static/images/readme-img/destination-detail-mobile-wireframe.png)
![Destination detail tablet wireframe](/static/images/readme-img/destination-detail-tablet-wireframe.png)

Like the rest of the site, cards stack vertically on mobile screens before expanding to fill the space on larger screens. On tablet and larger screens, four attractions are displayed in a two-column grid so that everything is evenly spaced. The cards maintain their ratios while expanding to fill the available space as the screen grows.

</details>

<details>
<summary><strong>Trip Builder Page</strong></summary>

![Trip builder mobile wireframe](/static/images/readme-img/trip-builder-mobile-wireframe.png)

Like the sign-in pages, the trip builder card stays near identical on all screen sizes, with the page expanding around it. The only difference is the navigation: on mobile the navbar sits at the bottom of the screen, while on tablet and larger screens it moves to the top and a footer is displayed, as shown in the `base.html` wireframes below.

</details>

<details>
<summary><strong>Itinerary Builder</strong></summary>

![Itinerary builder mobile wireframe](/static/images/readme-img/itinerary-builder-mobile-wireframe.png)

Like the other pages on this site, the itinerary builder follows the layout of the mobile wireframe, with each tab expanding to fill the relevant space while keeping its ratios. The map and weather data are provided by external APIs. The itinerary builder builds on the trip builder wizard by splitting the trip into individual days, with the ability to add and remove activities while keeping track of your budget. Available activities are also shown on a map of the destination, so you can plan each day around the distance between attractions while keeping an eye on the forecast.

</details>

<details>
<summary><strong>Upcoming Trips</strong></summary>

![Upcoming trips mobile wireframe](/static/images/readme-img/upcoming-trips-mobile-wireframe.png)
![Upcoming trips tablet wireframe](/static/images/readme-img/upcoming-trips-tablet-wireframe.png)
![Upcoming trips desktop wireframe](/static/images/readme-img/upcoming-trips-desktop-wireframe.png)

The layout of the upcoming trips page expands with the screen size, starting as a single column and growing to two and then three columns as the screen gets larger.

</details>

<details>
<summary><strong>Saved Destinations</strong></summary>

![Saved destinations mobile wireframe](/static/images/readme-img/saved-destinations-mobile-wireframe.png)
![Saved destinations tablet wireframe](/static/images/readme-img/saved-destinations-tablet-wireframe.png)
![Saved destinations desktop wireframe](/static/images/readme-img/saved-destinations-desktop-wireframe.png)

Similar to the upcoming trips page, this page starts with all cards in a single column, moves to a two-column grid at tablet width, then to a three-column grid at desktop size to make the best use of space, with all cards expanding within their ratios.

</details>

<details>
<summary><strong>Profile Page</strong></summary>

![Profile mobile wireframe](/static/images/readme-img/profile-mobile-wireframe.png)

The profile page layout is designed to be simple, allowing easy navigation to wherever the user needs to go. It includes a conditional admin button for superusers, as well as activate membership or cancel and refund buttons depending on the user's membership status. The layout does not change with screen size, so the mobile wireframe covers all screen sizes apart from the navigation: on mobile the navbar sits at the bottom of the screen, while on tablet and larger screens it moves to the top and a footer is displayed, as shown in the `base.html` wireframes below.

</details>

<details>
<summary><strong>Contact Form</strong></summary>

![Contact form wireframe](/static/images/readme-img/contact-form-wireframe.png)

Although the contact form card expands slightly to make the best use of space, it stays near identical on all screen sizes, so the mobile wireframe covers all screen sizes.

</details>

<details>
<summary><strong>base.html</strong></summary>

![Base mobile wireframe](/static/images/readme-img/base-mobile-wireframe.png)
![Base tablet and desktop wireframe](/static/images/readme-img/base-tablet-desktop-wireframe.png)

These wireframes show how the navigation changes across screen sizes. On mobile, the navbar sits at the bottom of the screen. On tablet and larger screens, the navbar moves to the top and a footer is displayed at the bottom of the page.

</details>

[Back to top](#plot-my-path)

## Features
---

### Existing Features
---

#### Trip planning
- **Guided trip creation:** a four-step wizard collects your travel preferences, destination and trip name, dates and budget, then a review step before the trip is created.
- **Travel preferences:** choose a travel style and interests such as culture, food, nature, history, nightlife, family-friendly and solo travel. Your preferences are saved to your profile.
- **Itinerary builder:** every trip gets a day-by-day itinerary generated automatically from its start and end dates.
- **Plan activities:** add attractions from your destination to any day with start and end times, and remove them again. Activities are numbered in order, and the numbering closes up when one is deleted.
- **Weather forecast:** daily forecasts (temperatures, conditions and chance of rain) are shown for your trip dates, powered by Visual Crossing. If the forecast is unavailable, the itinerary still loads.
- **Upcoming trips:** view and delete your own trips.

#### Destinations
- **Browse destinations and attractions:** explore destinations, each with its own set of attractions (category, entry cost, typical visit length and opening times).
- **Favourites:** save destinations with a one-click favourite button, without reloading the page.
- **Search:** a live search bar for finding destinations.

#### Accounts and membership
- **Sign up and log in:** email-based accounts, plus sign in with Google.
- **Onboarding:** a short onboarding flow for new users.
- **Free and premium plans:** free accounts can create one trip, and premium members can create as many as they like. Premium upgrades are handled through Stripe Checkout.
- **Profile page:** manage your account and membership.

#### Design and experience
- **Responsive layout:** a bottom navigation bar on mobile that moves to the top on larger screens.
- **Light and dark themes:** a theme toggle (Fantasy and Sunset) that remembers your choice and falls back to your system preference.
- **Flash messages:** notifications fade out automatically.
- **Custom 404 page:** shown when a page cannot be found.
-**help and contact form** so you can get in touch with any problems or queries. 

#### Built with
Django, django-allauth, React, Vite (via django-vite), Tailwind CSS with daisyUI, Cloudinary for images, Stripe for payments, Brevo for email, and WhiteNoise for static files.

[Back to top](#plot-my-path)

### User Goals Mapping
---
| User Story No | Implemented | Evidence or still to implement                                                                                                                                                                                                                                                                                                            |
|---------------|-------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 1             | Yes         |  [sign up evidence](/static/images/readme-img/Account-onboarding-evidence-1.png),  [sign up fields](/static/images/readme-img/Account-signup-evidence-2.png),  [account verification email](/static/images/readme-img/account-verification-email.png)                                        |
| 2             | Yes         | [landing page](/static/images/readme-img/landing-page-us2.png), [onboarding page 1](/static/images/readme-img/onboarding1-us2.png), [onboarding page 2](/static/images/readme-img/onboarding2-us2.png), [onboarding page 3](/static/images/readme-img/onboarding3-us2.png)     |
| 3             | Yes         | [homepage greeting ](/static/images/readme-img/homepage-greeting.png), [popular destinations on homepage](/static/images/readme-img/homepage-popdestinations.png)                                                                                                                                           |
| 4             | Yes         | [profile page](/static/images/readme-img/profile-page.png)                                                                                                                                                                                                                                                                 |
| 5             | Yes         | [all destinations](/static/images/readme-img/destinations-all.png), [continent filtered results ](/static/images/readme-img/filtered-destinations.png)                                                                                                                                                      |
| 6             | Yes         | [empty search with no results ](/static/images/readme-img/destination-empty-search.png), [search results after typing](/static/images/readme-img/destination-search-results.png)                                                                                                                            |
| 7             | Yes         | [Destination detail page](/static/images/readme-img/destination-detail.png)                                                                                                                                                                                                                                                |
| 8             | No          | Currently only shows brief description of attraction but backend data is in place for later development.                                                                                                                                                                                                                                  |
| 9             | Yes         | [favourite button ](/static/images/readme-img/favourite-button.png), [saved destination page with no duplicates](/static/images/readme-img/saved-destinations.png)                                                                                                                                          |
| 10            | Yes         | [saved destinations page ](/static/images/readme-img/saved-destinations.png)                                                                                                                                                                                                                                               |
| 11            | Yes         | [wizard form page 1 ](/static/images/readme-img/wizard-form-1.png), [wizard form page 2](/static/images/readme-img/wizard-form-2.png), [wizard form page 3 ](/static/images/readme-img/wizard-form-3.png), [wizard form page 4](/static/images/readme-img/wizard-form-4.png) |
| 12            | Yes         | [if preferences are saved it will match interest in itinerary builder on both drop down and flag up once selected](/static/images/readme-img/preferences-saved.png)                                                                                                                                                        |
| 13            | Yes         | [start date in past error ](/static/images/readme-img/same-day-error.png), [end date before start date error ](/static/images/readme-img/past-date-error.png), [at least one day error message](/static/images/readme-img/end-date-error.png)                                          |
| 14            | Yes         | [profile redirect with message after free usage](/static/images/readme-img/profile-page-warning.png)                                                                                                                                                                                                                      |
| 15            | Yes         | [trip page](/static/images/readme-img/trips-page.png)                                                                                                                                                                                                                                                                      |
| 16            | Yes         | [deleting a trip warning ](/static/images/readme-img/trip-deletion-1.png), [deleting a trip confirmation ](/static/images/readme-img/trip-deletion-2.png)                                                                                                                                                         |
| 17            | Yes         | [days display on itinerary page](/static/images/readme-img/itinerary-page-days.png)                                                                                                                                                                                                                                           |
| 18            | Yes         | [adding attraction](/static/images/readme-img/adding-attraction.png), [no attraction selected error ](/static/images/readme-img/no-attraction-error.png), [start time error message](/static/images/readme-img/attraction-start-time-error.png)                                                       |
| 19            | No          | Currently can only remove activity, cannot update it. Feature to be added in later update                                                                                                                                                                                                                                                 |
| 20            | Yes         | [normal weather page](/static/images/readme-img/weather.png), [no weather to display page](/static/images/readme-img/no-weather.png)                                                                                                                                                                        |
| 21            | Yes         | Each trip is assigned to that user's ID, so unless signed in as that user you do not even know if they have any trips planned let alone view them.                                                                                                                                                                                          |
| 22            | Yes         | [stripe payment page](/static/images/readme-img/stripe-payment-page.png), [Cancel and refund button appears so that being charged twice is not an option as you cannot be redirected](/static/images/readme-img/cancel-refund-button.png)                                                                         |
| 23            | Yes         | [payment success page](/static/images/readme-img/payment-success.png), [premium membership badge](/static/images/readme-img/premium-membership-profile.png)                                                                                                                                                       |
| 24            | Yes         | [payment failed page](/static/images/readme-img/payment-failed.png)                                                                                                                                                                                                                                                        |
| 25            | Yes         | [cancel button](/static/images/readme-img/cancel-refund-button.png), [cancel message](/static/images/readme-img/cancel-message.png), [cancel message 2](/static/images/readme-img/cancel-message2.png)                                                                                      |
| 26            | No          | Comes up with matches your criteria but does not give any reasons. Will be added in a later update                                                                                                                                                                                                                                        |
| 27            | Yes         | [contact form](/static/images/readme-img/contact-form.png), [email confirmation](/static/images/readme-img/email-confirmation.png)                                                                                                                                                                          |

Three of the user stories have not yet been fully implemented and have therefore been identified as areas for future development. User Story 8 currently provides users with a brief description of each attraction, although the supporting backend data is already in place to allow this feature to be expanded. User Story 19 currently allows users to remove activities from their itineraries, but the ability to edit existing activities has not yet been developed. User Story 26 provides destination and itinerary matches based on the user's preferences, but does not yet explain why those recommendations have been made. These features have been deferred for future updates and provide clear opportunities to improve the level of detail, flexibility and personalisation offered by the application. The remaining user stories have been implemented, with evidence provided in the table above.

---

[Back to top](#plot-my-path)

## Technologies Used
---

| Technology          | Use                                     |
|---------------------|-----------------------------------------|
| Visual Studio Code  | Integrated development environment (IDE) |
| React               | Interactive frontend components         |
| daisyUI             | Component library                       |
| Tailwind CSS        | CSS styling                             |
| Django              | Full-stack framework                    |
| Node.js             | JavaScript runtime                      |
| Vite                | Frontend build tool for React               |
| Python              | Programming language                    |
| JavaScript          | Programming language                    |
| HTML                | Webpages                                |
| CSS                 | Styling                                 |
| Neon                | PostgreSQL database                     |
| Mozilla Observatory | Security testing                        |
|django-allauth       | Authentication library for Django       |
| django-vite         |  build vite-js into django              |
| cloudinary          | image hosting                           |
| Stripe              | Payments                                | 
| Brevo               | email managment                         |
| WhiteNoise          | static files                            | 
| Visual crossing     | weather api                             |
| MapLibre            | Map API                                 |
| Vitest              | JS/JSX testing                          |
| Docker              | Hosting infastructure                   | 
| Gunicorn            |  replaces development server            |
| render              | hosting site                            | 

[Back to top](#plot-my-path)

## Testing
---

### Lighthouse Tests
---

#### Landing Page
---
**Mobile Tests**

|                   | Performance | Accessibility | Best Practices | SEO |
|-------------------|-------------|---------------|----------------|-----|
| First Test Score  | 78          | 100           | 96             | 91  |
| Second Test Score | 100         | 100           | 96             | 100 |

![Lighthouse mobile test 1](/static/images/readme-img/landing-lighthouse-1.png)
![Lighthouse mobile test 2](/static/images/readme-img/landing-lighthouse-2.png)

- The first round of mobile testing showed that the Best Practices score was affected by a console error caused by a missing `favicon.ico` file. I resolved this by creating the favicon, which removed the error.
- I then compressed the landing page image and added meta descriptions to the page. Together, these changes raised the Performance score from 78 to 100 and the SEO score from 91 to 100.
- The Best Practices score remained at 96. The remaining deduction relates to the compressed logo image, which is now displayed at a lower quality than its original. As it is only a logo, the difference is barely noticeable to the average user. Since the compression also improved the Performance score by 22 points, I considered this an acceptable trade-off.

**Desktop Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 91          | 100           | 100            | 100 |

![Lighthouse desktop test](/static/images/readme-img/landing-desktop-lighthouse-1.png)

- Following the mobile testing, all necessary changes had already been applied, so the desktop test achieved 100 in every category except Performance. This was due to layout shifts caused by the page adapting between mobile and desktop views. As the score of 91 was already high, I decided no further changes to the page were necessary.

#### Onboarding Page
---
**Mobile Tests**

|                   | Performance | Accessibility | Best Practices | SEO |
|-------------------|-------------|---------------|----------------|-----|
| First Test Score  | 79          | 96            | 100            | 100 |
| Second Test Score | 93          | 100           | 100            | 100 |

![Lighthouse mobile test 1](/static/images/readme-img/onboarding-lighthouse-1.png)
![Lighthouse mobile test 2](/static/images/readme-img/onboarding-lighthouse-2.png)

- The first round of mobile testing showed that the MapLibre styles were being loaded on this page even though no map was displayed. All JavaScript runs through main.jsx, which statically imported the itinerary builder, so the builder, MapLibre and its stylesheet were bundled into every page.
- To resolve this, I removed the static import from the top of main.jsx and replaced it with a dynamic import() inside the if (builder) block. The itinerary builder and its map code now only load on pages that use them, which raised the Performance score from 79 to 93.
- To fix the Accessibility score, I changed the div that renders the React onboarding component into a main element. This provided the page with a main landmark, which raised the Accessibility score from 96 to 100.

**Desktop Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 97          | 100           | 100            | 100 |

![Lighthouse desktop test](/static/images/readme-img/onboarding-desktop-lighthouse.png)

- As the mobile fixes had already been applied, the desktop test scored highly in every category. No further changes were needed.

#### Login Page
---
**Mobile Tests**

|                   | Performance | Accessibility | Best Practices | SEO |
|-------------------|-------------|---------------|----------------|-----|
| First Test Score  | 99          | 93            | 100            | 100 |
| Second Test Score | 99          | 93            | 100            | 100 |
| Third Test Score  | 99          | 100           | 100            | 100 |

![Lighthouse mobile test 1](/static/images/readme-img/login-lighthouse-1.png)
![Lighthouse mobile test 2](/static/images/readme-img/login-lighthouse-2.png)
![Lighthouse mobile test 3](/static/images/readme-img/login-lighthouse-3.png)

- After the first round of Lighthouse testing, the Accessibility score of 93 was caused by low-contrast text. I resolved this by removing the opacity from the affected text.
- The second test showed two remaining issues: the page had no main landmark for screen readers, and some further text with 70% opacity was failing the contrast ratio check. This text was being styled by allauth UI, so I added a custom CSS rule targeting all form label text to override it.
- I also changed the card containing the allauth forms to a main element, which provided the page with a main landmark. Together, these changes raised the Accessibility score from 93 to 100.

**Having made all necessary changes on the login page and updated the backgrounds with a new CSS style, all django-allauth pages now score the same as the third mobile test above and the desktop test below, so their results have not been recorded.**

**Desktop Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 100         | 100           | 100            | 100 |

![Lighthouse desktop test](/static/images/readme-img/login-desktop-lighthouse.png)

- As the mobile fixes had already been applied, the desktop test scored 100 in every category. No further changes were needed.

#### Home Page
---
**Mobile Tests**

|                   | Performance | Accessibility | Best Practices | SEO |
|-------------------|-------------|---------------|----------------|-----|
| First Test Score  | 77          | 100           | 77             | 100 |
| Second Test Score | 87          | 100           | 77             | 100 |
| Third Test Score  | 93          | 100           | 100            | 100 |

![Lighthouse mobile test 1](/static/images/readme-img/home-lighthouse-1.png)
![Lighthouse mobile test 2](/static/images/readme-img/home-lighthouse-2.png)
![Lighthouse mobile test 3](/static/images/readme-img/home-lighthouse-3.png)

- The first round of mobile testing identified image optimisation and a warning on the search-bar input as the main issues.
- To address this, I added a preload for `home_img` in the head of the page and added a name to the search bar input to remove the warning. This cleared the search bar warning, but on retest the preload did not improve the scores enough and introduced a new warning of its own.
- To fix the image issues, I added the following Cloudinary optimisations to `get_image_url`:
  - c_limit: resizes the image only if it exceeds the specified width, without forcing a crop.
  - w_1080: limits the default image to a maximum width of 1080px.
  - q_auto: automatically adjusts image quality to reduce file size.
  - f_auto: automatically serves an efficient image format supported by the browser.
- I also added `get_image_url_srcset`, which generates multiple image sizes so the browser can choose the most suitable one for the screen and display size. The same changes were applied to the attraction `get_image_url` to prevent similar issues from arising there.
- The HTML was then updated to use the new methods, which raised the Performance score from 77 to 93.
- I also added `crossorigin="anonymous"` to the image element to resolve the issue affecting the Best Practices score. The updated image element is shown below.

```html
<img
  src="{{ destination.get_image_url }}"
  srcset="{{ destination.get_image_url_srcset }}"
  alt="{{ destination.name }}"
  crossorigin="anonymous"
  loading="lazy"
  decoding="async"
  class="w-full h-full object-cover"
>
```

**Desktop Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 100         | 100           | 100            | 100 |

![Lighthouse desktop test](/static/images/readme-img/home-desktop-lighthouse.png)

- As the mobile fixes had already been applied, the desktop test scored highly in every category. No further changes were needed.

#### Upcoming Trips
---
**Mobile Tests**

|                   | Performance | Accessibility | Best Practices | SEO |
|-------------------|-------------|---------------|----------------|-----|
| First Test Score  | 88          | 95            | 100            | 100 |
| Second Test Score | 94          | 100           | 100            | 100 |

![Lighthouse mobile test 1](/static/images/readme-img/my-trips-lighthouse-1.png)
![Lighthouse mobile test 2](/static/images/readme-img/my-trips-lighthouse-2.png)

- The first round of mobile testing showed that the images were lowering the Performance score because they were being downloaded at the wrong size.
- To resolve this, I added `sizes="(max-width: 767px) 100vw, 378px"` to the `img` on the Upcoming Trips page, which raised the Performance score from 88 to 94.
- The Accessibility score was being affected by the contrast ratio of the delete button. I changed it from an outline button to a solid error button, which raised the Accessibility score from 95 to 100.
- The favicon also appeared blurry on larger screens, so I replaced it with a larger image, which resolved the issue.

**Desktop Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 100         | 100           | 100            | 100 |

- As the mobile fixes had already been applied, no further changes were needed for the desktop view.

#### Destinations
---
**Mobile Tests**

|                   | Performance | Accessibility | Best Practices | SEO |
|-------------------|-------------|---------------|----------------|-----|
| First Test Score  | 93          | 100           | 100            | 100 |
| Second Test Score | 97          | 100           | 100            | 100 |

![Lighthouse mobile test 1](/static/images/readme-img/destinations-lighthouse-1.png)
![Lighthouse mobile test 2](/static/images/readme-img/destinations-lighthouse-2.png)

- Although the scores were already high, the first round of mobile testing showed the same image sizing issue that had occurred throughout testing.
- To resolve this, I added the same `sizes` attribute used on the Upcoming Trips page to the `img`, which raised the Performance score from 93 to 97.

**Desktop Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 100         | 100           | 100            | 100 |

![Lighthouse desktop test](/static/images/readme-img/destinations-desktop-lighthouse.png)

- As the mobile fixes had already been applied, no further changes were needed for the desktop view.

#### Destination Detail
---
**Mobile Tests**

|                   | Performance | Accessibility | Best Practices | SEO |
|-------------------|-------------|---------------|----------------|-----|
| First Test Score  | 97          | 92            | 100            | 100 |
| Second Test Score | 96          | 100           | 100            | 100 |

![Lighthouse mobile test 1](/static/images/readme-img/destination-detail-lighthouse-1.png)
![Lighthouse mobile test 2](/static/images/readme-img/destination-detail-lighthouse-2.png)

- The first round of mobile testing showed that the ARIA attributes on the favourite button were failing the Accessibility audit.
- The aria-pressed value was being rendered with extra whitespace and line breaks, so it was not a valid true or false value. I moved the template logic onto a single line so the attribute renders exactly as true or false, which raised the Accessibility score from 92 to 100.
- All other scores were already high, so no further changes were needed.

**Desktop Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 99          | 100           | 100            | 100 |

![Lighthouse desktop test](/static/images/readme-img/destination-detail-desktop-lighthouse.png)

- As the mobile fixes had already been applied, the desktop test passed first time and no further changes were needed.

#### Trip Builder (originally trips.html)

---
**Mobile Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 99          | 100           | 100            | 100 |

![Lighthouse mobile test 1](/static/images/readme-img/trip_builder-lighthouse-1.png)

- As all of my pages inherit from `base.html`, the changes made while testing earlier pages were applied sitewide where possible. This is reflected in the scores, which were high on the first test for this page.
- I also renamed the file to trip_builder and updated all links to the old filename, so that the name describes what the page does before anyone looks at the code.

**Desktop Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 100         | 100           | 100            | 100 |

![Lighthouse desktop test](/static/images/readme-img/trip_builder-desktop-lighthouse.png)

- As with the mobile tests, no further changes were required after testing.

#### Itinerary Builder
---
**Mobile Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 84          | 100           | 100            | 100 |

![Lighthouse mobile test](/static/images/readme-img/itinerary_builder-lighthouse-1.png)

- The first round of mobile testing showed that the main factor affecting Performance was document request latency.
- The site is hosted on Render's free tier, where server response time is outside of my control, so this was recorded as a known hosting limitation.
- The page also has a lot to load. It hosts a React component that brings in three separate components, along with an interactive map and weather data.
- With all of this in mind, the score of 84 was considered good for the amount happening on the page, and no further changes were made.

**Desktop Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 99          | 100           | 100            | 100 |

![Lighthouse desktop test](/static/images/readme-img/itinerary-builder-desktop-lighthouse.png)

- The desktop test scored 99, which supports the point that the mobile score was held back by document request latency and the throttled mobile conditions rather than the page itself. No further action was needed on this page.

#### Profile Page
---
**Mobile Tests**

|                   | Performance | Accessibility | Best Practices | SEO |
|-------------------|-------------|---------------|----------------|-----|
| First Test Score  | 99          | 95            | 100            | 100 |
| Second Test Score | 99          | 100           | 100            | 100 |

![Lighthouse mobile test 1](/static/images/readme-img/profile-lighthouse-1.png)
![Lighthouse mobile test 2](/static/images/readme-img/profile-lighthouse-2.png)

- The first round of mobile testing flagged the same contrast ratio problem on the cancel button that had appeared on a previous page.
- To resolve this, I changed the button from btn-error btn-outline to a solid btn-error, which raised the Accessibility score from 95 to 100.
- All other scores were already high, so no further changes were needed.

**Desktop Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 100         | 100           | 100            | 100 |

![Lighthouse desktop test](/static/images/readme-img/profile-desktop-lighthouse.png)

- As the mobile fixes had already been applied, no further changes were needed for the desktop view.

#### Saved Destinations (previously favourite_destinations)
---
**Mobile Tests**

|                   | Performance | Accessibility | Best Practices | SEO |
|-------------------|-------------|---------------|----------------|-----|
| First Test Score  | 84          | 98            | 77             | 100 |
| Second Test Score | 78          | 98            | 100            | 100 |
| Third Test Score  | 98          | 100           | 100            | 100 |

![Lighthouse mobile test 1](/static/images/readme-img/saved-destination-lighthouse-1.png)
![Lighthouse mobile test 2](/static/images/readme-img/saved-destination-lighthouse-2.png)
![Lighthouse mobile test 3](/static/images/readme-img/saved-destination-lighthouse-3.png)

- The first round of mobile testing showed that, after updating `get_image_url` and `get_image_url_srcset`, I had not updated the images on this page. This caused both the Performance and Best Practices scores to drop, due to oversized images and third-party cookies.
- I then updated the image element and added `srcset`, but did not update the `sizes` attribute, so the Performance score dropped to 78. The Best Practices score rose to 100 at this point, as the third-party cookie issue was resolved.
- I also discovered that I had previously deleted an h2 without updating the h3, so the page had an h1 followed by an h3. This skipped heading level was affecting the Accessibility score.
- I updated the sizes attribute and changed the h3 to an h2. The final test scored 98 for Performance and 100 for Accessibility, which I considered acceptable.

**Desktop Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 100         | 100           | 100            | 100 |

![Lighthouse desktop test](/static/images/readme-img/saved-destination-desktop-lighthouse.png)

- As the mobile fixes had already been applied, no further changes were needed for the desktop view.

#### Email
---
**Mobile Tests**

|                   | Performance | Accessibility | Best Practices | SEO |
|-------------------|-------------|---------------|----------------|-----|
| First Test Score  | 99          | 93            | 100            | 100 |
| Second Test Score | 97          | 93            | 100            | 100 |
| Third Test Score  | 99          | 100           | 100            | 100 |

![Lighthouse mobile test 1](/static/images/readme-img/email-mobile-lighthouse-1.png)
![Lighthouse mobile test 2](/static/images/readme-img/email-mobile-lighthouse-2.png)
![Lighthouse mobile test 3](/static/images/readme-img/email-mobile-lighthouse-3.png)

- After the first test, I noticed the remove button was still btn-error btn-outline, so I assumed this was causing the Accessibility issue. I changed it and retested, but the score stayed at 93, so this was not the cause.
- On closer inspection, I found that the primary badge was a slightly lighter shade of blue than the primary colour, which gave it insufficient contrast. After correcting it, the Accessibility score rose from 93 to 100.
- All scores were then 100 apart from Performance, which was 99.

**Desktop Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 100         | 100           | 100            | 100 |

![Lighthouse desktop test](/static/images/readme-img/email-desktop-lighthouse.png)

- As the mobile fixes had already been applied, no further action was needed for the desktop view.

#### Password Change
---
**Mobile Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 99          | 100           | 100            | 100 |

![Lighthouse mobile test](/static/images/readme-img/password-change-lighthouse-1.png)

- No changes were required.

**Desktop Tests**

|                  | Performance | Accessibility | Best Practices | SEO |
|------------------|-------------|---------------|----------------|-----|
| First Test Score | 100         | 100           | 100            | 100 |

![Lighthouse desktop test](/static/images/readme-img/password-change-desktop-lighthouse.png)

- No changes were required.

#### Sunset theme tests (dark theme)

**All tests scored 90 or above except the itinerary builder's mobile Performance score (83), which is explained in the Itinerary Builder section above. No work was needed to improve the other scores, so a table of results is provided rather than screenshots, as all work was carried out in the Fantasy theme testing seen above.**

**Mobile Tests**

---
| Mobile Tests       | Performance | Accessibility | Best Practices | SEO |
|--------------------|-------------|--------------|---------------|-----|
| login              |  99         |    100       |   100         | 100 |
| Homepage           | 91          | 100          | 100           | 100 |
| Destination        | 96          | 100          | 100           | 100 |
| Destination_detail | 97          | 100          | 100           | 100 |
| trip_builder       | 99          | 100          | 100           | 100 |
| upcoming trips     | 98          | 100          | 100           | 100 |
| itinerary builder  | 83          | 100          | 100           | 100 |
| profile page       | 100         | 100          | 100           | 100 |
| saved destination  | 96          | 100          | 100           | 100 |
| email              | 96          | 100          | 100           | 100 |
| password change    | 99          | 100          | 100           | 100 |
| connected-accounts | 99          | 100          | 100           | 100 |
| checkout           | 99          | 100          | 100           | 100 |
| contact us         | 90          | 100          | 100           | 100 |

**Desktop Tests**

---
| Desktop Tests      | Performance | Accessibility | Best Practices | SEO |
|--------------------|-------------|--------------|---------------|-----|
| login              | 100         | 100          | 100           | 100 |
| Homepage           | 100         | 100          | 100           | 100 |
| Destination        | 100         | 100          | 100           | 100 |
| Destination_detail | 100         | 100          | 100           | 100 |
| trip_builder       | 100         | 100          | 100           | 100 |
| upcoming trips     | 100         | 100          | 100           | 100 |
| itinerary builder  | 100         | 100          | 100           | 100 |
| profile page       | 100         | 100          | 100           | 100 |
| saved destination  | 100         | 100          | 100           | 100 |
| email              | 100         | 100          | 100           | 100 |
| password change    | 100         | 100          | 100           | 100 |
| connected-accounts | 100         | 100          | 100           | 100 |
| checkout           | 100         | 100          | 100           | 100 |
| contact us         | 100         | 100          | 100           | 100 |

[Back to top](#plot-my-path)

### HTML Tests
---
**All HTML code was tested using the [W3C Markup Validator](https://validator.w3.org/). All tests passed with no errors unless stated in the notes below.**

| Page                | Pass        | Evidence                                             | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|---------------------|-------------|------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Landing Page        | Yes         | [landing page test](static/images/readme-img/landing-html.png)            | All passed with no warnings                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Onboarding Page     | Yes         | [onboarding test](static/images/readme-img/onboarding-html.png)         | All passed with no warnings                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Sign In            | Yes         | [sign in test](static/images/readme-img/sign-in-html.png)            | All passed with no warnings                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Sign Up             | Yes         | [sign up test](static/images/readme-img/sign-up-html.png)            | All passed with no warnings                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Homepage            | Yes         | [homepage test](static/images/readme-img/home-html.png)               | All trailing slashes were removed and a `sizes` attribute was added to every `img` with a `srcset`, as required.                                                                                                                                                                                                                                                                                                                                                                                 |
| Upcoming Trips      | Yes         | [upcoming trips](static/images/readme-img/trips-html.png)              | All trailing slashes were removed and a `sizes` attribute was added to every `img` with a `srcset`, as required.                                                                                                                                                                                                                                                                                                                                                                                 |
| Destination         | Yes         | [destination tests](static/images/readme-img/destinations-html.png)       | All trailing slashes were removed and a `sizes` attribute was added to every `img` with a `srcset`, as required.                                                                                                                                                                                                                                                                                                                                                                                 |
| Destination Detail  | Yes         | [destination detail](static/images/readme-img/destination-detail-html.png) | All trailing slashes were removed and a `sizes` attribute was added to every `img` with a `srcset`, as required.                                                                                                                                                                                                                                                                                                                                                                                 |
| Trip Builder        | Yes         |[trip builder test](static/images/readme-img/trip-builder-html.png)       | All passed with no warnings                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Itinerary Builder   | Yes         | [itinerary builder ](static/images/readme-img/trip-builder-html.png)       | All passed with no warnings                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Profile Page        | Yes         | [profile page test](static/images/readme-img/profile-page-html.png)       | All passed with no warnings                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Saved Destinations  | Yes         | [saved destination test](static/images/readme-img/saved-destination-html.png)  | All trailing slashes were removed and a `sizes` attribute was added to every `img` with a `srcset`, as required.                                                                                                                                                                                                                                                                                                                                                                                 |
| Contact Us          | Yes         | [contact us test](static/images/readme-img/contact-us-html.png)         | All passed with no warnings                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Password Change     | Yes         | [password change](static/images/readme-img/password-change-html.png)    | All passed with no warnings                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Email Confirmation  | Yes         | [email confirmation](static/images/readme-img/email-confirm-html.png)      | All passed with no warnings                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Connected Accounts  | Yes         | [connected accounts](static/images/readme-img/account-connection-html.png) | All passed with no warnings                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Checkout            | Yes         | [checkout](static/images/readme-img/checkout-html.png)           | All passed with no warnings                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Google Sign In     | with errors | [google sign in](static/images/readme-img/google-signin-html.png)      | The W3C validator reports an error because the django-allauth form component generates a form element with an empty action="" attribute. This issue originates from the inherited Allauth UI template component and is not explicitly defined in my custom login template. The HTML specification recommends omitting the action attribute when the form should submit to the current page. This has been documented as a third-party template validation issue. |

[Back to top](#plot-my-path)

### CSS Testing
---

#### Non-Tailwind CSS

The W3C CSS Validator was used to test the custom CSS written for this project. All of it passed with no errors.

![W3C CSS validation result for non-Tailwind CSS](/static/images/readme-img/css-without-tailwind.png)

<p>
    <a href="https://jigsaw.w3.org/css-validator/check/referer">
        <img style="border:0;width:88px;height:31px"
            src="https://jigsaw.w3.org/css-validator/images/vcss"
            alt="Valid CSS!" />
    </a>
</p>

#### Tailwind CSS

The W3C CSS Validator does not recognise Tailwind CSS syntax (such as @apply and @theme) and reports errors for it, as shown in the screenshot below. As a result, the Tailwind file could not be validated directly. To work around this, I tested all of the non-Tailwind CSS separately, as shown above, and it passed with no errors.

![W3C CSS validation errors caused by Tailwind syntax](/static/images/readme-img/tailwind-css.png)

[Back to top](#plot-my-path)

### Python Code Validation
---

All Python code was formatted with Black (which follows PEP 8 style conventions) and then checked with the following command:

```bash
black --check .
```

Result:

```text
All done! ✨ 🍰 ✨
54 files would be left unchanged.
```

All code also linted with RUFF within VScode which also showed no errors or problems. 

[Back to top](#plot-my-path)

### JSX Testing
---

- Testing was carried out using Vitest with the following command:

```bash
npx vitest run assets/js/tests/filename.test.js
```

#### Utils.js Testing
**The Tests**

---

The utility function tests verify the behaviour of the application's reusable helper functions.

**getCookie()**
- Checks that the function correctly retrieves the value of an existing cookie.
- Confirms that null is returned when the requested cookie does not exist.
- Tests that equals signs within cookie values are preserved.
- Verifies that URL-encoded cookie values are correctly decoded.

**formatActivityTime()**
- Checks that empty or null values return the default time of 00:00.
- Verifies that ISO datetime strings are correctly converted into HH:MM format.
- Checks that existing time strings are correctly shortened to HH:MM.
- Handles ISO datetime strings that contain no time component.

These tests help ensure that cookie handling and activity time formatting work reliably throughout the application.

**The Results**

---

```text
npx vitest run assets/js/tests/utils.test.js

 RUN  v5.1.1 C:/Users/devil/Documents/milestone-four/plot_my_path

 ✓ assets/js/tests/utils.test.js (9 tests) 15ms
   ✓ getCookie (4)
     ✓ returns the value of an existing cookie 11ms
     ✓ returns null when the cookie does not exist 1ms
     ✓ preserves equals signs in cookie values 0ms
     ✓ decodes URL-encoded cookie values 0ms
   ✓ formatActivityTime (5)
     ✓ returns 00:00 when given an empty value 0ms
     ✓ returns 00:00 when given null 0ms
     ✓ extracts the time from an ISO datetime string 0ms
     ✓ returns an existing time in HH:MM format 0ms
     ✓ returns 00:00 when an ISO datetime has no time after T 0ms

 Test Files  1 passed (1)
      Tests  9 passed (9)
```

#### ActivityList.jsx Testing
---
**The Tests**

The ActivityList component tests verify that itinerary activities are displayed correctly and that users can interact with them.

The tests cover:

- Displaying activity names by matching activities to their corresponding attractions using attraction IDs.
- Formatting and displaying activity start and end times.
- Displaying attraction entry costs.
- Showing an indicator when an attraction matches the user's interests.
- Providing a fallback message when an attraction cannot be found.
- Calling the removal callback with the correct activity ID when the user clicks the Remove button.
- Disabling removal buttons and displaying a loading state while an activity is being deleted.
- Displaying error messages when an error is provided.
- Showing an appropriate empty-state message when no activities exist.

These tests help ensure that itinerary information is presented accurately and that the activity removal interface behaves as expected.

**The Results**

---

```text
npx vitest run assets/js/tests/ActivityList.test.jsx

 RUN  v5.1.1 C:/Users/devil/Documents/milestone-four/plot_my_path

 ✓ assets/js/tests/ActivityList.test.jsx (9 tests) 265ms
   ✓ ActivityList (9)
     ✓ displays the activities and their attraction names 45ms
     ✓ displays activity start and end times 8ms
     ✓ displays the attraction entry costs 7ms
     ✓ displays a preference match indicator when applicable 4ms
     ✓ displays a fallback when an attraction cannot be found 3ms
     ✓ calls onRemove with the activity ID when Remove is clicked 175ms
     ✓ disables all Remove buttons while an activity is being deleted 11ms
     ✓ displays an error message when an error is provided 7ms
     ✓ displays an empty message when there are no activities 2ms

 Test Files  1 passed (1)
      Tests  9 passed (9)
```

#### AddActivityForm.jsx Testing
---
**The Tests**

The AddActivityForm component tests verify that users can select attractions, enter activity times and add activities to their itinerary.

The tests cover:

- Rendering the attraction selector and start and end time inputs.
- Displaying the available attractions.
- Validating that an attraction has been selected.
- Validating that the start time is earlier than the end time.
- Filtering attractions when the user selects the "For you" option.
- Successfully submitting a new activity and calling the `onAdded` callback.
- Verifying that the API request contains the correct URL, HTTP method, headers, CSRF token and activity data.
- Displaying an error when the API request fails.

These tests help ensure that the activity form validates user input correctly and communicates reliably with the Django backend.

**The Results**

---

```text
npx vitest run assets/js/tests/AddActivityForm.test.jsx

 RUN  v5.1.1 C:/Users/devil/Documents/milestone-four/plot_my_path

 ✓ assets/js/tests/AddActivityForm.test.jsx (8 tests) 1111ms
   ✓ AddActivityForm (8)
     ✓ renders the attraction selector and time inputs 162ms
     ✓ displays the available attractions 19ms
     ✓ displays a validation error when no attraction is selected 51ms
     ✓ displays a validation error when the start time is after the end time 430ms
     ✓ filters attractions when the For you checkbox is selected 124ms
     ✓ submits the selected activity successfully 107ms
     ✓ sends the correct request details when adding an activity 111ms
     ✓ displays an error when the API request fails 104ms

 Test Files  1 passed (1)
      Tests  8 passed (8)
```

#### itinerary_builder.jsx Testing
**The Tests**

---
The ItineraryBuilder component tests verify that users can manage their daily itinerary, navigate between trip days and monitor their remaining budget.

The tests cover:
- Displaying itinerary days in the correct order.
- Showing a message when no itinerary days are available.
- Navigating forwards and backwards between itinerary days.
- Disabling navigation buttons when the first or last day is selected.
- Calculating the daily budget and remaining budget based on planned activities.
- Adding activities to the selected itinerary day.
- Successfully deleting activities through the Django backend.
- Displaying an error when an activity cannot be deleted.
- Rendering the map and weather components.

Child components are mocked to allow the tests to focus on the functionality and state management of ItineraryBuilder independently.

These tests help ensure that itinerary management, day navigation, budget calculations and communication with the backend work correctly.

**The Results**

---

```text
npx vitest run assets/js/tests/ItineraryBuilder.test.jsx

 RUN  v5.1.1 C:/Users/devil/Documents/milestone-four/plot_my_path

 ✓ assets/js/tests/ItineraryBuilder.test.jsx (8 tests) 455ms

   ✓ ItineraryBuilder (8)
     ✓ renders the first itinerary day in day-number order 178ms
     ✓ displays a message when no itinerary days are available 4ms
     ✓ allows the user to move between itinerary days 118ms
     ✓ calculates the daily budget and remaining budget 7ms
     ✓ adds a new activity to the selected day 44ms
     ✓ deletes an activity successfully 37ms
     ✓ displays an error when deleting an activity fails 59ms
     ✓ renders the map and weather components 5ms

 Test Files  1 passed (1)
      Tests  8 passed (8)
```

#### ItineraryMap.jsx Testing
---
**The Tests**

---

The ItineraryMap component tests verify that the interactive map correctly displays available attractions and scheduled itinerary stops using MapLibre.

The tests cover:
- Initialising the map with the supplied destination coordinates.
- Using fallback coordinates when the destination coordinates are invalid.
- Creating separate GeoJSON sources and layers for available attractions and planned stops.
- Excluding scheduled attractions from the available attractions source.
- Adjusting the map view to fit multiple scheduled stops.
- Centring the map on a single scheduled stop.
- Updating map sources when itinerary stops or attractions change.
- Opening popups when map features are clicked.
- Cleaning up the map and resize observer when the component unmounts.

MapLibre is mocked to allow the component's map interactions, data updates and lifecycle behaviour to be tested without loading an actual map.

These tests help ensure that map data remains synchronised with the itinerary and that map resources are properly managed.

**The Results**

---

```text
npx vitest run assets/js/tests/ItineraryMap.test.jsx

 RUN  v5.1.1 C:/Users/devil/Documents/milestone-four/plot_my_path

 ✓ assets/js/tests/ItineraryMap.test.jsx (9 tests) 94ms
   ✓ ItineraryMap (9)
     ✓ initialises the map using the supplied destination coordinates 59ms
     ✓ uses the fallback centre when destination coordinates are invalid 5ms
     ✓ creates the attraction and planned-stop sources and layers when the map loads 6ms
     ✓ excludes scheduled attractions from the available attractions source 4ms
     ✓ fits the map around multiple scheduled stops 3ms
     ✓ centres the map on a single scheduled stop 3ms
     ✓ updates map sources when the attractions or stops change 5ms
     ✓ opens a popup when a map feature is clicked 3ms
     ✓ disconnects the resize observer and removes the map on unmount 3ms

 Test Files  1 passed (1)
      Tests  9 passed (9)
```

#### WeatherPanel.jsx Testing
---
**The tests**

---

The WeatherPanel component tests verify that the correct weather forecast is displayed for the currently selected itinerary day.

The tests cover:
- Displaying the destination name, itinerary day number and date.
- Showing the weather conditions for the selected day.
- Displaying the maximum and minimum temperatures.
- Displaying the probability of rain.
- Ensuring weather information from other dates is not displayed.
- Displaying an error message when weather data cannot be loaded.
- Showing a fallback message when no weather data is available.
- Handling weather data that does not contain a forecast for the selected date.

These tests help ensure that users see accurate weather information for the day they are planning.

**The Results**

---

```text
npx vitest run assets/js/tests/WeatherPanel.test.jsx

 RUN  v5.1.1 C:/Users/devil/Documents/milestone-four/plot_my_path

 ✓ assets/js/tests/WeatherPanel.test.jsx (6 tests) 176ms
   ✓ WeatherPanel (6)
     ✓ displays the destination and selected itinerary day 140ms
     ✓ displays the forecast matching the selected day 11ms
     ✓ does not display weather for a different day 4ms
     ✓ displays an error message when an error is provided 8ms
     ✓ displays a message when no weather data is available 6ms
     ✓ displays a message when weather data does not match the selected day 4ms

 Test Files  1 passed (1)
      Tests  6 passed (6)
```

#### SearchBar.jsx Testing
---
**The tests**

---

##### Search Bar Tests (`SearchBar.test.jsx`)

The SearchBar component tests verify that users can search for destinations and view matching results returned by the Django API.

The tests cover:
- Rendering the destination search input.
- Debouncing search requests by 300 milliseconds.
- Sending API requests after the debounce period.
- Encoding special characters in search queries.
- Resetting the debounce timer when the search query changes.
- Displaying a loading indicator while requests are pending.
- Displaying destination search results, including names and countries.
- Generating destination links using a supplied base URL.
- Using a default destination URL when no base URL is provided.
- Displaying destination images with appropriate alternative text.
- Clearing search results when the search input is emptied.

The Fetch API is mocked to test the component without making actual requests to the Django backend.

These tests help ensure that destination searches are responsive, efficient and display the correct results.

**The Results**

---

```text
npx vitest run assets/js/tests/SearchBar.test.jsx

 RUN  v5.1.1 C:/Users/devil/Documents/milestone-four/plot_my_path

 ✓ assets/js/tests/SearchBar.test.jsx (11 tests) 246ms
   ✓ SearchBar (11)
     ✓ renders the destination search input 43ms
     ✓ does not search before the 300ms debounce period 10ms
     ✓ searches after the 300ms debounce period 7ms
     ✓ encodes special characters in the search query 5ms
     ✓ resets the debounce timer when the query changes 5ms
     ✓ displays the loading indicator while the search request is pending 14ms
     ✓ displays destination results returned by the API 12ms
     ✓ uses the supplied base URL when creating destination links 112ms
     ✓ uses the default destination URL when no base URL is supplied 13ms
     ✓ displays the destination image and its alternative text 13ms
     ✓ clears the results when the search query is emptied 9ms

 Test Files  1 passed (1)
      Tests  11 passed (11)
```

#### Onboarding.jsx Testing
---
**The Tests**

---

##### Onboarding Tests (`Onboarding.test.jsx`)

The Onboarding component tests verify that new users are presented with an introductory carousel explaining the main features of the application.

The tests cover:
- Displaying the main onboarding heading.
- Rendering all three introductory sections.
- Displaying the correct descriptions for each section.
- Providing a skip link to the home page.
- Providing next and previous navigation links between carousel slides.
- Providing a Get Started link on the final slide.
- Displaying all three onboarding images with descriptive alternative text.
- Using the Django static URL when loading onboarding images.
- Falling back to the default static directory when the Django static URL is unavailable.

These tests help ensure that users can navigate the onboarding experience and understand the main features of the application.

**The Results**

---

```text
npx vitest run assets/js/tests/Onboarding.test.jsx

 RUN  v5.1.1 C:/Users/devil/Documents/milestone-four/plot_my_path

 ✓ assets/js/tests/Onboarding.test.jsx (9 tests) 294ms
   ✓ Onboarding (9)
     ✓ displays the main onboarding heading 160ms
     ✓ displays all three onboarding sections 19ms
     ✓ displays the introductory descriptions 9ms
     ✓ provides a skip link to the home page 18ms
     ✓ provides next and previous links between slides 22ms
     ✓ provides a Get Started link to the home page 14ms
     ✓ displays all three onboarding images with descriptive alternative text 18ms
     ✓ uses the Django static URL for onboarding images 17ms
     ✓ uses the default static URL when Django static URL is unavailable 13ms

 Test Files  1 passed (1)
      Tests  9 passed (9)
```

#### main.jsx Testing
---
**The Tests**

##### Main JavaScript Tests (`main.test.jsx`)

The main JavaScript tests verify the functionality that connects the Django templates with the React components and handles interactive elements across the application.

The tests cover:
- Mounting the Onboarding, SearchBar and ItineraryBuilder React components into their correct Django template elements.
- Initialising the theme toggle using the current HTML theme.
- Switching between the fantasy and sunset themes.
- Saving the selected theme to localStorage.
- Sending POST requests when users add or remove destinations from their favourites.
- Updating favourite button icons, colours and accessibility labels.
- Preventing requests when a favourite button is already disabled.
- Handling errors when favourite requests fail.
- Sending checkout requests with the correct URL, HTTP method and CSRF token.
- Displaying appropriate error messages when checkout cannot proceed or payment processing fails.
- Adding a fade-out class to Django alert messages after three seconds.

The tests mock React mounting and API requests so that the application's JavaScript functionality can be tested independently of the Django backend.

**The Results**

---

```text
npx vitest run assets/js/tests/main.test.jsx

 RUN  v5.1.1 C:/Users/devil/Documents/milestone-four/plot_my_path

 ✓ assets/js/tests/main.test.jsx (15 tests) 265ms
   ✓ main.jsx (15)
     ✓ mounts React components into the correct Django template elements 19ms
     ✓ initialises the theme checkbox using the current HTML theme 1ms
     ✓ changes the theme to fantasy when the toggle is unchecked 2ms
     ✓ changes the theme to sunset when the toggle is checked 1ms
     ✓ does not throw an error when the theme toggle is missing 1ms
     ✓ sends a POST request when a favourite button is clicked 16ms
     ✓ updates the favourite button when an attraction is added to favourites 7ms
     ✓ updates the favourite button when an attraction is removed from favourites 16ms
     ✓ does not send a request when a favourite button is disabled 2ms
     ✓ logs an error when the favourite request fails 17ms
     ✓ sends a POST request when the checkout button is clicked 15ms
     ✓ displays an error when checkout cannot proceed 16ms
     ✓ displays a fallback message when checkout returns no error 17ms
     ✓ displays an error when payment processing fails 15ms
     ✓ adds the fade-out class to alerts after three seconds 7ms

 Test Files  1 passed (1)
      Tests  15 passed (15)
```

[Back to top](#plot-my-path)

### API Testing
---

Most of the data in this project is handled by React and Django, so the use of external APIs was limited. However, the weather forecast and the map in the itinerary builder both rely on external APIs, which were tested as described below.

#### Maps

The map API (OpenFreeMap) was tested on the live site using the browser developer tools:

1. I opened DevTools on an itinerary page and went to the **Network** tab.
2. I checked that the request to the map API returned a `200 OK` response, as shown below.

   ![Map API check](/static/images/readme-img/map-api-check.png)

3. As a secondary check, I visited `https://tiles.openfreemap.org/styles/positron` directly in the browser and confirmed that it returned a JSON style document, as shown below.

   ![Map API JSON response](/static/images/readme-img/map-api-json.png)

#### Weather

Weather data is passed to the page in the `app-data` script element. I tested this by opening the browser developer tools and checking that the element contained the forecast data. It returned the following (truncated) response:

```json
{
  "weather": [
    {
      "date": "2026-11-28",
      "tempmax": 18.3,
      "tempmin": 9.2,
      "conditions": "Rain, Partially cloudy",
      "precipprob": 100.0,
      "icon": "rain"
    },
    {
      "date": "2026-11-29",
      "tempmax": 13.7,
      "tempmin": 7.7,
      "conditions": "Partially cloudy",
      "precipprob": 0.0,
      "icon": "partly-cloudy-day"
    }
  ],
  "weather_error": null
}
```

The forecast covered six days, and `weather_error` was `null`, confirming that the data loaded successfully.

I then checked the Visual Crossing API directly using its public URL to confirm that the service was working. This was done without exposing my API key. The response is shown below.

![Weather API response](/static/images/readme-img/weather-json.png)

[Back to top](#plot-my-path)

### Security
---

All testing was carried out using Mozilla Observatory 
#### Content Security Policy
---

To make my project as secure as possible, I decided to add a Content Security Policy (CSP). An enforced CSP reduces the risk of Cross-Site Scripting (XSS), clickjacking and the unauthorised loading of external resources. I initially set the policy up in report-only mode so I could test it and identify any violations without breaking the site. Once I had reviewed the reports, I switched to enforcement using Django's SECURE_CSP setting. The following changes were needed to make it work effectively:

- **Removed inline styles:** The landing page background image was triggering CSP violations because it was set using an inline HTML style attribute. I moved it into a class in my CSS stylesheet instead. This removed the need to permit inline styles in my CSP, and the image still loads as before.
- **Updated the policy for Google OAuth sign-in:** When I first enforced the CSP, Google sign-in stopped working. After investigating, I discovered that the OAuth flow redirects to Google's authentication endpoint, which the CSP was blocking. Adding form-action with Google's domain fixed this, and on retesting the sign-in worked as expected.

The CSP configuration is as follows:

| Directive                                         | Purpose                                                                                                               |
|---------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------|
| `default-src 'self'`                              | Restricts resources to the application's own origin by default.                                                       |
| `script-src 'self' 'nonce-...'`                   | Allows scripts from the application's own origin, plus explicitly authorised inline scripts using a per-response nonce. |
| `img-src 'self' data: https://res.cloudinary.com` | Allows local images, data URI images and images hosted by Cloudinary.                                                 |
| `base-uri 'self'`                                 | Prevents unauthorised external base URLs from being used.                                                             |
| `form-action 'self' https://accounts.google.com`  | Restricts form submissions to the application and permits the Google OAuth authentication flow.                       |
| `frame-ancestors 'none'`                          | Prevents the application from being embedded in frames, protecting against clickjacking.                              |
| `object-src 'none'`                               | Blocks potentially unsafe embedded objects such as Flash.                                                             |
| `connect-src 'self' https://tiles.openfreemap.org` | Restricts network connections to the application and the OpenFreeMap tile service.                                   |

![security test 1](/static/images/readme-img/security-test-1.png)

After implementing the CSP, the only issue identified in the first security test concerned HTTP Strict Transport Security (HSTS), which had initially been set to one hour. I increased this to the recommended one-year period. The second test below confirms that the issue was resolved.

![security test 2](/static/images/readme-img/security-test-2.png)

### Automated Testing
---

### Django Testing – Using Django's Testing Suite

---
- All Django testing was carried out using the command `python manage.py test "appname" --keepdb`.
- Each section lists, beneath its header, the commit at which the tests were originally run.

#### Core Testing – The Tests

- Core tests ran at commit **173448e**.

**Pages**

- The landing page and onboarding page load for anyone and use their expected templates.
- The homepage requires login: a logged-out visitor is redirected to the login page.
- The homepage greeting depends on the time of day: "Good morning" at 9am, "Good afternoon" at 2pm and "Good evening" at 8pm. The clock is mocked, so the tests give the same result whenever they run.

**Contact page**

- The page loads and uses the correct contact template.
- For a logged-in user, the form is pre-filled with their first name and email address.
- A valid submission sends one email containing the message and redirects back to the contact page. Django's in-memory test mailbox is used.
- An invalid submission re-renders the form and sends no email.

**Signup form**

- The form is valid with a first and last name, and invalid when either is missing.
- Calling signup saves the first and last name onto the user.

**Contact form**

- The form is valid with a name, email, subject and message.
- The form is invalid when any required field is missing.
- A malformed email address is rejected.

#### Core Testing – Results

```text
System check identified no issues (0 silenced).
.........................................
----------------------------------------------------------------------
Ran 41 tests in 33.193s

OK
Preserving test database for alias 'default'...
```

---

#### Accounts Model Testing – The Tests

- Accounts model tests ran at commit **df124fc**.

**Travel Preference**

- A new preference defaults every interest flag (e.g. walking and culture) to False, and its string representation is "Preferences for <username>".
- A travel style outside the allowed choices is rejected by validation.
- Deleting a user deletes their travel preferences.

**Saved Destination**

- Its string representation reads "<username> saved <destination>", and a creation timestamp is set automatically.
- A user cannot save the same destination twice.
- Different users can save the same destination.
- Deleting a destination removes saved records pointing to it.
- Deleting a user removes all their saved destination records.

#### Accounts View Testing – The Tests
- Account view tests carried out at **commit 7e57d3c**

Accounts view tests cover authentication, profile information, saved destinations and favourite functionality.

All views are tested to confirm they require login and redirect logged-out users to the login page.

**Profile page**

- A signed-in user receives the correct profile template and sees their username.

**Favourite destinations**

- A user sees only their own saved destinations and cannot see another user's saved destinations.

**Toggle favourite**

- The first POST request saves the destination and returns `"is_favourite": true`.
- A second POST request removes the saved destination and returns `"is_favourite": false`.
- GET requests are rejected.
- An unknown destination returns a 404 response.
- Toggling one user's favourite does not affect another user's saved destinations.

#### Accounts Testing – Results

```text
System check identified no issues (0 silenced).
................
----------------------------------------------------------------------
Ran 16 tests in 16.829s

OK
Preserving test database for alias 'default'...
```

---

#### Destinations Model Testing – The Tests

- Destinations model tests ran at commit **72fe012**.
**Destinations model retested following updates to Cloudinary `get_image_url`.**

**Country**

- Its string representation is the country name.
- The natural key is the name, and looking a country up by natural key returns the correct record.
- Looking up an unknown country by natural key raises DoesNotExist.

**Destination**

- Its string representation is the destination name.
- The natural key is the slug, and lookup by natural key works.
- Slugs must be unique, enforced by a database constraint.
- The get_image_url property builds the image URL from the Cloudinary cloud name and the destination slug, with image optimisation transformations (c_limit, w_1080, q_auto, f_auto) to reduce file size and serve suitable image formats. It only builds a string, so no request is made to Cloudinary.
- The get_image_url_srcset property generates multiple optimised image URLs at widths of 384, 576, 768 and 1080 pixels. It uses the same q_auto and f_auto transformations, with the width varying for each entry, so the browser can select an appropriate image size.
- Destinations are accessible through their country, and deleting a country deletes its destinations.

**Attraction**

- Its string representation is the attraction name, and the rating is optional.
- The same slug cannot be used twice within one destination, but can be reused in a different destination.
- The get_image_url property builds the image URL from the Cloudinary cloud name and the attraction slug, using the same optimisation transformations (c_limit, w_1080, q_auto, f_auto). It only builds a string, so no request is made to Cloudinary.
- The get_image_url_srcset property generates multiple optimised image URLs at widths of 384, 576, 768 and 1080 pixels. It uses the same q_auto and f_auto transformations, with the width varying for each entry, so the browser can select an appropriate image size.
- Attractions are accessible through their destination, and deleting a destination deletes its attractions.

#### Destinations View Testing – The Tests

- Destination view tests ran at commit **3482b9a15**.

All four views require login: logged-out visitors are redirected to the login page.

**Destination list**

- By default, every destination is shown and the selected continent is "all".
- Filtering by continent returns only matching destinations.
- Continent filtering ignores letter case.
- An unknown continent returns an empty list rather than an error.
- The continent dropdown values are distinct and sorted alphabetically.

**Destination detail**

- The correct destination and template are used, and an unknown destination ID returns a 404.
- Only that destination's attractions are listed.
- The "is favourite" flag is false by default.
- The flag becomes true once the current user has saved the destination.
- Another user's saved destination does not affect the current user's favourite status.

**Search (JSON)**

- A missing or blank query returns an empty result list.
- Matching is partial and case-insensitive.
- A query with no matches returns an empty list.
- Each result contains the destination ID, name, slug, description, cost (as a string) and image URL.
- Results are capped at 10.

**Popular destinations (JSON)**

- Returns an empty list when there are no destinations.
- Returns all destinations when there are fewer than three.
- Returns at most three destinations when more are available.
- The selection is random, so the tests check the number of results rather than which destinations are returned.
- This view does not currently have a URL, so the tests call it directly using Django's RequestFactory.

#### Destinations Testing – Results

```text
System check identified no issues (0 silenced).
..........................................
----------------------------------------------------------------------
Ran 42 tests in 15.698s

OK
Preserving test database for alias 'default'...
```

#### Destinations Retest-result

```text
System check identified no issues (0 silenced).
............................................
----------------------------------------------------------------------
Ran 44 tests in 15.627s

OK
Preserving test database for alias 'default'...
```

---

#### Payments Model Testing – The Tests
**Retesting done after Cloudinary image fetching was updated for better Lighthouse scores.**
- Payments model tests ran at commit **72fe012**.

**Payment model**

- Its string representation contains the username, amount and currency.
- A new payment defaults to GBP and a pending status.
- amount_pounds converts the stored pence amount into pounds (1999 becomes 19.99).
- The created_at timestamp is set automatically.
- The Stripe payment ID must be unique, enforced by a database constraint.
- A negative payment amount fails validation.
- Payments are accessible through their associated user.

**PremiumMembership model**

- Its string representation contains the username and membership status.
- A new membership defaults to inactive.
- is_active returns true for an active membership and false for an inactive one.
- The created_at timestamp is set automatically.
- A membership is accessible through both its associated user and payment.

#### Payment Views Testing – The Tests

- Payment view testing carried out from **commit 2a9e879 to commit 9708d8c**

**Checkout**

- The checkout page loads for a logged-in user.
- Logged-out users are redirected away from checkout.
- Users who already have an active membership are redirected away from checkout.
- Creating a checkout session returns the Stripe checkout URL as JSON.
- Users who already have an active membership cannot create a new checkout session (409 response), and Stripe is not called.
- The create checkout session view only accepts POST requests.

**Payment success**

- A request with no session ID returns an error (400).
- A paid session creates a payment record and an active membership.
- A session belonging to a different user is rejected (403), and nothing is saved.
- An unpaid session is rejected (400), and nothing is saved.
- Loading the success page twice for the same session does not create duplicate payments or memberships.

**Payment failed**

- The payment failed page loads successfully.
- An error message passed in the URL is displayed on the page.

**Stripe webhook**

- A paid checkout.session.completed event creates a payment and an active membership.
- An unpaid checkout.session.completed event is accepted but creates no payment.
- An invalid payload or signature returns an error (400).
- A charge.refunded event marks the payment as refunded and sets the membership to inactive.
- The webhook only accepts POST requests.

**Refunds**

- A refund is allowed within 14 days of the membership start date.
- A refund is not allowed if the membership has no start date or started more than 14 days ago.
- The refund view only accepts POST requests.
- Logged-out users are redirected away from the refund view.
- A successful refund calls Stripe once, marks the payment as refunded and sets the membership to inactive.
- No refund is processed for a membership older than 14 days or for a membership that is not active. In both cases, the user is redirected.

#### Payments Testing – Results

```text
Found 39 test(s).
Using existing test database for alias 'default'...
System check identified no issues (0 silenced).
.......................................
----------------------------------------------------------------------
Ran 39 tests in 66.204s

OK
Preserving test database for alias 'default'...
```

---

#### Trips Model Testing – The Tests

---

Trips model testing covers the Trip, TripDay, PlannedActivity and Recommendation models.

**Trip, TripDay and PlannedActivity models**

- The string form of a trip is its name, a day is "Day N - trip name", and an activity is the attraction name followed by its start time.
- A new activity defaults to a scheduled status.
- The trip's absolute URL returns the correct itinerary builder URL.
- A budget that is too large fails validation.
- Deleting a user deletes their trips.
- Deleting a trip deletes its days and planned activities.

**Recommendation model**

- A recommendation can be created with the correct score, reason, user, trip and attraction.
- The string representation includes the username, attraction name and recommendation score.
- Recommendations are ordered by score, with the highest-scoring recommendation first.
- Deleting a user deletes their recommendations.
- Deleting a trip deletes its recommendations.
- Deleting an attraction deletes its recommendations.

#### Trips View Testing – The Tests

- All trip views and forms testing was carried out from **commit efca79f to commit 994e04**

**My trips**

- Logged-out users are redirected to the login page.
- Users only see their own trips, never another user's.

**Delete trip**

- A POST request deletes the trip and redirects to the my trips page.
- A user cannot delete another user's trip (404), and the trip is kept.

**Itinerary builder**

- Logged-out users are redirected to the login page.
- Another user's trip returns a 404.
- The page renders the correct template and passes the trip in the context.
- A day is generated for every date of the trip (a five-day trip gives five days) and saved to the database.

**Weather**

- The weather API response is mapped to the fields the site uses (date, maximum and minimum temperature, conditions, chance of rain and icon), and any unrelated fields are dropped.
- The API call is mocked to prevent an actual external request.

**Add activity**

- Logged-out users are redirected to the login page and nothing is saved.
- Another user's trip returns a 404 and nothing is saved.
- Each required field (attraction, start time and end time) is checked in turn, and leaving any one out returns an error (400).
- A valid request creates the activity (201), returns its details as JSON and saves it with the correct order and a scheduled status.
- The response includes the attraction ID, start and end times, order, status and notes.

**Delete activity**

- Deleting an activity removes it from the database and returns a success response (200) with a confirmation message.
- Another user's activity returns a 404 and the activity is kept.

**Wizard forms**

- The preferences form is valid with just a travel style, and optional preference checkboxes default to false.
- Travel style is required.
- The destination form is valid with a destination and trip name, and both fields are required.
- The trip details form accepts a future start date, end date and budget.
- A start date in the past is rejected with an error message.
- The review form is valid when empty.

#### Trips Permissions Testing – The Tests
- Permission tests were carried out at **commit 94e3ae2**, as well as some missing view tests.

**Premium membership**

- A user without a membership is not considered premium.
- A user with an active premium membership is recognised as a premium user.

**Trip creation limits**

- A free user can create only one trip. Once a trip exists, they cannot create another.
- A premium user can create multiple trips.

#### Trip Creation Wizard Testing – The Tests

**Create trip**

- Logged-out users are redirected to the login page.
- A free user who already has a trip is redirected to their profile with a message explaining the free trip limit.
- The wizard steps advance in order: preferences, destination, details, then review.
- Completing the wizard creates the trip with the correct name, destination and budget, saves the user's travel preferences, and redirects to the itinerary builder for the new trip.

#### Trips Testing – Results

```text
System check identified no issues (0 silenced).
.........................................
----------------------------------------------------------------------
Ran 41 tests in 33.193s

OK
Preserving test database for alias 'default'...
```

---

[Back to top](#plot-my-path)

### Contrast Tests
---
| Theme   | Primary colour          | Background colour     | Contrast Result | Evidence                                                                           |
|---------|-------------------------|-----------------------|-----------------|------------------------------------------------------------------------------------|
| Sunset  | primary (#FF865B)        | bg-base-100 (#121C22)  | Pass            | [sunset-base-100](/static/images/readme-img/text-colour-bg-base-100-sunset.png)   |
| Sunset  | primary (#FF865B)        | bg-base-200 (#0E171E) | Pass            | [sunset-base-200](/static/images/readme-img/text-colour-bg-base-200-sunset.png)   |
| Fantasy | custom-primary (#322EB5) | bg-base-100 (#ffffff)  | Pass            | [fantasy-base-100](/static/images/readme-img/text-colour-bg-base-100-fantasy.png) |
| Fantasy | custom-primary (#322EB5) | bg-base-200 (#E8E8E8)  | Pass            | [fantasy-base-200](/static/images/readme-img/text-colour-bg-base-200-fantasy.png) |

[Back to top](#plot-my-path)

### Keyboard Accessibility Testing

Every page was tested using keyboard navigation only, with no mouse input. The keys used were:

| Key | Purpose |
|-----|---------|
| Tab / Shift + Tab | Move forwards and backwards between interactive elements |
| Enter | Activate links, buttons and form submissions |
| Space | Toggle checkboxes and activate buttons |
| Arrow keys | Move between options in radio groups, dropdowns and menus |

#### Results

All pages and forms were easy to navigate using a keyboard. The focus order follows the visual layout, and the focus indicator remains clearly visible, so users can identify which element is currently selected. No keyboard traps or unreachable elements were found.

The screenshots below show the visible focus state on key features of selected pages. Click a page to expand it.

<details>
<summary><strong>Landing Page</strong></summary>

<br>

![Keyboard focus visible on the landing page](/static/images/readme-img/keyboard-accessibility-landing.png)

</details>

<details>
<summary><strong>Onboarding</strong></summary>

<br>

![Keyboard focus visible on the onboarding page, step 1](/static/images/readme-img/keyboard-accessibility-onboarding-1.png)
![Keyboard focus visible on the onboarding page, step 2](/static/images/readme-img/keyboard-accessibility-onboarding-2.png)

</details>

<details>
<summary><strong>Sign In</strong></summary>

<br>

![Keyboard focus visible on the sign in page, view 1](/static/images/readme-img/keyboard-accessibility-signin-1.png)
![Keyboard focus visible on the sign in page, view 2](/static/images/readme-img/keyboard-accessibility-signin-2.png)
![Keyboard focus visible on the sign in page, view 3](/static/images/readme-img/keyboard-accessibility-signin-3.png)
![Keyboard focus visible on the sign in page, view 4](/static/images/readme-img/keyboard-accessibility-signin-4.png)

</details>

<details>
<summary><strong>Home</strong></summary>

<br>

![Keyboard focus visible on the home page, view 1](/static/images/readme-img/keyboard-accessibility-home-2.png)
![Keyboard focus visible on the home page, view 2](/static/images/readme-img/keyboard-accessibility-home-3.png)

</details>

<details>
<summary><strong>Destinations</strong></summary>

<br>

**Issue found and fixed:** the continent filter originally submitted on a change event, so every arrow key press reloaded the page and reset focus. I made two changes to the JavaScript:

1. Replaced the change event with a click event, so mouse users still get instant filtering. Keyboard users could now move through the options, but could not apply a selection without the mouse.
2. Added a keydown listener for the Enter key, so keyboard users can arrow to a continent and press Enter to apply the filter.

The filter can now be fully operated by keyboard.

![Keyboard focus visible on the continent filter](/static/images/readme-img/keyboard-accessibility-destinations-1.png)
![Keyboard focus visible on a destination card](/static/images/readme-img/keyboard-accessibility-destinations-2.png)

</details>

<details>
<summary><strong>Destination Detail Page</strong></summary>

<br>

![Keyboard focus visible on the detail page](/static/images/readme-img/keyboard-accessibility-detail-1.png)

</details>

<details>
<summary><strong>Itinerary Builder</strong></summary>

<br>

![Keyboard focus visible on the itinerary builder](/static/images/readme-img/keyboard-accessibility-itinerary-builder-1.png)

</details>

<details>
<summary><strong>Trip Builder</strong></summary>

<br>

![Keyboard focus visible on the trip builder, view 1](/static/images/readme-img/keyboard-accessibility-trip-planner-1.png)
![Keyboard focus visible on the trip builder, view 2](/static/images/readme-img/keyboard-accessibility-trip-planner-2.png)
![Keyboard focus visible on the trip builder, view 3](/static/images/readme-img/keyboard-accessibility-trip-planner-3.png)
![Keyboard focus visible on the trip builder, view 4](/static/images/readme-img/keyboard-accessibility-trip-planner-4.png)

</details>

<details>
<summary><strong>Profile</strong></summary>

<br>

![keyboard focus on profile page, view 1](/static/images/readme-img/keyboard-accessibility-profile-1.png)
![keyboard focus on profile page, view 2](/static/images/readme-img/keyboard-accessibility-profile-2.png)
![keyboard focus on profile page, view 3](/static/images/readme-img/keyboard-accessibility-profile-3.png)

</details>

[Back to top](#plot-my-path)

### Manual Features and Usability Testing

All features were tested manually on the deployed site. Each test case lists the action, the expected result and the outcome in each browser tested.

### Browsers and devices tested

| Label | Browser | Device |
|-------|---------|--------|
| Chrome | Chrome 158.0.8127.89 | Desktop |
| Firefox | Firefox 161.0 (20261118180411) | Desktop |
| Edge | Edge 158.0.4370.45 | Desktop |
| Mobile | Chrome mobile | Pixel 9 Pro |

### Feature Testing

<details>
<summary><strong>Authentication (Sign Up / Sign In / Sign Out)</strong></summary>

<br>

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 1 | Submit sign up form with valid details | Account created, redirected to onboarding |Pass |Pass |Pass |Pass |
| 2 | Sign up with an existing email | Error shown, no duplicate account |Pass |Pass |Pass |Pass |
| 3 | Sign in with correct credentials | User logged in and redirected |Pass |Pass |Pass |Pass |
| 4 | Sign in with wrong password | Error message shown |Pass |Pass |Pass |Pass |
| 5 | Sign out | Session ended, redirected to landing page |Pass |Pass |Pass |Pass |
| 6 | Visit a protected page while signed out | Redirected to sign in |Pass |Pass |Pass |Pass |

</details>

<details>
<summary><strong>Onboarding</strong></summary>

<br>

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 1 | Load the onboarding page | Step 1 renders with no console errors and no blank screen |Pass |Pass |Pass |Pass |
| 2 | Check the browser tab title | Shows "Plot My Path\|Onboarding" |Pass |Pass |Pass |Pass |
| 3 | Click the skip button | Taken to the sign in page |Pass |Pass |Pass |Pass |
| 4 | Go back from Page 2  | Page 1 is shown with previous choices kept |Pass |Pass |Pass |Pass |
| 5 | Click the get started button | Taken to sign in page |Pass |Pass |Pass |Pass |
| 6 | Refresh the page part-way through | Behaviour is sensible (progress kept or restarted cleanly, no error) |Pass |Pass |Pass |Pass |
| 7 | View page at 320px, 768px and 1024px+ | Layout scales sensibly |Pass |Pass |Pass |Pass |

</details>

<details>
<summary><strong>Home</strong></summary>

<br>

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 1 | Sign in | User lands on the home page |Pass |Pass |Pass |Pass |
| 2 | Visit the home page while signed out | Redirected to sign in |Pass |Pass |Pass |Pass |
| 3 | Check the browser tab title | Shows "Plot My Path\|Homepage" |Pass |Pass |Pass |Pass |
| 4 | View the greeting | Shows a time-appropriate greeting, the user's first name and the matching icon |Pass |Pass |Pass |Pass |
| 5 | View the greeting for a user with no first name set | Page still displays cleanly with no stray comma or broken layout |Pass |Pass |Pass |Pass |
| 6 | Check the greeting at different times of day (or by changing the system clock) | Greeting and icon change (morning, afternoon, evening) |Pass |Pass |Pass |Pass |
| 7 | Type a destination name into the search box | Matching suggestions appear |Pass |Pass |Pass |Pass |
| 8 | Select a search result | Correct Destination detail page opens |Pass |Pass |Pass |Pass |
| 9 | Clear the search box | Suggestions disappear |Pass |Pass |Pass |Pass |
| 10 | Press Enter in the search box | No unexpected page reload or broken URL |Pass |Pass |Pass |Pass |
| 11 | Click the "Explore" link in the hero text | Destinations page opens |Pass |Pass |Pass |Pass |
| 12 | Click "Start Planning" in the hero | Trip builder opens on Step 1 |Pass |Pass |Pass |Pass |
| 13 | Check the hero background image and overlay | Image loads, text is readable over it |Pass |Pass |Pass |Pass |
| 14 | View the Popular Destinations section | Cards show image, name and average cost per day |Pass |Pass |Pass |Pass |
| 15 | Click "View all" | Destinations page opens |Pass |Pass |Pass |Pass |
| 16 | Click "View Details" on each popular destination | Correct detail page opens each time |Pass |Pass |Pass |Pass |
| 17 | View a card where the image fails to load | Alt text shown, layout does not break |Pass |Pass |Pass |Pass |
| 18 | View page at 320px width | Hero text and button readable, cards in one column |Pass |Pass |Pass |Pass |
| 19 | View page at 768px width | Popular destinations display in two columns |Pass |Pass |Pass |Pass |
| 20 | View page at 1024px+ | Layout scales sensibly, hero background not distorted |Pass |Pass |Pass |Pass |
| 21 | Check in dark theme | Hero overlay, text, cards and search all have enough contrast |Pass |Pass |Pass |Pass |
| 22 | Click the navbar and footer links from this page | Each goes to the right page |Pass |Pass |Pass |Pass |

</details>

<details>
<summary><strong>Destinations</strong></summary>

<br>

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 1 | Click "Explore" or "View all" from the Home page | Destinations page loads with the "Destinations" heading |Pass |Pass |Pass |Pass |
| 2 | Check the browser tab title | Shows "Plot My Path\|Destinations" |Pass |Pass |Pass |Pass |
| 3 | View the page with no filter chosen | Cards display with image, name and average cost per day |Pass |Pass |Pass |Pass |
| 4 | Type a destination name into the search box | Matching suggestions appear |Pass |Pass |Pass |Pass |
| 5 | Select a search result | Correct detail page opens |Pass |Pass |Pass |Pass |
| 6 | Search for a destination that doesn't exist | Clear "no results" |Pass |Pass |Pass |Pass |
| 7 | Click a continent filter with the mouse or touch | Page filters immediately to that continent only |Pass |Pass |Pass |Pass |
| 8 | Check the selected continent after filtering | Chosen button is highlighted and matches the results |Pass |Pass |Pass |Pass |
| 9 | Click "All" | All destinations shown again |Pass |Pass |Pass |Pass |
| 10 | Filter by each continent in turn | Every continent returns the correct destinations, none are missing or mixed in |Pass |Pass |Pass |Pass |
| 11 | Click the browser back button after filtering | Returns to the previous filter state with no error |Pass |Pass |Pass |Pass |
| 12 | Click "View Details" on a card | Correct detail page opens |Pass |Pass |Pass |Pass |
| 13 | View page at 320px width | Cards stack in one column |Pass |Pass |Pass |Pass |
| 14 | View page at 768px width | Cards display in two columns |Pass |Pass |Pass |Pass |
| 15 | View page at 1024px+ | Cards display in three columns, images not distorted |Pass |Pass |Pass |Pass |
| 16 | Check in dark theme | Cards, filter buttons and search all have enough contrast |Pass |Pass |Pass |Pass |
| 17 | Visit the page while signed out | Redirected to sign in. |Pass |Pass |Pass |Pass |

</details>

<details>
<summary><strong>Destination Detail</strong></summary>

<br>

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 1 | Click "View Details" on a Destinations or Home card | Detail page opens for the correct destination |Pass |Pass |Pass |Pass |
| 2 | Select a destination from the search box | Correct detail page opens |Pass |Pass |Pass |Pass |
| 3 | Check the browser tab title | Shows "Plot My Path\|Destination detail" |Pass |Pass |Pass |Pass |
| 4 | View the page heading and main card | "A closer look at [name]", image, name and description all display correctly |Pass |Pass |Pass |Pass |
| 5 | Visit the URL of a destination ID that doesn't exist | 404 page shown, no 500 error |Pass |Pass |Pass |Pass |
| 6 | Visit the page while signed out | Redirected to sign in page |Pass |Pass |Pass |Pass |
| 7 | Click "← Go Back" | Returns to the previous page (Home, Destinations or search) |Pass |Pass |Pass |Pass |
| 8 | Open the detail page directly in a new tab and click "Go Back" | Sensible fallback, no dead button |Pass |Pass |Pass |Pass |
| 9 | Click the heart on an unsaved destination | Heart fills red, state changes without a page reload |Pass |Pass |Pass |Pass |
| 10 | Click the heart on a saved destination | Heart returns to outline, destination unsaved |Pass |Pass |Pass |Pass |
| 11 | Save a destination, then open Saved Destinations | Destination appears in the list |Pass |Pass |Pass |Pass |
| 12 | Unsave a destination, then open Saved Destinations | Destination no longer appears |Pass |Pass |Pass |Pass |
| 13 | Refresh the page after saving | Heart is still filled |Pass |Pass |Pass |Pass |
| 14 | Save a destination, then view it on a different device or browser as the same user | Heart is filled there too |Pass |Pass |Pass |Pass |
| 15 | Double-click the heart quickly | Ends in a consistent state, no duplicate saves or errors |Pass |Pass |Pass |Pass |
| 16 | View the Attractions section | Each card shows image, name and description |Pass |Pass |Pass |Pass |
| 17 | View a destination with no attractions | "Our apologies" card shown with image, layout intact |Pass |Pass |Pass |Pass |
| 18 | View an attraction card where the image fails to load | Alt text shown, layout does not break |Pass |Pass |Pass |Pass|
| 19 | Click "Plan a Trip" | Trip builder opens on Step 1 |Pass |Pass |Pass |Pass |
| 20 | Check the trip builder after clicking "Plan a Trip" | The user can choose a destination |Pass |Pass |Pass |Pass |
| 21 | View page at 320px width | Buttons over the image don't overlap, no horizontal scrolling |Pass|Pass |Pass |Pass |
| 22 | View page at 768px width | Attractions display in two columns |Pass |Pass |Pass |Pass |
| 23 | View page at 1024px+ | Layout stays centred, images not distorted |Pass |Pass |Pass |Pass |
| 24 | Check in dark theme | Heart, buttons and text over the image have enough contrast |Pass |Pass |Pass |Pass |

</details>

<details>
<summary><strong>Trip Builder</strong></summary>

<br>

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 1 | Click "Start Planning" on a Saved Destinations card | Trip builder opens on Step 1 |Pass |Pass |Pass |Pass |
| 2 | Visit the trip builder URL while signed out | Redirected to sign in |Pass |Pass |Pass |Pass |
| 3 | Check the browser tab title | Shows "Plot My Path\|Trip builder" |Pass |Pass |Pass |Pass|
| 4 | On the first step | "Go Back" button is not shown |Pass |Pass |Pass |Pass |
| 5 | On the last step | Button reads "Finish Setup" instead of "Next" |Pass |Pass |Pass |Pass |
| 6 | Select a different trip type | Previous selection is cleared, new one highlighted |Pass |Pass |Pass |Pass |
| 7 | Click "Next" without choosing a trip type | Error message shown, user stays on the step |Pass |Pass |Pass|Pass |
| 8 | Leave each required field empty in turn and click "Next" | Error shown next to that field only, other entries kept |Pass |Pass|Pass |Pass |
| 9 | Enter invalid data (end date before start date) | Clear error message shown |Pass |Pass |Pass |Pass |
| 10 | Complete a step correctly and click "Next" | Next step shown with no errors |Pass |Pass |Pass |Pass |
| 11 | Click "Go Back" from step 2 | Step 1 shown with the previous choices still selected |Pass |Pass |Pass |Pass |
| 12 | Go back, change an answer, then move forward again | New answer is kept and used in the final trip |Pass |Pass |Pass |Pass |
| 13 | Complete the final step with valid data | Trip created and user redirected to itinerary builder  |Pass |Pass |Pass |Pass |
| 14 | Check the new trip afterwards | Appears in Upcoming Trips with the correct name and destination |Pass |Pass |Pass |Pass |
| 15 | Check the itinerary suggestions after finishing | Attractions reflect the chosen travel style and preferences |Pass |Pass |Pass |Pass |
| 16 | Refresh the page part-way through | Wizard keeps its place |Pass |Pass |Pass |Pass |
| 17 | Use the browser back button part-way through | No error page and no lost data |Pass |Pass |Pass |Pass |
| 18 | Double-click "Finish Setup" | Only one trip is created |Pass |Pass |Pass |Pass |
| 19 | View page at 320px width | Card and progress bar fit and trip type cards readable |Pass |Pass |Pass |Pass |
| 20 | View page at 768px and 1024px+ | Layout scales sensibly |Pass |Pass |Pass |Pass |
| 21 | Check in dark theme | Text, cards, selected states and errors all have enough contrast |Pass |Pass |Pass |Pass |

</details>

<details>
<summary><strong>Itinerary Builder</strong></summary>

<br>

#### Page and tabs

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 1 | Click "View Trip" on an Upcoming Trips card | Correct trip opens with its name, dates and total budget shown |Pass |Pass |Pass |Pass |
| 2 | Visit the page while signed out | Redirected to sign in |Pass |Pass |Pass |Pass |
| 3 | Change the trip ID in the URL to another user's trip | Access denied or 404, no trip data shown |Pass |Pass |Pass |Pass |
| 4 | Load the page and check the console | Tabs render, Maps is the default tab, no console errors |Pass |Pass |Pass |Pass |
| 5 | Click the Itinerary, Maps and Weather tabs | Each shows its own content, one at a time |Pass |Pass |Pass |Pass |
| 6 | Click "← Back" | Returns to the previous page |Pass |Pass |Pass |Pass |

#### Days and budget

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 7 | View the Itinerary tab | Day number, formatted date, daily budget (total ÷ days) and remaining budget shown |Pass |Pass |Pass |Pass |
| 8 | Use "Next day" and "Previous day" through the whole trip | Correct day each time, "Previous" disabled on Day 1, "Next" disabled on the last day, counter reads "Day X of Y" |Pass |Pass |Pass |Pass |
| 9 | View a day with no activities | "No activities planned for this day yet." shown, remaining budget equals the daily budget |Pass |Pass |Pass |Pass |
| 10 | Add and remove paid attractions, including enough to go over the daily budget | Remaining budget updates each time, overspend is handled with no layout break |Pass |Pass |Pass |Pass |

#### Add Activity

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 11 | Click "+ Add Activity" twice | Panel expands, then collapses |Pass |Pass |Pass |Pass |
| 12 | Click "Add activity" with no attraction chosen | "Please choose an attraction." shown, nothing sent |Pass |Pass |Pass |Pass |
| 13 | Set the end time before, then equal to, the start time | "End time must be after start time." shown, nothing sent |Pass |Pass |Pass |Pass |
| 14 | Add a valid activity, then refresh | Appears without a reload and is still there after refresh |Pass |Pass |Pass |Pass |
| 15 | Add an activity that overlaps an existing one (e.g. 09:30-10:30 after 09:00-10:00) | Overlap error shown, nothing added |Pass |Pass |Pass |Pass |
| 16 | Add an activity that starts exactly when another ends | Accepted |Pass |Pass |Pass |Pass |
| 17 | Turn "For you" on | Only attractions marked "(Matches your interests)" are listed if any exist |Pass |Pass |Pass |Pass |
| 18 | Double-click "Add activity" quickly | Button shows "Adding..." and only one activity is created |Pass |Pass |Pass |Pass |
| 19 | Add an activity on Day 2, then view Day 1 | Activity appears on Day 2 only |Pass |Pass |Pass |Pass |

#### Activity List

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 20 | Add a matching and a non-matching attraction | Each row shows image, name, time range, cost and description, with the "Matches your interests" badge on the matching one only |Pass |Pass |Pass |Pass |
| 21 | Click "Remove", then refresh | Row removed without a reload, budget updates, stays removed after refresh |Pass |Pass |Pass |Pass |
| 22 | Remove an activity with the network disconnected | Red error shown, activity stays in the list |Pass |Pass |Pass |Pass |

#### Maps

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 23 | Open the Maps tab | Map loads centred on the destination with tiles, zoom controls and legend, no console errors |Pass |Pass |Pass |Pass |
| 24 | Add then remove an activity, then open the Maps tab | Blue marker appears on add, and the red marker returns on removal |Pass |Pass |Pass |Pass |
| 25 | Click or tap a marker | Popup shows the attraction name |Pass |Pass |Pass |Pass |
| 26 | Pan and zoom with mouse, then with touch (drag and pinch) | Map moves smoothly, page doesn't scroll with it |Pass |Pass |Pass |Pass |
| 27 | Block tiles.openfreemap.org in dev tools and reload | Page doesn't crash, other tabs still work |Pass |Pass |Pass |Pass |

#### Weather

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 28 | Open Weather for a trip within the forecast range, then change day | Conditions, high, low and rain chance shown in °C and %, matching the provider's site, and update with the day |Pass |Pass |Pass |Pass |
| 29 | Make the weather service fail (test locally) | Red error message shown, other tabs still work |Pass |Pass |Pass |Pass |

</details>

<details>
<summary><strong>Upcoming Trips</strong></summary>

<br>

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 1 | Open Upcoming Trips from the Profile menu | Page loads with the "Upcoming Trips" heading |Pass |Pass |Pass |Pass |
| 2 | Visit the page while signed out | Redirected to sign in |Pass |Pass |Pass |Pass |
| 3 | View page with no planned trips | "You haven't planned any trips yet." message shown, no cards displayed |Pass |Pass |Pass |Pass |
| 4 | Create a trip in the Trip Builder, then return | New trip appears as a card |Pass |Pass |Pass |Pass |
| 5 | View a card | Image, trip name and "To: destination" all display correctly |Pass |Pass |Pass |Pass |
| 6 | Create several trips | Cards display in a grid with consistent spacing and image sizes |Pass |Pass |Pass |Pass |
| 7 | Click "View Trip" | Itinerary builder opens for that specific trip |Pass |Pass |Pass |Pass |
| 8 | Click "Delete" on a trip | Confirmation shown before anything is removed |Pass |Pass |Pass |Pass |
| 9 | Cancel the delete confirmation | Trip is kept |Pass |Pass |Pass |Pass |
| 10 | Confirm the delete | Trip removed from the list and from the database |Pass |Pass |Pass |Pass |
| 11 | Delete the last remaining trip | Empty state message shown |Pass |Pass |Pass |Pass |
| 12 | Log in as a different user | Only that user's trips are shown |Pass |Pass |Pass |Pass |
| 13 | Visit another user's itinerary_builder or delete_trip URL directly (change the ID) | Access denied or 404, trip not shown or deleted |Pass |Pass |Pass |Pass |
| 14 | Open the delete_trip URL directly in the address bar (GET request) | Trip is not deleted, request rejected (405) |Pass |Pass |Pass |Pass  |
| 15 | View page at 320px width | Cards stack in one column with no horizontal scrolling |Pass |Pass |Pass |Pass |
| 16 | View page at 768px width | Cards display in two columns |Pass |Pass |Pass |Pass |
| 17 | View page at 1024px width and above | Cards display in three, then four columns |Pass |Pass |Pass |Pass |

</details>

<details>
<summary><strong>Profile</strong></summary>

<br>

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 1 | Load profile page while signed in | Avatar initial, full name (or username) and email display correctly |Pass |Pass |Pass |Pass |
| 2 | Visit profile page while signed out | Redirected to sign in |Pass |Pass |Pass |Pass |
| 3 | View profile as a user with no full name set | Username and its first letter (uppercase) shown instead |Pass |Pass |Pass |Pass |
| 4 | View profile with an active membership | "Premium" badge with crown icon shown |Pass |Pass |Pass |Pass |
| 5 | View profile without an active membership | No Premium badge shown |Pass |Pass |Pass |Pass |
| 6 | Click "Upcoming Trips" | Upcoming trips page opens |Pass |Pass |Pass |Pass |
| 7 | Click "Saved Destinations" | Saved destinations page opens |Pass |Pass |Pass |Pass |
| 8 | Click "Update Email Address" | Email management page opens |Pass |Pass |Pass |Pass |
| 9 | Click "Change password" (user with a password) | Change password page opens |Pass |Pass |Pass |Pass |
| 10 | View profile as a social-login user with no password | "Set a password" shown instead of "Change password", and opens the set password page |Pass |Pass |Pass |Pass |
| 11 | Click "Connected accounts" | Social account connections page opens |Pass |Pass |Pass |Pass |
| 12 | Click "Activate membership" (non-member) | Checkout page opens |Pass |Pass |Pass |Pass |
| 13 | Click "Cancel and refund" (active member) | Refund requested, membership deactivated, user shown a confirmation message |Pass |Pass |Pass |Pass |
| 14 | View profile as a non-member | "Cancel and refund" button not shown |Pass |Pass |Pass |Pass |
| 15 | View profile as a member | "Activate membership" link not shown |Pass |Pass |Pass |Pass |
| 16 | View profile as a superuser | "Admin" link shown and opens the admin dashboard |Pass |Pass |Pass |Pass |
| 17 | View profile as a regular user | "Admin" link not shown |Pass |Pass |Pass |Pass |
| 18 | Click "Help and Support" | Contact page opens |Pass |Pass |Pass |Pass |
| 19 | Toggle theme switch | Site switches between light and dark theme, icon swaps |Pass |Pass |Pass |Pass |
| 20 | Refresh after changing theme | Chosen theme is remembered |Pass |Pass |Pass |Pass |
| 21 | Click "Log Out" | User signed out and redirected, protected pages no longer accessible |Pass |Pass |Pass |Pass |
| 22 | View page at 320px, 768 and 1024px width | Menus fit the screen. |Pass |Pass |Pass |Pass |

</details>

<details>
<summary><strong>Contact Us</strong></summary>

<br>

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 1 | Open Contact from "Help and Support" on the Profile page | Contact form loads with the "Contact us" heading |Pass |Pass |Pass |Pass|
| 2 | Submit the form with all fields filled in correctly | Message sent, success feedback shown, form handled as intended |Pass |Pass |Pass| Pass|
| 3 | Submit with all fields empty | Validation errors shown on required fields, nothing sent |Pass |Pass |Pass |Pass |
| 4 | Submit with only one required field empty (repeat for each field) | Error shown on that field only, other entries kept |Pass |Pass |Pass |Pass|
| 5 | Click each field label | Cursor moves into the matching field |Pass |Pass |Pass |Pass|
| 6 | View page at 320px, 768 and 1024px width  | Card fits the screen |Pass |Pass |Pass |Pass|

</details>

<details>
<summary><strong>Saved Destinations</strong></summary>

<br>

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 1 | Open Saved Destinations from the Profile menu | Page loads with the "My Saved Destinations" heading |Pass |Pass |Pass |Pass |
| 2 | Visit the page while signed out | Redirected to sign in |Pass |Pass |Pass |Pass |
| 3 | View page with no saved destinations | "You haven't saved any destinations yet." message shown, no cards displayed |Pass |Pass |Pass |Pass |
| 4 | Click "Browse Destinations" from the empty state | Destinations page opens |Pass |Pass |Pass |Pass |
| 5 | Save a destination from the Destinations or Detail page, then return | New destination appears as a card |Pass |Pass |Pass |Pass |
| 6 | View a card | Image, name and description all display correctly |Pass |Pass |Pass |Pass |
| 7 | View a card where the image fails to load | Alt text (destination name) shown, layout does not break |Pass |Pass |Pass |Pass |
| 8 | Save several destinations | All cards display in a grid with consistent spacing and image sizes |Pass |Pass |Pass |Pass |
| 9 | Click "Start Planning" on a card | Trip builder page opens |Pass |Pass |Pass |Pass |
| 10 | Log in as a different user | Only that user's saved destinations are shown |Pass |Pass |Pass |Pass |
| 11 | View page at 320px width | Cards stack in one column with no horizontal scrolling |Pass |Pass |Pass |Pass |
| 12 | View page at 768px width | Cards display in two columns |Pass |Pass |Pass |Pass |
| 13 | View page at 1024px width and above | Cards display in three, then four columns |Pass |Pass |Pass |Pass |

</details>

<details>
<summary><strong>Checkout</strong></summary>

<br>

| # | Action | Expected Result | Chrome | Firefox | Edge | Mobile |
|---|--------|-----------------|--------|---------|------|--------|
| 1 | Click "Activate membership" on the Profile page | Checkout page loads with the "Confirm your membership" heading |Pass |Pass |Pass |Pass |
| 2 | Visit the checkout URL while signed out | Redirected to sign in |Pass |Pass |Pass |Pass |
| 3 | View the page | Crown icon, £5 price and all three benefits display correctly |Pass |Pass |Pass |Pass |
| 4 | Visit the checkout URL as a user who already has an active membership | Redirected so no second payment possible |Pass |Pass |Pass |Pass |
| 5 | Click "Proceed to payment" | User is taken to the secure payment page with the correct amount |Pass |Pass |Pass |Pass |
| 6 | Complete payment with a test card (e.g. `4242 4242 4242 4242`) | Payment succeeds and user returns to the site |Pass |Pass |Pass |Pass |
| 7 | Check the Profile page after a successful payment | "Premium" badge shown and "Cancel and refund" replaces "Activate membership" |Pass |Pass |Pass |Pass |
| 8 | Pay with a declined test card (e.g. `4000 0000 0000 0002`) | Clear decline message shown, membership not activated |Pass |Pass |Pass |Pass |
| 9 | Close or go back from the payment page without paying | User returns to the site, membership not activated |Pass |Pass |Pass |Pass |
| 10 | Click "Cancel" | Returns to the Profile page, no charge made |Pass |Pass |Pass |Pass |
| 11 | Double-click "Proceed to payment" quickly | Only one checkout session is created |Pass |Pass |Pass |Pass |
| 12 | Refresh the page after returning from payment | No duplicate charge or duplicate membership |Pass |Pass |Pass |Pass |
| 13 | Request a refund from the Profile page after paying | Membership deactivated and refund appears in the payment dashboard |Pass |Pass |Pass |Pass |
| 14 | View page at 320px, 768 and 1024px width | The card fits the screen and the layout adjusts appropriately. |Pass |Pass |Pass |Pass |

</details>

### Responsiveness

Layout was checked at each breakpoint on real devices and in Chrome DevTools emulation.

| Screen Size | Layout Result |
|-------------|---------------|
| Mobile (320-480px) |Pass |
| Tablet (768px) |Pass |
| Desktop (1024px+) |Pass |

### User Testing Results

Testing was carried out with **five users** who were not involved in the development process. They were asked to complete the following tasks without guidance:

| Task | Completed without help? | Feedback |
|------|------------------------|----------|
| Create an account | Yes – 5/5 users | Users found the registration process straightforward and easy to follow. |
| Find a destination in a chosen continent | Yes – 4/5 users | Most users found the destination search easy to use. One user initially struggled to locate the continent selection. |
| Build a trip and save it | Yes – 4/5 users | Users liked being able to build an itinerary. One user was unsure how to save their completed trip. |

**Key findings:**

- Most users were able to navigate the website and complete the main tasks without assistance.
- A few UX issues were raised, such as the button on the landing page being positioned too low.
- The account creation process was considered straightforward.
- The destination search function was generally easy to understand, although some users felt that more information about destinations could be provided.
- The trip-building feature was well received, but adding activities in the itinerary builder could be made easier to understand.
- Overall, the testing suggested that the website was easy to use, with some small improvements needed to make navigation and saving attractions in the itinerary builder clearer.

### Bugs Found and Fixed

| Bug                                                                                                                                    | Page               | Browser | Fix                                                                                                                 |
|----------------------------------------------------------------------------------------------------------------------------------------|--------------------|---------|---------------------------------------------------------------------------------------------------------------------|
| Continent filter reloaded the page whenever an arrow key was pressed, breaking keyboard navigation                                              | Destinations       | All     | Replaced the change listener with a click listener plus an Enter keydown handler                                     |
| Original email setup using SMTP was blocked by Render, the hosting provider.                                                                       | Contact/Sign up    | All     | Replaced it with django-anymail and Brevo.                                                                              |
| The original CSS tag `{% vite_asset_url 'assets/styles/style.css' %}` only worked locally, as the file was loaded as JavaScript when deployed | All | All | Replaced it with `<link rel="stylesheet" href="{% vite_asset_url 'assets/styles/style.css' %}">`, which fixed the issue. |
| The form and conditional statement were in the wrong order, causing the logout action to trigger a refund.                                                              | Profile            | All     | Moved the form element inside the conditional statement so that it behaves as intended.                                           |
| Map console warnings from missing numeric data in road shield layers                                                                   | Itinerary Builder   | All     | Switched to the Positron style and removed the shield layers with `transformStyle`.                                   |
| Dates and budget were displayed in their raw formats.                                                                                                                   | Itinerary Builder  | All     | Used Django's date filter and added the pound symbol.                                                                                |
| Card images not filling their 4:3 frame                                                                                                | Destination detail | All     | Added `w-full h-full object-cover` to the saved destinations and detail images.                                        |
| The trip-builder form contained an empty `action` attribute, resulting in invalid HTML.                                                                       | Trip builder       | All     | Removed the empty attribute so that the form submits to the current URL.                                                    |
| Destination detail card missing its shadow and max width because of a missing space between the class names                            | Destination detail | All     | Added space to the class names                                                                                      |

### Known Issues and Future Improvements

#### Admin Theme Styling

When accessing the Django admin area as a superuser, the custom theme colours do not always apply immediately. In some instances, toggling the theme is required before the correct colours are displayed.

This issue is currently limited to the superuser experience within the admin area and does not affect the normal user-facing sections of the website. As a result, it is a relatively minor visual issue and does not interfere with the core functionality of the application.

I intend to investigate and resolve this in a future update, but prioritised the functionality and user experience of the main application during the initial development and deployment.

#### Destination and Attraction Data

The database currently contains more information and records for destinations and attractions than are displayed within the application. For the initial deployment, I deliberately limited the amount of available content rather than making all of the stored information immediately accessible.

This was a considered decision to help manage the amount of information presented to users. Displaying too much informati0on from the outset could make browsing more overwhelming, particularly for users who are still exploring their options or deciding where they would like to travel.

By introducing the content progressively, I can maintain a more manageable selection while allowing the database to expand over time. This also provides an opportunity to review and improve the quality, consistency and relevance of the information before making additional records available.

The intention is to gradually introduce more destinations, attractions and information on these in future updates, increasing the variety of available travel options as well as the information about them without compromising the usability of the application. This approach also allows the content to grow alongside the project, rather than overwhelming users with a large amount of information during their first experience of the site.

As the application develops, the existing database provides a foundation for this expansion, allowing additional destinations and attractions to be made available without requiring the underlying data structure to be redesigned.

[Back to top](#plot-my-path)

## Local Development and Deployment

### Local Development

This section explains how to set up and run Plot My Path in a local development environment. The application uses Django as its backend framework, with React components integrated into selected Django templates. Vite is used to manage and build the frontend assets, while PostgreSQL is used as the relational database.

#### Prerequisites

Before setting up the project, the following software and tools are required:

- **Python:** version 3.13.
- **Node.js and npm:** version 24. Required to install dependencies and run the Vite development server.
- **Git:** Required to clone the project repository.
- **PostgreSQL:** Required for the application's database. The project uses Neon PostgreSQL, although a separate local PostgreSQL database can also be configured.

#### Cloning the Repository

The project source code is hosted on GitHub. To download a local copy, open a terminal and run:

```bash
git clone https://github.com/devildex91/plot_my_path.git
```

Move into the project directory:

```bash
cd plot_my_path
```

#### Setting Up the Python Environment

Create a virtual environment to keep the project's Python dependencies separate from other Python installations:

```bash
python -m venv .venv
```

Activate the virtual environment.

**Windows:**

```bash
.venv\Scripts\activate
```

**macOS and Linux:**

```bash
source .venv/bin/activate
```

Install the Python dependencies listed in `requirements.txt`:

```bash
pip install -r requirements.txt
```

#### Installing Frontend Dependencies

Plot My Path uses React and Vite for selected frontend components. Install the required Node.js dependencies from the project directory:

```bash
npm install
```

This installs the packages specified in `package.json`.

#### Environment Variables

The application uses environment variables to manage configuration and sensitive credentials. For local development, create a file named `.env` in the project's root directory.

The following variables are used by the application:

| Variable | Purpose |
|---|---|
| `DEBUG` | Controls whether Django debug mode is enabled. |
| `DJANGO_SECRET_KEY` | Provides Django's secret key for security-related functionality. |
| `ALLOWED_HOSTS` | Defines the hosts permitted to serve the application. |
| `CSRF_TRUSTED_ORIGINS` | Defines trusted origins for Django CSRF protection. |
| `DATABASE_URL` | Provides the connection details for the PostgreSQL database. |
| `GOOGLE_KEY` | Provides the credentials required for Google authentication. |
| `CLOUDINARY_URL` | Connects the application to Cloudinary for image storage. |
| `WEATHER_API_KEY` | Provides access to the Visual Crossing weather API. |
| `STRIPE_SECRET_KEY` | Provides the secret key used for Stripe payment operations. |
| `STRIPE_PUBLISHABLE_KEY` | Provides the publishable key used by Stripe. |
| `STRIPE_PREMIUM_PRICE_ID` | Identifies the relevant Stripe price configuration. |
| `STRIPE_WEBHOOK_SECRET` | Verifies incoming Stripe webhook requests. |
| `BREVO_API_KEY` | Provides access to Brevo for email functionality. |
| `DEFAULT_FROM_EMAIL` | Defines the default sender address for application emails. |
| `CONTACT_EMAIL` | Defines the contact email address used by the application. |

The values must be obtained from the relevant service accounts and configured for the local environment.

The `DATABASE_URL` variable must point to a PostgreSQL database that the local application can access. This can be the project's Neon database or a separately configured local PostgreSQL database.

For local development, the Django configuration should use appropriate local settings, including `DEBUG=True` and the local development hostname in `ALLOWED_HOSTS`. Production credentials and settings should remain separate.

#### Preparing the Database

Once the environment variables have been configured, apply the Django database migrations:

```bash
python manage.py migrate
```

This creates or updates the database tables in accordance with the project's Django models and migrations.

To create an administrator account for accessing the Django administration interface, run:

```bash
python manage.py createsuperuser
```

Follow the prompts to configure the account.

#### Running the Application Locally

The Django backend and Vite frontend development server are run separately during development.

First, start the Django development server:

```bash
python manage.py runserver
```

Then, open a second terminal in the project directory, activate the Python virtual environment if necessary, and start the Vite development server:

```bash
npm run dev
```

Keeping both processes running allows Django to handle the backend functionality while Vite manages the frontend development assets.

The application can then be accessed using the local address displayed by Django, normally:

```text
http://127.0.0.1:8000/
```

The Django administration interface is available at:

```text
http://127.0.0.1:8000/admin/
```

When development work is complete, both development servers can be stopped using `Ctrl + C` in their respective terminals.

---

### Production Deployment

Plot My Path is deployed using Render, with the source code maintained in a GitHub repository. The application uses a Dockerfile to prepare the production environment, install dependencies, build the frontend assets, apply database migrations and collect static files before starting the Django application.

The production database is hosted using Neon PostgreSQL. Cloudinary is used for image storage, while external services provide authentication, weather information, payment processing and email functionality.

#### Deployment Architecture

The production deployment uses the following services:

- **GitHub:** Stores the application source code and provides the repository used for deployment.
- **Render:** Hosts the Django application and runs the production deployment.
- **Neon:** Provides the PostgreSQL database.
- **Cloudinary:** Stores and serves uploaded images.
- **Google OAuth:** Provides Google authentication.
- **Visual Crossing:** Supplies weather information.
- **Stripe:** Handles payment processing.
- **Brevo:** Provides email functionality.

#### Connecting the GitHub Repository

The project repository is available at:

```text
https://github.com/devildex91/plot_my_path
```

The repository is connected to Render, allowing the application to be deployed from its source code. When a new deployment is triggered, Render retrieves the latest version of the repository and uses the project's Dockerfile to build the application.

The repository can also be cloned locally using:

```bash
git clone https://github.com/devildex91/plot_my_path.git
```

#### Configuring Production Environment Variables

The production environment variables are configured in the Render dashboard. They are not stored in the repository or uploaded as a `.env` file.

The deployed application uses the same configuration variables listed in the local development section. Their production values must be obtained from the relevant service accounts and configured securely in Render. In particular:

- Set `DEBUG=False`.
- Set `DJANGO_SECRET_KEY` to a secure production-only secret.
- Set `ALLOWED_HOSTS` and `CSRF_TRUSTED_ORIGINS` to the deployed application's domain.
- Set `DATABASE_URL` to the Neon PostgreSQL connection string.
- Add the production credentials for Google OAuth, Cloudinary, Visual Crossing, Stripe and Brevo.
- Use the production Stripe webhook signing secret for `STRIPE_WEBHOOK_SECRET`.

A new Django secret key can be generated with:

```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

Never commit real credentials or secret values to GitHub.

#### Database Configuration

The production database is hosted by Neon using PostgreSQL. Render connects to it through the `DATABASE_URL` environment variable.

Database migrations are applied as part of the Docker deployment process to keep the database schema in step with the Django models. If migrations need to be run manually, the command is:

```bash
python manage.py migrate
```

An administrator account can be created with:

```bash
python manage.py createsuperuser
```

#### Building the Frontend and Collecting Static Files

The Dockerfile installs the Node.js dependencies and builds the React components and frontend assets using Vite. The equivalent commands are:

```bash
npm install
npm run build
```

Django's static files are collected using:

```bash
python manage.py collectstatic --noinput
```

The Dockerfile runs the required build and preparation steps during deployment. The production application uses the generated assets; it does not run the Vite development server.

#### Starting the Application

Gunicorn is used as the production WSGI server to run Django. The Dockerfile starts the application using the configured Gunicorn command, allowing Render to serve the deployed site.

#### Configuring Third-Party Services

The following external services also require production configuration:

- **Google OAuth:** Add the deployed site's callback URL to the Google OAuth configuration:
  `/accounts/google/login/callback/`
- **Stripe:** Configure the production API keys, price ID and webhook endpoint. Store the webhook signing secret in `STRIPE_WEBHOOK_SECRET`.
- **Cloudinary:** Configure `CLOUDINARY_URL` to connect the application to image storage.
- **Visual Crossing:** Configure `WEATHER_API_KEY` to enable weather forecasts.
- **Brevo:** Configure `BREVO_API_KEY`, `DEFAULT_FROM_EMAIL` and `CONTACT_EMAIL` for email functionality.

The credentials and callback/webhook URLs must correspond to the production environment.

#### Post-Deployment Checks

After deployment, check that the application and its integrations are working as expected:

- Confirm that the deployed website loads successfully.
- Test registration, login and Google authentication.
- Confirm that the application connects to the Neon PostgreSQL database and displays its records correctly.
- Test the main destination, trip-planning and itinerary features.
- Confirm that images load through Cloudinary.
- Check that weather information is retrieved successfully.
- Test the Stripe payment process and confirm that webhook events are received.
- Check that email functionality works through Brevo.
- Confirm that static files and the Vite-built frontend assets load correctly.
- Check that debug mode is disabled and that sensitive credentials are not exposed.

[Back to top](#plot-my-path)

## Credits
---

[Back to top](#plot-my-path)

### Content, Media, Code and Acknowledgements

---

#### AI and Learning Resources

I used AI tools as a learning aid throughout the development of this project. AI helped me understand and apply coding best practices, as well as explore different approaches to implementing features.

 AI was used to explain concepts, provide examples and help me understand unfamiliar areas of development. I used these examples as an opportunity to develop my own understanding of the technologies involved and apply that knowledge when building my project.

AI was therefore used as a supportive learning tool, helping me build my confidence, improve my problem-solving skills and make more informed development decisions.

#### Documentation and Tutorials

When learning about the different features of **django-allauth** and **allauth UI**, I used the official documentation alongside practical examples to understand how the available features worked and how best to implement them within my project.

The tutorials and explanations provided by **BugBytes on YouTube** were also particularly helpful in developing my understanding of django-allauth and allauth UI, allowing me to make better use of the technologies I had chosen.

Throughout development, I referred to the official documentation for the different technologies and libraries used in the project. This helped me understand their functionality, explore available features and implement them appropriately.

#### Acknowledgements
- **Pexels/Unsplash** - Images used in the project were sourced from Pexels and Unsplash.
- **fontawesome** - All icons used in the project were sourced from fontawesome.
- **openfreemap.org**- Maps were sourced from topenfreemaps
- ****

[Back to top](#plot-my-path)
