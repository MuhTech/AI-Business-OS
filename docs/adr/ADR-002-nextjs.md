### ADR-002: Next.js + React + Tailwind CSS for frontend

**Status:** Accepted

**Alternatives considered:** Vite + React (SPA), Remix, plain React Native (mobile-first, no web dashboard)

**Decision:** Next.js (App Router) + React + Tailwind CSS.

**Reasoning:** Matches the original development rules and gives server-side rendering out of the box, which matters for the low-bandwidth, mobile-first usage pattern called out repeatedly in `docs/06-Competitor-Research.md` and `docs/09-System-Architecture.md` §6 — a lighter initial payload than a pure client-rendered SPA. Tailwind keeps styling consistent and fast to iterate on without a design-system build step, appropriate for MVP speed. React Native was considered and rejected for V1: the product is a dashboard the owner checks periodically, not a always-open mobile app, and WhatsApp itself is the primary "mobile" surface — a full native app is unnecessary scope for now.

**Revisit trigger:** If usage data shows owners strongly prefer a native mobile app over the web dashboard, revisit as a Phase 2+ consideration — not before.
