---
title: ANOVA
group: Hypothesis testing
order: 6
summary: Comparing the means of three or more groups with an F-statistic.
---

ANOVA (analysis of variance) tests whether there are statistically significant differences between the means of two or more groups.

It compares the variation **between** group means with the variation **within** groups. If the between-group variation is much larger than the within-group variation, the group means likely differ.

ANOVA computes an **F-statistic**, the ratio of between-group to within-group variability. If F exceeds the critical value, at least one group mean is significantly different.

## When to use it

- Comparing the means of **three or more groups**.
- The outcome is continuous (numeric).

**Example:** compare the average test scores of students at School A, School B and School C. The test score is the continuous dependent variable, and the school is the categorical independent variable.

## Hypotheses

- **H₀:** all group means are equal.
- **H₁:** at least one group mean is different from the others.
