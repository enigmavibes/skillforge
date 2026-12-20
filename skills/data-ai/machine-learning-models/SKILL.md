---
name: machine-learning-models
description: Build and review supervised machine-learning models the disciplined way, from problem framing and baselines to leak-free splits, cross-validation, the right metrics, overfitting control and error analysis. Use when training or evaluating a classifier or regressor, choosing features or metrics, debugging suspiciously good or bad results, or reviewing an ML notebook.
license: MIT
metadata:
  title: Machine Learning Models
  topic: machine-learning
  tags: machine-learning, scikit-learn, cross-validation, data-leakage, metrics, feature-engineering, xgboost
  version: 1.0.0
  author: enigmavibes
---

# Machine Learning Models

Deliver models whose offline numbers predict their real-world behavior. That means framing the problem around a decision, beating a simple baseline, validating with splits that mimic production, picking metrics that reflect costs, and learning from the errors rather than from the leaderboard.

## When to use

- Training a classifier, regressor or ranking model on tabular, text or event data.
- Choosing a validation scheme, metric or model family.
- Results look too good (leakage?) or too bad (bug? wrong framing?).
- Reviewing a colleague's notebook or a model before deployment.

## When not to use

- Prompting or evaluating LLM applications → use `prompt-engineering` or `llm-evals`.
- Retrieval pipelines for LLMs → use `rag-systems`.
- Pure inference about causes (not prediction) → use `statistical-thinking`.
- Understanding a raw dataset first → use `exploratory-data-analysis`.

## Workflow

1. **Frame the decision.** Who acts on the prediction, at what moment, with what information available then? Define the target precisely ("churn = no paid session in the 30 days after the prediction date").
2. **Set the success bar.** The business metric, the offline metric that proxies it, and the minimum improvement over the current process to be worth deploying.
3. **Build the dataset with point-in-time correctness.** Features computed only from data available before the prediction timestamp.
4. **Split to mimic production.** Time-based split for anything temporal; group split when the same entity appears multiple times; hold out a final test set you touch once.
5. **Baseline first.** Majority class / mean, a simple heuristic, and a regularized linear model. Many projects end here.
6. **Train stronger models.** For tabular data, gradient-boosted trees (LightGBM, XGBoost, CatBoost) are the default; tune with cross-validation on the training portion only.
7. **Evaluate properly.** Chosen metric with confidence intervals, calibration, performance per segment, comparison to baselines.
8. **Analyze errors.** Inspect the worst false positives/negatives, slice by segment, find label noise and missing features.
9. **Prepare for production.** Threshold chosen from costs, monitoring for drift and performance, retraining plan, model card.

## Best practices

### Leakage (the #1 cause of fake results)

- **Fit every preprocessing step inside the CV fold.** Scaling, imputation, target encoding, feature selection must live in a `Pipeline`; fitting them on the full data leaks test information.
- **Hunt for target proxies.** Features updated after the outcome (e.g. `account_closed_date`, `refund_amount`) give near-perfect scores. AUC > 0.95 on a hard business problem is a leakage alarm.
- **Deduplicate across splits.** Near-duplicate rows or the same user in train and test inflate scores.
- **Time travel check:** for each feature ask "would I know this value at prediction time?"

### Validation

- **Random K-fold only for i.i.d. data.** Use `TimeSeriesSplit` or a rolling origin for temporal data, `GroupKFold` for entities, `StratifiedKFold` for imbalanced classes.
- **Use 5-fold CV and report mean ± std.** If the std across folds is larger than the gap between models, the "better" model is not better.
- **Keep a locked test set.** Evaluate on it once at the end; repeated peeking turns it into a validation set.
- **Nested CV or a separate validation split for tuning,** otherwise the CV score is optimistically biased.

### Metrics

- **Match the metric to the decision.** Imbalanced binary: PR-AUC, recall at fixed precision, or expected cost — not accuracy. Ranking: NDCG@k, MAP. Regression: MAE when errors cost linearly, RMSE when large errors are disproportionately bad, MAPE only when no zeros.
- **Choose thresholds from costs.** Expected cost = FP × cost_FP + FN × cost_FN; pick the threshold that minimizes it on validation data.
- **Check calibration** (reliability diagram, Brier score) when probabilities drive decisions; fix with isotonic or Platt scaling.
- **Report per-segment performance.** Overall AUC can hide a model that fails on new users, a region, or a protected group.

