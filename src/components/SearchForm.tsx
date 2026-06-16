import type { FormEvent } from "react";

interface SearchFormProps {
  searchTerm: string;
  errorMessage: string;
  onSearchTermChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

function SearchForm({
  searchTerm,
  errorMessage,
  onSearchTermChange,
  onSubmit,
}: SearchFormProps) {
  return (
    <form onSubmit={onSubmit} className="mb-6">
      <label
        htmlFor="team-search"
        className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
      >
        Search teams
      </label>

      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="team-search"
          type="text"
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
          placeholder="Search globally, e.g. Ajax, Iran, Brazil"
          className="w-full rounded-full border border-green-300 bg-white px-5 py-3 text-green-950 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-score dark:border-green-800 dark:bg-green-950 dark:text-green-50"
        />

        <button
          type="submit"
          className="rounded-full bg-brand px-6 py-3 font-bold text-white shadow-sm transition hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-score"
        >
          Search
        </button>
      </div>

      {errorMessage && (
        <p className="mt-2 text-sm text-red-600 dark:text-red-300">
          {errorMessage}
        </p>
      )}
    </form>
  );
}

export default SearchForm;
