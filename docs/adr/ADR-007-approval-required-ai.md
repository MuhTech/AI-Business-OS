### ADR-007: Approval-required AI drafts — no autonomous sending in V1

**Status:** Accepted

**Alternatives considered:** Fully autonomous AI replies from launch, configurable per-business autonomy available at launch

**Decision:** Every AI-generated customer-facing message is created as an `ai_drafts` row with `status = pending_approval` and requires an explicit owner action (approve/edit/reject) before anything is sent. No code path in V1 sends an AI draft without that action. See `docs/12-AI-Workflows.md` §1, §7 and `docs/14-Project-Rules.md` §2.

**Reasoning:** `docs/05-Validation-Plan.md` treats owner trust in AI autonomy as the single biggest open question — bigger than any technical risk. Shipping autonomy before that's validated risks both building a feature owners won't enable and real financial/reputational harm from an incorrect autonomous price quote or order confirmation. Approval mode still delivers the core productivity value (faster drafting) while `ai_drafts.status` data accumulates the evidence (`docs/12-AI-Workflows.md` §7 approval-rate tracking) needed to justify autonomy later, per business and per message-intent category.

**Revisit trigger:** Roadmap Phase 5 (`docs/07-Product-Roadmap.md`), gated on the approval-rate thresholds defined in `docs/12-AI-Workflows.md` §7 — this is a data-driven unlock, not a date-driven one.
