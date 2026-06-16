import { Link } from "react-router-dom";
import type { Team, Venue } from "../types/football";

interface TeamCardProps {
  team: Team;
  venue: Venue;
}

function TeamCard({ team, venue }: TeamCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-green-200 bg-white/95 p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand hover:shadow-lg dark:border-green-900 dark:bg-green-950/90">
      {" "}
      <div className="mb-4 flex h-28 items-center justify-center">
        <img
          src={team.logo}
          alt={`${team.name} logo`}
          className="max-h-24 max-w-24 object-contain"
        />
      </div>
      <h2 className="mb-2 text-xl font-semibold">{team.name}</h2>
      <span className="mb-3 inline-flex w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800 dark:bg-green-900 dark:text-green-100">
        {" "}
        {team.national ? "National Team" : "Club"}
      </span>
      <div className="mb-4 flex-1 space-y-1">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Country: {team.country}
        </p>

        <p className="text-sm text-slate-600 dark:text-slate-300">
          Stadium: {venue.name || "N/A"}
        </p>
      </div>
      <Link
        to={`/teams/${team.id}`}
        className="mt-auto inline-flex w-fit rounded-full bg-brand px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-score"
      >
        View details
      </Link>
    </article>
  );
}

export default TeamCard;
