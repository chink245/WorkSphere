
"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { checkBackend } from "@/lib/api";

export default function MemberDashboard() {
  const [status, setStatus] = useState("Checking...");

  useEffect(() => {
    checkBackend()
      .then(() => setStatus("Connected"))
      .catch(() => setStatus("Not connected"));
  }, []);

  return (
    <DashboardLayout title="My Workspace" role="member">
      <section>
        <h2 className="text-2xl font-bold text-slate-900">
          Team Member Workspace
        </h2>

        <p className="mt-2 text-slate-500">
          View assigned tasks, projects, and team activity.
        </p>

        <p className="mt-4 text-sm">
          Backend status: <strong>{status}</strong>
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {["My Tasks", "Assigned Projects", "Recent Activity"].map((item) => (
            <article key={item} className="rounded-xl border bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-slate-800">{item}</h3>
              <p className="mt-2 text-sm text-slate-500">
                View your {item.toLowerCase()}.
              </p>
            </article>
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
}
