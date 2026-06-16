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
      <section>
        <p className="mb-4 text-slate-600 dark:text-slate-300">
          Team details were not found.
        </p>

        <Link
          to="/teams"
          className="inline-flex rounded-lg bg-brand px-5 py-3 font-medium text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Back to teams
        </Link>
      </section>
    );
  }

  const { team, venue } = teamDetails;

  return (
    <section>
      <Link
        to="/teams"
        className="mb-6 inline-flex rounded-lg border border-slate-300 px-4 py-2 font-medium transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-slate-700 dark:hover:bg-slate-800"
      >
        ← Back to teams
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <img
            src={team.logo}
            alt={`${team.name} logo`}
            className="mx-auto mb-6 h-40 w-40 object-contain"
          />

          <h1 className="mb-2 text-3xl font-bold">{team.name}</h1>

          <span className="mb-3 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {team.national ? "National Team" : "Club"}
          </span>

          <p className="text-slate-600 dark:text-slate-300">{team.country}</p>
        </div>

        <div className="space-y-6">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 text-2xl font-semibold">Team information</h2>

            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-slate-500 dark:text-slate-400">
                  Code
                </dt>
                <dd className="font-medium">{team.code ?? "N/A"}</dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500 dark:text-slate-400">
                  Founded
                </dt>
                <dd className="font-medium">{team.founded ?? "N/A"}</dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500 dark:text-slate-400">
                  Type
                </dt>
                <dd className="font-medium">
                  {team.national ? "National Team" : "Club"}
                </dd>
              </div>
            </dl>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 text-2xl font-semibold">Venue information</h2>

            {venue.image && (
              <img
                src={venue.image}
                alt={`${venue.name} stadium`}
                className="mb-5 h-64 w-full rounded-xl object-cover"
              />
            )}

            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-slate-500 dark:text-slate-400">
                  Stadium
                </dt>
                <dd className="font-medium">{venue.name || "N/A"}</dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500 dark:text-slate-400">
                  City
                </dt>
                <dd className="font-medium">{venue.city || "N/A"}</dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500 dark:text-slate-400">
                  Capacity
                </dt>
                <dd className="font-medium">{venue.capacity ?? "N/A"}</dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500 dark:text-slate-400">
                  Surface
                </dt>
                <dd className="font-medium">{venue.surface ?? "N/A"}</dd>
              </div>
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}

export default TeamDetailsPage;
