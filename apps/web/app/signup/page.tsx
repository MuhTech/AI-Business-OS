"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/v1";

/**
 * Sprint 1: simple onboarding, per docs/09-System-Architecture.md UI notes and
 * the original "simple onboarding" requirement — one screen, minimal fields.
 * Calls POST /auth/signup directly (docs/11-API-Documentation.md §3.1).
 */
export default function SignupPage(): JSX.Element {
  const router = useRouter();
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [currency, setCurrency] = useState("TZS");
  const [country, setCountry] = useState("TZ");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent): Promise<void> {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ businessName, email, password, currency, country }),
      });

      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.error?.message ?? "Signup failed");
      }

      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-4 py-8">
      <h1 className="mb-1 text-2xl font-semibold">AI Business OS Africa</h1>
      <p className="mb-6 text-sm text-gray-600">One dashboard that runs your business.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          className="rounded-lg border border-gray-300 px-4 py-3 text-base"
          placeholder="Business name"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          required
        />
        <input
          className="rounded-lg border border-gray-300 px-4 py-3 text-base"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="rounded-lg border border-gray-300 px-4 py-3 text-base"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
        />
        <div className="flex gap-3">
          <input
            className="w-1/2 rounded-lg border border-gray-300 px-4 py-3 text-base"
            placeholder="Currency (e.g. TZS)"
            value={currency}
            onChange={(e) => setCurrency(e.target.value.toUpperCase())}
            maxLength={3}
            required
          />
          <input
            className="w-1/2 rounded-lg border border-gray-300 px-4 py-3 text-base"
            placeholder="Country (e.g. TZ)"
            value={country}
            onChange={(e) => setCountry(e.target.value.toUpperCase())}
            maxLength={2}
            required
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-gray-900 px-4 py-3 text-base font-medium text-white disabled:opacity-50"
        >
          {loading ? "Creating your business..." : "Get started"}
        </button>
      </form>
    </main>
  );
}
