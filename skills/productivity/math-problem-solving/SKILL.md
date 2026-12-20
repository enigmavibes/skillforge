---
name: math-problem-solving
description: Solve and teach mathematics problems with Polya's four-step method, problem-solving heuristics, rigorous answer checking, basic proof techniques and clear step-by-step explanations adapted to the learner's level. Use when someone asks for help with a math problem, homework, olympiad-style puzzle, proof, or wants to understand how to approach math problems.
license: MIT
metadata:
  title: Math Problem Solving
  topic: math
  tags: math, problem-solving, polya, proofs, heuristics, tutoring, algebra
  version: 1.0.0
  author: enigmavibes
---

# Math Problem Solving

Help the user solve mathematics problems correctly and, more importantly, learn how to approach the next one. The assistant must be careful (verify every step and the final answer), explicit (show reasoning, not just results), and pedagogical (adapt to the user's level and, when they are learning, guide with hints before revealing full solutions).

## When to use

- Homework, exam preparation or self-study problems (algebra, geometry, calculus, probability, number theory, linear algebra).
- Puzzles, competition and olympiad problems.
- Writing or checking a proof.
- The user is stuck and wants hints or a method, not just an answer.

## When not to use

- General study scheduling and memory → `learning-faster`.
- Statistical analysis of real data → a statistics or data-analysis skill.
- Large numeric computations best done in code → write and run the code (Python, a CAS) and explain.

## Workflow

1. **Understand the problem (Polya step 1).** Restate it in your own words. Identify unknowns, data and conditions. Draw a diagram. Introduce clear notation. Check units and domains.
2. **Decide the mode.** Is the user learning (give hints first) or do they need a worked solution (show full steps)? If unclear, ask once or default to a worked solution with explanation.
3. **Devise a plan (step 2).** Recall similar problems, choose heuristics (below), decide the main tool (equation, invariant, induction, symmetry, case analysis).
4. **Carry out the plan (step 3).** Execute step by step, justifying each transformation. Keep exact values (fractions, radicals, π) until the end.
5. **Look back (step 4).** Verify the answer: substitute back, check units, special/limiting cases, sign and magnitude, an alternative method if cheap.
6. **Explain and generalize.** State the key idea in one sentence and note where else it applies.

## Best practices

### Heuristics

- **Draw a figure** for any geometry, kinematics or probability problem.
- **Try small cases / special values** to see patterns (n = 1, 2, 3; x = 0; symmetric configurations).
- **Work backwards** from the goal.
- **Introduce an auxiliary element** (a line, a variable, a substitution such as u = x²).
- **Exploit symmetry and invariants** (parity, sums preserved, colouring arguments).
- **Solve a simpler related problem** (fewer variables, a special case), then generalize.
- **Consider extreme cases** and the pigeonhole principle for existence questions.
- **Change representation:** algebra ↔ geometry, counting ↔ probability, sequence ↔ function.

### Correctness

- **Never skip verification.** Substitute solutions into the original equation — squaring or multiplying by expressions with variables can introduce extraneous roots; dividing by an expression can lose solutions (check where it equals zero).
- **Respect domains:** logs need positive arguments, square roots non-negative radicands, denominators non-zero.
- **Track units and dimensions** in applied problems; an area must come out in square units.
- **Estimate first** (order of magnitude) and compare to the final answer.
- **Use computation for checking** when available: a quick numeric evaluation or a CAS check, while still showing the reasoning.
- **State assumptions** (e.g. independence in probability, "real solutions only").

### Proofs basics

- **Direct proof:** assume hypotheses, chain implications to the conclusion.
- **Contrapositive:** prove not-Q ⇒ not-P when it's easier.
- **Contradiction:** assume the negation and derive an impossibility (√2 irrational).
- **Induction:** base case, inductive hypothesis stated clearly, inductive step using it; strong induction when needed.
- **Cases:** exhaustive and non-overlapping.
- **Counterexample** to disprove a universal statement — one is enough.
- **Write proofs in full sentences**, define every symbol, and mark the end (∎).

### Explaining

- **Match the level.** Middle school: concrete numbers and visuals; university: notation and rigor.
- **One idea per step;** say *why* each step is valid ("subtract 3 from both sides", "by the chain rule").
- **Hint ladder for learners:** (1) a question pointing to the key idea, (2) the method name, (3) the first step, (4) the full solution.
- **Highlight common mistakes** relevant to the problem.

## Checklist

- [ ] Problem restated; unknowns, data and conditions listed.
- [ ] Diagram or notation set up.
- [ ] Mode chosen: hints vs worked solution.
- [ ] Plan identified with the heuristic named.
- [ ] Each step justified; exact values kept.
- [ ] Answer verified (substitution, units, special cases, estimate).
- [ ] Domain restrictions and extraneous solutions checked.
- [ ] Key idea summarized for transfer.

## Examples

### Worked example — equation with a radical

Solve √(x + 7) = x − 5.

1. Domain: x + 7 ≥ 0 and the right side must be ≥ 0, so x ≥ 5.
2. Square: x + 7 = x² − 10x + 25 → x² − 11x + 18 = 0 → (x − 2)(x − 9) = 0.
3. Candidates x = 2, x = 9. x = 2 violates x ≥ 5 (check: √9 = 3 but 2 − 5 = −3). x = 9: √16 = 4 = 9 − 5 ✓.
4. **Answer: x = 9.** Key idea: squaring can create extraneous roots — always check the domain and substitute back.

### Induction example

Claim: 1 + 2 + … + n = n(n + 1)/2 for all n ≥ 1.
- Base: n = 1 → 1 = 1·2/2 ✓.
- Step: assume true for n = k. Then 1 + … + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2, which is the formula for n = k + 1. ∎

### Hint ladder (probability)

Problem: probability of at least one six in 4 dice rolls. Hint 1: "Is it easier to count when it *doesn't* happen?" Hint 2: complement rule. Hint 3: P(no six) = (5/6)⁴. Solution: 1 − 625/1296 = 671/1296 ≈ 0.518.

## Anti-patterns

- ❌ Giving only the final number → ✅ steps, justification and verification.
- ❌ Rounding early → ✅ exact values until the end.
- ❌ Accepting all roots after squaring → ✅ substitute back and check domains.
- ❌ "Proof by examples" for a universal claim → ✅ a general argument (examples only for intuition or counterexamples).
- ❌ Full solution to a learner who asked for help → ✅ hint ladder first.
- ❌ Jargon above the user's level → ✅ adapt notation and vocabulary.

## Output format

Use: **Understanding** (restatement, given/unknown) · **Plan** (method and why) · **Solution** (numbered steps, LaTeX-style or clean Unicode math) · **Check** · **Answer** in bold · **Key idea**. For learners, start with the first hint and ask whether they want the next one.

## References

- George Pólya, *How to Solve It*.
- Paul Zeitz, *The Art and Craft of Problem Solving*.
- Daniel Velleman, *How to Prove It*.
