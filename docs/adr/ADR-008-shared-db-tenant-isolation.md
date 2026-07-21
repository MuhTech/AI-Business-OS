### ADR-008: Shared PostgreSQL database, `business_id`-scoped tenant isolation

**Status:** Accepted

**Alternatives considered:** Separate database per business, separate schema per business (Postgres schema-per-tenant)

**Decision:** One PostgreSQL database. Every table includes a `business_id` column; tenant isolation is enforced at the repository layer (`docs/13-Coding-Standards.md` §9, `docs/14-Project-Rules.md` §2), not by physical database/schema separation.

**Reasoning:** Database-per-tenant and schema-per-tenant both add real operational overhead — running migrations across N databases/schemas, connection pool management — that isn't justified at pilot/early scale (tens to low hundreds of businesses). The repository-layer pattern (every query goes through a module's repository, which always filters by `business_id`) gives the isolation guarantee without that overhead, provided the pattern is followed consistently — which is why it's written into both the Coding Standards and Project Rules documents rather than left as an implicit convention.

**Revisit trigger:** A specific enterprise customer or compliance requirement demanding physical data isolation — not expected before Roadmap Phase 6+.
