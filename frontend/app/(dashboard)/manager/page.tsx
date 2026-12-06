
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function ManagerDashboard() {
  return (
    <DashboardLayout title="Project Overview" role="manager">
      <section>
        <h2 className="text-2xl font-bold text-slate-900">
          Project Manager Workspace
        </h2>
        <p className="mt-2 text-slate-500">
          Coordinate projects, assign tasks, and track team progress.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {["My Projects", "Task Management", "Team Progress"].map((item) => (
            <article key={item} className="rounded-xl border bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-slate-800">{item}</h3>
              <p className="mt-2 text-sm text-slate-500">
                View and manage {item.toLowerCase()}.
              </p>
            </article>
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
}
