
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type AuthPageProps = {
  mode: "login" | "register";
};

type ApiResponse = {
  success?: boolean;
  message?: string;
  token?: string;
  user?: {
    role?: string;
  };
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function AuthPage({ mode: initialMode }: AuthPageProps) {
  const router = useRouter();

  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (mode === "register") {
      if (!name.trim()) {
        setError("Full name is required");
        return;
      }

      if (!organizationName.trim()) {
        setError("Organization name is required");
        return;
      }
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      const endpoint =
        mode === "login"
          ? "/api/auth/login"
          : "/api/auth/register";

      const payload =
        mode === "login"
          ? {
              email: email.trim().toLowerCase(),
              password,
            }
          : {
              name: name.trim(),
              organizationName: organizationName.trim(),
              email: email.trim().toLowerCase(),
              password,
            };

       console.log("API URL:", `${API_URL}${endpoint}`);
console.log("Signup mode:", mode);
console.log("Sending payload:", payload);
     

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      

      const data: ApiResponse = await response.json();

      // const data = await response.json();

console.log("Backend response:", data);

      if (!response.ok || !data.success) {
        setError(data.message || "Something went wrong");
        return;
      }

      // REGISTRATION SUCCESS
      if (mode === "register") {
        setSuccess("Registration successful! Please login.");

        setName("");
        setOrganizationName("");
        setPassword("");

        setMode("login");
        return;
      }

      // LOGIN SUCCESS
      if (!data.token || !data.user?.role) {
        setError("Invalid login response from server");
        return;
      }

      sessionStorage.setItem("worksphere_token", data.token);

      document.cookie =
        `worksphere_token=${encodeURIComponent(data.token)}; Path=/; SameSite=Lax`;

      const roleRoutes: Record<string, string> = {
        ADMIN: "/admin",
        OWNER: "/owner",
        MANAGER: "/manager",
        MEMBER: "/member",
      };

      const role = data.user.role.toUpperCase();
      const dashboard = roleRoutes[role];

      if (!dashboard) {
        setError("Invalid user role");
        return;
      }

      router.push(dashboard);
      router.refresh();

    } catch (err) {
      console.error("Authentication error:", err);
      setError("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">

        <h1 className="mb-2 text-center text-3xl font-bold text-gray-900">
          WorkSphere
        </h1>

        <p className="mb-6 text-center text-gray-500">
          {mode === "login"
            ? "Login to your account"
            : "Create your organization account"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          {mode === "register" && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500"
              />

              <input
                type="text"
                placeholder="Organization Name"
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500"
              />
            </>
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500"
          />

          <input
            type="password"
            placeholder="Password (minimum 8 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500"
          />

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {success && (
            <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Login"
                : "Create Account"}
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}

          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
              setSuccess("");
            }}
            className="font-semibold text-blue-600 hover:underline"
          >
            {mode === "login" ? "Sign up" : "Login"}
          </button>
        </p>

      </div>
    </div>
  );
}
