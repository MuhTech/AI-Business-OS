### ADR-010: Structured SQL/keyword retrieval for AI context — no vector database in V1

**Status:** Accepted

**Alternatives considered:** Embeddings-based semantic search over product catalogs and conversation history (e.g. pgvector or a dedicated vector DB)

**Decision:** AI context assembly (`docs/12-AI-Workflows.md` §3) uses structured SQL queries and keyword matching against Postgres — no embeddings or vector database in V1.

**Reasoning:** V1 product catalogs are small (tens to low hundreds of SKUs per business per `docs/08-MVP-Scope-Lock.md` product scope), so keyword/structured matching is sufficient, simpler to build and debug, and avoids adding an infrastructure dependency (and associated cost/complexity) before there's evidence it's needed.

**Revisit trigger:** Measured retrieval-quality problems (AI failing to find relevant products/context) at scale — a real metric to track once usage data exists, not an assumption to build against now.
