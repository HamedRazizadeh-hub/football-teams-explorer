import { NavLink } from "react-router-dom";

interface NavigationProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

function Navigation({ isDarkMode, onToggleDarkMode }: NavigationProps) {
  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-score ${
      isActive
        ? "bg-brand text-white shadow-sm"
        : "text-green-950 hover:bg-green-100 dark:text-green-50 dark:hover:bg-green-900/70"
    }`;

  return (
    <header className="sticky top-0 z-10 border-b border-green-200 bg-white/85 backdrop-blur dark:border-green-900 dark:bg-stadium/90">
      <nav className="mx-auto flex w-full max-w-[1500px] flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10 xl:px-12">
        <NavLink
          to="/"
          className="flex items-center gap-2 text-lg font-black tracking-tight text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-score"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white">
            ⚽
          </span>
          Football Teams Explorer
        </NavLink>

        <div className="flex flex-wrap items-center gap-3">
          <NavLink to="/" className={linkClassName}>
            Home
          </NavLink>

          <NavLink to="/teams" className={linkClassName}>
            Teams
          </NavLink>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="rounded-full border border-green-300 bg-white px-4 py-2 text-sm font-semibold text-green-950 transition hover:bg-green-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-score dark:border-green-700 dark:bg-green-950 dark:text-green-50 dark:hover:bg-green-900"
          >
            {isDarkMode ? "Light" : "Dark"}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navigation;
