# AI Business OS Africa — Project Rules (Version 1)

*This is the constitution of the project. It applies to every contributor — human or AI assistant — and takes precedence over convenience, speed, or a specific ticket's scope. If a request conflicts with these rules, the rule wins; flag the conflict rather than silently complying or silently ignoring the request.*

## 1. What This Project May Always Do

- Draft AI replies for owner approval (per `12-AI-Workflows.md`).
- Log every AI action and owner decision to the audit log.
- Fail loudly and safely — hold a customer message rather than send something unverified.
- Scope every database query and API response strictly to the authenticated business.

## 2. What This Project Must Never Do

- **Never send an AI-generated message to a customer without owner approval**, in any environment, for any business, unless that specific business has been explicitly opted into autonomous mode for that specific message-intent category (Roadmap Phase 5 mechanism only — does not exist in V1 code at all).
- **Never store payment credentials** (card numbers, mobile money PINs) — only provider transaction references.
- **Never leak data across businesses.** No query, cache key, log line, or AI context assembly may mix data from two different `business_id`s.
- **Never silently drop a customer message or payment webhook.** Every failure path has a defined fallback (per Coding Standards §4).
- **Never hardcode secrets, API keys, or webhook signing secrets** in source code.
- **Never ship a schema or pricing/quota change without updating the corresponding document** (`10-Database-Design.md`, `03-Pricing-Strategy.md`) in the same PR.
- **Never add a feature outside the current scope lock** (`08-MVP-Scope-Lock.md` for V1) without an explicit scope-lock amendment logged in that document.

## 3. Architectural Boundaries

- Modules communicate through injected services / internal events, never by directly querying another module's tables (per `09-System-Architecture.md` §2). This boundary is what makes future service extraction possible — treat it as load-bearing, not stylistic.
- The `ai-copilot` module is the only module allowed to call an LLM provider directly, via the internal `AIProvider` interface. No other module makes ad hoc AI calls — keeps quota enforcement, prompt versioning, and audit logging centralized and reliable.
- The `payments` module is the only module allowed to call a payment provider directly, via the `PaymentProvider` interface. Same reasoning: correctness and compliance concentrated in one place.

## 4. Performance Budgets

- Dashboard initial load: usable on 3G within a few seconds — this is a regional necessity per Competitor Research and Architecture non-functional requirements, not aspirational polish.
- AI draft generation: target under 4,000 input tokens per call (per AI Workflows §3) and a defined timeout with fallback (per AI Workflows §6) — never a hanging request from the customer's perspective.
- Webhook handlers (WhatsApp, M-Pesa) respond fast and offload heavy work (AI calls, PDF generation) to background jobs — webhook providers may retry or fail delivery if handlers are slow.

## 5. Security Constraints

- Every rule in Coding Standards §9 (Security Checklist) is non-negotiable, not a "nice to have if time permits."
- Any new third-party integration (payment provider, AI provider, analytics tool) gets a brief data-flow review before integration: what data does it receive, where is it stored, does it comply with the data-retention approach in `10-Database-Design.md` §4.

## 6. Documentation Requirements

- Every module's actual endpoints must match `11-API-Documentation.md`. A PR that changes the API without updating that document is incomplete, not "docs to follow later."
- Every non-obvious architectural or technical decision gets an ADR in `15-Decision-Log.md` — "non-obvious" means: if a future contributor (or future you) would reasonably ask "why did we do it this way," it needs an entry.
- This document (Project Rules) is reviewed at every phase boundary in `07-Product-Roadmap.md`, same cadence as the Scope Lock.

## 7. AI-Assistant-Specific Rules

For any AI coding assistant (including Claude) contributing to this codebase:
- Read `08-MVP-Scope-Lock.md`, this document, and `13-Coding-Standards.md` before proposing new features or endpoints — do not introduce Phase 2+ functionality even if it seems like a natural extension of a current task.
- When a task touches the `ai-copilot` module, explicitly confirm the change preserves the approval-before-send guarantee (Rule §2) before implementing.
- When uncertain whether a change is in scope, ask rather than assume — silent scope expansion is exactly what the Scope Lock document exists to prevent.
- Prefer flagging a conflict between a requested change and these rules over quietly working around the rule.

## 8. Next Document

`15-Decision-Log.md` — where the reasoning behind decisions made under these rules gets recorded, starting with the foundational stack choices already made in earlier documents.
