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

      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
