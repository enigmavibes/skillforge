---
name: Systematic Debugging
slug: systematic-debugging
domain: debugging
description: Find root causes instead of guessing.
keywords: debugging, bug, root cause, troubleshooting
models: all
version: 1.0.0
---

## When to use
Something is broken and the cause is not obvious.

## Method
1. Reproduce reliably — find the smallest input that triggers it.
2. Observe, don't assume: add logging / use a debugger to see real state.
3. Bisect — halve the search space (git bisect, comment out, binary search).
4. Form one hypothesis, test it, keep a note of what you ruled out.
5. Fix the cause, then add a test that would have caught it.

## Pitfalls
- Changing several things at once so you can't tell what fixed it.
- "It works on my machine" — compare environments explicitly.
