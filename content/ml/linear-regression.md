---
title: Linear regression
group: Regression
order: 1
summary: Assumptions, OLS vs gradient descent, reading the regression output, R² and RMSE.
---

## Definition

Linear regression models the relationship between variables by fitting a straight line to the observed data:

`y = mx + c`, where `c` is the intercept and `m` is the slope.

The idea is to find values of `m` and `c` that give the lowest cost function.

## Assumptions

- **Linearity:** the relationship between the independent variables and the dependent variable is linear.
- **Independence of errors (no autocorrelation):** the residual for one observation should not be correlated with the residual for another. For example, if sales drop on one day because of a storm, sales the next day are likely affected too, which creates a pattern in the residuals.
  - Violation means knowing one residual gives information about another, which is **autocorrelation**.
  - How to detect: plot the time series (for example, plot sales).
- **Homoscedasticity (constant variance of residuals):** the spread of the residuals should be roughly the same for all predicted values. When it isn't, that is **heteroscedasticity**.

![Homoscedastic vs heteroscedastic residuals](/images/notes/lr-1.webp)

- **No perfect multicollinearity:** the independent variables shouldn't have an exact linear relationship. When predictors are highly correlated, the regression struggles to separate the effect of each one, which leads to **inflated standard errors** on the coefficients.
  - The **standard error (SE)** measures how much a coefficient estimate would vary across different samples. It's the "wobble" in the estimate.
  - **Small SE:** the coefficient is precisely estimated and you can trust its value.
  - **Large SE:** the coefficient is unstable and could swing a lot with slightly different data.
  - Say "years of experience" and "age" move almost in lockstep. The regression can't tell which one drives Y. It's like figuring out how much a delay was caused by rain vs traffic when it only ever rains during rush hour.
- **Normality of errors:** not required to estimate β, but required for **statistical inference** (confidence intervals around coefficients, p-values).
- **Zero-mean errors:** on average, the error terms should have no systematic bias and cancel each other out.

**Fixes:** add missing variables, change the model form (polynomial, log transform), or use instrumental variables if endogeneity is suspected.

**Example:** income data has a long right tail. A few people earn very high salaries and most earn moderate to low incomes. The model under-predicts high earners, so the residuals become right-skewed instead of bell-shaped. That violates normality of residuals and leads to inflated standard errors, misleading confidence intervals and wrong p-values. **Check it with a histogram of the residuals.**

**Checked before fitting (raw data):**

- **Linearity:** scatterplots of Y vs each X
- **Multicollinearity:** correlation matrix or VIF among predictors
- **Extreme outliers / leverage points**

**Checked after fitting (residuals):**

- **Homoscedasticity:** residuals vs fitted values plot, Breusch-Pagan / White tests
- **Normality of residuals:** Q-Q plot, Shapiro-Wilk test
- **Independence of errors:** Durbin-Watson test (especially for time series)

## Ordinary least squares

OLS estimates the coefficients that minimize the sum of squared residuals, where a residual is the difference between the observed and predicted value:

`SSR = Σ (yᵢ − ŷᵢ)²`

![OLS equations for slope and intercept](/images/notes/lr-2.webp)

### OLS vs gradient descent

- **OLS** has a closed-form solution, so it's efficient for small to moderate datasets. For large datasets or many features, solving the system of linear equations gets expensive.
- **Gradient descent** scales better to large, high-dimensional problems, but it can converge slowly if the learning rate isn't tuned.

**Robustness to noise and outliers:**

- **OLS** is sensitive to outliers because it minimizes squared error directly.
- **Gradient descent** can be more robust when paired with robust losses (Huber) or regularization (L1/L2).

## Interpret linear regression output

![Regression summary output](/images/notes/lr-3.webp)

### What is the F-statistic?

The F-statistic tests whether the regression model as a whole is statistically significant. With four predictors (transaction frequency, online transaction, customer age, location match), the hypotheses are:

- **H₀:** all four predictor coefficients are zero.
- **H₁:** at least one predictor coefficient is nonzero.

### What does Prob (F-statistic) mean?

The output shows p = 1.2 × 10⁻²⁵, far below 0.05. So we reject the null and conclude the model is significant overall: at least one predictor helps explain transaction amounts.

### How is that different from a coefficient's p-value?

| Test | What it tells you |
| --- | --- |
| F-test / Prob (F-statistic) | Whether the predictors are jointly significant as a group |
| Individual coefficient p-value | Whether one predictor is significant, controlling for the others |

In this output the overall F-test is highly significant, online transaction is individually significant (p = 0.012), and customer age is not significant at 5% (p = 0.080). Both can be true at once.

> **Interview-ready answer:** "The F-statistic tests whether the model with predictors is a significant improvement over an intercept-only model. Here Prob (F-statistic) is about 1.2 × 10⁻²⁵, far below 0.05, so I reject the null that all predictor coefficients are zero. That tells me the model is significant overall, whereas each coefficient's p-value tells me whether that predictor is significant after controlling for the others."

## Evaluation metrics

### R-squared

R² is the share of variation in the target that the model explains. It ranges from 0 to 1, and higher means a better fit.

`R² = 1 − RSS / TSS`

- **RSS (residual sum of squares):** sum of squared differences between actual and predicted values.
- **TSS (total sum of squares):** sum of squared differences between actual values and the mean of the target.

**Limitations:**

1. **Doesn't detect overfitting:** adding predictors can raise R² even if they're irrelevant.
2. **Doesn't mean the model is good:** a high R² doesn't guarantee the assumptions hold.
3. **Not meant for nonlinear models** (though variants exist).

### Adjusted R-squared

Adjusted R² penalizes model complexity by accounting for the number of predictors and observations. Unlike R², it can go down when a new predictor doesn't improve the fit enough. Use it to compare linear models with different numbers of predictors.

### RMSE and RSE

RMSE is the square root of the mean of the squared residuals. It measures how close the observed points are to the predictions, in the target's units. Dividing by the degrees of freedom instead of n gives the unbiased **residual standard error (RSE)**.

Because RMSE depends on the units of the target, it changes when the units change. R² is normalized, so it is easier to compare.

## Multiple and polynomial regression

**Multiple linear regression** explains the target with more than one independent variable.

**Polynomial regression** is used when the relationship isn't linear and can be described with an nth-degree polynomial of x. With one variable, the degree of x increases but the variable stays the same:

![Polynomial regression equation](/images/notes/lr-4.webp)

## Interview questions

**1.**

![Interview question 1](/images/notes/lr-5.webp)

**2. Explain the difference between residuals and errors.**

- **Error (ε):** the true noise in the data. We can't observe it because we don't know the true function.
- **Residual (ε̂):** our estimate of that error from the fitted model. We can calculate it.

**3.**

![Interview question 3](/images/notes/lr-6.webp)

## Linear regression with gradient descent

For `y = wx + b`, we update `w` and `b` on each step as shown below.

![Gradient for w and b](/images/notes/lr-7.webp)

![Update rule for w and b](/images/notes/lr-8.webp)
