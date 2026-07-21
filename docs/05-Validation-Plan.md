# AI Business OS Africa — Validation Plan

## 1. Purpose

Before writing a Product Roadmap or spending engineering time, we test whether the core assumptions in the Vision and Business Model documents hold with real business owners. This plan defines what we test, on whom, and what result changes our decisions.

## 2. The Core Hypothesis

> Small business owners in East Africa will pay $19–$99/month for a WhatsApp-native AI system that replies to customers, tracks inventory, and generates reports — **and will trust AI to act on their behalf, at least in a supervised mode.**

The trust question is the biggest unknown — bigger than the technology. It gets its own section below.

## 3. Who We Interview

- **20 businesses minimum**, drawn from the four personas in `04-Customer-Personas.md`:
  - 6–8 boutique/retail (Amina)
  - 4–5 electronics/import retail (David)
  - 4–5 salon/service (Grace)
  - 3–4 wholesale/distribution (Joseph)
- Mix of cities if possible (e.g., Dar es Salaam + Nairobi) to check whether findings are city-specific or general.
- Recruit through: local trade/market associations, direct in-person visits, referrals from first few interviews (snowball sampling).

## 4. Top Interview Questions

1. Walk me through how you currently handle a customer message on WhatsApp, start to finish.
2. How do you currently track what's in stock? How often is it wrong?
3. How do you know if you made a profit this month?
4. What software or apps do you currently pay for related to your business? How much?
5. If an AI answered customer questions for you automatically, what's the first thing that worries you?
6. Would you want to approve AI replies before they're sent, at least at first?
7. Would you trust an AI to quote a price to a customer without asking you?
8. Would you trust an AI to confirm an order and update stock without you checking first?
9. What would make you stop using a tool like this after the first month?
10. If this saved you [X hours/week] or [Y in missed sales], what would you be willing to pay monthly?

## 5. Assumptions We Are Testing

| Assumption | How we test it | Kill/change criteria |
|---|---|---|
| Owners will pay $19+/month for this | Direct pricing question + observed current spend | If most say under $10 or "free only," revisit pricing/value framing |
| WhatsApp auto-reply is the highest-value entry feature | Rank features by pain, ask what they'd use first | If inventory or invoicing ranks higher, reorder MVP scope |
| Owners will accept AI acting autonomously | Trust questions 6–8 above | If most want approval-first, MVP ships as a copilot, not an autonomous agent |
| Mobile money billing works for subscriptions | Ask current payment habits, test willingness to auto-bill | If resistance is high, consider manual/agent-assisted billing for early cohort |
| Multi-channel posting (FB/IG/TikTok) is a must-have, not nice-to-have | Ask which channels they actually use and how often | If usage is low, deprioritize from MVP |

## 6. Success Metric for This Phase

We consider the hypothesis validated enough to build if:
- **At least 12 of 20** interviewees say they would try a paid pilot within the next 2 weeks, AND
- **At least 8 of 20** are comfortable with AI acting in a supervised/approval mode (full autonomy not required at this stage), AND
- No single objection (price, trust, or feature gap) is raised by more than 50% of interviewees without a clear product answer.

If these thresholds aren't met, we do **not** proceed to full MVP build — we revisit positioning, pricing, or feature scope first.

## 7. What Happens After Validation

- Compile findings into a short summary (kept alongside this document).
- Update `04-Customer-Personas.md` with real quotes/behaviors if they differ from hypotheses.
- Update `03-Pricing-Strategy.md` if willingness-to-pay differs materially.
- Feed prioritized feature list directly into `06-Product-Roadmap.md`.
- Recruit the same 20 (plus referrals) as the **Phase 1 pilot cohort** referenced in the Vision doc.

## 8. Timeline

- Week 1–2: Recruit and interview 20 businesses.
- Week 3: Synthesize findings, update documents.
- Week 4: Finalize MVP scope in Product Roadmap based on evidence, not assumption.
