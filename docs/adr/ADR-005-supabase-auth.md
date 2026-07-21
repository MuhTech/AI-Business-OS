### ADR-005: Supabase Auth (JWT-based) for authentication

**Status:** Accepted

**Alternatives considered:** Custom-built JWT + refresh-token authentication, Auth0/Clerk (third-party auth-as-a-service), Firebase Auth

**Decision:** Supabase Auth. Supabase issues and manages the JWT (including refresh); the API validates incoming tokens via `SupabaseAuthGuard` and resolves `businessId` from the local `users` table (see `apps/api/src/common/guards/supabase-auth.guard.ts`).

**Reasoning:** Supabase was already specified for auth and storage in `docs/09-System-Architecture.md` and `docs/11-API-Documentation.md` — using it for both keeps the number of third-party integrations low for a solo/small team. A custom-built JWT + refresh-token system would mean owning token rotation, revocation, and password-reset flows ourselves, which is meaningful undifferentiated engineering effort with no product benefit at this stage. Auth0/Clerk/Firebase were not pursued since they'd be an additional vendor beyond Supabase without adding capability we need for V1 (single owner role, no SSO, no complex permission model).

**Note:** An earlier informal decision-log draft listed "JWT + Refresh Token" as if it were a distinct custom-built system — this was a drafting inconsistency, not an actual decision to move away from Supabase Auth. This ADR is the authoritative record. See `docs/15-Decision-Log.md` "Note on ADR-005" for the full context.

**Revisit trigger:** Multi-user roles/permissions beyond single Owner (Phase 2+, per `docs/07-Product-Roadmap.md`) may need more sophisticated role/permission handling than Supabase Auth provides out of the box — evaluate then, informed by real V1 usage, rather than building it speculatively now.
