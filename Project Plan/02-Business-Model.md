# AI Business OS Africa — Business Model

## 1. Value Proposition

For small business owners who currently juggle WhatsApp, notebooks, and Excel, AI Business OS Africa is a subscription platform that automates customer replies, inventory, invoicing, and reporting — replacing the need to hire 2–5 staff, for $19–$99/month.

## 2. Target Customers

| Segment | Description | Willingness to pay |
|---|---|---|
| Primary: Retail & boutique shops | 1–5 staff, sell physical goods, active on WhatsApp/Instagram | Medium-high — direct sales impact is visible |
| Secondary: Service businesses (salons, repair shops) | Booking + customer chat heavy, less inventory need | Medium |
| Secondary: Small importers/wholesalers | Higher order value, need invoicing + stock tracking | High |
| Later: Restaurants/food | Menu, orders, delivery coordination | Medium |

See `04-Customer-Personas.md` for detailed profiles.

## 3. Revenue Streams

1. **Subscriptions (primary, ~70% of revenue at scale)** — Basic / Pro / Business tiers. See `13-Pricing-Strategy.md`.
2. **AI Credits (usage-based add-on)** — pay-as-you-go top-ups for AI replies/image generation beyond plan limits.
3. **Premium templates** — invoice themes, storefront themes, campaign templates.
4. **Marketplace commission** — third-party developers sell plugins/integrations; we take a cut (target 20–30%).
5. **AI Agents (premium add-ons)** — Sales Agent, Marketing Agent, Finance Agent, HR Agent sold as $10–$30/month add-ons on top of a base plan.
6. **Payment processing fee** — small percentage on in-platform payment collection (M-Pesa, Airtel Money, Tigo Pesa, card).
7. **Affiliate/referral commissions** — hosting, domains, accounting software, payment gateway partners.
8. **API access** — developers/partners pay for programmatic access to AI and automation features.

Design principle: subscriptions cover the fixed cost of serving a customer; usage-based streams (credits, payments, marketplace) capture upside as the customer grows, without forcing price increases on the base plan.

## 4. Cost Structure

| Cost | Notes |
|---|---|
| AI inference (LLM API calls) | Largest variable cost; must be metered via AI Credits so heavy users don't erode margin |
| Cloud infrastructure (hosting, DB, storage) | Vercel/Railway + Postgres — scales with usage |
| Payment processing fees | Pass-through mostly, small margin on top |
| Customer support | Initially founder-led; automate with AI support agent as we scale |
| Customer acquisition | Local sales/onboarding for first 100–1,000 customers; shift to referral + content after |

## 5. Unit Economics (illustrative — validate with real data)

- Target blended ARPU: **$30/month**
- Target gross margin: **70%+** after AI and infra costs
- Target CAC payback: **under 3 months** for direct sales-assisted onboarding
- Target monthly logo churn: **under 5%** (SME SaaS in emerging markets typically churns higher than developed-market SaaS — this must be tracked closely and is a key risk)

## 6. Growth Loops

1. **WhatsApp visibility loop**: every AI-answered customer chat is a soft product demo to that customer's network.
2. **Marketplace loop**: more businesses → more attractive to developers → more plugins → more reasons to stay.
3. **Referral loop**: business owners refer other owners (trade associations, markets, supplier networks) — incentivize with subscription credit.

## 7. Moat (why this is defensible over time)

- **Data moat**: transaction and inventory history becomes valuable for credit scoring / lending partnerships — a data asset competitors can't replicate quickly.
- **Workflow lock-in**: once inventory, invoicing, and chat history live in the platform, switching cost is high.
- **Local payment integration**: M-Pesa/Airtel/Tigo Pesa integration work is a real barrier to entry for global competitors.
- **Distribution via WhatsApp**: no app download required, lowering acquisition friction vs. app-based competitors.

## 8. Key Risks & Assumptions to Validate

- Will owners trust an AI to answer customers and quote prices without review? (Mitigate: approval mode before full autonomy.)
- Is $19–$99/month affordable relative to current tool spend (often $0)? Must prove ROI in the first week.
- Payment collection and subscription billing reliability with mobile money.
- Data connectivity — offline/low-bandwidth resilience matters in this market.

## 9. 3-Phase Business Model Evolution

1. **Phase 1 (0–1,000 customers)**: Subscription-only, manual onboarding, prove retention.
2. **Phase 2 (1,000–10,000)**: Add AI credits, agents, marketplace; automate onboarding and support.
3. **Phase 3 (10,000+)**: Add embedded finance (lending, payments float) using transaction data — highest-margin, highest-moat revenue stream.
