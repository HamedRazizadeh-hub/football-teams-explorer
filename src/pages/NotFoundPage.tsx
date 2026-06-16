import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="text-center">
      <h1 className="mb-4 text-4xl font-bold">404</h1>

      <p className="mb-6 text-slate-600 dark:text-slate-300">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="inline-flex rounded-lg bg-brand px-5 py-3 font-medium text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        Go back home
      </Link>
    </section>
  );
}

export default NotFoundPage;
