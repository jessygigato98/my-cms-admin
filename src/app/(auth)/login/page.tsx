'use client';
import { FcGoogle } from "react-icons/fc";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "../../../lib/auth0";

export default function Login() {
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const result = await authService.login(
            username,
            password
        );
        authService.setToken(result.access_token);
        if (result.id_token) {
            localStorage.setItem(
                "id_token",
                result.id_token
            );
        }

        router.push("/dashboard");
        } catch (err) {
            setError(
                err instanceof Error
                ? err.message
                : "Invalid credentials"
            );
        } finally {
            setLoading(false);
        }
    };
  return (
    <div className="flex h-screen items-center justify-center px-4">
      <div className="w-full max-w-[380px]">
        <div className="bg-neutral-900 border border-neutral-700 rounded-xl shadow-xl">
          {/* Header */}
          <div className=" border-neutral-700 py-4">
            <div className="flex items-center justify-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-slate-300 to-slate-900" >
                    <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-white">
                        C
                    </div>
                </div>
                <span className="text-slate-200 font-semibold">
                CMS Admin
                </span>
            </div>
          </div>

          <div className="p-4">
            <h2 className="text-center text-slate-300 text-sm font-semibold mb-4">
              Log in into your account
            </h2>
            {error && (
                <div className="mb-4 rounded-md border border-red-700 bg-red-950 p-3 text-sm text-red-300">
                    {error}
                </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-2">
              <div>
                <label className="block text-slate-300 text-sm mb-2">
                  User
                </label>
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={loading}
                  className="w-full rounded-lg bg-neutral-900 border border-slate-700 px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-slate-300 text-sm mb-2">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="w-full rounded-lg bg-neutral-900 border border-slate-700 px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-slate-800 hover:bg-indigo-500 text-white py-2 rounded-md font-medium transition"
              >
                {loading ? "Logging in..." : "Log in"}
              </button>
            </form>

            <p className="text-center text-slate-400 text-sm mt-4">
              Forgot your password?
            </p>

            <div className="mt-3 text-center text-sm text-slate-400">
                Don't have an account?{" "}
                <Link
                    href="/signup"
                    className="text-indigo-400 hover:text-indigo-300"
                >
                    Sign up
                </Link>
            </div>

            {/* Divider */}
            <div className="flex items-center my-4">
              <div className="flex-1 border-t border-slate-700"></div>
              <span className="px-3 text-slate-500 text-xs uppercase">
                or
              </span>
              <div className="flex-1 border-t border-slate-700"></div>
            </div>

             {/* Google Login */}
            <button
              className="w-full flex items-center justify-center gap-3 rounded-lg border border-indigo-700 bg-[#1a2147] hover:bg-[#212b5f] text-white py-3 transition"
            >
              <FcGoogle size={22} />
              Continue with Google
            </button>
          </div>
          {/* Footer */}
          <div className="mt-2 border-t border-neutral-800 py-3 text-center text-xs text-slate-600">
            © 2026 NTSprint. All rights reserved.
          </div>
        </div>

        
      </div>
    </div>
  );
}