# AI Business OS Africa

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A modular AI operating system for founders and small teams to run operations, sales, marketing, and daily workflows from one platform.

## GitHub metadata

- Repository tagline: A modular AI operating system for founders and small teams to run operations, sales, marketing, and daily workflows from one platform.
- About section: Open-source AI-powered business operating system for entrepreneurs and small teams.
- Suggested topics: ai, automation, business-operations, entrepreneurship, nextjs, nestjs, prisma, open-source, productivity, saas
- Website URL: add your deployed app URL in GitHub repository settings once you have one live.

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
