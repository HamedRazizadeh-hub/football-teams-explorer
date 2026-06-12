import { NavLink } from "react-router-dom";

interface NavigationProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

function Navigation({ isDarkMode, onToggleDarkMode }: NavigationProps) {
  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:hover:bg-slate-800 ${
      isActive ? "bg-brand text-white" : "text-slate-700 dark:text-slate-200"
    }`;

  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <NavLink
          to="/"
          className="text-lg font-bold text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Football Teams Explorer
        </NavLink>

        <div className="flex items-center gap-3">
          <NavLink to="/" className={linkClassName}>
            Home
          </NavLink>

          <NavLink to="/teams" className={linkClassName}>
            Teams
          </NavLink>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-slate-700 dark:hover:bg-slate-800"
          >
            {isDarkMode ? "Light" : "Dark"}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navigation;
