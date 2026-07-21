### ADR-004: PostgreSQL + Prisma ORM

**Status:** Accepted

**Alternatives considered:** MongoDB, MySQL, raw SQL / query builder (e.g. Knex) instead of an ORM

**Decision:** PostgreSQL as the database, Prisma as the ORM/schema-migration tool.

**Reasoning:** PostgreSQL's relational integrity and reporting strength fit the fundamentally relational business data (orders reference real products and stock, payments reference real orders) better than MongoDB's document flexibility, which isn't a real advantage here since the schema is well-understood upfront (see full reasoning originally captured for this decision in `docs/10-Database-Design.md`). Prisma was chosen over a raw query builder for type-safety end-to-end (Prisma Client types flow into `packages/types` and both apps) and for its migration workflow, which matters given the schema will evolve across MVP sprints — the type-safety trade-off (Prisma's abstraction over raw SQL) is worth it at this project's complexity level.

**Revisit trigger:** If a specific query pattern proves too slow or awkward through Prisma (e.g. complex analytics aggregations in Sprint 3), consider raw SQL for that specific query via Prisma's `$queryRaw`, not a wholesale ORM change.
