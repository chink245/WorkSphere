
import DashboardLayout from "@/components/layout/DashboardLayout";

const statistics = [
  {
    label: "Total Organizations",
    value: "—",
    description: "Platform organization records",
    icon: "OR",
    color: "bg-blue-50 text-blue-600",
  },
  {
    label: "Total Users",
    value: "—",
    description: "Registered platform users",
    icon: "US",
    color: "bg-violet-50 text-violet-600",
  },
  {
    label: "Active Projects",
    value: "—",
    description: "Projects across organizations",
    icon: "PR",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Audit Activities",
    value: "—",
    description: "Platform activity records",
    icon: "AL",
    color: "bg-orange-50 text-orange-600",
  },
];

const managementSections = [
  {
    title: "Organization Management",
    description:
      "Create, manage and monitor organizations registered on WorkSphere.",
    icon: "OR",
    color: "bg-blue-50 text-blue-600",
    action: "Manage organizations",
  },
  {
    title: "User Management",
    description:
      "View user accounts and manage platform-level access and permissions.",
    icon: "US",
    color: "bg-violet-50 text-violet-600",
    action: "Manage users",
  },
  {
    title: "Platform Audit Logs",
    description:
      "Review platform events and maintain visibility into administrative activities.",
    icon: "AL",
    color: "bg-orange-50 text-orange-600",
    action: "View audit logs",
  },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout title="Platform Overview" role="admin">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Welcome Section */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-blue-600">
              PLATFORM ADMINISTRATION
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Welcome to WorkSphere
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage your platform, organizations and users from one place.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
            <p className="text-xs text-slate-500">Workspace</p>
            <p className="mt-1 font-semibold text-slate-800">
              Platform Administration
            </p>
          </div>
        </section>

        {/* Statistics */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Platform Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Key platform metrics
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {statistics.map((stat) => (
              <article
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg text-xs font-bold ${stat.color}`}
                  >
                    {stat.icon}
                  </div>
                </div>

                <h3 className="mt-4 text-3xl font-bold text-slate-900">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-slate-500">
                  {stat.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Management Sections */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Platform Management
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Access and manage different areas of your platform.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {managementSections.map((item) => (
              <article
                key={item.title}
                className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200 hover:shadow-lg"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold ${item.color}`}
                >
                  {item.icon}
                </div>

                <h3 className="mt-5 text-base font-semibold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-sm font-semibold text-blue-600">
                    {item.action}
                  </span>
                  <span className="text-lg text-blue-600 transition group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Activity Section */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Platform Activity
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Monitor recent administrative activities.
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-500">
              ↗
            </div>
            <h3 className="mt-4 font-medium text-slate-800">
              No activity records yet
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Platform activity will appear here once connected to the backend.
            </p>
          </div>
        </section>

      </div>
    </DashboardLayout>
  );
}
