# AI Business OS Africa — API Documentation (Version 1)

*REST API served by the NestJS modular monolith (`09-System-Architecture.md`), backed by the schema in `10-Database-Design.md`. Base URL: `https://api.aibusinessos.africa/v1` (placeholder domain).*

## 1. Authentication

- Auth handled via **Supabase Auth**. Clients obtain a JWT from Supabase on login/signup.
- Every API request includes `Authorization: Bearer <supabase_jwt>`.
- API validates the JWT, resolves `business_id` from the authenticated user, and scopes every query to that business — no cross-tenant access, enforced at the guard/middleware level, not left to individual handlers.
- Webhook endpoints (WhatsApp, mobile money providers) use **signature verification** (provider-specific HMAC/secret), not JWTs.

## 2. Conventions

- JSON request/response bodies.
- Standard HTTP status codes: `200` success, `201` created, `400` validation error, `401` unauthorized, `403` forbidden, `404` not found, `409` conflict, `500` server error.
- Errors return: `{ "error": { "code": "string", "message": "string" } }`.
- Pagination via `?page=&pageSize=` query params, response includes `{ "data": [...], "meta": { "page", "pageSize", "total" } }`.
- All money fields are strings representing decimal amounts (avoid float precision issues), e.g. `"19999.50"`.

## 3. Endpoints by Module

### 3.1 Auth & Business (`/auth`, `/business`)
| Method | Path | Purpose |
|---|---|---|
| POST | `/auth/signup` | Create owner account + business (delegates to Supabase Auth, then creates `businesses` row) |
| GET | `/business/me` | Current business profile |
| PATCH | `/business/me` | Update business profile (name, category, currency, WhatsApp number) |
| POST | `/business/me/whatsapp/connect` | Initiate WhatsApp Business API connection flow |

### 3.2 Products & Inventory (`/products`)
| Method | Path | Purpose |
|---|---|---|
| GET | `/products` | List products (paginated, filter by low-stock) |
| POST | `/products` | Create product |
| GET | `/products/:id` | Get product detail |
| PATCH | `/products/:id` | Update product (price, name, threshold, etc.) |
| DELETE | `/products/:id` | Soft-delete product |
| POST | `/products/:id/stock-adjustments` | Manual stock adjustment (creates `stock_movements` entry) |
| GET | `/products/:id/stock-movements` | Movement history for a product |

### 3.3 Customers (`/customers`)
| Method | Path | Purpose |
|---|---|---|
| GET | `/customers` | List customers (paginated, searchable by name/phone) |
| GET | `/customers/:id` | Customer detail + order history |
| PATCH | `/customers/:id` | Update customer name/notes |

*Note: customers are primarily auto-created via the AI Copilot flow (§3.6), not manually — manual creation endpoint intentionally omitted from V1 unless pilot feedback shows a need.*

### 3.4 Orders (`/orders`)
| Method | Path | Purpose |
|---|---|---|
| GET | `/orders` | List orders (filter by status, date range) |
| POST | `/orders` | Create manual order |
| GET | `/orders/:id` | Order detail (items, linked invoice/payment) |
| PATCH | `/orders/:id/status` | Update status (confirmed/cancelled) |

### 3.5 Invoices (`/invoices`)
| Method | Path | Purpose |
|---|---|---|
| GET | `/invoices` | List invoices |
| POST | `/orders/:orderId/invoices` | Generate invoice for an order (auto-called by Orders flow, also available directly) |
| GET | `/invoices/:id` | Invoice detail, includes `pdf_url` |
| POST | `/invoices/:id/resend` | Re-send invoice to customer via WhatsApp |

### 3.6 AI Copilot (`/ai-copilot`)
| Method | Path | Purpose |
|---|---|---|
| GET | `/ai-copilot/drafts` | List pending/recent AI drafts (dashboard "inbox") |
| GET | `/ai-copilot/drafts/:id` | Draft detail with full conversation context |
| POST | `/ai-copilot/drafts/:id/approve` | Approve draft as-is → triggers send via Notifications |
| POST | `/ai-copilot/drafts/:id/edit` | Submit edited version → send edited reply, logs edit in audit |
| POST | `/ai-copilot/drafts/:id/reject` | Reject draft, no message sent |
| POST | `/webhooks/whatsapp` | **Webhook** — inbound WhatsApp messages, triggers draft generation (not called by frontend) |

*All three action endpoints (approve/edit/reject) are the trust-critical path referenced throughout the roadmap and scope lock — every call writes an `audit_log_entries` row and updates AI-quota usage on `businesses`.*

### 3.7 Payments (`/payments`)
| Method | Path | Purpose |
|---|---|---|
| POST | `/orders/:orderId/payments/mpesa` | Initiate M-Pesa STK push for an order |
| POST | `/orders/:orderId/payments/manual` | Mark order as paid manually |
| GET | `/payments/:id` | Payment status detail |
| POST | `/webhooks/mpesa` | **Webhook** — payment confirmation callback from provider |

### 3.8 Analytics (`/analytics`)
| Method | Path | Purpose |
|---|---|---|
| GET | `/analytics/daily-summary?date=` | Single day's summary |
| GET | `/analytics/range?from=&to=` | Aggregated summary over a date range |
| GET | `/analytics/top-products?from=&to=` | Best-selling products in range |

### 3.9 Audit Log (`/audit-log`)
| Method | Path | Purpose |
|---|---|---|
| GET | `/audit-log` | List entries (paginated, filterable by action/entity type) — primarily an internal/support tool in V1, not a prominent owner-facing screen |

## 4. Rate Limits & Quotas

- Standard API rate limit: 60 requests/minute per business (protects against runaway client bugs, not a business-facing feature in V1).
- AI Copilot draft generation is metered against `businesses.ai_message_quota` — once exhausted, inbound WhatsApp messages fall back to a "we'll get back to you" holding reply (never silently drop the customer message) and dashboard prompts the owner to upgrade or buy credits, per `03-Pricing-Strategy.md` upsell triggers.

## 5. Versioning

- URL-versioned (`/v1/...`). Breaking changes ship as `/v2` once there are external API consumers (Phase 6+, per Roadmap) — no external consumers in V1, so this is mostly a discipline placeholder, not an active concern yet.

## 6. What's Deliberately Not Here

No endpoints for: staff/roles management, multi-branch, marketplace/plugins, AI agents beyond the copilot, loyalty points, forecasting. Adding endpoints for excluded modules would contradict `08-MVP-Scope-Lock.md` — if a Phase 2 feature needs API design, that happens when that phase starts, informed by real V1 usage data.
