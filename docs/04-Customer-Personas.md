# AI Business OS Africa — Customer Personas

*Personas below are working hypotheses based on the target market described in the Vision and Business Model docs. Validate and refine with real interviews during Phase 1 (20 pilot businesses).*

---

## Persona 1: "Amina" — The Boutique Owner (Primary)

- **Age:** 29–40
- **Business:** Clothing/fashion boutique, 1–3 staff, sells in-store and via Instagram/WhatsApp
- **Location:** Urban/peri-urban (Dar es Salaam, Nairobi, Kampala)
- **Tech comfort:** Smartphone-native, uses WhatsApp Business and Instagram daily, not comfortable with spreadsheets
- **Current tools:** WhatsApp, a notebook for stock, mobile money for payments

**Pain points**
- Loses sales replying late to WhatsApp messages at night or while serving in-store customers
- Doesn't know real profit margin after expenses
- Restocks by guesswork; sometimes overstocks slow items, runs out of bestsellers

**Goals**
- Never miss a customer message
- Know exactly what's making money
- Spend less time on admin, more time sourcing new stock

**Why she'd buy:** "It answers my customers even when I'm asleep or busy, and tells me what to restock."
**Objection to overcome:** "Will it say the wrong price or promise something I can't deliver?" → needs an approval/oversight mode early on.
**Fit tier:** Basic → Pro as she adds staff and channels.

---

## Persona 2: "David" — The Electronics/Import Retailer

- **Age:** 30–45
- **Business:** Sells imported electronics/appliances, higher order value, 2–5 staff
- **Location:** Urban commercial district
- **Tech comfort:** Moderate; uses Excel for some records, WhatsApp Business for sales

**Pain points**
- Manual invoicing is slow and error-prone for higher-value orders
- Customers ask for payment plans/reminders he has no system for
- Needs to track supplier costs vs. sale price precisely to protect thin margins on big-ticket items

**Goals**
- Professional-looking invoices and receipts
- Automated payment reminders to reduce late payments
- Clear per-product profit tracking

**Why he'd buy:** "It makes me look more professional and chases payments so I don't have to."
**Fit tier:** Pro → Business, likely an early adopter of the Finance Agent add-on.

---

## Persona 3: "Grace" — The Salon/Service Business Owner

- **Age:** 25–38
- **Business:** Hair/beauty salon or barbershop, booking-driven, 1–4 staff
- **Location:** Urban/suburban
- **Tech comfort:** High social media usage (Instagram/TikTok for showcasing work), less inventory-focused

**Pain points**
- No-shows and scheduling chaos over WhatsApp
- Wants to market services/promotions but has no time to post consistently
- Wants repeat customers to come back but has no follow-up system

**Goals**
- Automated appointment booking and reminders
- Auto-posting of new looks/promotions to social media
- Customer follow-ups to drive repeat visits

**Why she'd buy:** "It fills my calendar and keeps my Instagram active without me doing it every day."
**Fit tier:** Basic → Pro; strong candidate for Marketing Agent add-on.

---

## Persona 4: "Joseph" — The Wholesaler/Distributor (Secondary, higher ARPU)

- **Age:** 35–55
- **Business:** Wholesale/distribution to smaller retailers, larger inventory, multiple staff
- **Location:** Regional trade hub
- **Tech comfort:** Lower personally, but employs younger staff who are comfortable with apps

**Pain points**
- Complex multi-SKU inventory across many customers
- Needs accurate financial reporting for potential loans/credit
- Managing staff who each interact with customers on WhatsApp

**Goals**
- Multi-user access with visibility/control
- Reliable financial reports usable for credit applications
- Inventory accuracy across high SKU count

**Why he'd buy:** "It gives me the financial record I need to grow and borrow, and keeps my staff accountable."
**Fit tier:** Business tier, multi-seat, likely earliest adopter of any future lending/credit product.

---

## Anti-Persona (who this is NOT for, initially)

- Large enterprises/chains needing multi-entity consolidation, ERP-level complexity, or SSO — direct to future Enterprise tier, don't build for them now.
- Businesses with no digital presence at all (fully offline, no smartphone) — not reachable via WhatsApp-first product; deprioritize until a lighter-weight channel exists.

## How Personas Map to Product Priorities

| Persona | Must-have MVP feature |
|---|---|
| Amina (Boutique) | WhatsApp AI auto-reply, inventory, restock alerts |
| David (Electronics) | Invoicing, payment reminders, profit tracking |
| Grace (Salon) | Booking/reminders, social auto-posting |
| Joseph (Wholesaler) | Multi-user, financial reporting, high SKU support |

This table should directly inform MVP scope in `06-Product-Roadmap.md` — every MVP feature should trace back to at least one persona's must-have need.
