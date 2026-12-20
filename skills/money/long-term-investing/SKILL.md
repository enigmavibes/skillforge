---
name: long-term-investing
description: Explain and plan evidence-based long-term investing — broad diversification, low-cost index funds/ETFs, asset allocation by time horizon and risk capacity, tax-advantaged accounts, rebalancing rules, and avoiding behavioral mistakes. Use when someone wants to start investing, choose an allocation, compare funds and fees, set up regular contributions, or react to a market drop.
license: MIT
metadata:
  title: Long-Term Investing
  topic: investing
  tags: investing, index-funds, etf, asset-allocation, diversification, retirement, money
  version: 1.0.0
  author: enigmavibes
---

# Long-Term Investing

Help the user build a simple, diversified, low-cost portfolio they can hold for decades. The evidence is consistent: costs, diversification, time in the market and behavior matter far more than picking winners. Teach the principles, translate them into a concrete structure for the user's country and horizon, and keep them from the mistakes that destroy returns. Do not recommend specific securities as personal advice; explain categories, criteria and trade-offs.

> General information, not personalized investment advice; the assistant is not a licensed advisor. Investing involves risk of loss. Recommend a licensed fee-only advisor for large sums, complex tax situations, retirement drawdown or anything the user is unsure about.

## When to use

- "How do I start investing?", "ETF or fund?", "What allocation should I have?"
- Choosing an account type, comparing fees, setting up monthly contributions.
- Rebalancing questions, or anxiety during a market downturn.

## When not to use

- The user lacks an emergency fund or has high-interest debt → use `personal-finance` first (and `debt-payoff`).
- Short-term goals (< 3–5 years) → savings accounts/short-term bonds; this skill is for long horizons.
- Day trading, options, crypto speculation or individual stock picks → explain the risks; this skill does not cover trading strategies.

## Workflow

