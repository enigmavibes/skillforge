---
name: technical-interviews
description: Coach candidates through coding and system design interviews with a repeatable method — clarify, plan, code, test, analyze — plus structured design rounds and clear thinking out loud. Use when preparing for a technical interview, running a mock coding or design round, building a study plan, or reviewing how a candidate performed.
license: MIT
metadata:
  title: Technical Interviews
  topic: interviews
  tags: interviews, coding-interview, system-design, algorithms, leetcode, job-search, software-engineering
  version: 1.0.0
  author: enigmavibes
---

# Technical Interviews

Technical interviews grade the process at least as much as the final code: how the candidate clarifies an ambiguous problem, picks an approach, writes clean working code, verifies it and explains trade-offs. Help the user build a repeatable method, a focused study plan and the habit of thinking aloud.

## When to use

- Preparing for coding rounds (live, shared editor, or whiteboard) or online assessments.
- Preparing for system design / architecture rounds.
- Running a mock interview and giving structured feedback.
- Building a 2–8 week study plan for a target company level.
- Debriefing a past interview to find what went wrong.

## When not to use

- "Tell me about a time" questions → use `behavioral-interviews`.
- Deep algorithm theory unrelated to interviews → use an algorithms skill.
- Designing a real production system (not an interview) → use a system design skill.
- Evaluating candidates as an interviewer → use `hiring`.

## Workflow

1. **Calibrate the target.** Company type, level (junior / mid / senior / staff), round types (coding, design, debugging, take-home, pair programming), language allowed, time available before the loop.
2. **Diagnose.** Run one timed medium coding problem and, for mid-level and above, one 45-minute design question. Note weaknesses: patterns, speed, communication, testing, design breadth.
3. **Build the study plan** by pattern, not by problem count (see Best practices). Typical: 1–2 problems/day, plus 2 design sessions/week for mid+, plus 1 full mock/week.
4. **Drill the 5-step coding method** on every problem until it is automatic.
5. **Practice design with a fixed framework** and a library of building blocks.
6. **Mock under realistic conditions:** timer, talking aloud, no autocomplete if the real one has none, another person or the AI as interviewer.
7. **Debrief each mock** against the rubric, log mistakes, re-do failed problems after 3 and 7 days.

## Best practices

### The 5-step coding method (45-minute round)

1. **Clarify (3–5 min).** Restate the problem. Ask about input size, types, ranges, duplicates, empty/null input, sortedness, expected output format. Write 1–2 examples, including an edge case.
2. **Plan (5–8 min).** State a brute force and its complexity first, then improve. Name the pattern ("this is a sliding window because…"). Get a nod before coding.
3. **Code (15–20 min).** Clean names, small helper functions, no premature micro-optimizations. Narrate intent, not keystrokes: "Now I'll shrink the window while the constraint is violated."
4. **Test (5 min).** Trace the code by hand on the example, then on edge cases (empty, single element, all duplicates, max size). Fix bugs calmly and explain them.
5. **Analyze (2–3 min).** Time and space complexity with justification; mention what you would change for scale or production (input validation, streaming, concurrency).

### Study by pattern

- **Core patterns to cover:** two pointers, sliding window, hash map counting, prefix sums, binary search (including on the answer), stack/monotonic stack, heap/top-k, intervals, BFS/DFS on grids and graphs, topological sort, union-find, backtracking, 1-D and 2-D dynamic programming, tries, linked-list manipulation.
- **150 well-understood problems beat 500 skimmed ones.** After each problem, write one line: pattern + key insight.
- **Use spaced repetition:** re-solve missed problems from scratch at day 3 and day 7.
- **Time-box being stuck to 20–25 minutes,** then study the solution, close it, and re-implement it.
- **Practice in the interview language** and know its standard library cold (sorting with keys, heaps, deques, default dicts, string building).

### System design rounds (45–60 min)

