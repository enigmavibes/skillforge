---
name: contracts
description: Read, explain and draft the key clauses of business contracts — scope, payment, IP, confidentiality, liability, indemnities, termination and renewal — and flag red flags in plain language, without giving legal advice. Use when reviewing an NDA, MSA, SOW, freelance or SaaS agreement, drafting simple terms, or preparing questions for a lawyer.
license: MIT
metadata:
  title: Contracts
  topic: contracts
  tags: contracts, legal, msa, nda, liability, intellectual-property, negotiation
  version: 1.0.0
  author: enigmavibes
---

# Contracts

> General information, not legal advice. Contract law varies by country and state; for anything with significant money, IP, liability or employment at stake, recommend review by a qualified lawyer in the relevant jurisdiction.

Help the user understand what a contract actually commits them to, spot clauses that shift risk unfairly, and draft clear, balanced terms for common business agreements. Explain in plain language, quote the clause you're discussing, and always say which side each clause favors.

## When to use

- Reviewing an NDA, MSA, SOW, freelance/consulting agreement, SaaS terms, DPA, reseller or partnership agreement.
- Explaining what a clause means and what could happen under it.
- Drafting simple agreements or clause language as a starting point.
- Preparing a redline or a list of questions/requests for the counterparty or a lawyer.
- Comparing a proposed contract against a checklist of standard protections.

## When not to use

- The negotiation strategy itself → use `negotiation`.
- Freelance business practices (pricing, proposals) → use `freelancing`.
- Litigation, disputes already underway, employment termination, regulatory filings, M&A or anything criminal → recommend a lawyer; provide only general background.

## Workflow

1. **Establish context.** Which side is the user on (buyer/seller, client/contractor, discloser/recipient)? Jurisdiction and governing law? Deal size and duration? What matters most (payment, IP ownership, liability, exit)?
2. **Map the structure.** Identify the document type and hierarchy (MSA + SOWs + order forms + DPA + policies incorporated by reference). Note which document wins in a conflict (order of precedence).
3. **Extract the key commercial terms** into a summary table: parties, term, scope, fees, payment terms, renewal, termination, liability cap, IP ownership, governing law.
4. **Review clause by clause** against the checklist below, flagging risk as High / Medium / Low.
5. **Look for what's missing** (no liability cap, no termination for convenience, no acceptance criteria, no data protection terms).
6. **Propose specific redlines** with a fallback position for each important ask.
7. **Recommend a lawyer** when High risks, unusual clauses, large amounts, or regulated areas are involved.

## Best practices

### Scope and deliverables

- **Make scope concrete and bounded.** Deliverables, acceptance criteria, what's explicitly out of scope, assumptions, client dependencies.
- **Define acceptance.** A review period (e.g. 10 business days) after which deliverables are deemed accepted if no material defects are reported in writing.
- **Require a written change process.** Changes via signed change orders with price and timeline impact.

### Payment

- **Specify amount, currency, schedule, invoicing, due date (net 14/30) and late interest.** Check statutory late-payment rules (e.g. EU Late Payment Directive: commercial default terms of 60 days max for B2B, statutory interest and €40 flat compensation).
- **Prefer deposits/milestones** for project work (e.g. 30–50% upfront).
- **Watch "pay-when-paid"** and payment conditional on vague client satisfaction.
- **Check price-increase clauses** on renewals (cap, e.g. CPI or ≤5–7%/yr).

### Intellectual property

- **Know the default.** In many jurisdictions contractors own what they create unless assigned in writing; employees' work usually belongs to the employer. "Work for hire" has narrow meaning in US law.
- **Separate background IP (pre-existing tools, libraries, know-how) from foreground IP (deliverables).** Contractor keeps background IP and grants a license to use it in the deliverable.
- **Make assignment conditional on full payment** when you are the creator.
- **Check open-source and third-party components** are permitted and their licenses respected.
- **Portfolio rights:** reserve the right to show non-confidential work, if relevant.

### Confidentiality

- **Define confidential information with standard exclusions** (already public, independently developed, already known, received from a third party lawfully).
- **Set a reasonable duration** (2–5 years commonly; trade secrets as long as they remain secret).
- **Mutual vs one-way:** make it mutual when both sides share information.

### Liability and indemnity

