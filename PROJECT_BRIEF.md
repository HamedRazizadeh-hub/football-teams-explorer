# Football Teams Explorer

**Your name:** Hamed Razizadeh

**In one sentence, what does your app do?**

Football Teams Explorer lets users browse football teams from a selected league, search through the teams, and view detailed information about each team using the API-Football service.

---

## The API

**API you are using:**

API-Football

**Link to the API documentation:**

[API documentation](https://www.api-football.com/documentation-v3)

**Does it require an API key?**

- [ ] No
- [x] Yes — I have already obtained one and confirmed it works

**Paste an example API response (just the first item if it's a list):**

```json
{
  "team": {
    "id": 33,
    "name": "Manchester United",
    "code": "MUN",
    "country": "England",
    "founded": 1878,
    "national": false,
    "logo": "https://media.api-sports.io/football/teams/33.png"
  },
  "venue": {
    "id": 556,
    "name": "Old Trafford",
    "address": "Sir Matt Busby Way",
    "city": "Manchester",
    "capacity": 76212,
    "surface": "grass",
    "image": "https://media.api-sports.io/football/venues/556.png"
  }
}
```

---

## Pages

**Page 1 — path:** `/`

What it shows:

A home page introducing the app and explaining that users can explore football teams and view team details.

**Page 2 — path:** `/teams`

What it shows:

A list of football teams fetched from API-Football. Users can search teams by name using a controlled form.

**Page 3 — path:** `/teams/:id`

What it shows:

A detail page for a single football team, including the team logo, country, founded year, venue name, city, stadium capacity, and stadium image.

**404 page — path:** `*`

What it shows:

A not found message with a link back to the home page.

---

## Components

- `Navigation.tsx` — nav links, active link styling, dark mode toggle
- `Layout.tsx` — shared layout for all pages
- `TeamCard.tsx` — displays one football team card
- `SearchForm.tsx` — controlled search form with validation
- `LoadingMessage.tsx` — displays loading state
- `ErrorMessage.tsx` — displays error state
- `HomePage.tsx` — home page content
- `TeamsPage.tsx` — fetches and displays the list of teams
- `TeamDetailsPage.tsx` — fetches and displays one team based on the dynamic route id
- `NotFoundPage.tsx` — 404 page

---

## State and data flow

**Where will your fetched data live?**

The teams list state will live in `TeamsPage.tsx` because that page fetches and displays the list of teams.

The single team detail state will live in `TeamDetailsPage.tsx` because that page fetches one team using the dynamic route id from `useParams`.

**Will any state need to be shared between components? If yes, where will it live?**

The dark mode state will live in `App.tsx` and will be passed to `Navigation.tsx` as props.

The search input state will live in `TeamsPage.tsx` or inside `SearchForm.tsx`, depending on the final component structure.

---

## The form

**What does your form do?**

The form lets users search for football teams by team name.

**What field(s) does it have?**

It has one text input for the search term and one submit button.

**What validation will you add?**

The search term must be at least 2 characters long. If it is shorter, an error message will be shown and the team list will not be filtered.

---

## Checklist before you start building

- [x] I have read the full project brief
- [x] My chosen API is free and doesn't require complex authentication
- [ ] I have tested the API in my browser and confirmed it returns the data I expect
- [x] I have identified which endpoint gives me a list and which gives me a single item
