function SearchForm() {
  return (
    <form className="mb-6">
      <label
        htmlFor="team-search"
        className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
      >
        Search teams
      </label>

      <div className="flex gap-2">
        <input
          id="team-search"
          type="text"
          placeholder="Type a team name..."
          className="w-full rounded-lg border border-slate-300 px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-slate-700 dark:bg-slate-900"
        />

        <button
          type="submit"
          className="rounded-lg bg-brand px-4 py-2 font-medium text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Search
        </button>
      </div>
    </form>
  );
}

export default SearchForm;
