---
title: A/B testing basics
group: Framework
order: 1
summary: What an A/B test is, control and treatment, and the concepts every experiment question leans on.
---

## What an A/B test is

An A/B test is a randomized controlled experiment run on a live product. Users are split at random into groups that see different versions of something, and we compare a metric between the groups to decide whether the change caused a difference.

- **Control (A):** the current experience, unchanged.
- **Treatment (B):** the new experience being tested.

Because assignment is random, the two groups are alike on average in everything except the change. So a difference in the metric beyond what chance would explain can be attributed to the change.

## The questions behind every test

1. **What are we trying to improve?** The business goal, and one primary metric that measures it.
2. **What could we hurt?** Guardrail metrics that must not get worse.
3. **How will the user experience change?** Walk through the user journey to see where the change shows up.
4. **How big a change matters?** The minimum detectable effect, which drives sample size.
5. **Who gets randomized, and for how long?** The randomization unit and the duration.

## Hypotheses

- **Null hypothesis (H0):** the change has no effect; the metric is the same in control and treatment.
- **Alternative hypothesis (H1):** the metric differs between the groups (two-sided), or is higher in treatment (one-sided).

We collect data and ask how surprising the observed difference would be if H0 were true.

## Key concepts

- **p-value:** the probability of seeing a difference at least this large if there were truly no effect. Small p-values are evidence against H0.
- **Significance level (α):** the false-positive rate we accept, usually 0.05. Reject H0 when p < α.
- **Type I error:** declaring an effect that is not real (false positive). Its probability is α.
- **Type II error:** missing an effect that is real (false negative). Its probability is β.
- **Power (1 − β):** the chance of detecting a real effect of a given size, usually set at 0.80.
- **Practical significance:** a result can be statistically significant and still too small to be worth shipping. Decide up front what size of change matters to the business.
- **One-sample vs two-sample tests:** a one-sample test compares a group to a known value; an A/B test compares two groups, so it is a two-sample test.
- **Multiple metrics:** testing many metrics (or many variants) raises the chance that at least one looks significant by luck. Pick one primary metric, and correct for multiple comparisons (for example Bonferroni) when several metrics drive the decision.

## Choosing the test

- **Proportions** (conversion rate, click-through rate) with large samples: two-proportion z-test, or a chi-square test.
- **Means** (time spent, revenue per user): two-sample t-test (Welch's when variances differ). With very large samples the t-test and z-test agree.
- **Small samples or a population whose variance is known:** see the [z-test and t-test page](/notes/stats/z-and-t-tests) in the statistics material.
- **Heavily skewed metrics** (revenue): consider a log transform, capping outliers, a non-parametric test (Mann-Whitney) or bootstrapping.
