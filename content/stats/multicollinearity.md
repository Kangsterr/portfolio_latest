---
title: Multicollinearity and VIF
group: Regression
order: 2
summary: Spotting correlated predictors with a correlation matrix or VIF, and what to do about it.
---

Multicollinearity happens when two or more predictors in a regression are highly correlated, which makes it hard to tell each predictor's individual effect on the response.

## Ways to assess it

**Correlation matrix.** Shows the correlation between each pair of variables. If two independent variables have a correlation close to 1, they're highly correlated.

**Variance inflation factor (VIF).** Measures how much the variance of a regression coefficient is inflated by multicollinearity:

**VIFᵢ = 1 / (1 − Rᵢ²)**

where Rᵢ² is the R-squared from regressing the i-th predictor on all the other predictors.

## Interpreting VIF

- **VIF = 1:** no correlation with the other predictors.
- **1 < VIF < 5:** moderate correlation, usually not severe enough to act on.
- **VIF ≥ 5:** significant multicollinearity that may be a problem.
- **VIF ≥ 10:** very high multicollinearity; the coefficients are likely poorly estimated.

## How to calculate it

1. For each predictor, fit a regression with it as the response and all other predictors as inputs.
2. Compute that model's Rᵢ².
3. VIFᵢ = 1 / (1 − Rᵢ²).

```py
import pandas as pd
import statsmodels.api as sm
from statsmodels.stats.outliers_influence import variance_inflation_factor

X = df.drop(columns=["target"])  # predictors only
X = sm.add_constant(X)           # intercept term

vif_data = pd.DataFrame()
vif_data["Feature"] = X.columns
vif_data["VIF"] = [variance_inflation_factor(X.values, i) for i in range(X.shape[1])]
print(vif_data)
```

## Dealing with high VIF

1. **Remove one of the correlated predictors.**
2. **Combine them** into a single predictor, for example with PCA.
3. **Regularize** with Ridge or Lasso, which penalize large coefficients.
4. **Check the data collection** didn't introduce the correlation.
