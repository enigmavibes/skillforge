---
name: accounting-basics
description: Explain and apply core accounting for founders, freelancers and managers — the three financial statements and how they connect, accrual vs cash, margins and unit economics, and practical cash-flow management and forecasting. Use when reading a P&L, balance sheet or cash-flow statement, building a simple model, computing CAC/LTV or runway, or improving cash flow.
license: MIT
metadata:
  title: Accounting Basics
  topic: accounting
  tags: accounting, finance, cash-flow, unit-economics, financial-statements, startups, small-business
  version: 1.0.0
  author: enigmavibes
---

# Accounting Basics

> General information, not professional accounting, tax or investment advice. Recommend a qualified accountant for tax filings, statutory accounts, audits, VAT/sales tax and entity structure.

Help non-accountants understand their numbers well enough to make decisions: what the business earned, what it owns and owes, and where the cash went. Always show formulas and assumptions, state which accounting basis is used, and distinguish profit from cash — the gap between them is where most small businesses fail.

## When to use

- Reading or explaining a P&L (income statement), balance sheet or cash-flow statement.
- Choosing or understanding cash vs accrual accounting.
- Calculating margins, break-even, CAC, LTV, payback, burn and runway.
- Building a simple 12-month cash forecast or budget.
- Diagnosing "we're profitable but have no cash".

## When not to use

- Fundraising narrative and full projections → use `business-plan`.
- Personal budgeting → personal finance skills.
- Pricing a freelance service → use `freelancing`.
- Tax optimization, legal structure, audits → recommend an accountant.

## Workflow

1. **Clarify the question and context.** Decision to make, business model (SaaS, services, e-commerce, marketplace), country/standard (US GAAP, IFRS, local GAAP), accounting basis, period.
2. **Get the data.** Statements or raw figures; note what's missing.
3. **Explain the statements in plain language** and how they tie together.
4. **Compute the relevant metrics** with formulas shown.
5. **Interpret:** trends, benchmarks for the business type, red flags.
6. **Recommend actions** (pricing, costs, collections, payment terms, financing) and what to check with an accountant.

## Best practices

### The three statements

- **Income statement (P&L):** revenue − cost of goods sold (COGS) = gross profit; − operating expenses (OpEx: salaries, rent, marketing, R&D) = operating profit (EBIT); − interest and taxes = net income. Covers a period.
- **Balance sheet:** assets = liabilities + equity, at a point in time. Assets: cash, accounts receivable, inventory, equipment. Liabilities: accounts payable, loans, deferred revenue, accrued expenses. Equity: capital invested + retained earnings.
- **Cash-flow statement:** cash from operating, investing (capex) and financing (loans, equity) activities. Starts from net income and adjusts for non-cash items (depreciation) and working-capital changes.
- **How they connect:** net income flows into retained earnings (balance sheet) and is the starting line of operating cash flow; the ending cash on the cash-flow statement equals cash on the balance sheet.

### Accrual vs cash

- **Cash basis:** record when money moves. Simple; common for very small businesses and freelancers where allowed.
- **Accrual basis:** record revenue when earned and expenses when incurred, regardless of payment. Required for larger companies under GAAP/IFRS and gives a truer picture of performance.
- **Example:** a €12,000 annual SaaS subscription paid in January = €12,000 cash in January but €1,000 revenue per month on accrual; the rest sits as deferred revenue (a liability).
- **Profit ≠ cash.** Growth often consumes cash: you pay salaries and inventory before customers pay invoices.

### Margins and unit economics

