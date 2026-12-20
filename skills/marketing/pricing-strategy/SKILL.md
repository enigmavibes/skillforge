---
name: pricing-strategy
description: Design and revise pricing using value-based pricing, the right value metric, good-better-best tiers with anchoring, willingness-to-pay research such as Van Westendorp and Gabor-Granger, and careful price-change rollouts. Use when setting prices for a new product or SaaS, restructuring plans, raising prices, designing a pricing page, or deciding on freemium versus trial.
license: MIT
metadata:
  title: Pricing Strategy
  topic: pricing
  tags: pricing, saas, monetization, value-metric, packaging, willingness-to-pay, tiers
  version: 1.0.0
  author: enigmavibes
---

# Pricing Strategy

Help set prices that capture a fair share of the value a product creates, are easy to understand, scale as customers get more value, and can be changed without losing trust. Pricing is usually the highest-leverage, least-worked-on growth lever: a 1% price improvement typically moves profit more than a 1% gain in volume.

General information, not professional financial or legal advice: for regulated industries, public tenders, competition-law questions (e.g. price coordination) or tax treatment, recommend a qualified advisor.

## When to use

- Pricing a new product, SaaS, service, course or freelance offer.
- Restructuring plans and packaging (tiers, add-ons, usage-based components).
- Planning a price increase or grandfathering policy.
- Choosing between freemium, free trial, reverse trial or demo-only.
- Designing or reviewing a pricing page.
- Researching willingness to pay.

## When not to use

- Validating that anyone wants the product at all → use `startup-validation` first.
- Writing the pricing page copy in detail → combine with `copywriting`.
- Running the A/B test mechanics of a price test → use `growth-experiments` for test design.
- Personal salary or freelance rate negotiation tactics → a negotiation skill fits better.

## Workflow

1. **Understand value and segments.** Who buys, what outcome they get, how they'd achieve it otherwise (the next-best alternative and its cost), and how value differs across segments (solo vs team vs enterprise).
2. **Quantify the value.** Estimate the economic value to the customer: time saved × hourly cost, revenue gained, risk reduced, cost replaced. Price is set *below* that value, *above* cost, informed by alternatives.
3. **Choose the value metric.** The unit you charge by (seats, usage, contacts, projects, revenue processed, locations). It should grow with the value the customer receives, be easy to understand and predict, and be hard to game.
4. **Design packaging.** Usually 3 tiers (good-better-best) aligned to segments, plus add-ons for needs only some segments have. Put the features that matter to each segment's buying decision in that segment's tier.
5. **Research willingness to pay.** Customer interviews, Van Westendorp price-sensitivity survey, Gabor-Granger, conjoint for packaging trade-offs, and analysis of win/loss and discount data.
6. **Set price points.** Anchor high, make the middle tier the obvious choice, use annual discounts (typically 15–20%), set an enterprise "contact us" tier when deals need custom terms.
7. **Choose the acquisition model.** Free trial, freemium, reverse trial (start on premium, downgrade to free), or sales-led demo — based on time-to-value and audience.
8. **Test and roll out.** Test on new customers first (geography, cohort or pricing-page variants), measure conversion and revenue per visitor, not just conversion.
9. **Communicate price changes.** Advance notice, clear reasons tied to added value, grandfathering or transition discounts for existing customers.
10. **Review regularly.** At least yearly, and whenever discounts become routine or the product adds major value.

## Best practices

### Value-based thinking

- **Price from value, not from cost-plus or competitor-copying.** Costs set the floor, the customer's value sets the ceiling, alternatives define the reference point.
- **Segment by willingness to pay.** Different customers get very different value; one price for all leaves money on the table at the top and loses the bottom.
- **Talk about price early in discovery.** Avoiding pricing conversations until launch means flying blind.

### Value metric

- **Good value metrics** scale with customer success: contacts in an email tool, active users in collaboration software, transactions for payments, API calls for infrastructure.
- **Avoid metrics that punish adoption.** Charging per seat in a tool that needs whole-team usage discourages invites; consider "active" seats or team-based pricing.
- **Hybrid models are common in 2026:** platform fee + usage (or credits) for AI and infrastructure products where marginal cost is real. Give customers spend controls and predictable bills.

### Tiers and anchoring

- **Three tiers, named by who they're for** ("Solo", "Team", "Business") rather than abstract metals.
- **Highlight the recommended tier** — typically the middle. Most buyers pick it if the anchor above makes it look reasonable.
- **Differentiate tiers by meaningful value**, not by stripping basic features. Put security/admin needs (SSO, audit logs, roles) in higher tiers — they correlate with larger organizations' willingness to pay.
- **Use price endings intentionally.** €49 vs €50 matters less than structure and clarity; B2B often uses round numbers.
- **Show annual prices as a monthly equivalent with the savings stated**, and default the toggle to the option you prefer.

