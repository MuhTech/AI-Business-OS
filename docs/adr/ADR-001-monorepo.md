### ADR-001: Monorepo architecture (`apps/` + `packages/`)

**Status:** Accepted

**Alternatives considered:**
- Separate repositories for `web` and `api`
- Single repository, no workspace tooling (flat structure)

**Decision:** A single monorepo with pnpm workspaces, split into `apps/` (deployable applications) and `packages/` (shared code: `db`, `types`, `ui`, `config`).

**Reasoning:** `web` and `api` share types (`packages/types`) and need to stay in sync as the API evolves — separate repos would require publishing/versioning a package for every change, which is unnecessary overhead at this stage with one team. A flat structure without workspace boundaries would blur the line between shared and app-specific code as the project grows. The monorepo gives atomic commits across frontend/backend/schema changes and a single CI pipeline, at the cost of a slightly heavier initial setup.

**Revisit trigger:** If separate teams end up owning `web` and `api` with very different release cadences, or if either app needs to be open-sourced/spun out independently.
