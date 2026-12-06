---
title: Descriptive statistics
group: Foundations
order: 1
summary: Variance, standard deviation and standard error, percentiles, covariance and correlation, skewness and kurtosis.
---

## Variance

Variance measures how spread out the numbers are. The higher the variance, the more spread out the distribution. Take each data point's difference from the mean, square it, sum, and average.

![Variance](/images/notes/stats/ds-2.webp)

The differences are squared so values below the mean don't cancel out those above it. The side effect is that variance isn't in the same units as the data, which is why we also use standard deviation.

## Standard deviation

The key difference is **units**. If your data is in dollars:

- Mean → dollars
- Standard deviation → dollars
- Variance → dollars²

That's why standard deviation is easier to interpret, while variance shows up more in formulas.

## Standard error

The standard error is the standard deviation of the sample mean. It tells you **how much a sample mean is expected to vary from sample to sample**. Standard deviation describes how spread out the individual data points in one sample are.

![Standard error](/images/notes/stats/ds-1.webp)

## Bar graph vs histogram

A bar graph compares discrete or categorical variables. A histogram shows the distribution of numerical data (discrete or continuous).

## Percentiles and quartiles

A percentile is the value below which a given percentage of observations fall.

Percentile of x = (number of values below x / n) × 100

## Covariance

Covariance describes how two variables move together.

- **Positive:** as X increases, Y increases.
- **Negative:** as X increases, Y decreases.
- **Zero:** no linear relationship.

![Covariance](/images/notes/stats/ds-3.webp)

Here xᵢ and yᵢ are the data points, μₓ and μᵧ the means of X and Y, and N the number of points.

Covariance can take any value (1,000 or −10,000), and its size depends on the scale of the data, so it's hard to compare across variables. That's why we use the **Pearson correlation coefficient**, which is always between −1 and 1.

## Correlation

Correlation measures the **direction and strength of the linear relationship** between two variables.

**Pearson correlation (r)** ranges from −1 (perfect negative) to 1 (perfect positive), with 0 meaning no linear relationship.

If you only want the direction and strength of an association, Pearson is more useful than covariance. Covariance still matters because it keeps the actual scale of the variation, which correlation removes on purpose.

**Spearman correlation** is a nonparametric rank correlation. It measures how well the relationship can be described by a monotonic function, and **unlike Pearson it doesn't assume the data is normally distributed**.

### Covariance vs correlation

1. **Normalization:** covariance depends on the variables' scales; correlation is normalized and unit-free.
2. **Interpretability:** correlation shows strength and direction clearly; covariance shows direction but not a standardized magnitude.
3. **Range:** covariance can take any value; correlation is confined to −1 to 1.

## Skewness

Skewness measures the **asymmetry** of a distribution around its mean.

![Skewness](/images/notes/stats/ds-4.webp)

![Positive and negative skew](/images/notes/stats/ds-5.webp)

## Kurtosis

Kurtosis measures how much of a distribution's variation comes from **extreme values in the tails**. Think of it as tail heaviness, or how prone the data is to outliers.

A normal distribution has **kurtosis = 3** (excess kurtosis = 0).

- **Positive excess kurtosis (leptokurtic):** heavier tails than a normal, so outliers are more likely.
- **Negative excess kurtosis (platykurtic):** lighter tails than a normal, so extreme values are rarer.

![Leptokurtic distribution](/images/notes/stats/ds-6.webp)

![Platykurtic distribution](/images/notes/stats/ds-7.webp)
