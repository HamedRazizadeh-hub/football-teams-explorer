import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";

interface LayoutProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

function Layout({ isDarkMode, onToggleDarkMode }: LayoutProps) {
  return (
    <>
      <Navigation isDarkMode={isDarkMode} onToggleDarkMode={onToggleDarkMode} />

      <main className="mx-auto min-h-[calc(100vh-153px)] w-full max-w-[1500px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 xl:px-12">
        <Outlet />
      </main>

      <footer className="border-t border-green-200 bg-white/80 backdrop-blur dark:border-green-900 dark:bg-stadium/80">
        <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-2 px-4 py-5 text-sm text-green-900 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10 xl:px-12 dark:text-green-100">
          <p className="font-medium">
            Built in 2026 · HackYourFuture Frontend Week 7 Project
          </p>

          <p className="text-green-700 dark:text-green-300">
            Football Teams Explorer · React + TypeScript + API-Football
          </p>
        </div>
      </footer>
    </>
  );
}

export default Layout;
