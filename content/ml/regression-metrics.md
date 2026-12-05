---
title: Regression metrics
group: Evaluation
order: 1
summary: MSE, MAE, RMSE and WMAPE, when to use each, and how each shapes training.
---

## MSE (mean squared error)

The most common metric and cost function for regression. It averages the squared errors, so large errors are penalized heavily.

![MSE formula](/images/notes/pm-1.webp)

**Pros:**

1. It's quadratic, so it's differentiable everywhere and has a single global minimum.
2. The cost function converges faster.

**Cons:**

1. Very sensitive to outliers, because squaring puts more weight on large errors.
2. Squaring changes the units. If y is in lakhs, MSE is in lakhs².

**When to use it:** when large errors are especially costly, and during training, since its derivative is easy to compute.

## MAE (mean absolute error)

The average absolute difference between predicted and actual values.

![MAE formula](/images/notes/pm-2.webp)

**Pros:**

1. Robust to outliers; it doesn't penalize large errors as much as MSE.
2. Stays in the same units as the target. An MAE of 5 means predictions are off by 5 units on average.

**Cons:**

1. The cost function takes longer to converge.
2. It doesn't show the proportional scale of errors, so it's hard to tell large errors from small ones.

## RMSE (root mean squared error)

![RMSE formula](/images/notes/pm-3.webp)

- **Same scale as the data,** unlike MSE, so it's easier to interpret.
- **Still penalizes large errors** like MSE.

Use it when you want to penalize large errors but still report in the target's units.

## Which one to choose

- **MAE:** robust to outliers and easy to interpret.
- **MSE:** amplifies large errors; the usual training loss.
- **RMSE:** penalizes large errors and stays interpretable.

If you need a simple, interpretable metric, MAE is a good choice. If large errors are costly, use MSE or RMSE.

## How each one shapes training

**MAE:** treats all errors linearly, so the model minimizes the average error without focusing on large ones. Less pulled by outliers.

**MSE:** squaring makes large errors dominate, so the model prioritizes reducing them, sometimes at the cost of slightly bigger small errors. It can overfit to outliers. Its smooth gradient makes it easy to optimize with gradient descent.

**RMSE:** keeps MSE's sensitivity to large errors, but the square root brings it back to the original scale. Common when the distribution of errors matters, such as complex regression models or neural networks.

## WMAPE (weighted mean absolute percentage error)

WMAPE is a version of MAPE where errors are weighted by actual values (in sales forecasting, by sales volume):

`WMAPE = Σ |Aₜ − Fₜ| / Σ |Aₜ|`

where A is the actual series and F is the forecast. It avoids MAPE's "infinite error" problem when actuals are zero. Lower is better. It's useful for low-volume data where observations have different priority.
