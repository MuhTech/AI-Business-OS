### ADR-003: NestJS modular monolith for backend

**Status:** Accepted

**Alternatives considered:** Express (unopinionated), microservices from day one, serverless functions per endpoint

**Decision:** NestJS, structured as a modular monolith (see `docs/09-System-Architecture.md` §1–2).

**Reasoning:** Express offers no structural opinions, which invites the "unstructured monolith" failure mode explicitly rejected in ADR-002 of the original Decision Log draft (superseded by this entry — see full reasoning in `docs/09-System-Architecture.md` §1). NestJS's module system maps directly onto the domain boundaries (`auth`, `business`, `inventory`, etc.) without extra scaffolding effort, and its dependency injection makes the repository-layer tenant-isolation pattern (`docs/14-Project-Rules.md` §2) straightforward to enforce consistently. Microservices and serverless-per-endpoint were rejected for the same reason as in the System Architecture doc: unjustified operational complexity at pilot scale.

**Revisit trigger:** Same as the modular-monolith-to-microservices trigger already defined in `docs/09-System-Architecture.md` §1 (~1,000+ paying businesses, or a module with a clearly divergent scaling profile).
