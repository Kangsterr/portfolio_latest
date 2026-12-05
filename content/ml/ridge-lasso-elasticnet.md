---
title: Ridge, Lasso and ElasticNet
group: Regression
order: 2
summary: L2, L1 and mixed penalties, what each does to coefficients, and when to use them.
---

## Ridge regression (L2)

Ridge is used to reduce overfitting in regression models. Complex models can fit the training data well but fail to capture the real relationship beyond it, so they perform poorly on test data. That's **overfitting**: high variance, low bias.

![Overfitting vs a good fit](/images/notes/rl-1.webp)

### Two ways to overcome overfitting

- Reduce model complexity
- Regularization

![Regularization](/images/notes/rl-2.webp)

Where earlier models minimized MSE, ridge minimizes **SSR + λ·Σβ²**:

![Ridge cost function](/images/notes/rl-3.webp)

The extra term is the penalty. λ is the `alpha` parameter in scikit-learn's `Ridge`. As coefficients grow, the penalty grows, which discourages the model from fitting the training data too closely.

### Key points

- **Handles multicollinearity:** shrinking coefficients reduces the impact of correlated features and makes estimates more stable.
- **Reduces complexity** through coefficient shrinkage, so the model generalizes better.
- Uses **L2 regularization**.

## Lasso regression (L1)

Lasso minimizes the sum of squared errors plus an L1 penalty: λ times the sum of the absolute values of the coefficients.

The L1 penalty pushes some coefficients to **exactly zero**, so Lasso performs feature selection. Higher λ means stronger regularization and more coefficients at zero.

![Lasso cost function](/images/notes/rl-4.webp)

![Coefficients shrinking as alpha grows](/images/notes/rl-5.webp)

As alpha increases, ridge coefficients approach zero, but lasso coefficients hit exactly zero even at small alphas. Lasso keeps only some features, which is **feature selection**. Ridge doesn't do that.

### Key points

- Uses L1 regularization.
- Useful when there are many features, because it selects features automatically.

## Elastic Net

Elastic Net combines L1 and L2 penalties, so it handles feature selection and correlated predictors in one model. If asked about alpha and lambda: **lambda controls overall regularization strength, alpha mixes L1 vs L2.**

![Elastic Net](/images/notes/rl-6.webp)

### Formulation

```txt
minimize  Σᵢ (yᵢ − xᵢᵀβ)²  +  λ ( α Σⱼ |βⱼ|  +  ½(1 − α) Σⱼ βⱼ² )
```

- **λ** is the overall regularization strength.
- **α** balances L1 and L2:
  - α = 1 → Lasso
  - α = 0 → Ridge
  - 0 < α < 1 → a mix of both
