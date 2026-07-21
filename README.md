# AI Business OS Africa — Monorepo

Implementation of the platform specified in `/docs` (Vision through Decision Log, 15 documents — treat them as the source of truth for scope, schema, and rules; see `docs/14-Project-Rules.md` before making architectural changes).

## Structure

```
apps/
├── web/          # Next.js dashboard (React + Tailwind)
└── api/          # NestJS backend (modular monolith, see docs/09-System-Architecture.md)

packages/
├── db/           # Prisma schema + migrations (see docs/10-Database-Design.md)
├── types/        # Shared TypeScript types between web and api
├── ui/           # Shared UI components (optional, grows as needed)
└── config/       # Shared ESLint, TSConfig, Prettier config

docs/
├── 01-Vision.md ... 15-Decision-Log.md    # Frozen planning documents
└── adr/                                    # Individual Architecture Decision Records
```

## Prerequisites

- Node.js 20+
- pnpm 9+
- PostgreSQL (local via Docker, or a Supabase project for auth/storage)

## Setup

```bash
pnpm install
cp apps/api/.env.example apps/api/.env       # fill in DATABASE_URL, SUPABASE_*, WHATSAPP_*, MPESA_*, AI provider keys
cp apps/web/.env.example apps/web/.env.local # fill in NEXT_PUBLIC_SUPABASE_*, NEXT_PUBLIC_API_URL
pnpm prisma:generate
pnpm prisma:migrate
```

## Running locally

```bash
pnpm dev:api    # NestJS on http://localhost:4000
pnpm dev:web    # Next.js on http://localhost:3000
```

## Before contributing

Read, in order:
1. `docs/08-MVP-Scope-Lock.md` — what's actually in scope right now
2. `docs/13-Coding-Standards.md` — how code is structured, tested, and reviewed
3. `docs/14-Project-Rules.md` — non-negotiable constraints (especially §7 if you're an AI assistant)

Every PR must satisfy the checklist in `docs/13-Coding-Standards.md` §8, including updating `docs/11-API-Documentation.md` and `docs/15-Decision-Log.md` when relevant.

## Sprint 1 scope (current)

- Authentication (Supabase Auth integration)
- Business onboarding
- Dashboard shell
- Prisma schema and initial migration
- Shared DTOs/types
- CI, linting, and testing setup

See `docs/07-Product-Roadmap.md` for the full phase plan.