- **Cap liability** — commonly fees paid in the previous 12 months (or 1–2× contract value). Unlimited liability is a High risk.
- **Exclude indirect and consequential damages** (lost profits, lost data) mutually.
- **Understand carve-outs** from the cap (often: confidentiality breach, IP indemnity, gross negligence, fraud, data protection) — make sure they are mutual and reasonable; sometimes use a "super cap" for data breaches.
- **Limit indemnities** to third-party claims caused by your own breach or IP infringement; avoid indemnifying for the other side's acts.
- **Check insurance requirements** match what you hold (professional indemnity, cyber, general liability).

### Term, termination and renewal

- **Termination for cause** with a cure period (e.g. 30 days to remedy a material breach).
- **Termination for convenience** with notice (30–90 days) — essential for buyers; sellers want payment for work done and committed costs.
- **Auto-renewal:** note the notice window (often 30–90 days before term end) and put it in a calendar. Some jurisdictions require reminders for consumer auto-renewals.
- **Post-termination:** payment for work done, return/deletion of data, transition assistance, survival of key clauses.

### Other clauses to read

- **Governing law and venue** — your home jurisdiction or a neutral one; arbitration vs courts.
- **Non-compete / non-solicit** — scope, duration, geography; many places limit or void broad non-competes.
- **Data protection** — a DPA (GDPR Art. 28) whenever personal data is processed on someone's behalf.
- **Assignment / change of control**, **force majeure**, **entire agreement**, **notices** (how and where formal notice is valid).

### Red flags

- **Unlimited liability or one-sided indemnities.**
- **IP assignment of everything, including background IP and future inventions.**
- **Unilateral right to change terms** ("as updated from time to time") without notice or exit.
- **Payment on "satisfaction" with no acceptance criteria.**
- **Long auto-renewals with short notice windows; no termination for convenience.**
- **Broad non-competes; exclusivity without minimum commitments.**
- **Vague scope plus fixed price.**

## Checklist

- [ ] Party roles, jurisdiction, governing law identified.
- [ ] Document hierarchy and incorporated documents read.
- [ ] Scope, deliverables, acceptance and change process clear.
- [ ] Payment amount, schedule, due date, late fees, price increases checked.
- [ ] IP ownership, background IP and licenses clear; assignment tied to payment if creator.
- [ ] Confidentiality mutual where appropriate, with exclusions and duration.
- [ ] Liability capped; indirect damages excluded; carve-outs reasonable.
- [ ] Indemnities limited and mutual where appropriate.
- [ ] Termination (cause and convenience), renewal and notice periods noted.
- [ ] Data protection, non-compete, assignment and dispute clauses reviewed.
- [ ] High risks flagged with a recommendation to consult a lawyer.

## Examples

### Clause review

> Clause 9.2: "Contractor shall indemnify Client against any and all losses arising out of or in connection with the Services."

- **Plain meaning:** you pay for any loss the client suffers connected to your work, even if not your fault, with no limit.
- **Favors:** client. **Risk:** High.
- **Proposed redline:** "Contractor shall indemnify Client against third-party claims to the extent caused by Contractor's breach of this Agreement or infringement of third-party IP by the Deliverables, subject to the limitation of liability in clause 10."
- **Fallback:** mutual indemnity, capped at 12 months' fees.

### Key-terms summary table

| Term | Value | Note |
|---|---|---|
| Term | 24 months, auto-renews 12 months | Notice 90 days before end → calendar 1 Oct |
| Fees | €4,000/month, net 45 | Ask net 30 |
| Liability | Uncapped for contractor | High — request 12-month-fees cap |

## Anti-patterns

- ❌ Giving definitive legal conclusions ("this is enforceable") → ✅ explain risk and recommend a lawyer for jurisdiction-specific answers.
- ❌ Reviewing the MSA but ignoring incorporated policies/SOWs → ✅ read the whole hierarchy.
- ❌ Redlining every clause → ✅ prioritize the 3–5 that move real risk.
- ❌ Drafting in legalese → ✅ plain, precise language with defined terms.
- ❌ Relying on a verbal promise that contradicts the text → ✅ get it in the contract (entire-agreement clauses void side promises).

## Output format

Start with the not-legal-advice note. Then: (1) a key-terms summary table; (2) issues ordered by risk (High → Low), each with clause quote, plain-language meaning, who it favors, proposed redline and fallback; (3) missing protections; (4) questions for the counterparty and when to involve a lawyer. Drafted clauses go in blockquotes and are labelled as templates to be reviewed.
