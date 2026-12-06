
import Link from "next/link";

const features = [
  {
    icon: "01",
    title: "Project Management",
    description:
      "Plan projects, organize milestones and monitor progress from one workspace.",
  },
  {
    icon: "02",
    title: "Team Collaboration",
    description:
      "Bring your team together with organized communication and shared workspaces.",
  },
  {
    icon: "03",
    title: "Task Tracking",
    description:
      "Assign tasks, manage deadlines and keep everyone accountable.",
  },
  {
    icon: "04",
    title: "Analytics & Reports",
    description:
      "Understand project performance and monitor your team's productivity.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            Work<span className="text-blue-600">Sphere</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link href="#features" className="text-sm text-slate-600 hover:text-blue-600">
              Features
            </Link>
            <Link href="#about" className="text-sm text-slate-600 hover:text-blue-600">
              About
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 sm:block"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative bg-slate-950 px-6 py-24 text-white lg:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">
              Your all-in-one workspace
            </div>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Manage Work.
              <br />
              <span className="text-blue-400">
                Build Success.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
              Bring your projects, teams and tasks together.
              WorkSphere helps organizations collaborate,
              stay organized and achieve more.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/signup"
                className="rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700"
              >
                Get Started →
              </Link>

              <Link
                href="/login"
                className="rounded-lg border border-slate-600 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Sign In
              </Link>
            </div>

            <p className="mt-6 text-sm text-slate-500">
              One workspace. Better collaboration. Smarter work.
            </p>
          </div>

          {/* Dashboard Preview */}
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-700 pb-5">
              <div>
                <p className="text-sm text-slate-400">Workspace overview</p>
                <h3 className="mt-1 text-xl font-semibold text-white">
                  Project Dashboard
                </h3>
              </div>
              <div className="rounded-lg bg-blue-500/20 px-3 py-2 text-xs text-blue-300">
                Preview
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {[
                ["Projects", "Manage"],
                ["Team Members", "Collaborate"],
                ["Tasks", "Track"],
                ["Reports", "Analyze"],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-700 bg-slate-800 p-4"
                >
                  <p className="text-sm font-medium text-slate-200">
                    {title}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-slate-700 bg-slate-800 p-5">
              <p className="font-semibold text-white">
                One platform for your team
              </p>
              <div className="mt-5 space-y-4">
                {[80, 60, 90].map((width, index) => (
                  <div key={index}>
                    <div className="mb-2 h-2 overflow-hidden rounded-full bg-slate-700">
                      <div
                        className="h-full rounded-full bg-blue-500"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Illustrative product preview · Not live data
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              What WorkSphere offers
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Everything your team needs to work better
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Powerful tools designed to simplify project management
              and improve team productivity.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-600">
                  {feature.icon}
                </div>

                <h3 className="mt-6 text-lg font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold">
            Work smarter, together.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-500">
            WorkSphere is designed to bring organizations,
            project managers and team members into one
            organized platform, with role-based workspaces
            and centralized project management.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold">
              Work<span className="text-blue-400">Sphere</span>
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Your workspace, organized.
            </p>
          </div>

          <p className="text-sm text-slate-500">
           © 2026 WorkSphere. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
