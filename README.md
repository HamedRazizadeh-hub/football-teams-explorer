# Football Teams Explorer

Football Teams Explorer is a React and TypeScript web application that lets users search for football clubs and national teams from around the world.

The app uses API-Football to fetch team data and shows useful information such as team name, logo, country, team type, founded year, and stadium details.

## Live Demo

Vercel URL:

```txt
https://football-teams-explorer.vercel.app/
```

## GitHub Repository

```txt
https://github.com/HamedRazizadeh-hub/football-teams-explorer
```

## Features

- Search football teams by team name
- Search football teams by country
- View team cards with logo, country, team type, and stadium name
- Open a dynamic team details page
- Navigate between pages with React Router
- Custom 404 page for unknown routes
- Light and dark mode toggle
- Responsive football-themed user interface
- Loading, error, and success states for API requests
- Controlled search form with user-facing validation
- API key stored in an environment variable

## Pages

### Home Page

The home page introduces the project and explains the main purpose of the app. It includes a football-themed hero section, project information, and links to the team search page and API source.

Route:

```txt
/
```

### Teams Page

The teams page allows users to search for football clubs and national teams by team name or country.

Example searches:

```txt
Italy
Juventus
Ajax
Brazil
Iran
Barcelona
Netherlands
```

Route:

```txt
/teams
```

### Team Details Page

The team details page uses a dynamic route to show more information about a selected team, including team information and venue information.

Route example:

```txt
/teams/496
```

Dynamic route:

```txt
/teams/:id
```

### Not Found Page

The not found page is shown when the user visits a route that does not exist.

Route:

```txt
*
```

## Technologies Used

- React
- TypeScript
- React Router
- Tailwind CSS v4
- Vite
- API-Football
- Vercel

## API

This project uses API-Football.

```txt
https://www.api-football.com/
```

The app fetches football team data from the API-Football endpoint:

```txt
https://v3.football.api-sports.io
```

The API key is stored in an environment variable and is not committed to GitHub.

Required environment variable:

```txt
VITE_API_FOOTBALL_KEY=your_api_key_here
```

A safe example file is included:

```txt
.env.example
```

## How to Run Locally

Clone the repository:

```bash
git clone https://github.com/HamedRazizadeh-hub/football-teams-explorer.git
```

Go into the project folder:

```bash
cd football-teams-explorer
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```txt
VITE_API_FOOTBALL_KEY=your_api_key_here
```

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

Preview the production build locally:

```bash
npm run preview
```

## Project Requirements Covered

- Multi-page React application
- React Router navigation
- Dynamic route with `useParams`
- Custom 404 page
- API integration with `useEffect`
- `AbortController` cleanup
- `response.ok` check
- Loading, error, and success UI states
- Controlled form
- User-facing validation
- TypeScript interfaces for API data
- Typed component props
- Tailwind CSS v4 styling
- Custom color tokens with `@theme`
- Responsive layout
- Dark mode toggle with `useState`
- Environment variable for API key
- Public GitHub repository
- Deployment prepared for Vercel

## Project Structure

```txt
src/
├── components/
│   ├── ErrorMessage.tsx
│   ├── Layout.tsx
│   ├── LoadingMessage.tsx
│   ├── Navigation.tsx
│   ├── SearchForm.tsx
│   └── TeamCard.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── NotFoundPage.tsx
│   ├── TeamDetailsPage.tsx
│   └── TeamsPage.tsx
├── services/
│   └── footballApi.ts
├── types/
│   └── football.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Author

Hamed Razizadeh

Built in 2026 as part of the HackYourFuture Frontend Week 7 Project.
