
import Sidebar from "@/components/navigation/Sidebar";
import LogoutButton from "@/components/navigation/LogoutButton";

type UserRole = "admin" | "owner" | "manager" | "member";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  role: UserRole;
}

export default function DashboardLayout({
  children,
  title,
  role,
}: DashboardLayoutProps) {
  const roleLabels: Record<UserRole, string> = {
    admin: "Platform Administrator",
    owner: "Organization Owner",
    manager: "Project Manager",
    member: "Team Member",
  };

  return (
   <div className="flex min-h-screen flex-col bg-slate-50 md:flex-row">
      <Sidebar role={role} />

      <div className="flex min-w-0 flex-1 flex-col">
        
<header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
  <div>
    <h1 className="text-lg font-semibold text-slate-900">
      {title}
    </h1>

    <p className="text-xs text-slate-500">
      {roleLabels[role]}
    </p>
  </div>

  <div className="flex items-center gap-4">
    <LogoutButton />

    <div
      className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700"
      role="img"
      aria-label="WorkSphere user profile placeholder"
    >
      WS
    </div>
  </div>
</header>
       <main className="flex-1 p-4 sm:p-6">
  {children}
</main>
      </div>
    </div>
  );
}
