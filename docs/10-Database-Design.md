# AI Business OS Africa — Database Design (Version 1)

*PostgreSQL schema via Prisma, scoped to the 10 modules in `08-MVP-Scope-Lock.md` and `09-System-Architecture.md`. Multi-tenant by `business_id` on every table — one Postgres database, row-level isolation, not separate DBs per tenant, for MVP simplicity.*

## 1. Entity Overview

```
Business ──< User (owner, staff later)
Business ──< Product ──< StockMovement
Business ──< Customer ──< Order ──< OrderItem >── Product
Order ──< Invoice
Order ──< Payment
Business ──< WhatsAppConversation ──< Message ──< AIDraft
Business ──< AuditLogEntry
Business ──< DailySummary
```

## 2. Core Tables

### `businesses`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| name | text | |
| category | text | e.g. boutique, electronics, salon, wholesale — maps to Persona |
| country | text | ISO code, pilot: TZ/KE first |
| currency | text | ISO code, e.g. TZS, KES |
| whatsapp_number | text | connected business number |
| subscription_tier | enum(basic, pro, business) | drives feature/quota limits |
| ai_message_quota | int | resets monthly, per `13-Pricing-Strategy.md` |
| ai_messages_used_this_period | int | |
| created_at, updated_at | timestamptz | |

### `users`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | maps to Supabase Auth user id |
| business_id | uuid FK → businesses | |
| role | enum(owner) | single role in V1; enum designed to extend to staff/manager in V1.1 |
| email | text | |
| phone | text | |
| created_at | timestamptz | |

### `products`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| business_id | uuid FK | |
| name | text | |
| sku | text nullable | |
| price | numeric(12,2) | |
| cost_price | numeric(12,2) nullable | powers profit view in Analytics |
| stock_quantity | int | denormalized current count |
| low_stock_threshold | int default 5 | |
| image_url | text nullable | Supabase Storage |
| created_at, updated_at | timestamptz | |

### `stock_movements`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| business_id | uuid FK | |
| product_id | uuid FK → products | |
| change_quantity | int | negative for sale, positive for restock |
| reason | enum(sale, manual_adjustment, restock) | |
| order_id | uuid FK → orders, nullable | |
| created_at | timestamptz | |

*Why a separate movement log instead of only updating `products.stock_quantity`:* gives an auditable history needed for future restock forecasting (Phase 6) and for debugging stock disputes — cheap to add now, expensive to retrofit.

### `customers`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| business_id | uuid FK | |
| name | text nullable | often unknown until first order |
| phone | text | primary identifier — matches WhatsApp number |
| created_at | timestamptz | |

### `orders`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| business_id | uuid FK | |
| customer_id | uuid FK → customers | |
| status | enum(draft, confirmed, paid, cancelled) | |
| source | enum(whatsapp_ai, manual) | |
| total_amount | numeric(12,2) | |
| created_at, updated_at | timestamptz | |

### `order_items`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| order_id | uuid FK → orders | |
| product_id | uuid FK → products | |
| quantity | int | |
| unit_price | numeric(12,2) | price at time of order, not live product price |

### `invoices`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| business_id | uuid FK | |
| order_id | uuid FK → orders | |
| pdf_url | text | Supabase Storage |
| status | enum(sent, paid, overdue) | |
| created_at | timestamptz | |

### `payments`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| business_id | uuid FK | |
| order_id | uuid FK → orders | |
| provider | enum(mpesa, manual) | abstracted per `PaymentProvider` interface in architecture |
| provider_reference | text nullable | external transaction id |
| amount | numeric(12,2) | |
| status | enum(pending, confirmed, failed) | |
| created_at, updated_at | timestamptz | |

### `whatsapp_conversations`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| business_id | uuid FK | |
| customer_id | uuid FK → customers | |
| last_message_at | timestamptz | |

### `messages`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| conversation_id | uuid FK → whatsapp_conversations | |
| direction | enum(inbound, outbound) | |
| body | text | |
| sent_at | timestamptz | |

### `ai_drafts`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| business_id | uuid FK | |
| conversation_id | uuid FK → whatsapp_conversations | |
| draft_body | text | |
| final_body | text nullable | filled if owner edits before sending |
| status | enum(pending_approval, approved, edited, rejected) | core trust-tracking field, see Scope Lock §3 |
| linked_order_id | uuid FK → orders, nullable | |
| prompt_version | text | which prompt template generated this draft, per `12-AI-Workflows.md` §2 |
| confidence_score | numeric(3,2) nullable | drives low-confidence flagging, per `12-AI-Workflows.md` §6 |
| detected_intent | text nullable | e.g. `price_quote`, `order_confirmation`, `general_question`, `stock_check` — per `12-AI-Workflows.md` §5–6 |
| created_at, resolved_at | timestamptz | |

### `business_notes`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| business_id | uuid FK | |
| content | text | owner-entered fact the AI Copilot should always consider, per `12-AI-Workflows.md` §4 ("business memory") |
| is_active | boolean default true | soft-disable without deleting history |
| created_at, updated_at | timestamptz | |

### `audit_log_entries`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| business_id | uuid FK | |
| actor | enum(owner, ai, system) | |
| action | text | e.g. `ai_draft.approved`, `payment.confirmed`, `stock.adjusted` |
| entity_type, entity_id | text, uuid | polymorphic reference |
| metadata | jsonb | flexible detail per action type |
| created_at | timestamptz | |

### `daily_summaries`
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| business_id | uuid FK | |
| date | date | |
| total_sales | numeric(12,2) | |
| total_profit | numeric(12,2) nullable | requires cost_price data |
| orders_count | int | |
| top_product_id | uuid FK → products, nullable | |
| created_at | timestamptz | |

## 3. Indexing Notes

- `business_id` indexed on every table (near-universal query filter — this is a multi-tenant system).
- `customers.phone` + `business_id` composite unique index (match WhatsApp senders to customers per business).
- `orders.status`, `payments.status` indexed for dashboard/analytics queries.
- `stock_movements.product_id` + `created_at` for future forecasting queries.

## 4. Data Retention & Privacy

- `audit_log_entries` retained indefinitely (trust/compliance value).
- `messages` retained per a defined policy (e.g., 12 months) — revisit against local data-protection expectations noted in Competitor Research (regional players emphasize local data handling as a trust signal).
- No card/mobile-money credentials stored — only provider references from `payments.provider_reference`.

## 5. What's Deliberately Not in V1 Schema

- No `staff`/multi-user role tables beyond the `users.role` enum placeholder.
- No `branches`/multi-location tables.
- No `marketplace_plugins` or `agents` tables.
- No `loyalty_points` table.

These are intentionally absent per the Scope Lock — adding them prematurely risks over-engineering the schema around unvalidated features.

## 6. Next Document

`10-API-Documentation.md` defines the REST endpoints operating on this schema.
