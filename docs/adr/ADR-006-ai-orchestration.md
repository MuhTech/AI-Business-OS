### ADR-006: AI orchestration through a dedicated `ai-copilot` workflow layer

**Status:** Accepted

**Alternatives considered:** Ad hoc LLM calls scattered across whichever module needs them (e.g. `orders` calling the LLM directly for order-summary generation), a separate standalone AI microservice from day one

**Decision:** All AI/LLM calls go through the `ai-copilot` module, itself calling an internal `AIProvider` interface that abstracts the underlying model (Claude/OpenAI), per `docs/12-AI-Workflows.md` and `docs/14-Project-Rules.md` §3.

**Reasoning:** Centralizing AI calls in one module is what makes quota enforcement (`docs/12-AI-Workflows.md` §8), prompt versioning (§2), and audit logging (§7) reliably consistent — if any module could call an LLM directly, those guarantees would need to be re-implemented (and could be missed) everywhere. A standalone AI microservice was considered but rejected for the same reason microservices generally were rejected for V1 (ADR-003): the modular monolith's internal boundary already provides the isolation needed without the operational cost of a separate deployable service.

**Revisit trigger:** If AI workload (latency/cost profile) diverges enough from the rest of the system to justify extraction — explicitly flagged as the most likely first service to split out, in `docs/09-System-Architecture.md` §1.
