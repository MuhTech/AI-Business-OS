# AI Business OS Africa — MVP Scope Lock (Version 1)

*Purpose: prevent feature creep. Once locked, changes to this document require a deliberate decision, not a mid-sprint addition.*

## 1. What Is Included in Version 1

Ten modules, matching the architecture and database design that follow:

1. **Authentication & Roles** — owner signup/login, single business account (multi-user deferred, but roles table designed for it)
2. **Business Profile** — business name, category, contact info, WhatsApp number connection
3. **Products & Inventory** — add/edit products, stock levels, low-stock alerts
4. **Customers** — auto-created from WhatsApp/order contacts, basic profile + order history
5. **Orders** — created from WhatsApp conversation or manual entry, linked to products/stock
6. **Invoices** — auto-generated from orders, sent to customer via WhatsApp/PDF
7. **Payments** — M-Pesa integration for payment collection and confirmation
8. **AI Copilot** — drafts WhatsApp replies and order summaries for owner approval (not autonomous)
9. **Analytics Dashboard** — daily/weekly sales summary, top products, basic profit view
10. **Audit Log** — record of AI draft → owner action (approved/edited/rejected) and key business actions, for trust and future autonomy decisions

## 2. What Is Explicitly Excluded From Version 1

- Multi-user roles/permissions beyond a single owner account
- Employee management
- Multi-channel auto-posting (Facebook/Instagram/TikTok)
- Marketing automation / campaigns
- Loyalty programs
- AI restock forecasting
- Multi-branch/multi-location support
- Marketplace / third-party plugins
- Any AI Agent beyond the copilot (Sales, Marketing, Finance, HR agents)
- Appointment booking
- Full autonomous AI mode (AI acting without approval)

If a feature is not in the Section 1 list, it is out of Version 1, full stop — even if it seems small or "quick to add."

## 3. Metrics That Define Success for Version 1

- **12+ of the 20 pilot businesses** actively using the product weekly by end of Phase 2 (Pilot Launch, per Roadmap)
- **First renewal** (second month's subscription payment) from at least 8 of those businesses
- **AI draft approval rate**: owners approving/lightly editing AI-drafted replies (not heavily rewriting or ignoring them) — target 70%+, signals the copilot is actually useful
- **Time-to-first-value**: under 24 hours from signup to first AI-assisted reply or auto-generated invoice
- No critical trust incident (e.g., AI draft with a materially wrong price or promise reaching a customer without approval)

## 4. What Triggers Version 1.1

Version 1.1 planning begins only when:
- Version 1 success metrics (Section 3) are met, **and**
- Pilot feedback identifies a specific, repeated request (not a one-off), **and**
- The requested feature has a clear line to Roadmap Phase 5/6 (autonomy expansion, multi-channel, agents) — see `07-Product-Roadmap.md`

The first candidates, in priority order based on current roadmap logic: opt-in autonomous mode for low-risk message categories → multi-channel posting → first AI Agent (Marketing).

## 5. Features Requiring Customer Validation Before Development

These do not get built on assumption, even if they seem obviously good:
- Any move from "AI drafts" to "AI acts autonomously" — must be opt-in and validated per business, not a blanket switch
- Multi-channel auto-posting — validate actual channel usage first (see Validation Plan §5)
- AI restock forecasting — needs real sales history from pilot cohort before it can even function accurately, let alone be validated as wanted
- Pricing tier changes — any change to the $19/$49/$99 structure needs pilot cohort willingness-to-pay data, not internal guessing

## 6. Ownership of This Document

This scope lock should be revisited only at phase boundaries (end of Pilot Launch, end of Iterate phase) as defined in `07-Product-Roadmap.md` — not ad hoc during the build.

## 7. Change Log

| When | Change | Reason |
|---|---|---|
| Repo scaffold | `10-Database-Design.md` updated: added `business_notes` table and `ai_drafts.prompt_version` / `confidence_score` / `detected_intent` columns | Behavior was already specified in `12-AI-Workflows.md` §2/§4/§6 but missing from the schema doc; Prisma schema authoring surfaced the gap. No new module or feature added — this is a documentation-completeness fix, not a scope change. |
