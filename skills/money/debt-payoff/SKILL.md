---
name: debt-payoff
description: Build a dated plan to get out of consumer debt — debt inventory, avalanche vs snowball, freeing cash flow, refinancing and consolidation trade-offs, negotiating with lenders, avoiding new debt and tracking progress. Use when someone has credit cards, personal, car or student loans to pay down, is choosing a payoff method, or considers consolidation or a balance transfer.
license: MIT
metadata:
  title: Debt Payoff Plan
  topic: debt
  tags: debt, debt-payoff, avalanche, snowball, credit-cards, refinancing, money
  version: 1.0.0
  author: enigmavibes
---

# Debt Payoff Plan

Turn a pile of debts into a dated plan with a single next action. The math favors paying the highest interest rate first; psychology sometimes favors quick wins. Pick the method the user will stick with, find extra monthly cash, lower interest where it's genuinely cheaper, stop new borrowing, and make progress visible. Be non-judgmental: debt is common and fixable.

> General information, not professional financial or legal advice. If minimum payments can't be met, collectors are involved, or bankruptcy/insolvency is being considered, recommend a non-profit credit counselor or a qualified debt advice service/lawyer in the user's country — and warn against fee-charging "debt relief" companies that promise to make debt disappear.

## When to use

- "How do I pay off my credit cards/loans faster?", "Snowball or avalanche?"
- Considering a consolidation loan, balance transfer, refinancing or a debt settlement offer.
- Building a payoff timeline or staying motivated mid-way.

## When not to use

- General money priorities (emergency fund vs investing) → use `personal-finance`.
- Building the monthly budget that funds the plan → use `budgeting`.
- Mortgage strategy or business debt → general principles apply, but recommend a professional for specifics.

## Workflow

1. **List every debt:** lender, type, balance, APR/interest rate, minimum payment, due date, promotional rate expiry, prepayment penalties, secured or unsecured.
2. **Stabilize:** confirm minimums on every debt are payable and set to autopay; keep a starter emergency fund (~1 month of essentials) so emergencies don't go back on the card.
3. **Find the monthly payoff budget:** total amount available for debt beyond minimums, from `budgeting` (cuts, sold items, side income, windfalls).
4. **Choose the method:** avalanche, snowball or hybrid (below).
5. **Look for cheaper interest:** negotiate rates, balance transfer, consolidation loan, refinancing — only if total cost goes down and behavior risk is managed.
6. **Simulate the schedule:** months to payoff and total interest for each option; show the difference.
7. **Lock in behavior:** stop using cards being paid off, remove saved cards from shopping sites, set up rollover payments.
8. **Track monthly** and celebrate milestones; adjust when income or expenses change.

## Best practices

### Choosing the method

- **Avalanche (highest interest rate first):** pays the least interest and finishes soonest. Default recommendation when rates differ meaningfully.
- **Snowball (smallest balance first):** faster early wins; proven to help motivation. Good when the user has many small debts or has abandoned plans before.
- **Hybrid:** knock out one or two tiny balances first for momentum, then switch to avalanche.
- **Rollover is the engine:** when a debt is paid, its whole payment rolls into the next target — the total monthly debt payment never decreases until everything is gone.
- **Quantify the trade-off** (e.g., "snowball costs €180 more interest but gives a first payoff in 2 months instead of 7") and let the user choose.

### Lowering the interest rate

- **Call the lender and ask** for a lower APR or a hardship program; mention on-time history and competing offers. It often works for credit cards.
- **Balance transfer cards (0% for 12–21 months):** worthwhile only if the fee (typically 3–5%) is less than interest saved, the balance can be cleared before the promo ends, and the user won't run the old card up again.
- **Consolidation loan:** a fixed-rate personal loan below the current average rate simplifies payments. Compare total cost (fees + interest over the term) — a longer term can lower the monthly payment while raising total interest.
- **Student loans:** check income-driven repayment, forgiveness programs or deferment options before refinancing public loans into private ones (refinancing can forfeit protections).
- **Never convert unsecured debt into secured debt** (home equity, car title) without professional advice — it puts the house or car at risk.

### Freeing cash flow

