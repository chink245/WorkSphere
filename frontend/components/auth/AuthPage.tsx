
"use client";

import Link from "next/link";
import { useState } from "react";

type AuthPageProps = {
  mode: "login" | "register";
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function AuthPage({ mode }: AuthPageProps) {
  const isLogin = mode === "login";

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    setLoading(true);
    setError("");
    setSuccess("");

    const formData = new FormData(form);

    const name = formData.get("name")?.toString().trim();
    const organizationName = formData
      .get("organizationName")
      ?.toString()
      .trim();

    const email = formData.get("email")?.toString().trim().toLowerCase();
    const password = formData.get("password")?.toString();

    if (!email || !password) {
      setError("Email and password are required");
      setLoading(false);
      return;
    }

    if (!isLogin && (!name || !organizationName)) {
      setError("Name and organization name are required");
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      setLoading(false);
      return;
    }

    const payload = isLogin
      ? { email, password }
      : { name, organizationName, email, password };

    const endpoint = isLogin ? "login" : "register";

    console.log("Authentication payload:", payload);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      console.log("Backend response:", data);

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Request failed");
      }

      // REGISTRATION SUCCESS
      if (!isLogin) {
        setSuccess("Account created successfully! Please log in.");

        form.reset();

        return;
      }

      // LOGIN SUCCESS
      if (!data.token || !data.user?.role) {
        setError("Invalid login response from server");
        return;
      }

      sessionStorage.setItem("worksphere_token", data.token);

      sessionStorage.setItem(
        "worksphere_user",
        JSON.stringify(data.user)
      );

      document.cookie =
        `worksphere_token=${encodeURIComponent(data.token)}; Path=/; SameSite=Lax`;

      const routes: Record<string, string> = {
        ADMIN: "/admin",
        OWNER: "/owner",
        MANAGER: "/manager",
        MEMBER: "/member",
      };

      const role = data.user.role.toUpperCase();
      const dashboard = routes[role];

      if (!dashboard) {
        setError("Invalid user role");
        return;
      }

      window.location.href = dashboard;

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to server"
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "!bg-white !text-black placeholder:!text-black placeholder:opacity-100 border border-slate-400 w-full rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
      <section className="relative z-10 w-full max-w-md">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-2xl sm:p-9">

          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-black">
              Work<span className="text-blue-600">Sphere</span>
            </Link>

            <Link
              href="/"
              aria-label="Close authentication"
              className="flex h-9 w-9 items-center justify-center rounded-full text-xl text-slate-500 hover:bg-slate-100"
            >
              ×
            </Link>
          </div>

          <div className="mt-9">
            <h1 className="text-3xl font-bold text-slate-900">
              {isLogin ? "Welcome back!" : "Create your account"}
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              {isLogin
                ? "Sign in to continue to your WorkSphere workspace."
                : "Get started with WorkSphere and organize your work."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            {!isLogin && (
              <>
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-black"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    minLength={2}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="organizationName"
                    className="mb-2 block text-sm font-medium text-black"
                  >
                    Organization Name
                  </label>

                  <input
                    id="organizationName"
                    name="organizationName"
                    type="text"
                    placeholder="Enter your organization name"
                    autoComplete="organization"
                    required
                    className={inputClass}
                  />
                </div>
              </>
            )}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-black"
              >
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="name@example.com"
                autoComplete="email"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-black"
              >
                Password
              </label>

              <div className="flex gap-2">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete={
                    isLogin ? "current-password" : "new-password"
                  }
                  required
                  minLength={8}
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="rounded-lg border border-slate-400 px-3 text-sm font-medium text-black hover:bg-slate-100"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {isLogin && (
              <div className="text-right">
                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-blue-600"
                >
                  Forgot password?
                </Link>
              </div>
            )}

            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}

            {success && (
              <p role="status" className="text-sm text-green-700">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {loading
                ? "Please wait..."
                : isLogin
                  ? "Sign In"
                  : "Create Account"}
            </button>
          </form>

          <div className="mt-7 border-t border-slate-200 pt-6 text-center">
            <p className="text-sm text-slate-600">
              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}

              <Link
                href={isLogin ? "/signup" : "/login"}
                className="ml-1 font-semibold text-blue-600 hover:text-blue-700"
              >
                {isLogin ? "Sign Up" : "Login"}
              </Link>
            </p>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-slate-400">
          Secure workspace management with WorkSphere
        </p>
      </section>
    </main>
  );
}
