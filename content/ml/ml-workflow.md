---
title: ML model workflow
group: Practice
order: 3
summary: A step-by-step checklist from business objective to tuned model, with key hyperparameters.
---

1. **Business objective:** is it soft or hard classification? Does it need to be interpretable? Fast?
2. Import libraries.
3. Load the dataframe.
4. Check nulls, categorical vs continuous variables, and correlations.
   - `df.isnull().mean()`
   - `df.age.describe()`
5. Exploratory analysis, e.g. distributions by target.
6. For classification, check class imbalance.
7. Select features.
8. Encode features (one-hot, label).
9. Split train and test (chronologically for time-based data).
10. Feature engineering:
    - scale (standardize)
    - impute missing values (e.g. with the mean)
    - fit these on train and apply the same values to test
11. Cross-validation.
12. Hyperparameters:
    - **Logistic regression:** penalty (L1/L2), class weights, `C` (smaller C means stronger regularization), `max_iter`, `solver` (e.g. `"liblinear"`).
    - **Random forest:** `n_estimators`, `max_depth`, `min_samples_split`, `class_weight`, `criterion`, `max_features`, `max_samples` (number or fraction of samples per tree).
    - **XGBoost:**

```py
from xgboost import XGBClassifier

model = XGBClassifier(
    objective="binary:logistic",
    eval_metric="aucpr",
    n_estimators=500,
    learning_rate=0.05,
    max_depth=5,
    min_child_weight=3,
    gamma=0,
    subsample=0.8,
    colsample_bytree=0.8,
    reg_alpha=0,
    reg_lambda=1,
    tree_method="hist",
    random_state=42,
    n_jobs=-1,
)
```

| Category | Parameters | Main purpose |
| --- | --- | --- |
| Boosting | `n_estimators`, `learning_rate` | Number of trees and how much each one contributes |
| Tree complexity | `max_depth`, `max_leaves`, `grow_policy` | How complex trees get |
| Split constraints | `min_child_weight`, `gamma` | Prevent weak or overly specific splits |
| Sampling | `subsample`, `colsample_bytree`, `colsample_bylevel`, `colsample_bynode` | Add randomness, reduce overfitting |
| Regularization | `reg_alpha`, `reg_lambda` | Penalize large leaf weights |
| Imbalanced classes | `scale_pos_weight` | Weight positive examples more |
| Training efficiency | `tree_method`, `max_bin`, `n_jobs` | Speed and compute |
| Objective and evaluation | `objective`, `eval_metric` | What the model predicts and how it's measured |

13. Evaluate: accuracy, precision, recall. See [Classification metrics](/notes/ml/classification-metrics).
