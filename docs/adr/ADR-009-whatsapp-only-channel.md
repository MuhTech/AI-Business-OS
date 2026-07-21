### ADR-009: WhatsApp Business API as sole V1 channel

**Status:** Accepted

**Alternatives considered:** Website chat widget, SMS-based automation, building multiple channels simultaneously for V1

**Decision:** WhatsApp Business API only for V1; no other inbound channel is built until Phase 2+.

**Reasoning:** Competitor and market research (`docs/06-Competitor-Research.md` §2–3) confirm WhatsApp is already the dominant channel these businesses' customers use — meeting the customer where they already are is a much lower adoption barrier than asking the business to move customers to a new surface (a widget or SMS number nobody's used to). Building multiple channels at once would dilute Sprint 1–4 effort without evidence any of them are needed yet, contradicting the scope discipline in `docs/08-MVP-Scope-Lock.md`.

**Known risk (tracked, not blocking):** Meta's own WhatsApp Business Agent is a live platform-level feature covering similar ground on the chat-automation side specifically. This is exactly why the product's durable differentiation is placed in inventory/invoicing/payments/data, not chat alone — see `docs/06-Competitor-Research.md` §6 and the Vision doc.

**Revisit trigger:** Validated demand for a second channel from real pilot/early-customer feedback, per `docs/08-MVP-Scope-Lock.md` §5.
