
import { NextRequest, NextResponse } from "next/server";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const roleRoutes: Record<string, string> = {
  ADMIN: "/admin",
  OWNER: "/owner",
  MANAGER: "/manager",
  MEMBER: "/member",
};

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("worksphere_token")?.value;
  const pathname = request.nextUrl.pathname;

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    const response = await fetch(`${API_URL}/api/users/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      const redirect = NextResponse.redirect(
        new URL("/login", request.url)
      );
      redirect.cookies.delete("worksphere_token");
      return redirect;
    }

    const data = await response.json();
    const allowedRoute = roleRoutes[data.user?.role];

    if (!allowedRoute) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    if (!pathname.startsWith(allowedRoute)) {
      return NextResponse.redirect(
        new URL(allowedRoute, request.url)
      );
    }

    return NextResponse.next();
  } catch {
    return NextResponse.json(
      { success: false, message: "Authentication service unavailable" },
      { status: 503 }
    );
  }
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/owner/:path*",
    "/manager/:path*",
    "/member/:path*",
  ],
};