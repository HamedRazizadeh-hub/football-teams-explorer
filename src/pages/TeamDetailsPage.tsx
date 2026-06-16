import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import ErrorMessage from "../components/ErrorMessage";
import LoadingMessage from "../components/LoadingMessage";
import { fetchTeamById } from "../services/footballApi";
import type { TeamResponseItem } from "../types/football";

function TeamDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const [teamDetails, setTeamDetails] = useState<TeamResponseItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadTeamDetails() {
      try {
        if (!id) {
          throw new Error("Team id is missing.");
        }

        setIsLoading(true);
        setApiError(null);

        const teamData = await fetchTeamById(id, controller.signal);

        setTeamDetails(teamData);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        setApiError("Could not load team details. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    }

    loadTeamDetails();

    return () => {
      controller.abort();
    };
  }, [id]);

  if (isLoading) {
    return <LoadingMessage />;
  }

  if (apiError) {
    return <ErrorMessage message={apiError} />;
  }

  if (!teamDetails) {
    return (
      <section className="rounded-3xl border border-green-200 bg-white/90 p-6 shadow-sm dark:border-green-900 dark:bg-green-950/80">
        <p className="mb-4 text-green-900 dark:text-green-100">
          Team details were not found.
        </p>

        <Link
          to="/teams"
          className="inline-flex rounded-full bg-brand px-5 py-3 font-bold text-white transition hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-score"
        >
          Back to teams
        </Link>
      </section>
    );
  }

  const { team, venue } = teamDetails;

  return (
    <section className="space-y-8">
      <Link
        to="/teams"
        className="inline-flex rounded-full border border-green-300 bg-white px-5 py-3 font-bold text-green-950 transition hover:bg-green-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-score dark:border-green-700 dark:bg-green-950 dark:text-green-50 dark:hover:bg-green-900"
      >
        ← Back to teams
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-3xl border border-green-200 bg-white/95 p-6 text-center shadow-sm dark:border-green-900 dark:bg-green-950/90">
          <div className="mb-6 rounded-3xl bg-green-50 p-6 dark:bg-green-900/60">
            <img
              src={team.logo}
              alt={`${team.name} logo`}
              className="mx-auto h-40 w-40 object-contain"
            />
          </div>

          <h1 className="mb-3 text-3xl font-black text-slate-950 dark:text-white">
            {team.name}
          </h1>

          <span className="mb-4 inline-flex rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-800 dark:bg-green-900 dark:text-green-100">
            {team.national ? "National Team" : "Club"}
          </span>

          <p className="text-green-900 dark:text-green-100">{team.country}</p>
        </div>

        <div className="space-y-6">
          <article className="rounded-3xl border border-green-200 bg-white/95 p-6 shadow-sm dark:border-green-900 dark:bg-green-950/90">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand">
              Team details
            </p>

            <h2 className="mb-5 text-2xl font-black text-slate-950 dark:text-white">
              Team information
            </h2>

            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-green-50 p-4 dark:bg-green-900/60">
                <dt className="text-sm font-medium text-green-700 dark:text-green-200">
                  Code
                </dt>
                <dd className="mt-1 font-bold text-green-950 dark:text-white">
                  {team.code ?? "N/A"}
                </dd>
              </div>

              <div className="rounded-2xl bg-green-50 p-4 dark:bg-green-900/60">
                <dt className="text-sm font-medium text-green-700 dark:text-green-200">
                  Founded
                </dt>
                <dd className="mt-1 font-bold text-green-950 dark:text-white">
                  {team.founded ?? "N/A"}
                </dd>
              </div>

              <div className="rounded-2xl bg-green-50 p-4 dark:bg-green-900/60">
                <dt className="text-sm font-medium text-green-700 dark:text-green-200">
                  Type
                </dt>
                <dd className="mt-1 font-bold text-green-950 dark:text-white">
                  {team.national ? "National Team" : "Club"}
                </dd>
              </div>

              <div className="rounded-2xl bg-green-50 p-4 dark:bg-green-900/60">
                <dt className="text-sm font-medium text-green-700 dark:text-green-200">
                  Country
                </dt>
                <dd className="mt-1 font-bold text-green-950 dark:text-white">
                  {team.country}
                </dd>
              </div>
            </dl>
          </article>

          <article className="rounded-3xl border border-green-200 bg-white/95 p-6 shadow-sm dark:border-green-900 dark:bg-green-950/90">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand">
              Stadium details
            </p>

            <h2 className="mb-5 text-2xl font-black text-slate-950 dark:text-white">
              Venue information
            </h2>

            {venue.image && (
              <img
                src={venue.image}
                alt={`${venue.name} stadium`}
                className="mb-5 h-64 w-full rounded-2xl object-cover"
              />
            )}

            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-green-50 p-4 dark:bg-green-900/60">
                <dt className="text-sm font-medium text-green-700 dark:text-green-200">
                  Stadium
                </dt>
                <dd className="mt-1 font-bold text-green-950 dark:text-white">
                  {venue.name || "N/A"}
                </dd>
              </div>

              <div className="rounded-2xl bg-green-50 p-4 dark:bg-green-900/60">
                <dt className="text-sm font-medium text-green-700 dark:text-green-200">
                  City
                </dt>
                <dd className="mt-1 font-bold text-green-950 dark:text-white">
                  {venue.city || "N/A"}
                </dd>
              </div>

              <div className="rounded-2xl bg-green-50 p-4 dark:bg-green-900/60">
                <dt className="text-sm font-medium text-green-700 dark:text-green-200">
                  Capacity
                </dt>
                <dd className="mt-1 font-bold text-green-950 dark:text-white">
                  {venue.capacity ?? "N/A"}
                </dd>
              </div>

              <div className="rounded-2xl bg-green-50 p-4 dark:bg-green-900/60">
                <dt className="text-sm font-medium text-green-700 dark:text-green-200">
                  Surface
                </dt>
                <dd className="mt-1 font-bold text-green-950 dark:text-white">
                  {venue.surface ?? "N/A"}
                </dd>
              </div>
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}

export default TeamDetailsPage;
