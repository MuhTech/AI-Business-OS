"use client";

import { useEffect, useState } from "react";
import type { Business } from "@aibos/types";
import { api } from "@/lib/api-client";

/**
 * Dashboard shell for Sprint 1 — shows the business profile and placeholder
 * cards for modules landing in later sprints. Intentionally minimal per
 * docs/08-MVP-Scope-Lock.md — no inventory/orders/AI-copilot UI yet.
 */
export default function DashboardPage(): JSX.Element {
  const [business, setBusiness] = useState<Business | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getBusiness()
      .then(setBusiness)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load"));
  }, []);

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <header className="mb-8">
        <h1 className="text-xl font-semibold">
          {business ? business.name : "Your business"}
        </h1>
        <p className="text-sm text-gray-600">
          {business ? `${business.subscriptionTier.toUpperCase()} plan` : "Loading..."}
        </p>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </header>

      <section className="grid grid-cols-2 gap-4">
        <PlaceholderCard title="WhatsApp Copilot" sprint="Sprint 4" />
        <PlaceholderCard title="Inventory" sprint="Sprint 2" />
        <PlaceholderCard title="Orders" sprint="Sprint 2" />
        <PlaceholderCard title="Invoices & Payments" sprint="Sprint 3" />
      </section>
    </main>
  );
}

function PlaceholderCard({ title, sprint }: { title: string; sprint: string }): JSX.Element {
  return (
    <div className="rounded-xl border border-dashed border-gray-300 p-4 text-center">
      <p className="font-medium">{title}</p>
      <p className="mt-1 text-xs text-gray-500">Coming in {sprint}</p>
    </div>
  );
}
