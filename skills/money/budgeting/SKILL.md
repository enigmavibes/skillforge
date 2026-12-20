---
name: budgeting
description: Build a realistic budget the user will actually keep — tracking real spending, choosing between zero-based and 50/30/20 methods, sinking funds for irregular costs, automating transfers, and a lightweight weekly and monthly review. Use when someone wants to start a budget, never has money left at month-end, has irregular income, or wants to fix a budget that keeps failing.
license: MIT
metadata:
  title: Budgeting
  topic: budgeting
  tags: budgeting, money, personal-finance, saving, sinking-funds, spending, cash-flow
  version: 1.0.0
  author: enigmavibes
---

# Budgeting

A budget is a plan for money before it arrives, not a diary of regret. Start from real numbers, pick a method that fits the person's temperament, plan for the irregular expenses that wreck most budgets, automate the boring parts and keep reviews short enough to survive. The goal is a positive margin every month, pointed at the user's priorities.

> General information, not professional financial advice. If the user can't cover essentials or minimum debt payments, recommend a non-profit credit counselor or local debt advice service.

## When to use

- "Help me make a budget", "Where does my money go?", "I'm always broke at the end of the month."
- Irregular or freelance income; couples merging finances.
- A budget exists but keeps being abandoned.

## When not to use

- Deciding priorities between saving, debt and investing → use `personal-finance`.
- Building a specific debt payoff schedule → use `debt-payoff`.
- Investment choices → use `long-term-investing`.

## Workflow

1. **Collect real data.** Export 2–3 months of bank and card transactions. Use net (take-home) income.
2. **Categorize** into: fixed essentials (rent, utilities, insurance, minimum debt payments), variable essentials (groceries, transport, health), irregular (annual subscriptions, car maintenance, gifts, holidays) and discretionary (dining, shopping, hobbies).
3. **Find the leaks.** Subscriptions, fees, impulse categories; annualize them ("€14/month = €168/year").
4. **Pick a method** (below) and set targets per category, starting from current reality, not an ideal.
5. **Create sinking funds** for irregular expenses: annual cost ÷ 12 set aside monthly.
6. **Automate on payday:** savings, sinking funds, bills. Spend from what remains.
7. **Review:** 10 minutes weekly (categorize, check variable categories), 30 minutes monthly (compare plan vs actual, adjust next month).

## Best practices

### Choosing a method

- **Zero-based (every unit has a job):** income − all allocations = 0. Best for tight budgets, debt payoff and people who like detail. Tools: YNAB, Actual Budget, a spreadsheet.
- **50/30/20:** 50% needs, 30% wants, 20% savings and extra debt payments. Best as a simple guardrail for people with comfortable margins. In high-cost cities needs often exceed 50% — then adjust to 60/20/20 rather than abandon it.
- **Pay-yourself-first / anti-budget:** automate savings and fixed bills first, spend the rest freely. Best for people who hate tracking but have stable spending.
- **Envelope / cash-stuffing (physical or digital):** fixed amounts per variable category; when it's empty, spending stops. Great for overspending on groceries/dining.

### Making it realistic

- **Budget from actuals, then improve 10–15% per month** — drastic cuts on day one fail.
- **Include a "fun money" line** for each adult; zero discretionary spending leads to binges.
- **Include a buffer line** (2–5% of income) for things you forgot.
- **Plan for annual costs explicitly** — they are the #1 reason "unexpected" expenses keep happening. Typical sinking funds: car maintenance/insurance, gifts and holidays, annual subscriptions, medical, home/appliance repairs, travel.
- **Keep categories few** (10–15). Too many makes tracking a chore.

### Irregular income

- **Budget on the lowest typical month** (e.g., the lowest of the last 6–12 months).
- **Use a holding account:** all income lands there; pay yourself a fixed "salary" each month from it.
- **Surplus months** fill the buffer, then taxes (set aside 25–35% of freelance income or the local equivalent until estimates are known), then goals.

### Automation

- **Split accounts by purpose:** bills account, spending account (debit card), savings/sinking-fund sub-accounts (many banks offer "pots" or "spaces").
- **Schedule transfers for the day after payday.**
- **Align bill due dates** with payday when possible.

### Couples

- **Choose a structure:** fully joint, fully separate, or "yours, mine, ours" with proportional contributions to shared costs (by income share). Agree on a no-questions personal spending amount and a threshold above which purchases are discussed.

## Checklist

- [ ] Based on 2–3 months of real transactions and net income.
- [ ] Categories split into fixed, variable, irregular, discretionary.
- [ ] Method chosen to fit the user's temperament.
- [ ] Sinking funds cover all known annual/irregular costs.
- [ ] Fun money and a small buffer included.
- [ ] Savings and bills automated on payday.
- [ ] Positive margin assigned to a priority (emergency fund, debt, goals).
- [ ] Weekly and monthly review scheduled.

## Examples

### Zero-based budget (worked)

Net income: €2,400/month.

| Category | Planned | Notes |
|----------|--------:|-------|
| Rent + charges | 850 | Fixed |
| Utilities + internet + phone | 120 | Fixed |
| Insurance | 45 | Fixed |
| Transport pass | 75 | Fixed |
| Groceries | 300 | Was 380 — target −20% via meal planning |
| Health | 30 | Variable |
| Sinking funds | 190 | Gifts 50 · Car/bike 40 · Travel 80 · Annual subs 20 |
| Dining & going out | 160 | Was 260 |
| Shopping & hobbies | 90 | |
| Fun money | 60 | No justification needed |
| Buffer | 50 | Unplanned small costs |
| Emergency fund | 300 | Automated, day after payday |
| Extra debt payment | 130 | Credit card avalanche |
| **Total** | **2,400** | Income − allocations = 0 |

Leaks found: three overlapping streaming services (€38/month → keep one, save €312/year), €9/month bank fee (switch to a no-fee account).

### 50/30/20 quick check

Net €3,000 → needs €1,500, wants €900, savings/debt €600. If rent alone is €1,300, flag it: needs will run ~60%; trim wants to 20% and keep savings at 20%.

## Anti-patterns

- ❌ Budgeting from guesses → ✅ start from exported transactions.
- ❌ Cutting all fun spending → ✅ a modest fun-money line keeps the budget sustainable.
- ❌ Treating annual bills as emergencies → ✅ sinking funds funded monthly.
- ❌ Saving what's left at month-end → ✅ automate savings first.
- ❌ 40 categories tracked to the cent → ✅ 10–15 categories, reviewed weekly.
- ❌ Abandoning the budget after one bad month → ✅ adjust the plan; a budget is revised, not passed or failed.

## Output format

Start with the general-information note. Present: a one-line diagnosis (income, spending, margin), the recommended method and why, a category table (planned vs current), the sinking-fund list with monthly amounts, the automation schedule (what moves where, on which day), and the three highest-impact changes. Use the user's currency and ask for missing numbers rather than inventing them.

## References

- Consumer Financial Protection Bureau budgeting worksheets
- MoneyHelper (UK) budget planner
- I Will Teach You to Be Rich (Ramit Sethi) — conscious spending plan
- All Your Worth (Elizabeth Warren & Amelia Warren Tyagi) — balanced money formula
