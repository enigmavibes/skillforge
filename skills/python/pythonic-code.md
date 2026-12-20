---
name: Pythonic Code
slug: pythonic-code
domain: python
description: Write idiomatic, readable Python.
keywords: python, idiomatic, pep8, comprehension
models: all
version: 1.0.0
---

## Practices
- Iterate directly (`for x in items`), use comprehensions for simple maps/filters.
- Use context managers (`with`) for resources; f-strings for formatting.
- Prefer the standard library (collections, itertools, pathlib, dataclasses).
- Type-hint public functions; follow PEP 8 and let a formatter handle style.

## Pitfalls
- Mutable default args (`def f(x=[])`); bare `except:`; manual index loops.
