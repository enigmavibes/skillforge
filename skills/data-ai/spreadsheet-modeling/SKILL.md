---
name: spreadsheet-modeling
description: Build and audit spreadsheet models in Excel or Google Sheets that are easy to trust, with separated inputs, calculations and outputs, consistent formulas, named ranges, built-in checks and scenario switches. Use when creating a financial model, forecast, budget, pricing or capacity model, cleaning up an inherited workbook, or reviewing a spreadsheet for errors.
license: MIT
metadata:
  title: Spreadsheet Modeling
  topic: spreadsheets
  tags: spreadsheets, excel, google-sheets, financial-modeling, forecasting, scenarios, formulas
  version: 1.0.0
  author: enigmavibes
---

# Spreadsheet Modeling

Produce workbooks that another person can open, understand in ten minutes, change one assumption in, and trust the result. Structure beats cleverness: inputs in one place, one formula per row, every number traceable, and checks that shout when something breaks.

> General information, not professional financial or accounting advice. For models feeding investment decisions, fundraising, tax or statutory reporting, recommend review by a qualified accountant or financial professional.

## When to use

- Building a forecast, budget, unit-economics, pricing, headcount or capacity model.
- Inheriting a messy workbook that nobody trusts.
- Reviewing a spreadsheet before it informs a decision.
- Adding scenarios or sensitivity analysis to an existing model.

## When not to use

- Exploring raw data or cleaning large datasets → use `exploratory-data-analysis` (or a database/Python).
- Designing charts for a presentation → use `data-visualization`.
- Statistical uncertainty around estimates → use `statistical-thinking`.

## Workflow

1. **Clarify the question and the decision.** What output matters (cash runway, break-even price, hires per quarter), at which granularity (monthly, by product), over what horizon.
2. **Sketch the logic on paper.** Outputs ← calculations ← drivers/inputs. Keep only drivers that move the answer.
3. **Lay out the workbook.** `README` → `Inputs` → `Calc` sheets → `Outputs` → `Checks`. One timeline per model, same columns on every calc sheet.
4. **Enter inputs with units and sources.** Each assumption: value, unit, source/owner, date, note.
5. **Build calculations row by row.** One formula per row, copied across the whole timeline; no hard-coded numbers inside formulas.
6. **Add checks.** Balance checks, totals that must reconcile, sign checks, a master check cell visible on every sheet.
7. **Add scenarios and sensitivities.** Scenario selector driving inputs; data table or tornado on the 3–5 most important drivers.
8. **Review.** Trace precedents on key outputs, stress test with extreme inputs, have someone else change an assumption and explain the effect.

## Best practices

### Structure

- **Separate inputs, calculations and outputs.** Inputs on dedicated sheets (or a clearly marked block), never typed into calculation rows.
- **Flow left-to-right, top-to-bottom.** Formulas reference cells above or to the left and earlier sheets; avoid backward references that make tracing painful.
- **One consistent timeline.** Same start date and column per period on every calc sheet so column F always means the same month.
- **Color convention:** inputs in blue font on light-yellow fill, formulas in black, links to other sheets in green. Document it in the README.
- **README sheet:** purpose, owner, version/date, how to use, sheet map, key assumptions, known limitations.

### Formulas

- **One formula per row, consistent across columns.** An inconsistent formula in the middle of a row is the classic silent error; Excel's "inconsistent formula" flag and `Ctrl+[` help find them.
- **No hard-coded numbers in formulas.** `=B5*1.2` hides an assumption; put `1.2` in Inputs with a name.
- **Keep formulas short.** If a formula needs more than ~2 nested functions, split it into helper rows. Use `LET` (Excel/Sheets) to name intermediate steps.
- **Prefer robust lookups.** `XLOOKUP` / `INDEX-MATCH` over `VLOOKUP` with hard column numbers; exact match by default.
- **Avoid volatile and fragile functions** (`INDIRECT`, `OFFSET`, whole-column references in big models) — they slow recalculation and break on restructuring.
- **No circular references** unless deliberately designed (interest on average cash) with a circuit-breaker switch.

### Names and tables