### Willingness-to-pay research

- **Van Westendorp:** ask at what price it is too cheap (quality doubt), a bargain, getting expensive, and too expensive; intersections give an acceptable range. Good for ranges, weak for exact points.
- **Gabor-Granger:** ask purchase likelihood at a sequence of prices to estimate a demand curve.
- **Conjoint analysis** for packaging trade-offs (which features drive willingness to pay).
- **Behaviour beats surveys.** Pricing-page tests on new traffic, real quotes in sales calls, and discount patterns are stronger evidence than stated intent.

### Price changes

- **Raise prices with value and notice.** 30–90 days of notice, explain what's improved, offer annual lock-in at the old price or a phased increase.
- **Grandfather selectively.** Indefinite grandfathering creates legacy plans that block future pricing; time-limit it (e.g. 12 months).
- **Watch churn and downgrade rates by cohort** for 2–3 months after a change.
- **Check legal requirements** for notice periods and contract terms, especially for consumers and for auto-renewals.

### Discounting

- **Make discounts rules-based** (annual prepay, volume, non-profit, education) and time-boxed. Habitual ad-hoc discounting trains buyers to wait and erodes the price.
- **Trade, don't give.** Discount in exchange for something: longer term, case study, upfront payment.

## Checklist

- [ ] Target segments and their next-best alternatives identified.
- [ ] Customer value quantified for each segment.
- [ ] Value metric chosen that scales with value and is easy to predict.
- [ ] Good-better-best tiers aligned to segments; recommended tier highlighted.
- [ ] Willingness-to-pay evidence from at least one research method plus behaviour.
- [ ] Acquisition model (trial, freemium, reverse trial, demo) chosen deliberately.
- [ ] Price test measured on revenue per visitor / ARPA, not just conversion.
- [ ] Price-change plan: notice period, rationale, grandfathering limits.
- [ ] Discount rules documented.
- [ ] Legal and tax checks flagged where relevant.

## Examples

### Value-based calculation (B2B SaaS)

> Product saves an agency's account managers ~4 h/week each on reporting. Loaded cost ≈ €45/h → €180/week ≈ €780/month per account manager. Alternatives: manual spreadsheets (free but costly in time) or a competitor at €39/seat. Capturing 10–20% of value → €78–156 per manager/month. Positioning against the competitor: Team tier at €69/seat with automation they lack; Business at €99/seat with client portal and SSO.

### Tier structure

| | Solo | Team (recommended) | Business |
|---|---|---|---|
| For | Freelancers | Agencies 2–20 | Agencies 20+ |
| Price | €29/mo | €69/seat/mo | €99/seat/mo |
| Clients | 5 | Unlimited | Unlimited |
| Automated reports | Weekly | Daily + custom | Daily + custom |
| Client portal | — | ✓ | White-label |
| SSO, audit log | — | — | ✓ |

### Price increase announcement (outline)

Subject: "Changes to Team plan pricing on April 1" — what changes and when (60 days' notice), what's been added in the last year (3 concrete improvements), what it means for them (old price locked 12 months if they switch to annual before April 1), and a direct contact for questions.

## Anti-patterns

- ❌ Cost-plus or "a bit cheaper than competitor X" → ✅ value-based with alternatives as reference.
- ❌ One price for everyone → ✅ tiers mapped to segments with different willingness to pay.
- ❌ Value metric that penalizes adoption → ✅ one that grows with customer success.
- ❌ Seven plans and a feature matrix with 60 rows → ✅ three clear tiers, key differences visible.
- ❌ Asking "what would you pay?" and trusting the answer → ✅ structured research plus real behaviour.
- ❌ Surprise price hikes → ✅ notice, rationale and a transition offer.
- ❌ Optimizing for signup conversion only → ✅ optimizing revenue per visitor and retention.

## Output format

Deliver: segments and value analysis; recommended value metric with rationale; a tier table (name, target, price, key inclusions, limits); acquisition model; research or test plan; risks and how to monitor them. For price changes, include a timeline and a customer-communication draft. Flag any assumption that should be validated before launch.

## References

- Madhavan Ramanujam & Georg Tacke, *Monetizing Innovation*
- Patrick Campbell / ProfitWell (Paddle) public research on SaaS pricing
- Thomas Nagle & Georg Müller, *The Strategy and Tactics of Pricing*
- Peter van Westendorp, Price Sensitivity Meter
- Kyle Poyar's writing on usage-based and hybrid pricing
