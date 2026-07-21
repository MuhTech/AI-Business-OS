import type { ApiErrorBody, Business } from "@aibos/types";
import { supabase } from "./supabase-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/v1";

/**
 * Thin typed wrapper over the API — attaches the Supabase session token
 * per request, per docs/11-API-Documentation.md §1.
 */
async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(session ? { Authorization: `Bearer ${session.access_token}` } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const body = (await response.json()) as ApiErrorBody;
    throw new Error(body.error?.message ?? "Request failed");
  }

  return response.json() as Promise<T>;
}

export const api = {
  getBusiness: (): Promise<Business> => apiFetch<Business>("/business/me"),
};