- **Gross margin = (revenue − COGS) ÷ revenue.** Typical: software 70–85%, services 30–50%, e-commerce 30–50%, restaurants 60–70% before labor. Low gross margin limits everything downstream.
- **Contribution margin** = revenue − variable costs per unit; tells you what each sale contributes to fixed costs.
- **Break-even units = fixed costs ÷ contribution margin per unit.**
- **CAC** = sales + marketing spend ÷ new customers acquired in the period (be explicit about what's included).
- **LTV** ≈ average monthly revenue per customer × gross margin % ÷ monthly churn rate. Cap lifetime assumptions (e.g. 3–5 years) to avoid fantasy.
- **LTV:CAC ≥ 3** and **CAC payback ≤ 12–18 months** are common SaaS health benchmarks; payback = CAC ÷ (monthly revenue per customer × gross margin).

### Cash-flow management

- **Burn rate** = cash out − cash in per month (net burn). **Runway** = cash ÷ net burn. Start fundraising or cost actions with ≥ 6–9 months runway left.
- **Working-capital levers:** invoice immediately, shorten payment terms, take deposits, offer annual prepay discounts, chase receivables weekly, negotiate longer supplier terms, keep inventory lean.
- **Track DSO** (days sales outstanding) = accounts receivable ÷ revenue × days. Rising DSO is an early warning.
- **13-week cash forecast** for tight situations: weekly opening cash + expected receipts − payments = closing cash. Update weekly; compare to actuals.
- **Separate tax money** (VAT/sales tax collected and income tax provisions) into its own account — it's not yours.
- **Keep a cash buffer** of 3–6 months of fixed costs for small businesses.

### Good hygiene

- **Separate business and personal accounts and cards.**
- **Reconcile bank accounts monthly** against bookkeeping software (Xero, QuickBooks, Pennylane, Sage, etc.).
- **Close the books monthly** and review P&L vs budget.
- **Keep receipts and invoices** for the legally required period (often 6–10 years depending on country).

## Checklist

- [ ] Accounting basis (cash/accrual) and standard stated.
- [ ] Statements explained and tied together (net income → retained earnings and cash flow).
- [ ] Profit vs cash difference explained with the working-capital drivers.
- [ ] Gross and contribution margins computed and benchmarked.
- [ ] Unit economics (CAC, LTV, payback) calculated with assumptions shown.
- [ ] Burn and runway computed; cash forecast built if cash is tight.
- [ ] Receivables, payables and tax set-asides reviewed.
- [ ] Recommendations prioritized; accountant flagged for tax/legal items.

## Examples

### "Profitable but no cash"

A design agency shows €18k profit in Q1 but cash fell €25k.

| Driver | Effect on cash |
|---|---|
| Net income | +€18k |
| Receivables grew (clients on net 60) | −€31k |
| Paid annual software upfront (prepaid expense) | −€6k |
| Bought laptops (capex, not in P&L except depreciation) | −€7k |
| Depreciation (non-cash) | +€1k |
| **Change in cash** | **−€25k** |

Actions: move new clients to net 14 + 30% deposit; weekly receivables follow-up; DSO target from 62 to 35 days.

### Unit economics (SaaS)

- ARPA €80/month, gross margin 80%, monthly churn 2.5%, CAC €900.
- LTV ≈ 80 × 0.8 ÷ 0.025 = €2,560 → LTV:CAC ≈ 2.8 (slightly below 3).
- Payback = 900 ÷ (80 × 0.8) ≈ 14 months.
- Levers: reduce churn to 1.8% → LTV ≈ €3,556 (ratio ≈ 4.0), or raise ARPA via annual plans.

## Anti-patterns

- ❌ Treating revenue or bookings as cash → ✅ separate cash forecast.
- ❌ LTV with no churn cap or using revenue instead of gross margin → ✅ margin-based, capped lifetime.
- ❌ Blended CAC hiding paid channel costs → ✅ CAC by channel, with definitions.
- ❌ Spending collected VAT/sales tax → ✅ separate tax account.
- ❌ Annual-only review → ✅ monthly close and weekly cash look when tight.
- ❌ Giving tax-structuring advice → ✅ general principles and a referral to an accountant.

## Output format

Start with the not-professional-advice note. Show computations as formula → numbers → result, in tables where useful; state all assumptions. Finish with 3–5 prioritized actions and an explicit "check with your accountant" list for tax, legal and compliance items.

## References

- IFRS Conceptual Framework / US GAAP (FASB ASC) for definitions
- "Financial Intelligence" — Karen Berman & Joe Knight
- "Accounting Made Simple" — Mike Piper
