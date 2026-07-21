# AI Business OS Africa — Coding Standards (Version 1)

*Applies to all code — human-written or AI-assisted. Goal: consistency across sessions and contributors, not personal style preference.*

## 1. Folder Structure

```
apps/
├── web/                     # Next.js dashboard (React + Tailwind)
│   ├── app/                 # App Router pages
│   ├── components/          # Shared UI components
│   ├── lib/                 # API client, helpers
│   └── styles/
└── api/                     # NestJS backend
    ├── auth/
    ├── business/
    ├── inventory/
    ├── customers/
    ├── orders/
    ├── invoices/
    ├── payments/
    ├── ai-copilot/
    │   └── prompts/         # Versioned prompt files, per AI Workflows doc
    ├── analytics/
    ├── audit-log/
    ├── notifications/
    └── common/               # Guards, interceptors, shared DTOs, pipes

packages/
├── db/                      # Prisma schema, migrations
└── types/                   # Shared TypeScript types between web and api
```

Each NestJS module: `*.controller.ts`, `*.service.ts`, `*.module.ts`, `dto/`, `*.repository.ts` (Prisma access isolated here, not scattered through services).

## 2. Naming Conventions

- Files: `kebab-case.ts` (e.g., `stock-adjustment.service.ts`)
- Classes/Interfaces: `PascalCase`
- Variables/functions: `camelCase`
- Database tables/columns: `snake_case` (per `10-Database-Design.md`)
- Enums: `PascalCase` type, `UPPER_SNAKE_CASE` or descriptive string values matching the DB enum
- Booleans: prefixed `is`/`has`/`can` (e.g., `isLowStock`, `hasPendingDraft`)
- No abbreviations that aren't obvious (`qty` acceptable, `bzns` is not)

## 3. TypeScript Rules

- `strict: true` in `tsconfig.json` — no exceptions.
- No `any` — use `unknown` and narrow, or define a proper type/DTO. If truly unavoidable, requires an inline comment explaining why and a linked follow-up ticket.
- All API request/response shapes defined as DTOs with `class-validator` decorators (NestJS convention) — never accept untyped `req.body`.
- Shared types (e.g., `Order`, `Product`) live in `packages/types` and are imported by both `web` and `api` — no duplicate type definitions drifting out of sync.

## 4. Error Handling

- Use NestJS exception filters — throw typed exceptions (`BadRequestException`, `NotFoundException`, etc.), never return raw error objects from controllers.
- Every external call (LLM API, WhatsApp API, M-Pesa API) wrapped in try/catch with a specific fallback behavior defined — "what happens if this fails" is part of the code review checklist (§8), not an afterthought.
- Never swallow errors silently — log with context (`business_id`, relevant entity id) even in a caught/handled error path.
- User-facing errors (dashboard) are actionable, not raw stack traces or generic "something went wrong" — especially for payment and AI-approval flows, where trust is on the line.

## 5. Logging

- Structured logging (JSON), not `console.log` in production paths.
- Every log line includes `business_id` where applicable — critical for multi-tenant debugging.
- Log levels: `error` (needs attention), `warn` (degraded but handled), `info` (key business events: order created, payment confirmed, AI draft approved), `debug` (dev only).
- Never log full customer phone numbers or payment details in plaintext at `info` level or above — mask/truncate (ties to Project Rules security constraints).

## 6. Testing Requirements

- Unit tests required for: all service-layer business logic (stock deduction, invoice total calculation, AI quota enforcement, payment status transitions).
- Integration tests required for: each module's REST endpoints (happy path + at least one failure path) and both webhook handlers (WhatsApp, M-Pesa) — including idempotency (same webhook delivered twice should not double-process).
- AI Copilot: no requirement to test actual LLM output quality via unit tests (non-deterministic), but the surrounding logic (context assembly, quota check, confidence-threshold flagging, audit logging) must be fully tested with mocked LLM responses.
- Minimum coverage target: 70% for `api/`, enforced in CI — not a vanity number, a floor.

## 7. Git Workflow

- Branches: `feature/<short-description>`, `fix/<short-description>`, `chore/<short-description>`.
- Commit messages: imperative mood, scoped where useful (`inventory: add low-stock threshold field`).
- No direct commits to `main` — all changes via PR, even solo-founder-and-AI development. This is what makes the Decision Log and code review checklist actually mean something over time.
- Squash-merge to keep `main` history readable.

## 8. Pull Request Checklist

Every PR description must answer:
- [ ] What does this change and why? (link to relevant doc: roadmap item, ADR, etc.)
- [ ] Does this touch the `ai-copilot` module? If so, confirm no autonomous-send path was introduced.
- [ ] Are new/changed endpoints reflected in `11-API-Documentation.md`?
- [ ] Are schema changes reflected in `10-Database-Design.md` and captured as an ADR if the reasoning isn't obvious (see `14-Decision-Log.md`)?
- [ ] Tests added/updated per §6?
- [ ] Any new external call wrapped with defined failure behavior per §4?
- [ ] Any new logging follows §5 (no sensitive data at info+)?

## 9. Security Checklist

- [ ] All new endpoints behind auth guard by default (opt-out, not opt-in, for public routes)
- [ ] All queries scoped by `business_id` — no cross-tenant data leakage possible even via a bug (prefer a repository-layer pattern that enforces this automatically over relying on every handler remembering to filter)
- [ ] Secrets only via environment variables/secret manager, never committed
- [ ] Webhook signature verification present on every webhook endpoint
- [ ] No card or mobile-money credentials stored (only provider references, per Database Design §4)
- [ ] Rate limiting applied per `11-API-Documentation.md` §4

## 10. Next Document

`14-Project-Rules.md` — the non-negotiable constraints that apply above and beyond these standards, including for any AI assistant contributing code.
