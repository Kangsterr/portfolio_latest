---
title: t-distribution
group: Distributions
order: 4
summary: Student's t, why its tails are heavier than the normal, and how it relates to degrees of freedom.
---

The **Student's t-distribution** is used for inference when the sample is small or the population standard deviation is unknown and has to be estimated from the sample. It is bell-shaped and symmetric like the normal, but with **heavier tails**.

![t-distributions compared with the standard normal](/images/notes/stats/td-1.webp)

*Image from GeeksforGeeks.*

## t vs normal

- The t-distribution is more spread out, because the standard deviation is estimated rather than known.
- Its shape is set by the **degrees of freedom** (n − 1 for a one-sample test). Fewer degrees of freedom means fatter tails and larger critical values.
- It produces **wider confidence intervals** than the z-distribution for the same data.
- As n increases it approaches the normal. For large samples, a t-test gives almost the same p-values and intervals as a z-test.

In short: use the normal for large samples or a known population standard deviation, and the t for small samples with an unknown one.

## Where it is used

- t-tests comparing a mean with a value, or two means.
- Confidence intervals for a mean with small samples.
- Regression coefficient tests.

Assumptions:

- The data are approximately normal (or the sample is large enough for the central limit theorem).
- The data are continuous numeric values such as heights or income, not proportions.
