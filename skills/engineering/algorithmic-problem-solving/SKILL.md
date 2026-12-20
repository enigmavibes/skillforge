---
name: algorithmic-problem-solving
description: Solve algorithmic problems methodically — clarify constraints, derive complexity targets, recognize the right pattern (two pointers, sliding window, BFS/DFS, dynamic programming, heaps, binary search, union-find) and prove and test the solution. Use when tackling coding-interview or competitive-programming problems, designing an efficient algorithm, or analysing time and space complexity.
license: MIT
metadata:
  title: Algorithmic Problem Solving
  topic: algorithms
  tags: algorithms, data-structures, complexity, dynamic-programming, graphs, interviews, leetcode
  version: 1.0.0
  author: enigmavibes
---

# Algorithmic Problem Solving

Most algorithmic problems are variations of a few dozen patterns. The skill is not memorizing solutions but reading constraints, inferring the required complexity, mapping the problem onto a known pattern, and then proving and testing the result. Always get a correct brute force first, then optimize the bottleneck — and say out loud why each step is correct.

## When to use

- Coding interview questions, LeetCode/Codeforces/Advent of Code style problems.
- Designing an efficient algorithm for a real data-processing task.
- Analysing or explaining the time and space complexity of code.
- A solution is correct but too slow (TLE) for the input sizes.

## When not to use

- Profiling and optimizing a real application end to end → use `performance-optimization` (I/O usually dominates, not algorithms).
- Designing distributed systems → use `system-design`.
- Making code readable after it works → use `writing-clean-code`.

## Workflow

1. **Restate the problem** in your own words; identify input, output, and what "valid" means.
2. **Clarify constraints:** sizes (n, values), ranges, negatives, duplicates, sorted?, empty input, character set, memory limit. Ask when unspecified.
3. **Work 2–3 examples by hand,** including an edge case. This exposes misunderstandings early.
4. **Derive the complexity target from n** (table below). It tells you which patterns are even possible.
5. **State the brute force and its complexity.** It's a correctness baseline and a test oracle.
6. **Find the bottleneck and the pattern** that removes it (repeated work → memo/DP; repeated search → hash map or binary search; contiguous range → window or prefix sums; shortest path → BFS/Dijkstra).
7. **Argue correctness** with an invariant, a loop condition, or an exchange argument for greedy.
8. **Code it cleanly** with meaningful names; handle edge cases explicitly.
9. **Test:** walk through an example, then edge cases (empty, one element, all equal, max size, negative). Compare against brute force on random inputs when possible.
10. **State final time and space complexity** and possible trade-offs.

## Best practices

### Constraints → complexity target (≈10⁸ simple operations per second)

| n | Feasible complexity | Typical approaches |
|---|---|---|
| ≤ 10–12 | O(n!) | permutations, brute-force backtracking |
| ≤ 20–25 | O(2ⁿ) | subsets, bitmask DP, meet in the middle |
| ≤ 500 | O(n³) | Floyd–Warshall, interval DP |
| ≤ 5,000 | O(n²) | 2-D DP, all pairs |
| ≤ 10⁶ | O(n log n) | sorting, heaps, binary search, segment tree |
| ≤ 10⁸ | O(n) | single pass, two pointers, hashing |
| larger | O(log n) / O(1) | math, binary search on answer |

### Pattern recognition cues

