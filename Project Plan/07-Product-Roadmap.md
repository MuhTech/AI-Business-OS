# AI Business OS Africa — Product Roadmap

## 1. Roadmap Philosophy

Per `05-Validation-Plan.md`, no feature ships to broad build until it's grounded in evidence from the 20-business pilot. This roadmap sets the **intended** scope and sequence; the Validation Plan findings can and should reorder it. The MVP is intentionally narrower than the full 13-feature list in the original brainstorm — competitor research shows chat-only and inventory-only products both already exist, so our MVP must combine at least two of those layers to be differentiated from day one, without trying to build all of them at once.

## 2. Guiding Constraint: Copilot Before Autopilot

Per the trust questions in the Validation Plan, the MVP defaults to **AI drafts, owner approves** for anything customer-facing (replies, quotes, order confirmations). Full autonomy is a Phase 2 setting, opt-in per business, once trust is established. This is a hard product rule, not a suggestion — see `18-Project-Rules.md`.

## 3. MVP Scope (Phase 1 — target: ~6–8 weeks build after validation)

Chosen to directly serve the "must-have" row for each persona in `04-Customer-Personas.md`, and to sit in the white space identified in `06-Competitor-Research.md` (chat + inventory + finance, unified).

**In scope:**
1. WhatsApp connection (via WhatsApp Business API) with AI-drafted replies in **approval mode**
2. Inventory tracking (add/edit products, stock levels, low-stock alerts)
3. Auto-generated invoices from WhatsApp orders, sent back to the customer
4. Daily sales summary (plain-language, delivered via dashboard + WhatsApp message to owner)
5. Basic mobile money payment collection/confirmation (M-Pesa first, expand after)
6. Single-user onboarding flow (one owner account, add staff later)

**Explicitly out of MVP** (Phase 2+, pending validation signal):
- Multi-channel auto-posting (Facebook/Instagram/TikTok)
- AI Agents (Sales/Marketing/Finance/HR) as standalone paid add-ons
- Marketplace / third-party plugins
- Multi-user roles & permissions
- AI restock forecasting (needs sales history data we won't have on day one)
- Appointment booking (Grace persona — pulled forward only if validation shows salons are the strongest early segment)

## 4. Phase-by-Phase Plan

| Phase | Timeframe (indicative) | Focus | Exit criteria |
|---|---|---|---|
| 0. Validation | Weeks 1–4 | 20-business interviews, pricing/trust testing | Meets thresholds in Validation Plan §6 |
| 1. MVP Build | Weeks 5–12 | WhatsApp copilot + inventory + invoicing + M-Pesa | Working product for pilot cohort |
| 2. Pilot Launch | Weeks 13–16 | Onboard the same 20 (+referrals) as paying pilot customers | 12+ active weekly users, first renewal cycle |
| 3. Iterate | Weeks 17–20 | Fix onboarding friction, harden AI approval flow, add top-requested feature | Churn under target, NPS/qual feedback positive |
| 4. Public Launch (East Africa) | Month 6 | Self-serve signup, Basic/Pro/Business tiers live, referral loop live | Consistent net-new MRR growth for 2+ months |
| 5. Expand Automation | Month 7–9 | Opt-in autonomous mode, multi-channel posting, first AI Agent (likely Marketing, per Grace persona) | Autonomy adoption rate tracked, no trust-related churn spike |
| 6. Expand Scale | Month 10–12 | Marketplace beta, multi-user roles, restock forecasting | 1,000 paying businesses milestone (per Vision doc) |

## 5. Backlog (Not Yet Scheduled — Revisit After Phase 4 Data)

- AI Agents: Sales, Finance, HR (beyond the first Marketing Agent)
- Appointment booking & no-show reminders (service businesses)
- Multi-location support for wholesalers (Joseph persona)
- Lending/credit-scoring product using transaction history (Vision doc, Year 3–5 goal)
- API for third-party developers
- Premium template marketplace
- Expansion beyond East Africa

## 6. Feature-to-Persona-to-Metric Traceability

Every scheduled feature should be traceable like this (fill in as features are built, keep updated):

| Feature | Persona served | Business rule served | Metric it should move |
|---|---|---|---|
| WhatsApp AI copilot | Amina, David | Reduce cost, improve retention | Response time, conversion rate |
| Inventory tracking | Amina, Joseph | Reduce cost | Stockout frequency |
| Auto invoicing | David, Joseph | Increase revenue (faster payment) | Days sales outstanding |
| M-Pesa payment collection | All | Increase revenue | Payment completion rate |
| Multi-channel auto-post (Phase 2) | Grace | Increase revenue | Leads/orders from social |
| AI restock forecasting (Phase 6) | Amina, Joseph | Reduce cost | Stockout + overstock reduction |

## 7. Risks to the Roadmap

- **Meta's WhatsApp Business Agent** (see Competitor Research §4) could reduce the differentiation value of our chat layer — roadmap should keep pulling inventory/finance/payments forward as the durable value, not over-invest in chat-only polish.
- **WhatsApp Business API access & approval** timelines can be slow — start this process during Phase 0, not Phase 1, so it isn't a Phase 1 blocker.
- **Mobile money integration complexity** varies by provider/country — validate integration effort with a technical spike before committing to the Phase 1 timeline (feeds into `07-System-Architecture.md`).

## 8. Next Document

System Architecture (`07-System-Architecture.md`) should be scoped directly against the Phase 1 MVP feature list above — nothing more.
