import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";

import ErrorMessage from "../components/ErrorMessage";
import LoadingMessage from "../components/LoadingMessage";
import SearchForm from "../components/SearchForm";
import TeamCard from "../components/TeamCard";
import {
  searchTeamsByCountry,
  searchTeamsByName,
} from "../services/footballApi";
import type { TeamResponseItem } from "../types/football";

const COUNTRY_NAMES = [
  "iran",
  "netherlands",
  "brazil",
  "argentina",
  "germany",
  "france",
  "spain",
  "england",
  "italy",
  "portugal",
  "belgium",
  "turkey",
  "morocco",
  "japan",
  "south korea",
  "united states",
  "usa",
  "mexico",
  "canada",
  "australia",
  "switzerland",
  "uruguay",
  "egypt",
  "saudi arabia",
  "qatar",
  "iraq",
];

function formatSearchTerm(value: string) {
  return value
    .trim()
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

function isCountrySearch(value: string) {
  return COUNTRY_NAMES.includes(value.trim().toLowerCase());
}

function normalizeCountryName(value: string) {
  const normalizedValue = value.trim().toLowerCase();

  if (normalizedValue === "usa") {
    return "United States";
  }

  return formatSearchTerm(value);
}

function TeamsPage() {
  const [teams, setTeams] = useState<TeamResponseItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearchTerm, setSubmittedSearchTerm] = useState("");
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const isSubmittedCountry = isCountrySearch(submittedSearchTerm);

  useEffect(() => {
    if (!submittedSearchTerm) {
      return;
    }

    const controller = new AbortController();

    async function loadTeams() {
      try {
        setIsLoading(true);
        setApiError(null);

        const teamsData = isCountrySearch(submittedSearchTerm)
          ? await searchTeamsByCountry(
              normalizeCountryName(submittedSearchTerm),
              controller.signal,
            )
          : await searchTeamsByName(submittedSearchTerm, controller.signal);

        setTeams(teamsData);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        setApiError("Could not load teams. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    }

    loadTeams();

    return () => {
      controller.abort();
    };
  }, [submittedSearchTerm]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedSearchTerm = searchTerm.trim();

    if (trimmedSearchTerm.length < 3) {
      setFormError("Please enter at least 3 characters.");
      return;
    }

    setFormError("");
    setApiError(null);
    setTeams([]);
    setSubmittedSearchTerm(trimmedSearchTerm);
  }

  const displayedTeams = useMemo(() => {
    const normalizedSearchTerm = submittedSearchTerm.toLowerCase();

    if (!normalizedSearchTerm) {
      return [];
    }

    const teamsToDisplay = isSubmittedCountry
      ? teams.filter(
          (item) =>
            item.team.country.toLowerCase() ===
            normalizeCountryName(submittedSearchTerm).toLowerCase(),
        )
      : teams.filter((item) =>
          item.team.name.toLowerCase().includes(normalizedSearchTerm),
        );

    return [...teamsToDisplay].sort((firstTeam, secondTeam) => {
      if (firstTeam.team.national !== secondTeam.team.national) {
        return firstTeam.team.national ? -1 : 1;
      }

      if (firstTeam.team.country !== secondTeam.team.country) {
        return firstTeam.team.country.localeCompare(secondTeam.team.country);
      }

      return firstTeam.team.name.localeCompare(secondTeam.team.name);
    });
  }, [isSubmittedCountry, submittedSearchTerm, teams]);

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-green-200 bg-white/90 p-6 shadow-sm dark:border-green-900 dark:bg-green-950/80 sm:p-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand">
          Global Team Search
        </p>

        <h1 className="mb-4 text-4xl font-black tracking-tight text-slate-950 dark:text-white">
          Search football teams
        </h1>

        <p className="max-w-3xl text-lg leading-8 text-slate-600 dark:text-green-100">
          Search for football clubs and national teams by team name or country.
          Try names like Ajax, Barcelona, Juventus, Italy, Brazil, Iran,
          Netherlands, Esteghlal, Persepolis, or Manchester.
        </p>
      </div>

      <div className="rounded-3xl border border-green-200 bg-white/90 p-6 shadow-sm dark:border-green-900 dark:bg-green-950/80 sm:p-8">
        <SearchForm
          searchTerm={searchTerm}
          errorMessage={formError}
          onSearchTermChange={setSearchTerm}
          onSubmit={handleSubmit}
        />

        {!submittedSearchTerm && (
          <p className="rounded-2xl border border-green-200 bg-green-50 p-4 text-green-900 dark:border-green-800 dark:bg-green-900/60 dark:text-green-50">
            Type at least 3 characters and search for a football team or
            country.
          </p>
        )}

        {isLoading && <LoadingMessage />}

        {apiError && <ErrorMessage message={apiError} />}

        {!isLoading &&
          !apiError &&
          submittedSearchTerm &&
          displayedTeams.length === 0 && (
            <p className="rounded-2xl border border-green-200 bg-green-50 p-4 text-green-900 dark:border-green-800 dark:bg-green-900/60 dark:text-green-50">
              No relevant teams found for &quot;{submittedSearchTerm}&quot;.
            </p>
          )}

        {!isLoading && !apiError && displayedTeams.length > 0 && (
          <>
            <div className="mb-6 flex flex-col gap-2 rounded-2xl border border-green-200 bg-green-50 p-4 text-green-900 dark:border-green-800 dark:bg-green-900/60 dark:text-green-50 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-semibold">
                Showing {displayedTeams.length} relevant result(s) for &quot;
                {submittedSearchTerm}&quot;.
              </p>

              <p className="text-sm">
                {isSubmittedCountry ? "Country search" : "Team name search"}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {displayedTeams.map((item) => (
                <TeamCard
                  key={item.team.id}
                  team={item.team}
                  venue={item.venue}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default TeamsPage;
