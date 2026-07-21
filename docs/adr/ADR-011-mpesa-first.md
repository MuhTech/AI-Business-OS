### ADR-011: M-Pesa first, behind a `PaymentProvider` interface

**Status:** Accepted

**Alternatives considered:** Building M-Pesa, Airtel Money, and Tigo Pesa simultaneously for V1

**Decision:** Implement M-Pesa first, behind an internal `PaymentProvider` interface (`docs/09-System-Architecture.md` §5). Airtel Money and Tigo Pesa are added later without changing any calling code outside the `payments` module.

**Reasoning:** Building all three providers at once would slow the V1 build for coverage that isn't needed on day one — M-Pesa has the broadest relevant coverage for the initial pilot markets identified in `docs/01-Vision.md` and `docs/05-Validation-Plan.md`. The interface abstraction is what makes deferring the other providers safe rather than a shortcut that creates rework: the `payments` module (and only the `payments` module, per `docs/14-Project-Rules.md` §3) talks to providers, so adding a second provider is additive, not a refactor.

**Revisit trigger:** Pilot cohort feedback indicating a meaningful share of customers need Airtel Money or Tigo Pesa specifically — tracked via the same validation discipline as other Phase 2+ features.
