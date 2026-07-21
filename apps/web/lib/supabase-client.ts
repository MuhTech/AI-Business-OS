import { createClient } from "@supabase/supabase-js";

/**
 * Client-side Supabase instance for auth (docs/09-System-Architecture.md, ADR-005).
 * Session token is attached to API requests — see lib/api-client.ts.
 */
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
);
