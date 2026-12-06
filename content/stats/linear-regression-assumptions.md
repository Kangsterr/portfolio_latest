---
title: Linear regression assumptions
group: Regression
order: 1
summary: The assumptions behind linear regression, heteroskedasticity, and ordinary least squares.
---

**Linear regression** models the relationship between a dependent variable and one or more independent variables by fitting a linear equation to observed data.

## Assumptions

A handy way to remember the core ones is **LINE**: **L**inearity, **I**ndependence, **N**ormality of residuals, **E**qual variance. In practice, check these:

1. **Linearity.** The relationship between the dependent and independent variables is linear. If not, the model fits poorly and the estimates are meaningless.
2. **Homoscedasticity (equal variance).** The residuals have constant variance across fitted values.
3. **No multicollinearity.** The independent variables are not highly correlated with each other.
4. **No autocorrelation.** Residuals are independent of each other (often violated in time series).
5. **Normally distributed residuals.** Needed for valid confidence intervals and p-values.
6. **No highly influential outliers.**

## Heteroskedasticity

Heteroskedasticity means the variance of the residuals changes across the range of the data. It usually points to a problem with the dataset, and models covering a wide range of values are more prone to it, because the gap between the smallest and largest values is so large.

- **Homoscedastic example:** analysing income against weekly grocery spending. If spending varies by about the same amount at every income level, the residuals are homoscedastic.
- **Heteroskedastic example:** if high earners' spending varies far more than low earners', the residual spread fans out as income grows.

Effect: coefficient estimates stay unbiased, but their standard errors are wrong, so p-values and confidence intervals can't be trusted. Fixes include transforming the target (for example a log), weighted least squares, or robust standard errors.

## Why multicollinearity matters

When independent variables are highly correlated, the model struggles to separate each one's effect on the target.

- Standard errors of the coefficients become **inflated**.
- Small changes in the data can swing the estimated coefficients a lot, making them unstable.

See [Multicollinearity and VIF](/notes/stats/multicollinearity) for how to detect it.

## Ordinary least squares (OLS)

OLS estimates the unknown parameters of a linear regression by **minimising the sum of squared residuals**, the squared differences between the observed values and the model's predictions.