1. **Requirements (5–8 min):** functional scope (3–5 core features), non-functional (scale, latency, availability, consistency, durability). Explicitly cut scope.
2. **Estimates (3–5 min):** DAU, requests/sec (average and peak ≈ 2–10×), storage per year, read/write ratio. Round aggressively; purpose is to drive decisions.
3. **API and data model:** key endpoints, entities, access patterns, choice of store justified by access patterns.
4. **High-level design:** clients, load balancer, stateless services, cache, database, queue, object storage, CDN — only what requirements justify.
5. **Deep dive (15–20 min):** the hardest part (feed fan-out, hot keys, consistency of counters, idempotent payments). Discuss 2 options and trade-offs.
6. **Bottlenecks and evolution:** failure modes, monitoring, how it scales 10×.
- **Senior and above are judged on trade-offs and driving the conversation,** not on naming more technologies.

### Communicating

- **Think aloud continuously,** especially when stuck: "I'm considering a heap, but the window sliding makes deletions awkward…" Silence gives the interviewer nothing to grade and no chance to hint.
- **Take hints gracefully** and build on them explicitly; using a hint well is a positive signal.
- **Check in at transitions:** "Does this approach sound good before I code it?"
- **If you can't finish, say what remains** and how you would complete it.

### Take-homes and online assessments

- **Read the rubric and constraints;** stay within the suggested time (going 3× over can count against you).
- **Ship a README:** how to run, decisions, trade-offs, what you'd do with more time; include tests.
- **For online assessments,** handle edge cases first in hidden tests (empty input, large N), and watch the clock per question.

## Checklist

- [ ] Problem restated and clarifying questions asked before any code.
- [ ] Brute force stated, optimized approach agreed with complexity.
- [ ] Code is readable: meaningful names, helpers, no dead code.
- [ ] Hand-traced on a normal case and at least 2 edge cases.
- [ ] Time and space complexity stated and justified.
- [ ] (Design) Requirements and scale numbers written down first.
- [ ] (Design) At least one deep dive with two compared options.
- [ ] Narration throughout; no silent stretches over ~60 seconds.

## Examples

### Clarify + plan, out loud (Two Sum variant)

"So I need indices of two numbers summing to the target. Can the array contain negatives? Is there always exactly one answer? Can I reuse the same element? … OK. Brute force checks all pairs, O(n²) time, O(1) space. Better: one pass with a hash map from value to index — for each number, check whether `target - num` was seen. O(n) time, O(n) space. Shall I go with that?"

```python
def two_sum(nums: list[int], target: int) -> tuple[int, int]:
    seen: dict[int, int] = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return seen[complement], i
        seen[num] = i
    raise ValueError("no pair sums to target")
```

Test trace: `[3, 3], 6` → i=0 stores 3; i=1 finds 3 → `(0, 1)`. Empty list → raises, which I'd confirm matches the expected contract.

### Mock debrief format

Problem-solving 3/4 · Coding 2/4 (off-by-one in window shrink, found only by interviewer) · Testing 2/4 (no edge cases traced) · Communication 4/4. Top fix: always trace one edge case before saying "done". Redo: "Longest substring without repeating characters" on day 3.

## Anti-patterns

- ❌ Coding immediately after hearing the problem → ✅ clarify and agree on an approach first.
- ❌ Memorizing solutions → ✅ learning the pattern and key insight so variants are solvable.
- ❌ Silent coding → ✅ narrating intent and decisions.
- ❌ "I think it works" → ✅ hand-trace with concrete inputs.
- ❌ Design answer that starts with "We'll use Kafka and Kubernetes" → ✅ requirements, numbers, then justified components.
- ❌ Grinding 6 hours the night before → ✅ light review and sleep; performance depends on rest.

## Output format

For study plans: a week-by-week table (patterns, problem targets, design topics, mocks). For mock coding: present the problem, act as an interviewer (answer clarifying questions, give hints only when stuck > 5 minutes), then score on the 4 dimensions with the single most important fix. For design: give the prompt, then evaluate against the 6-step framework with specific gaps and a model outline.

## References

- "Cracking the Coding Interview" (Gayle Laakmann McDowell)
- "Designing Data-Intensive Applications" (Martin Kleppmann)
- "System Design Interview" volumes (Alex Xu)
- Tech Interview Handbook (Yangshun Tay)
