import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-16 h-80 w-80 rounded-full bg-green-300 opacity-40 blur-3xl dark:bg-green-900" />
      <div className="pointer-events-none absolute -right-40 top-36 h-96 w-96 rounded-full bg-lime-200 opacity-40 blur-3xl dark:bg-emerald-900" />

      <div className="grid min-h-[calc(100vh-120px)] gap-8 py-10 xl:grid-cols-[280px_1fr] xl:items-center">
        <aside className="hidden space-y-6 xl:block">
          <div className="rounded-3xl border border-green-200 bg-white/90 p-6 shadow-sm dark:border-green-900 dark:bg-green-950/80">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-lg font-black text-white">
              HYF
            </div>

            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand">
              HackYourFuture
            </p>

            <h2 className="mb-3 text-xl font-bold text-slate-950 dark:text-white">
              Week 7 Project
            </h2>

            <p className="text-sm leading-6 text-slate-600 dark:text-green-100">
              This project is part of my frontend learning path, built with
              React, TypeScript, Tailwind, routing, forms, and API fetching.
            </p>
          </div>

          <div className="rounded-3xl border border-green-200 bg-white/90 p-6 shadow-sm dark:border-green-900 dark:bg-green-950/80">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand">
              Skills practiced
            </p>

            <div className="space-y-3">
              <div className="rounded-2xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-900 dark:bg-green-900 dark:text-green-50">
                React Router
              </div>

              <div className="rounded-2xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-900 dark:bg-green-900 dark:text-green-50">
                TypeScript types
              </div>

              <div className="rounded-2xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-900 dark:bg-green-900 dark:text-green-50">
                Controlled form
              </div>

              <div className="rounded-2xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-900 dark:bg-green-900 dark:text-green-50">
                API-Football
              </div>
            </div>
          </div>
        </aside>

        <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center xl:gap-16">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand">
              React + TypeScript + API-Football
            </p>

            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
              Discover football teams from around the world
            </h1>

            <p className="mb-8 text-lg leading-8 text-slate-600 dark:text-green-100">
              Search for football clubs and national teams by name or country.
              Explore team logos, countries, club types, founded years, and
              stadium information through a clean React application.
            </p>

            <div className="mb-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/teams"
                className="inline-flex justify-center rounded-full bg-brand px-6 py-3 text-base font-bold text-white shadow-sm transition hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-score"
              >
                Search teams
              </Link>

              <a
                href="https://www.api-football.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center rounded-full border border-green-300 bg-white px-6 py-3 text-base font-bold text-green-950 transition hover:bg-green-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-score dark:border-green-700 dark:bg-green-950 dark:text-green-50 dark:hover:bg-green-900"
              >
                API source
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-green-200 bg-white/95 p-5 shadow-sm dark:border-green-900 dark:bg-green-950/80">
                <p className="text-2xl font-bold text-brand">Global</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-green-100">
                  Search clubs and national teams
                </p>
              </div>

              <div className="rounded-2xl border border-green-200 bg-white/95 p-5 shadow-sm dark:border-green-900 dark:bg-green-950/80">
                <p className="text-2xl font-bold text-brand">Details</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-green-100">
                  Open dynamic team pages
                </p>
              </div>

              <div className="rounded-2xl border border-green-200 bg-white/95 p-5 shadow-sm dark:border-green-900 dark:bg-green-950/80">
                <p className="text-2xl font-bold text-brand">Dark</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-green-100">
                  Switch between themes
                </p>
              </div>
            </div>
          </div>

          <div className="relative w-full">
            <div className="absolute -left-6 -top-6 hidden h-32 w-32 rounded-3xl bg-brand opacity-10 lg:block" />
            <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 rounded-3xl bg-brand opacity-10 lg:block" />

            <div className="relative w-full rounded-3xl border border-green-200 bg-white/95 p-6 shadow-xl dark:border-green-900 dark:bg-green-950/90 lg:p-8">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-green-200">
                    Example search
                  </p>

                  <h2 className="text-3xl font-bold text-slate-950 dark:text-white">
                    Italy
                  </h2>
                </div>

                <div className="w-fit rounded-full bg-score px-4 py-2 text-sm font-black text-green-950 shadow-sm">
                  National + Clubs
                </div>
              </div>

              <div className="mb-6 rounded-2xl bg-gradient-to-br from-green-500 via-brand to-green-800 p-5 text-white shadow-inner">
                <div className="relative h-64 overflow-hidden rounded-xl border-2 border-white/70 sm:h-72">
                  <div className="absolute left-1/2 top-0 h-full w-px bg-white/70" />
                  <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/70" />
                  <div className="absolute left-4 top-1/2 h-28 w-16 -translate-y-1/2 border-2 border-white/70" />
                  <div className="absolute right-4 top-1/2 h-28 w-16 -translate-y-1/2 border-2 border-white/70" />

                  <div className="absolute left-8 top-8 rounded-xl bg-white/95 px-4 py-3 text-slate-900 shadow">
                    <p className="text-xs font-semibold uppercase text-brand">
                      Result
                    </p>

                    <p className="text-sm font-bold">Italy</p>

                    <p className="text-xs text-slate-600">National Team</p>
                  </div>

                  <div className="absolute bottom-8 right-8 rounded-xl bg-white/95 px-4 py-3 text-slate-900 shadow">
                    <p className="text-xs font-semibold uppercase text-brand">
                      Club
                    </p>

                    <p className="text-sm font-bold">Juventus</p>

                    <p className="text-xs text-slate-600">Country: Italy</p>
                  </div>
                </div>
              </div>

              <p className="mb-6 text-center text-sm font-medium text-slate-500 dark:text-green-200">
                Built in 2026 · HackYourFuture Frontend Week 7 Project
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-green-200 p-5 dark:border-green-800">
                  <p className="mb-2 text-sm font-semibold text-brand">01</p>

                  <h3 className="mb-2 text-lg font-semibold">Search by name</h3>

                  <p className="text-sm leading-6 text-slate-600 dark:text-green-100">
                    Try Ajax, Barcelona, Juventus, Italy, Brazil, or
                    Netherlands.
                  </p>
                </div>

                <div className="rounded-2xl border border-green-200 p-5 dark:border-green-800">
                  <p className="mb-2 text-sm font-semibold text-brand">02</p>

                  <h3 className="mb-2 text-lg font-semibold">View team info</h3>

                  <p className="text-sm leading-6 text-slate-600 dark:text-green-100">
                    Open each team to see its logo, country, type, and venue.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePage;
