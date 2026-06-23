"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { setToken } from "@/lib/auth";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { access_token } = await api.login(email, password);
      setToken(access_token);
      router.push(searchParams.get("next") || "/");
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-sm mx-auto py-16">
      <h1 className="font-display text-4xl mb-8">LOG IN</h1>
      {searchParams.get("next") ? (
        <p className="text-sm text-muted mb-6">Log in to continue where you left off.</p>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs tracking-wide2 text-muted block mb-1.5">EMAIL</label>
          <input
            type="email"
            required
            className="input bg-paper"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs tracking-wide2 text-muted block mb-1.5">PASSWORD</label>
          <input
            type="password"
            required
            className="input bg-paper"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="text-sm text-red-700">{error}</p>}

        <button type="submit" disabled={loading} className="btn bg-ink text-paper w-full disabled:opacity-40">
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>

      <p className="text-sm text-muted mt-6">
        No account?{" "}
        <Link href={`/register${searchParams.get("next") ? `?next=${searchParams.get("next")}` : ""}`} className="text-ink underline">
          Create one
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<p className="py-16 text-sm text-muted text-center">Loading...</p>}>
      <LoginForm />
    </Suspense>
  );
}
