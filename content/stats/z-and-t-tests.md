---
title: Z-tests and t-tests
group: Hypothesis testing
order: 3
summary: One- and two-sample tests for means and proportions, pooled vs unpooled variance, and the paired t-test.
---

## Z-test

A **Z-test** checks whether an observed difference, such as a difference in means or proportions, is statistically significant.

### Core idea

You start with two competing hypotheses:

- **Null hypothesis:** no difference or effect.
- **Alternative hypothesis:** there is a difference or effect.

Example: a company claims the average transaction time is **5 seconds**.

- H₀: μ = 5
- H₁: μ ≠ 5

You take a sample and ask: **if the true mean really were 5, how unusual would my sample mean be?**

### The Z-statistic

For a one-sample mean:

![Z-statistic for a one-sample mean](/images/notes/stats/zt-1.webp)

The Z-score tells you **how many standard errors your observed result is from what H₀ predicts**. Z = 2.5 means your sample mean is 2.5 standard errors from the null mean.

### The p-value

The p-value answers: *assuming H₀ is true, how likely is a result at least this extreme?*

With Z = 2.5, a two-sided p-value is about 0.012. At α = 0.05, p < 0.05, so you **reject H₀**.

The p-value is **not** the probability that H₀ is true.

## Z-tests for means

### One-sample z-test for means

A company claims the average checkout time on its website is **5 minutes**, and the population standard deviation is known to be **1.2 minutes**.

![One-sample z-test for means, worked example](/images/notes/stats/zt-2.webp)

### Two-sample z-test for means

Do users on **Website A** spend a different amount of time on the site than users on **Website B**?

- H₀: the two population means are the same.
- Hₐ: the two population means are different.

![Two-sample z-test for means](/images/notes/stats/zt-3.webp)

![Two-sample z-test for means, worked example](/images/notes/stats/zt-4.webp)

A two-sample z-test for means tests whether the means of **two independent populations** differ significantly when the **population standard deviations are known**.

## Z-tests for proportions

### One-sample z-test for proportions

Tests whether the **proportion in a population** differs from a hypothesized proportion.

A company claims **40% of users convert**. A sample shows **44%**. Is that different enough to say the true rate has changed?

For proportions you don't need the population standard deviation, only the population proportion.

![One-sample z-test for proportions](/images/notes/stats/zt-5.webp)

### Two-sample z-test for proportions

Tests whether the proportions of **two independent populations** differ. For example: does Website A have a different conversion rate from Website B?

![Two-sample z-test for proportions](/images/notes/stats/zt-6.webp)

- **x₁ and x₂** are counts of successes. If sample 1 has 500 customers and 200 bought, x₁ = 200 and p₁ = 200/500 = 0.40.
- The pooled proportion p̂ is a weighted mean of the two proportions, and q̂ is its complement, 1 − p̂.

## T-tests

### One-sample t-test for means

![One-sample t-test for means](/images/notes/stats/zt-7.webp)

Degrees of freedom are used to read the critical value from the t-table: take the value at the intersection of df and α (α/2 for a two-tailed test).

### Two-sample t-test for means

- **Pooled variance** is used when we assume the two groups have equal variance. It gives one combined estimate of variance for both samples.

![Two-sample t-test with pooled variance](/images/notes/stats/zt-8.webp)

- **Unpooled variance** means we **don't assume equal variances**, so each group's own variance goes into the test.

![Two-sample t-test with unpooled variance](/images/notes/stats/zt-9.webp)

### Paired t-test

Use a paired t-test when the **two measurements are related**, usually because they come from the **same subjects**.

Say you want to know whether a new recommendation feature increases how much users spend, and you measure the **same 5 users before and after**. Don't treat these as two independent samples. Instead compute dᵢ = Afterᵢ − Beforeᵢ and run a one-sample t-test on the differences: **is the average difference significantly different from zero?**

## No t-test for proportions

**T-test:**

- Assumes the data is **normally distributed** (or close to it, thanks to the central limit theorem).
- Works with **continuous numeric data** like heights or income.
- Used for the **mean** when the population standard deviation is unknown and the sample is small.

**Proportion z-test:**

- Proportions come from **binary outcomes** (success/failure, click/no-click).
- The underlying distribution is **binomial**, not normal.
- With large enough n, the binomial is approximated by a normal, which is why we use a **z-test**.
- The variance is a function of the hypothesized proportion, p₀(1 − p₀)/n, not estimated from the sample as in a t-test.

## Pooled vs unpooled

- **Pooled:** assumes the sample means or proportions come from the same population.
- **Unpooled:** assumes they come from different populations.

![Unpooled variance](/images/notes/stats/ci-5.webp)
