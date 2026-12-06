
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  Settings,
  Building2,
  ClipboardList,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

type UserRole = "admin" | "owner" | "manager" | "member";

interface SidebarProps {
  role: UserRole;
}

const navigationByRole = {
  admin: [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Organizations", href: "/admin/organizations", icon: Building2 },
    { name: "Users", href: "/admin/users", icon: Users },
    { name: "Audit Logs", href: "/admin/audit-logs", icon: ShieldCheck },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ],
  owner: [
    { name: "Overview", href: "/owner", icon: LayoutDashboard },
    { name: "Projects", href: "/owner/projects", icon: FolderKanban },
    { name: "My Tasks", href: "/owner/tasks", icon: CheckSquare },
    { name: "Team", href: "/owner/team", icon: Users },
    { name: "Activity", href: "/owner/activity", icon: ClipboardList },
    { name: "Settings", href: "/owner/settings", icon: Settings },
  ],
  manager: [
    { name: "Overview", href: "/manager", icon: LayoutDashboard },
    { name: "Projects", href: "/manager/projects", icon: FolderKanban },
    { name: "Tasks", href: "/manager/tasks", icon: CheckSquare },
    { name: "Team", href: "/manager/team", icon: Users },
    { name: "Activity", href: "/manager/activity", icon: ClipboardList },
  ],
  member: [
    { name: "Overview", href: "/member", icon: LayoutDashboard },
    { name: "My Tasks", href: "/member/tasks", icon: CheckSquare },
    { name: "Projects", href: "/member/projects", icon: FolderKanban },
    { name: "Activity", href: "/member/activity", icon: ClipboardList },
  ],
};

const roleNames: Record<UserRole, string> = {
  admin: "Platform Admin",
  owner: "Organization Owner",
  manager: "Project Manager",
  member: "Team Member",
};

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const navigation = navigationByRole[role];

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-slate-800 bg-[#111827] text-white md:sticky md:top-0 md:h-screen md:w-64 md:border-b-0 md:border-r">

      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-white/10 px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
          <Building2 size={22} className="text-white" />
        </div>

        <span className="text-xl font-bold tracking-tight">
          Work<span className="text-blue-400">Sphere</span>
        </span>
      </div>

      {/* Role */}
      <div className="px-5 pb-4 pt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>
        <p className="mt-2 text-sm font-medium text-slate-300">
          {roleNames[role]}
        </p>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Main navigation"
        className="flex flex-1 flex-row gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:overflow-x-visible md:overflow-y-auto"
      >
        {navigation.map((item) => {
          const Icon = item.icon;

          const active =
            pathname === item.href ||
            (item.href !== `/${role}` &&
              pathname.startsWith(`${item.href}/`));

          return (
            <Link
              key={item.name}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`group flex shrink-0 items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all duration-200 ${
                active
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
                  : "text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={19} className="shrink-0" />

              <span>{item.name}</span>

              {active && (
                <ChevronRight
                  size={16}
                  className="ml-auto hidden md:block"
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="hidden border-t border-white/10 p-5 md:block">
        <p className="text-xs font-medium text-slate-400">
          WorkSphere
        </p>
        <p className="mt-1 text-xs text-slate-600">
          Enterprise Workspace · v1.0
        </p>
      </div>
    </aside>
  );
}
