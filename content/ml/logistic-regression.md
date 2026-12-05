---
title: Logistic regression
group: Classification
order: 1
summary: Sigmoid, assumptions, reading coefficients and the statsmodels output, imbalance and scaling.
---

Logistic regression is a classification model for outputs that are 0 or 1 (or multi-class). It takes a linear combination of features and passes it through the **sigmoid (logistic) function**, which squashes any real number into (0, 1) so the output can be read as a probability.

So we start with a linear equation and end with a classifier, thanks to the sigmoid.

![Linear equation passed through a sigmoid](/images/notes/lg-1.webp)

A linear equation (z) goes into the sigmoid activation (σ) to predict the output (ŷ).

Because the output is a probability between 0 and 1, mean squared error isn't the right loss. We use **cross-entropy loss**, which measures the performance of a classifier whose output is a probability.

## Assumptions

1. **Linearity in the logit:** the log-odds of the outcome is a linear combination of the predictors. You can check it with the **Box-Tidwell test**.

![Linearity in the logit](/images/notes/lg-2.webp)

2. The target is **binary**.
3. **Independent observations (no autocorrelation):** otherwise standard errors, p-values and confidence intervals will be wrong.
4. **No multicollinearity:** it inflates standard errors and makes coefficients unreliable.
5. **No or minimal outliers:** outliers in X can pull the sigmoid curve disproportionately.

**Note:** unlike linear regression, logistic regression doesn't assume a linear relationship between the target and predictors themselves, and it doesn't require normally distributed errors or constant variance.

**Sigmoid function:** maps any real number to a value between 0 and 1, so the output can be read as a probability.

![Sigmoid function](/images/notes/lg-3.webp)

## Interpreting coefficients

Each coefficient βᵢ is the effect of a one-unit change in xᵢ on the **log-odds** of the outcome, holding all other variables constant.

![Coefficient interpretation](/images/notes/lg-4.webp)

![Odds ratio](/images/notes/lg-5.webp)

![Worked example](/images/notes/lg-6.webp)

![Worked example, continued](/images/notes/lg-7.webp)

![Logistic regression output](/images/notes/lg-8.webp)

![Logistic regression output, continued](/images/notes/lg-9.webp)

### Log-likelihood = −52.668

Log-likelihood measures how well the predicted probabilities match the actual outcomes (fraud or not fraud).

- Higher is better, so closer to zero is better when comparing models on the same data.
- Negative values are normal.

On its own the number doesn't say whether the model is good. We compare it to the null model and other candidates.

![Log-likelihood](/images/notes/lg-10.webp)

### LL-Null = −98.039

LL-Null is the log-likelihood of the intercept-only model, which predicts fraud without using any features. The fitted model (−52.668) is better than the null model (−98.039).

### LLR p-value

LLR is the likelihood-ratio test. It tests whether the model with predictors fits significantly better than the intercept-only model.

- **H₀:** all predictor coefficients are zero, apart from the intercept.
- **H₁:** at least one predictor coefficient is nonzero.

### Confidence interval

The 95% confidence interval is in the last two columns, `[0.025, 0.975]`. For location match, the interval is [−3.292, −1.116].

We're 95% confident the true coefficient lies in that range, assuming the model's assumptions hold. The whole interval is negative and doesn't contain zero, so the coefficient is significant at the 5% level.

**Odds ratio interval:** exponentiate both bounds: [e^−3.292, e^−1.116] = **[0.037, 0.328]**. The odds of fraud for transactions with a matching location are estimated to be 67.2% to 96.3% lower than without a match, holding other variables constant.

> **Interview tip:** if a coefficient's 95% interval includes zero, it's generally not significant at 5%. For an odds ratio interval, the reference value is 1, not 0.

## Handling imbalanced data

- Undersampling / oversampling
- SMOTE
- **Change the decision threshold**
- **Use class weights**

See also [Feature engineering](/notes/ml/feature-engineering).

## Why feature scaling isn't required but is almost always done

The optimal β doesn't fundamentally depend on feature scale. Rescaling a feature just rescales its weight: `β·x = (β·10)·(x/10)`. If `age` goes from years to decades, the coefficient adjusts proportionally.

**Why you should still scale:**

1. **Gradient descent convergence.** If one feature ranges 0–1 and another 0–100,000, the loss surface becomes a long, narrow ellipse. Gradient descent zig-zags and needs far more iterations. Scaling makes the surface closer to circular.
2. **Regularization needs it.** L1/L2 penalize weight magnitude equally. Without scaling, some features get regularized much more than others for reasons unrelated to their importance.
3. **Numerical stability.** Very large values can overflow the exponential terms and make second-order solvers (Newton / IRLS) ill-conditioned.
4. **Interpretability.** With standardized features, coefficient magnitudes are roughly comparable as a proxy for importance.

```py
from sklearn.linear_model import LogisticRegression
model = LogisticRegression(
    C=1.0,
    penalty="l2",
    solver="lbfgs",
    class_weight="balanced",
    max_iter=1000,
)
model.fit(X_train, y_train)
```

## Why not use linear regression for classification?

1. **Predictions can fall outside [0, 1].** Linear regression outputs any real number, but classification needs probabilities. Predicting 1.25 or −0.7 for "spam" makes no sense.
2. **Poor decision boundaries.** Linear regression minimizes MSE, which doesn't optimize for class separation.
3. **Sensitive to outliers.** Outliers in features can push predictions far outside [0, 1].
4. **No probabilistic interpretation.** Logistic regression gives a probability of class membership; linear regression just gives a number.
