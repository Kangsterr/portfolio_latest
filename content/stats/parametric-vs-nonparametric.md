---
title: Parametric and non-parametric tests
group: Hypothesis testing
order: 8
summary: When the normality assumption holds, and what to use when it doesn't (Mann-Whitney U).
---

## Parametric tests

Parametric tests assume the data follow a specific distribution, usually the normal, often with equal variances across groups. When those assumptions hold they have more statistical power and give more precise estimates. When they are violated, results can mislead.

Common examples: t-tests, ANOVA, Pearson correlation, linear regression.

### Example: independent samples t-test

Compare average test scores for students using a new study technique (group A) against a traditional method (group B). Scores are roughly normal with equal variances.

1. Calculate each group's mean.
2. Compute the t-statistic from the means, variances and sample sizes.
3. Find the p-value from the t-distribution.
4. If p < α (say 0.05), reject the null that the means are equal: the technique made a difference.

## Non-parametric tests

Non-parametric tests do not assume a particular distribution. They usually work on **ranks** rather than raw values, which makes them suitable for:

- ordinal data,
- small samples,
- skewed data or outliers,
- data that break normality or equal-variance assumptions.

The trade-off is somewhat less power when the parametric assumptions actually hold.

### Example: Mann-Whitney U test

Compare incomes of employees who received training (group A) and those who did not (group B). Income is heavily skewed, so a t-test is not a good fit.

1. **Rank** all incomes from both groups together.
2. **Compute U** by comparing the ranks of the two groups.
3. **Interpret:** if U is far from what you'd expect when both groups come from the same distribution, reject H₀. The groups differ (typically read as a difference in medians).

### Parametric test and its non-parametric counterpart

| Parametric | Non-parametric |
|---|---|
| Independent two-sample t-test | Mann-Whitney U |
| Paired t-test | Wilcoxon signed-rank |
| One-way ANOVA | Kruskal-Wallis |
| Pearson correlation | Spearman rank correlation |
