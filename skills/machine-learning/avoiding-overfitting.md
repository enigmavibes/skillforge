---
name: Avoiding Overfitting
slug: avoiding-overfitting
domain: machine-learning
description: Build models that generalize to new data.
keywords: machine learning, overfitting, validation, ml
models: all
version: 1.0.0
---

## When to use
Training any predictive model.

## Practices
- Split train/validation/test up front; never touch test until the end.
- Use cross-validation; watch the train-vs-validation gap.
- Regularize (L1/L2, dropout, early stopping); prefer simpler models first.
- Get more/cleaner data before more complex models.
- Check for leakage: no future info or target-derived features in inputs.

## Pitfalls
- Tuning on the test set; a metric that ignores class imbalance.
