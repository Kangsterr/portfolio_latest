---
title: P-values and Type I / II errors
group: Hypothesis testing
order: 2
summary: What a p-value means, how to use it to decide, and the two ways a test can be wrong.
---

## P-value

The **p-value is the probability of getting a result at least as extreme as the one observed, assuming the null hypothesis is true.**

- A small p-value means the data would be surprising if H₀ were true, which is evidence for the alternative.
- It gives the same decision as comparing a z or t statistic with a rejection region, but you can read the decision straight from one number.

Decision rule:

- p ≤ α: reject H₀.
- p > α: fail to reject H₀.

### Getting the p-value

Compute the z (or t) score, then find the area under the curve beyond that score from a table or software. The p-value is that tail area (doubled for a two-tailed test).

Example: a two-tailed z-test gives z = 2.3. The area beyond 2.3 in one tail is about 0.011, so p ≈ 0.022. At α = 0.05 we reject H₀.

### Common misreadings

- The p-value is **not** the probability that H₀ is true.
- A non-significant p-value does not prove there is no effect. The test may simply lack power.
- A tiny p-value with a huge sample can come from an effect too small to matter. Report effect sizes too.

### Videos

- [P-values explained](https://www.youtube.com/watch?v=KLnGOL_AUgA)
- [The concept behind p-values](https://www.youtube.com/watch?v=VK-rnA3-41c)
- [How p-values are used in hypothesis testing](https://www.youtube.com/watch?v=5FmxvmlOmfA)
- [Hypothesis testing for means and large samples](https://www.youtube.com/watch?v=80YzzIm8NK8)

## Type I and Type II errors

| | H₀ is true | H₀ is false |
|---|---|---|
| **Reject H₀** | Type I error (false positive), probability α | Correct (power = 1 − β) |
| **Fail to reject H₀** | Correct | Type II error (false negative), probability β |

1. **Type I error (false positive):** rejecting H₀ when it is actually true. You conclude there is an effect when there isn't. Its probability is α, set in advance (0.05 or 0.01).
2. **Type II error (false negative):** failing to reject H₀ when it is actually false. You miss an effect that really exists. Its probability is β.

Lowering α makes Type I errors rarer but Type II errors more likely. Increasing the sample size reduces β without raising α.