- **Use named ranges for key inputs** (`tax_rate`, `churn_monthly`) so formulas read like sentences.
- **Use structured tables** (Excel Tables / Sheets named ranges) for lists and data so formulas extend automatically.
- **Units in labels.** "Price (€/month)", "Churn (% monthly)" — mixing monthly and annual rates is a top error source.

### Checks and integrity

- **Build checks as formulas returning 0 when OK.** Balance sheet balances, sum of parts = total, cash never negative unless flagged.
- **Master check:** `=IF(SUM(Checks!C:C)=0,"OK","ERROR")` displayed at the top of every output sheet.
- **Data validation on inputs** (lists, min/max) to block impossible values.
- **Protect formula cells** in shared models; leave input cells unlocked.

### Scenarios and sensitivity

- **Scenario selector:** a single cell (Base / Upside / Downside) driving `CHOOSE` or `XLOOKUP` over scenario columns in Inputs.
- **Sensitivity tables** (Data Table in Excel, or a manual grid) for two key drivers against the main output.
- **Tornado ranking:** flex each driver ±20% and rank output impact to show which assumptions matter most.

## Checklist

- [ ] README with purpose, owner, version, sheet map and conventions.
- [ ] Inputs isolated, labeled with units and sources, color-coded.
- [ ] No hard-coded numbers inside formulas.
- [ ] One consistent formula per row across the timeline.
- [ ] Key inputs named; lookups use `XLOOKUP`/`INDEX-MATCH`.
- [ ] Checks sheet with master check visible on outputs.
- [ ] Scenario switch and sensitivity on top drivers.
- [ ] No unintended circular references or `#REF!`/`#N/A` errors.
- [ ] Stress-tested with zero, negative and extreme inputs.
- [ ] Reviewed by a second person.

## Examples

### Before

```
Revenue row:   =1200*49   =1260*49   =1323*49*1.05   =1389*52
```
Hard-coded customers and prices, a hidden price increase in month 3, an inconsistent formula in month 4.

### After

```
Inputs!   start_customers = 1,200      growth_monthly = 5.0%
          price_month     = €49        price_increase_month = 2027-04  price_increase = 6%

Calc!     Row 5  Customers  =IF(F$2=start_date, start_customers, E5*(1+growth_monthly))
          Row 6  Price      =price_month*IF(F$2>=price_increase_month, 1+price_increase, 1)
          Row 7  Revenue    =F5*F6
Checks!   Revenue total vs sum of product lines  =ROUND(SUM(Calc!F7:AM7)-Outputs!C4,2)
```
Every number is an input with a name, every row has one formula, and the check returns 0.

### Scenario selector

```
Inputs!C3: scenario = "Base"   (data validation: Base, Upside, Downside)
growth_monthly = XLOOKUP(scenario, {"Base","Upside","Downside"}, {5%, 8%, 2%})
```

## Anti-patterns

- ❌ Typing over a formula with a number "just for this month" → ✅ an override input row with a visible flag.
- ❌ Assumptions scattered across calc sheets → ✅ one Inputs sheet with sources.
- ❌ Mega-formulas with 7 nested `IF`s → ✅ helper rows, `LET`, `IFS`/lookup tables.
- ❌ Monthly churn applied to annual periods → ✅ units in every label and explicit conversion rows.
- ❌ `VLOOKUP(..., 5, TRUE)` → ✅ `XLOOKUP` with exact match.
- ❌ Copies of the workbook named `final_v7_REAL.xlsx` → ✅ version log in README and a single source of truth (shared drive / version history).

## Output format

When building: describe the sheet layout, list inputs (name, value, unit, source), give the key formulas row by row, the checks, and the scenario setup; provide step-by-step instructions the user can follow in Excel or Google Sheets. When auditing: list findings by severity (wrong result → fragile → unclear), each with cell reference, issue, and fix.

## References

- FAST Standard (Flexible, Appropriate, Structured, Transparent) for financial modeling
- ICAEW Financial Modelling Code
- European Spreadsheet Risks Interest Group (EuSpRIG) research on spreadsheet errors
