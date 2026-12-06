---
title: Confidence intervals
group: Hypothesis testing
order: 4
summary: Confidence intervals for means and proportions, what 95% confidence really means, and the margin of error.
---

![Confidence interval](/images/notes/stats/ci-1.webp)

## For a mean: t-interval

![Confidence interval for a mean](/images/notes/stats/ci-2.webp)

If the **population standard deviation is known**, use the **z-score** instead of the **t-score**.

**Interpretation:** if you calculated a 95% interval this way for 100 samples, about 95 of those intervals would contain the true population mean.

The second term is the margin of error.

## For a proportion

![Confidence interval for a proportion](/images/notes/stats/ci-3.webp)

## Margin of error

The margin of error is the second term in the formulas above. It's the range within which the true population parameter (mean or proportion) is expected to lie at a given confidence level, and it measures the uncertainty that comes from sampling.

- **Larger samples → smaller margin of error** (less uncertainty).
- **Higher confidence → larger margin of error** (to be more certain you need a wider range).
- **The margin of error is half the width of the confidence interval.**

![Margin of error](/images/notes/stats/ci-4.webp)
