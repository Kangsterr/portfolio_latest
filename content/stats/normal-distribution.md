---
title: Normal distribution
group: Distributions
order: 3
summary: The empirical rule, the properties of a normal distribution, and how to test whether data is normal.
---

Also known as the Gaussian distribution.

## The empirical rule

For any normal distribution, about 68% of observations fall within ±1 standard deviation of the mean, 95% within ±2, and 99.7% within ±3.

## Properties

A normal distribution has two parameters: the mean and the standard deviation. The mean, median and mode are equal and sit at the peak. The distribution falls away symmetrically around the mean, and its width is set by the standard deviation.

## Testing for normality

Many hypothesis tests require normally distributed data. You can check normality analytically or graphically.

**Analytical tests:**

- Shapiro-Wilk
- Kolmogorov-Smirnov
- Anderson-Darling

**Graphical checks:**

- Q-Q plot
- Histogram

## Shapiro-Wilk test

- H₀: the data is normally distributed.
- H₁: the data is not normally distributed.

If p > 0.05, assume the data is normal. If p < 0.05, assume it isn't.

The test **sorts the observations** from smallest to largest and compares that ordered pattern with what we'd expect from **ordered observations of a normal distribution**.

- **W** ranges from 0 to 1.
- W close to 1 means the sample is likely normal.
- W well below 1 means it departs from normality.

![Shapiro-Wilk W statistic](/images/notes/stats/nd-1.webp)

Here xᵢ are the sorted observations and aᵢ are **pre-calculated coefficients from the expected order statistics of a normal distribution**.

W close to 1 means the sample as a whole matches the shape of a normal distribution: the right clustering around the mean, the right spread and the symmetry. It's about the overall shape, not how close individual points are to the mean.
