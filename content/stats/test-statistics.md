---
title: Choosing a test statistic
group: Hypothesis testing
order: 5
summary: Which formula to use for means, proportions and variances, and when to pick a t-test or a z-test.
---

![Hypothesis testing flow chart](/images/notes/stats/ht-flow.webp)

## Test statistics for means

**n < 30 and population standard deviation unknown: t-test**

![t-statistic](/images/notes/stats/ts-1.webp)

**n ≥ 30 and population standard deviation known: z-test**

![z-statistic with known σ](/images/notes/stats/ts-2.webp)

**n < 30 and population standard deviation known: z-test** (if the population is normally distributed)

![z-statistic for a small sample with known σ](/images/notes/stats/ts-3.webp)

**n ≥ 30 and population standard deviation unknown:** use the sample standard deviation s in place of σ. With a large sample, t and z give nearly the same answer.

![z-statistic using the sample standard deviation](/images/notes/stats/ts-4.webp)

Here s is the sample standard deviation and μ₀ is the hypothesised population mean.

## Test for a population proportion

A **z-test for a proportion** checks whether the share of some characteristic in a sample differs from a hypothesised population proportion. It relies on the normal approximation to the binomial, so the sample must be large enough (np₀ and n(1 − p₀) both above about 10).

![z-statistic for a proportion](/images/notes/stats/ts-5.webp)

## Tests for a population variance

These check whether a population's variance differs from a given value, or from another population's variance.

1. **Chi-square test for one variance.** Example: a professor believes the variance of test scores is 25 points². A sample of 20 students has variance 30 points². At α = 0.01, is the variance different from 25? The statistic is χ² = (n − 1)s² / σ₀² with n − 1 degrees of freedom.
2. **F-test for two variances.** Example: two professors teach the same course; do their students' scores vary by different amounts? The statistic is F = s₁² / s₂².

## t-test or z-test?

| | t-test | z-test |
|---|---|---|
| Sample size | Typically n < 30 | Typically n ≥ 30 |
| Population variance | Unknown (sample variance used) | Known |
| Distribution | t-distribution | Standard normal |

### Use a t-test when

- **The sample is small.** The sample mean is a less reliable estimate of the population mean, and the t-distribution's heavier tails account for that.
- **The population variance is unknown.** Using the sample variance adds uncertainty.
- Types: **one-sample** (sample mean vs a known value), **independent two-sample** (group A vs group B), **paired** (before and after on the same subjects).

### Use a z-test when

- **The sample is large.** The central limit theorem makes the sampling distribution of the mean approximately normal.
- **The population variance is known.**
- Types: **one-sample**, **two-sample** (known variances), **proportion** z-test.

### Examples

- **t-test:** compare the average scores of 15 students in each of two classes. Small samples and unknown variance, so use an independent two-sample t-test.
- **z-test:** a factory says its bulbs last 1000 hours on average, with a known standard deviation of 50 hours. You test 50 bulbs. Large sample and known σ, so use a one-sample z-test.

As n grows the t-distribution approaches the normal, so for large samples the two tests give practically the same result.
