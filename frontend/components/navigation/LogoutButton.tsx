"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  function handleLogout() {
    sessionStorage.removeItem("worksphere_token");
    sessionStorage.removeItem("worksphere_user");

    document.cookie =
      "worksphere_token=; Path=/; Max-Age=0; SameSite=Lax";

    router.replace("/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="rounded-lg px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
    >
      Logout
    </button>
  );
}