### Overfitting and generalization

- **Watch the train–validation gap.** Large gap → regularize, reduce features, more data, early stopping.
- **Prefer simple models when performance is close.** Within one CV standard deviation, pick the simpler, more interpretable one.
- **Learning curves tell you whether more data helps.** If validation score is still rising with sample size, collect data before tuning.

### Features and interpretability

- **Domain features beat model complexity.** Ratios, recency/frequency, time since last event, aggregates over windows.
- **Use SHAP or permutation importance on validation data** to check the model relies on sensible signals — and to spot leakage.
- **Handle categoricals natively** (CatBoost, LightGBM categorical support) or with out-of-fold target encoding.

## Checklist

- [ ] Decision, prediction time and target definition written down.
- [ ] Features are point-in-time correct; no post-outcome information.
- [ ] Split matches production (time / group / stratified); test set locked.
- [ ] All preprocessing inside a pipeline fitted per fold.
- [ ] Baselines reported (trivial + linear).
- [ ] Metric reflects costs; threshold chosen from costs.
- [ ] CV mean ± std reported; model differences exceed noise.
- [ ] Calibration and per-segment performance checked.
- [ ] Error analysis done on worst cases.
- [ ] Monitoring, retraining and model card planned.

## Examples

### Leak-free pipeline with time-aware CV (scikit-learn)

```python
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.model_selection import TimeSeriesSplit, cross_val_score
from sklearn.linear_model import LogisticRegression
from lightgbm import LGBMClassifier

df = df.sort_values("prediction_date")
X, y = df[num_cols + cat_cols], df["churned_30d"]

pre = ColumnTransformer([
    ("num", Pipeline([("imp", SimpleImputer(strategy="median")),
                      ("sc", StandardScaler())]), num_cols),
    ("cat", OneHotEncoder(handle_unknown="ignore", min_frequency=20), cat_cols),
])
cv = TimeSeriesSplit(n_splits=5, gap=30)  # gap avoids label-window overlap

for name, model in {"logreg": LogisticRegression(max_iter=2000, class_weight="balanced"),
                    "lgbm": LGBMClassifier(n_estimators=400, learning_rate=0.05)}.items():
    s = cross_val_score(Pipeline([("pre", pre), ("m", model)]), X, y,
                        cv=cv, scoring="average_precision")
    print(f"{name}: PR-AUC {s.mean():.3f} ± {s.std():.3f}")
```

### Error-analysis summary

> LightGBM PR-AUC 0.41 ± 0.03 vs logistic 0.36 ± 0.03 vs base rate 0.08. Worst false negatives: 62% are annual-plan users whose churn signal appears only at renewal — add `days_to_renewal`. 9% of positives have contradictory labels (refund within 24 h counted as churn) — fix labeling rule before further tuning.

## Anti-patterns

- ❌ `StandardScaler().fit(X)` before splitting → ✅ scaler inside the pipeline, fitted per fold.
- ❌ Random split on time-ordered data → ✅ time-based split with a gap equal to the label window.
- ❌ Reporting accuracy at 96% on a 4%-positive problem → ✅ PR-AUC, recall at target precision, expected cost.
- ❌ Jumping to deep learning on 20k tabular rows → ✅ baseline, then gradient-boosted trees.
- ❌ Tuning hyperparameters on the test set → ✅ tune with CV on train; test once.
- ❌ Shipping without monitoring → ✅ track input drift, prediction distribution and delayed ground-truth performance.

## Output format

Present: problem framing (decision, target, prediction time), data and split strategy, baseline vs model results table (metric mean ± std), chosen threshold and its cost rationale, per-segment results, top error-analysis findings, risks (leakage checks done, drift), and next steps. Include runnable code when the user is building; a prioritized findings list when reviewing.

## References

- scikit-learn User Guide (model evaluation, pipelines, cross-validation)
- Kuhn & Johnson, "Feature Engineering and Selection"
- Google, "Rules of Machine Learning" (Martin Zinkevich)
- Mitchell et al., "Model Cards for Model Reporting"