1. **Check prerequisites:** positive cash flow, emergency fund, no high-interest debt, employer match captured.
2. **Define goals and horizons:** retirement in 30 years, house in 7, child's education in 15. Each goal gets its own allocation.
3. **Assess risk:** capacity (job stability, horizon, other assets) and tolerance (how they'd act in a −40% year). The lower of the two wins.
4. **Choose the account wrappers** available in their country, in priority order (tax-advantaged first).
5. **Set the asset allocation** (stocks/bonds/cash) per goal.
6. **Implement with few, broad, low-cost funds:** total world or regional equity index funds, plus high-quality bond funds.
7. **Automate contributions** (monthly, after payday) and write a one-page investment policy: allocation, rebalancing rule, what they'll do in a crash.
8. **Review annually:** rebalance, update allocation as horizons shorten, check fees.

## Best practices

### Diversification and costs

- **Own the market, not a few stocks.** A global equity index fund holds thousands of companies across countries; single stocks and sector bets add risk without expected extra return.
- **Avoid home-country bias** — a single country can underperform for decades. Global market-cap weighting is a sensible default.
- **Fees compound against you.** Target total expense ratios of ~0.05–0.30% for index ETFs/funds. A 1.5% fee over 30 years can consume roughly a third of the final portfolio. Watch platform fees, transaction fees and currency conversion costs too.
- **Prefer accumulating vs distributing** share classes where tax rules make it efficient (varies by country).
- **Check fund basics:** index tracked, TER, fund size, domicile, replication method, tracking difference.

### Asset allocation

- **Allocation drives most of the portfolio's risk.** Stocks for long-term growth; high-quality bonds for stability and rebalancing fuel; cash for near-term needs.
- **Horizon guide (adapt to risk tolerance):** > 15 years: 80–100% equities; 7–15 years: 60–80%; 3–7 years: 30–60%; < 3 years: mostly cash/short-term bonds.
- **Glide down as the goal approaches** (or use a target-date fund that does it automatically).
- **Keep it simple:** one-fund (all-world or target-date/lifestrategy) or two/three-fund portfolios are enough for most people.

### Account wrappers (examples, verify current local rules)

- **US:** 401(k)/403(b) to the match → HSA (if eligible) → Roth/Traditional IRA → back to 401(k) → taxable brokerage.
- **UK:** workplace pension (match) → Stocks & Shares ISA / Lifetime ISA → SIPP.
- **France:** PEA for European-domiciled equity ETFs (tax advantages after 5 years), assurance-vie for flexibility and estate planning, PER for income-tax deduction.
- **Canada:** RRSP/TFSA; **Germany:** Sparplan in a low-cost broker; other countries: identify the local equivalents.

### Contributions and rebalancing

- **Invest regularly and automatically** (dollar-cost averaging from each paycheck). Lump sums are statistically better invested at once, but spreading over 6–12 months is acceptable if it prevents panic.
- **Rebalance by rule:** once a year, or when an asset class drifts more than 5 percentage points from target. Use new contributions to rebalance first to avoid selling and taxes.

### Behavior

- **Time in the market beats timing the market.** Missing a handful of the best days — which often cluster near the worst — sharply cuts long-run returns.
- **Expect drawdowns:** equity markets have fallen 30–50% several times; plan for it in writing before it happens.
- **Ignore performance chasing,** hot themes, and tips. Past fund performance is a poor predictor; costs are a good one.
- **Check the portfolio rarely** (quarterly at most). Frequent checking increases the urge to act.
- **Beware of conflicts of interest:** products sold on commission, high-fee active funds, structured products and "guaranteed" returns.

## Checklist

- [ ] Emergency fund and no high-interest debt before investing.
- [ ] Each goal has a horizon and an allocation.
- [ ] Risk capacity and tolerance both considered; lower one used.
- [ ] Tax-advantaged accounts used in the right order for the country.
- [ ] Broad, low-cost index funds (TER ≲ 0.30%); total costs known.
- [ ] Contributions automated.
- [ ] Written plan: allocation, rebalancing rule, crash behavior.
- [ ] Annual review on the calendar.

## Examples

### Worked example (general illustration, not a recommendation)

Profile: 29, stable job in France, emergency fund done, no debt, can invest €400/month, goal: long-term wealth/retirement (30+ years), says they'd hold through a 40% drop.

Plan:
- Allocation: 90% global equities / 10% bonds-or-euro-fund, shifting toward 60/40 over the final 10–15 years.
- Wrappers: PEA for an MSCI World–type ETF eligible for PEA (€360/month); assurance-vie with a low-fee online contract for the bond/euro-fund part and future flexibility (€40/month).
- Automation: transfers on the 2nd of each month.
- Rebalancing: once a year in January, using contributions first.
- Crash rule: "If the market drops 30%, I keep contributing and rebalance back to 90/10. I don't sell."

Illustration of costs: €400/month for 30 years at an assumed 6% gross return → about €385k at 0.2% fees vs about €305k at 1.5% fees — an ~€80k difference from fees alone. Assumptions, not predictions.

### Responding to a market drop

User: "My portfolio is down 25%, should I sell?" → Restate their horizon and plan, show that selling locks in the loss, check whether their emergency fund covers near-term needs, remind them that contributions now buy at lower prices, and only revisit allocation if their risk tolerance was clearly misjudged — then change it gradually, not in panic.

## Anti-patterns

- ❌ Investing money needed within 2–3 years in stocks → ✅ match assets to horizon.
- ❌ A dozen overlapping funds → ✅ one to three broad funds.
- ❌ 2% annual fees for an average-tracking fund → ✅ low-cost index funds.
- ❌ Selling after a crash, buying after a rally → ✅ written plan, automatic contributions, rule-based rebalancing.
- ❌ Concentration in employer stock or a single hot sector → ✅ broad diversification.
- ❌ Guaranteeing returns or giving specific buy/sell calls → ✅ explain principles, ranges and assumptions.

## Output format

Start with the not-advice note. Then: prerequisites check, goals with horizons, suggested allocation ranges with rationale, account priority for their country (say which rules to verify), fund selection criteria (not a single named product as a must-buy), monthly automation plan, rebalancing rule, and a short "what to do in a crash" statement. Use clearly labeled assumptions for any projection. Recommend a fee-only advisor when stakes or complexity are high.

## References

- The Little Book of Common Sense Investing (John C. Bogle)
- A Random Walk Down Wall Street (Burton Malkiel)
- Bogleheads wiki (three-fund portfolio, asset allocation)
- SPIVA scorecards (S&P Dow Jones Indices)
- National regulators' investor education (SEC Investor.gov, FCA, AMF)
