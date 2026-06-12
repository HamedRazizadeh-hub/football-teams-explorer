import { useParams } from "react-router-dom";

function TeamDetailsPage() {
  const { id } = useParams();

  return (
    <section>
      <h1 className="mb-4 text-3xl font-bold">Team details</h1>

      <p className="text-slate-600 dark:text-slate-300">
        The selected team id is: {id}
      </p>
    </section>
  );
}

export default TeamDetailsPage;