- **Hash map / set:** "find pair/complement", "seen before", counting frequencies, grouping anagrams. Trades O(n) memory for O(1) lookups.
- **Two pointers:** sorted array pairs/triplets, palindrome checks, merging, removing duplicates in place, partitioning.
- **Sliding window:** "longest/shortest contiguous subarray/substring such that…". Expand right, shrink left while invalid; track counts in a map. O(n).
- **Prefix sums / difference arrays:** many range-sum queries; "subarray sum equals k" (prefix sum + hash map of counts).
- **Binary search:** sorted data, or a monotonic predicate — "minimum capacity such that it fits in D days" → binary search on the answer.
- **Stack / monotonic stack:** matching brackets, "next greater element", histogram areas, evaluating expressions.
- **Heap (priority queue):** top-k, k-way merge, running median (two heaps), scheduling, Dijkstra.
- **BFS:** shortest path in unweighted graphs/grids, levels, multi-source spreading. **0-1 BFS / Dijkstra** for weighted edges (non-negative).
- **DFS / backtracking:** connected components, cycle detection, topological sort, generating combinations/permutations with pruning.
- **Union-find (DSU):** dynamic connectivity, grouping, Kruskal's MST. Use path compression + union by rank for ~O(α(n)).
- **Topological sort (Kahn's):** dependencies, course schedules, build order; detects cycles.
- **Dynamic programming:** "count the ways", "min/max cost", "is it possible", overlapping subproblems with optimal substructure. Typical shapes: 1-D (climbing stairs, house robber), 2-D grid, two strings (LCS, edit distance), knapsack, intervals, DP on trees, bitmask.
- **Greedy:** local choice provably safe — interval scheduling by earliest end, Huffman, jump game. Always justify with an exchange argument; if you can't, suspect DP.
- **Trie:** prefix queries, word search, autocomplete.
- **Bit manipulation:** XOR tricks for single number, subsets as masks, power-of-two checks.

### Dynamic programming method

- **Define the state in words** first: `dp[i]` = "max profit using the first i houses".
- **Write the transition** from smaller states, then the base cases, then the answer location.
- **Choose top-down (memoized recursion) for clarity,** bottom-up for performance and to avoid recursion depth limits (Python's default is 1,000).
- **Reduce space** when a row depends only on the previous row (O(n·m) → O(m)).

### Correctness and testing

- **Use loop invariants** to reason about binary search and two pointers; decide inclusive vs exclusive bounds once and stick to it (`lo < hi` with `hi = mid`, or `lo <= hi` with `hi = mid - 1`).
- **Watch overflow:** `mid = lo + (hi - lo) // 2` in fixed-width languages; use 64-bit for sums and products.
- **Stress test:** random small inputs, compare optimized vs brute force, print the first mismatch.
- **Beware recursion depth** on deep inputs (long linked lists, degenerate trees); convert to iterative with an explicit stack.

### Complexity analysis

- **Count the dominant operations:** nested loops multiply, sequential steps add, halving gives log n.
- **Remember hidden costs:** string concatenation in loops (O(n²) in some languages), `list.pop(0)` (O(n) in Python — use `deque`), slicing copies, `in` on a list (O(n)).
- **Amortized analysis:** dynamic array appends, two-pointer windows (each element enters and leaves once) are O(n) total.
- **Report space** including recursion stack and auxiliary structures.

## Checklist

- [ ] Problem restated; constraints and edge cases clarified.
- [ ] Hand-worked examples including an edge case.
- [ ] Complexity target derived from n.
- [ ] Brute force stated with its complexity.
- [ ] Pattern identified and correctness argued (invariant / exchange argument / recurrence).
- [ ] Clean code with edge cases handled explicitly.
- [ ] Tested on examples, edge cases, and ideally against brute force.
- [ ] Final time and space complexity stated.

## Examples

### Longest substring without repeating characters (sliding window)

Brute force: check every substring → O(n³). Bottleneck: re-scanning. Pattern: sliding window with last-seen index.

```python
def length_of_longest_substring(s: str) -> int:
    last_seen = {}
    best = start = 0
    for end, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= start:
            start = last_seen[ch] + 1      # shrink past the duplicate
        last_seen[ch] = end
        best = max(best, end - start + 1)
    return best
# Invariant: s[start:end+1] has no repeats. Time O(n), space O(min(n, alphabet)).
```

### Binary search on the answer

"Minimum ship capacity to deliver all packages within D days." Predicate `can_ship(cap)` is monotonic (if cap works, cap+1 works).

```python
def ship_within_days(weights: list[int], days: int) -> int:
    def can_ship(cap: int) -> bool:
        needed, load = 1, 0
        for w in weights:
            if load + w > cap:
                needed, load = needed + 1, 0
            load += w
        return needed <= days

    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        if can_ship(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
# Time O(n log(sum)), space O(1).
```

## Anti-patterns

- ❌ Jumping into code before clarifying constraints → ✅ constraints first; they pick the algorithm.
- ❌ Optimizing before having a correct brute force → ✅ correct first, then remove the bottleneck.
- ❌ Greedy "because it seems right" → ✅ prove it or test against brute force; otherwise DP.
- ❌ Off-by-one fixes by trial and error in binary search → ✅ fix the invariant and bound convention.
- ❌ Claiming O(n) while using `list.pop(0)` or string `+=` in a loop → ✅ account for hidden costs.
- ❌ Memorized solution recited without explanation → ✅ explain the pattern and why it applies.

## Output format

Structure the answer as: **Understanding** (restated problem, constraints, assumptions) → **Approach** (brute force + complexity, key insight, chosen pattern) → **Code** (clean, commented at the non-obvious steps) → **Walkthrough** (one example traced) → **Complexity** (time and space) → **Edge cases** covered. In interview-coaching mode, reveal hints progressively instead of the full solution when asked.

## References

- Cormen, Leiserson, Rivest, Stein, "Introduction to Algorithms" (CLRS)
- Steven Skiena, "The Algorithm Design Manual"
- Halim & Halim, "Competitive Programming"
- cp-algorithms.com
