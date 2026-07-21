# AI Business OS Africa — Decision Log

*An index of accepted architectural decisions. Each ADR is immutable once accepted — changes happen by superseding an ADR, never by editing history. Individual ADR files live in `docs/adr/` in the repository; this table is the index.*

| ADR | Decision | Status | Source |
|---|---|---|---|
| ADR-001 | Monorepo architecture (`apps/` + `packages/`) | Accepted | 09 System Architecture |
| ADR-002 | Next.js + React + Tailwind for frontend | Accepted | 09 System Architecture |
| ADR-003 | NestJS (modular monolith) for backend | Accepted | 09 System Architecture |
| ADR-004 | PostgreSQL + Prisma ORM | Accepted | 10 Database Design |
| ADR-005 | Supabase Auth (JWT-based) for authentication | Accepted | 09 System Architecture, 11 API Documentation |
| ADR-006 | AI orchestration through a dedicated `ai-copilot` workflow layer, behind an internal `AIProvider` interface | Accepted | 12 AI Workflows |
| ADR-007 | Approval-required AI drafts — no autonomous sending in V1 | Accepted | 08 MVP Scope Lock, 12 AI Workflows |
| ADR-008 | Shared PostgreSQL database, `business_id`-scoped tenant isolation (not database-per-tenant) | Accepted | 10 Database Design |
| ADR-009 | WhatsApp Business API as sole V1 channel | Accepted | 06 Competitor Research, 08 MVP Scope Lock |
| ADR-010 | Structured SQL/keyword retrieval for AI context — no vector database in V1 | Accepted | 12 AI Workflows |
| ADR-011 | M-Pesa first, behind a `PaymentProvider` interface; Airtel Money/Tigo Pesa deferred | Accepted | 09 System Architecture |

## Note on ADR-005

An earlier draft of this log assumed custom "JWT + Refresh Token" authentication. That is **not** what the rest of the documentation specifies — `09-System-Architecture.md` and `11-API-Documentation.md` both call for **Supabase Auth**, where Supabase issues and manages the JWT and our API only validates it. ADR-005 reflects the actual specified decision. Moving to a custom-built auth/refresh-token system instead would require a new ADR (ADR-012+) explicitly superseding ADR-005 — not a silent change during implementation.

## Full Reasoning

Full reasoning (alternatives considered, trade-offs, revisit triggers) for each ADR is written out in `docs/adr/` as individual files in the repository. New ADRs from this point forward should be created as individual files there, following the template below, with this index updated in the same PR (per `14-Project-Rules.md` §6, Documentation Requirements).

## Template for New ADRs

```
### ADR-0XX: <short title>

**Status:** Proposed / Accepted / Superseded by ADR-0YY
**Alternatives considered:** ...
**Decision:** ...
**Reasoning:** ...
**Revisit trigger (if applicable):** ...
```

Numbers are never reused, even for rejected or superseded decisions — the log's value is in showing what was considered, not just what was ultimately chosen.
