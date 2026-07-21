# AI Business OS Africa — System Architecture (Version 1)

*Scoped strictly to the 10 modules in `08-MVP-Scope-Lock.md`. Nothing here should reference Phase 2+ features.*

## 1. Architecture Style: Modular Monolith

We deploy as a single application at launch, but organize code into strict domain modules with clear boundaries — so any module can be extracted into its own service later without a rewrite.

**Why not microservices now:** at pilot/MVP scale (tens to low hundreds of businesses), microservices add deployment complexity, latency, and operational overhead with no benefit yet. **Why not a single unstructured app:** without enforced boundaries, a monolith turns into unmaintainable spaghetti as features grow — the modular structure is what lets us extract services later.

**Trade-off to revisit:** at ~1,000+ paying businesses (Roadmap Phase 6), reassess whether AI Service and Payment Service should be extracted first, since they have the most different scaling/reliability profiles (AI = latency/cost-sensitive, Payments = correctness/compliance-sensitive).

## 2. Domain Modules

```
apps/
└── api/                        # NestJS application
    ├── auth/                   # Authentication & Roles
    ├── business/                # Business Profile
    ├── inventory/                # Products & Inventory
    ├── customers/                # Customers
    ├── orders/                # Orders
    ├── invoices/                # Invoices
    ├── payments/                # Payments (M-Pesa integration)
    ├── ai-copilot/                # AI Copilot (draft generation, approval flow)
    ├── analytics/                # Analytics Dashboard (read models/aggregations)
    ├── audit-log/                # Audit Log
    ├── notifications/                # WhatsApp/SMS/email sending (shared utility module)
    └── common/                # Shared: guards, interceptors, DTOs, pipes
```

Each module: own controllers, services, DTOs, and Prisma repository layer. Modules communicate through injected services and a lightweight internal event emitter (e.g., NestJS `EventEmitter2`) — not direct cross-module database queries. This is the discipline that makes future extraction possible.

## 3. High-Level System Diagram

```
                    ┌─────────────────────┐
                    │   WhatsApp Business  │
                    │        API           │
                    └──────────┬───────────┘
                               │ webhook (inbound messages)
                               ▼
┌───────────────────────────────────────────────────────────┐
│                     NestJS API (Modular Monolith)           │
│                                                               │
│  Auth ── Business ── Inventory ── Customers ── Orders          │
│                                                               │
│  Invoices ── Payments ── AI Copilot ── Analytics ── Audit       │
│                                                               │
│                     Notifications (shared)                    │
└───────────┬───────────────────┬───────────────┬─────────────┘
            │                   │                 │
            ▼                   ▼                 ▼
   ┌────────────────┐ ┌──────────────────┐ ┌───────────────────┐
   │  PostgreSQL      │ │  M-Pesa/Mobile    │ │  Claude/OpenAI      │
   │  (via Prisma)    │ │  Money Gateway(s)  │ │  (draft generation)  │
   └────────────────┘ └──────────────────┘ └───────────────────┘
            │
            ▼
   ┌────────────────┐
   │ Supabase Storage │  (invoice PDFs, product images)
   └────────────────┘

Frontend: Next.js + React + Tailwind (dashboard) ── talks to API over REST, auth via Supabase
```

## 4. Key Flows

### 4.1 WhatsApp Message → AI Draft → Owner Approval → Send
1. WhatsApp Business API sends inbound message via webhook to `notifications` module, which routes to `ai-copilot`.
2. `ai-copilot` builds context (recent conversation, relevant product/stock data from `inventory`, customer history from `customers`) and calls the LLM to generate a draft reply.
3. Draft is stored (status: `pending_approval`) and pushed to the owner's dashboard (and optionally as a WhatsApp message to the owner's own number for fast mobile approval).
4. Owner approves, edits, or rejects. Action is recorded in `audit-log`.
5. On approval, `notifications` sends the (possibly edited) reply via WhatsApp API.
6. If the draft included an order, `orders` module creates/updates the order and triggers `inventory` stock deduction.

### 4.2 Order → Invoice → Payment
1. `orders` module creates an order (from AI-assisted flow or manual entry).
2. `invoices` module auto-generates an invoice from the order, rendered as PDF (stored in Supabase Storage) and sent via WhatsApp/notification.
3. `payments` module creates a pending payment record, triggers M-Pesa STK push (or equivalent for other providers) or shares payment instructions.
4. Mobile money provider webhook confirms payment → `payments` updates status → `orders`/`invoices` marked paid → owner notified.

### 4.3 Daily Analytics
- Scheduled job (nightly) in `analytics` module aggregates the day's orders/payments/inventory changes into a daily summary record.
- Summary pushed to owner via WhatsApp message and available on dashboard — avoids owner needing to log in to get value.

## 5. Technology Stack (per Development Rules)

| Layer | Choice | Notes |
|---|---|---|
| Frontend | Next.js + React + Tailwind CSS | Mobile-first dashboard |
| Backend | Node.js + NestJS | Modular structure maps directly to domain modules above |
| Database | PostgreSQL | See `09-Database-Design.md` |
| ORM | Prisma | Schema-first, migrations, type safety |
| Auth & Storage | Supabase | Auth for dashboard login; Storage for invoice PDFs/images |
| Messaging | WhatsApp Business API | Core channel for MVP |
| Payments | M-Pesa first; abstract `PaymentProvider` interface for Airtel Money/Tigo Pesa later | Don't hardcode M-Pesa-specific logic outside the payments module |
| AI | Claude/OpenAI via API | Abstracted behind an internal `AIProvider` interface so models can be swapped/mixed |
| Hosting | Vercel (frontend) + Railway (backend/API) | Matches original stack preference; revisit at scale |
| Background jobs | A queue (e.g., BullMQ on Redis) for webhook processing, AI calls, scheduled analytics | Keeps webhook responses fast; AI calls shouldn't block the request/response cycle |

## 6. Non-Functional Requirements

- **Low-bandwidth resilience**: dashboard must be usable on slow 3G connections — this came up repeatedly in competitor research as a regional necessity, not a nice-to-have. Keep initial payload small, avoid heavy client-side bundles.
- **Webhook reliability**: WhatsApp and mobile money webhooks must be idempotent and retried safely — payment and message delivery correctness is a trust-critical path.
- **Security**: all API endpoints behind auth (see `10-API-Documentation.md`); secrets (API keys, webhook secrets) in environment variables/secret manager, never in code.
- **Auditability**: every AI draft and owner action logged (feeds Audit Log module and, longer-term, the autonomy-trust decisions in the Roadmap).
- **Cost control on AI**: every AI call attributed to a business and counted against its AI-message quota (ties to Pricing Strategy's AI Credits model) — build metering in from day one, not retrofitted later.

## 7. What We're Deliberately Not Building Yet

Per MVP Scope Lock: no multi-tenant service mesh, no event-sourcing/CQRS, no Kubernetes, no multi-region deployment, no GraphQL layer. REST + modular monolith + managed hosting is the right amount of infrastructure for pilot scale — added complexity now would slow the MVP without a corresponding benefit.

## 8. Next Document

`10-Database-Design.md` defines the schema backing every module above.
