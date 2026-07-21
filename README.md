# AI Business OS Africa

An open-source AI-powered business operating system for entrepreneurs, featuring AI agents, automation tools, content creation, marketing, sales, and productivity workflows.

This monorepo implements the product vision documented in the planning folder and is structured around a Next.js web app, a NestJS API, shared packages, and Prisma-backed data models.

## Repository structure

```text
apps/
  web/    # Next.js dashboard
  api/    # NestJS backend
packages/
  db/     # Prisma schema and migrations
  types/  # Shared TypeScript types
  ui/     # Shared UI components
  config/ # Shared tooling config
docs/     # Product planning and architecture documents
```

## Prerequisites

- Node.js 20+
- pnpm 9+
- PostgreSQL

## Setup

```bash
pnpm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
pnpm prisma:generate
pnpm prisma:migrate
```

## Run locally

```bash
pnpm dev:api
pnpm dev:web
```

## Contribution notes

Before changing architecture or conventions, review the planning documents in the docs folder, especially the MVP scope and project rules documents.
