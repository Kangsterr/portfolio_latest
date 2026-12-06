---
title: Central limit theorem and sampling
group: Foundations
order: 2
summary: Central limit theorem, standard error, law of large numbers and degrees of freedom.
---

## Central limit theorem

Take a population with mean μ and standard deviation σ. Draw many random samples of size n (with replacement) and compute each sample's mean. When n is large enough, **the distribution of those sample means is approximately normal**, whatever the shape of the population.

- The mean of the sampling distribution equals the population mean μ.
- Its spread is the standard error, σ/√n, which shrinks as the sample grows.
- A common rule of thumb is n ≥ 30. Very skewed populations need larger samples.

This is why z-tests and confidence intervals for a mean work even when the raw data are not normal.

## Standard error

The **standard error (SE)** measures how precisely a sample statistic estimates the population parameter. For the mean:

SE = σ / √n

When σ is unknown, use the sample standard deviation s instead: SE ≈ s / √n.

A smaller SE means the estimate varies less from sample to sample. It drives confidence intervals (estimate ± critical value × SE) and test statistics.

The **margin of error** is the critical value times the standard error, for example 1.96 × SE for a 95% interval using z.

## Law of large numbers

As the sample size grows, the sample mean gets closer to the population mean, because a larger sample represents the population better.

The two ideas are related but different: the law of large numbers says the sample mean **converges** to μ; the central limit theorem describes the **shape** of the distribution of sample means around μ.

## Degrees of freedom

**Degrees of freedom (df)** are the number of independent values that are free to vary when estimating a parameter.

When computing the mean, all n observations are free. When estimating the sample standard deviation, we divide by **n − 1** instead of n: once the sample mean is fixed, only n − 1 values can vary, because the deviations from the mean must sum to zero. This is **Bessel's correction**, and it matters most for small samples, where dividing by n would underestimate the population variance.

Video: [Degrees of freedom explained](https://www.youtube.com/watch?v=rATNoxKg1yA)
