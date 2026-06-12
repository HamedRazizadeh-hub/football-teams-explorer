import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="grid gap-8 lg:grid-cols-2 lg:items-center">
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
          React + TypeScript + Football API
        </p>

        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Explore football teams and stadiums
        </h1>

        <p className="mb-6 max-w-xl text-lg text-slate-600 dark:text-slate-300">
          Browse football teams from a selected league, search by team name, and
          open a detail page to learn more about each club and its stadium.
        </p>

        <Link
          to="/teams"
          className="inline-flex rounded-lg bg-brand px-5 py-3 font-medium text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          View teams
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-2xl font-semibold">Project features</h2>

        <ul className="space-y-2 text-slate-600 dark:text-slate-300">
          <li>React Router pages</li>
          <li>Dynamic team detail route</li>
          <li>API fetching with loading and error states</li>
          <li>Controlled search form with validation</li>
          <li>Responsive Tailwind layout and dark mode</li>
        </ul>
      </div>
    </section>
  );
}

export default HomePage;