- **Temporary aggressive budget** for a defined period (e.g., 12 months) is easier to sustain than "forever".
- **Direct windfalls** (tax refunds, bonuses, gifts) at least 50% to the target debt.
- **Sell unused items;** consider short-term extra income.
- **Pay more than once a month** if interest is calculated on daily balances.

### Avoiding new debt

- **Keep the starter emergency fund** — it's what breaks the cycle.
- **Use debit or cash for variable spending** during payoff if cards are a trigger.
- **Don't close old cards automatically:** closing can affect credit utilization and history in some scoring systems; keep them open and unused unless there's an annual fee or temptation is too high.
- **Treat buy-now-pay-later as debt** — list it and stop new plans.

### Warning signs needing professional help

- Minimums exceed what the budget can cover; using one credit line to pay another.
- Collection calls, court letters, wage garnishment threats.
- Offers from companies asking for upfront fees to "settle" debts. Point to non-profit credit counseling (e.g., NFCC members in the US, StepChange or Citizens Advice in the UK, the *commission de surendettement* via Banque de France in France).

## Checklist

- [ ] Every debt listed with balance, rate, minimum, due date and terms.
- [ ] All minimums on autopay; starter emergency fund in place.
- [ ] Monthly extra payment amount defined from the budget.
- [ ] Method chosen with the interest/time trade-off shown.
- [ ] Lender negotiation and cheaper-rate options evaluated by total cost.
- [ ] Rollover schedule with a projected debt-free date.
- [ ] New-debt triggers removed; BNPL counted.
- [ ] Monthly tracking and milestones set; professional help suggested if warning signs exist.

## Examples

### Avalanche vs snowball (worked)

Extra available: €400/month on top of minimums (total debt budget €655/month).

| Debt | Balance | APR | Minimum |
|------|--------:|----:|--------:|
| Store card | €600 | 26% | €25 |
| Credit card A | €4,200 | 21% | €110 |
| Personal loan | €6,500 | 8% | €160 |
| Credit card B | €1,800 | 17% | €60 |

- **Avalanche order (by rate):** Store card 26% → Card A 21% → Card B 17% → Loan 8%. Payoffs at months 2, 13, 16, 23. Total interest ≈ €1,600.
- **Snowball order (by balance):** Store card €600 → Card B €1,800 → Card A €4,200 → Loan €6,500. Payoffs at months 2, 7, 16, 23. Total interest ≈ €1,655.
- Reading it: here the smallest balance also has the highest rate, so both start the same. Avalanche saves only ~€55; snowball clears a second debt 6 months sooner. With such a small gap, snowball is a reasonable choice if motivation is the risk. Both are debt-free in 23 months with the €655/month total held constant.
- Option: a 0% balance transfer for Card A (fee 3% = €126) would save most of Card A's ~€500+ interest over its payoff period — only if the old card is not reused and the balance is cleared before the promo ends.

Present the exact schedule from a calculation (spreadsheet or code) when the user provides real numbers; don't approximate when precision matters.

## Anti-patterns

- ❌ Paying a little extra on every debt → ✅ minimums everywhere, all extra on one target.
- ❌ Lowering the total payment when a debt is cleared → ✅ roll the freed payment into the next target.
- ❌ Consolidating, then running cards up again → ✅ consolidation only with spending triggers addressed.
- ❌ Draining all savings to pay debt → ✅ keep a starter emergency fund.
- ❌ Paying upfront fees to a "debt relief" company → ✅ non-profit credit counseling.
- ❌ Securing card debt against the home → ✅ professional advice before converting unsecured to secured debt.

## Output format

Start with the general-information note. Provide: the debt table (sorted by chosen method), the monthly payment plan with rollover, projected payoff date and total interest for avalanche vs snowball (computed, with assumptions), cheaper-rate options with their total-cost comparison, the first three actions this week, and when to seek a credit counselor. Keep the tone encouraging and factual.

## References

- Consumer Financial Protection Bureau (debt and credit card guides)
- National Foundation for Credit Counseling (US); MoneyHelper and StepChange (UK); Banque de France (surendettement)
- Research on debt snowball motivation (Kellogg School of Management, Harvard Business Review coverage)
