"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { setToken } from "@/lib/auth";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.register({ name, email, password });
      const { access_token } = await api.login(email, password);
      setToken(access_token);
      router.push(searchParams.get("next") || "/");
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-sm mx-auto py-16">
      <h1 className="font-serif text-2xl mb-8">Create account</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs tracking-wide2 text-muted block mb-1.5">NAME</label>
          <input
            type="text"
            required
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs tracking-wide2 text-muted block mb-1.5">EMAIL</label>
          <input
            type="email"
            required
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs tracking-wide2 text-muted block mb-1.5">PASSWORD</label>
          <input
            type="password"
            required
            minLength={8}
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="text-sm text-red-700">{error}</p>}

        <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-40">
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="text-sm text-muted mt-6">
        Already have an account?{" "}
        <Link href={`/login${searchParams.get("next") ? `?next=${searchParams.get("next")}` : ""}`} className="text-ink underline">
          Log in
        </Link>
      </p>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<p className="py-16 text-sm text-muted text-center">Loading...</p>}>
      <RegisterForm />
    </Suspense>
  );
}
