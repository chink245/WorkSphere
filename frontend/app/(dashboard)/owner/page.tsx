
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function OwnerDashboard() {
  return (
    <DashboardLayout title="Overview" role="owner">
      <section>
        <h2 className="text-2xl font-bold text-slate-900">
          Welcome to WorkSphere
        </h2>

        <p className="mt-2 text-slate-500">
          Manage your organization, projects, and team from one place.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total Projects", value: "0" },
            { label: "Active Tasks", value: "0" },
            { label: "Team Members", value: "0" },
            { label: "Completed Tasks", value: "0" },
          ].map((item) => (
            <article
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="mt-3 text-3xl font-bold text-slate-900">
                {item.value}
              </p>
            </article>
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
}