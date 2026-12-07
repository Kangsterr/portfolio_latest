---
title: Formulating the hypothesis
group: Framework
order: 3
summary: Turning a business idea into null and alternative hypotheses, with one-tailed and two-tailed tests.
---

## From business problem to statistical hypothesis

1. **Business problem:** what the team wants to improve and how it is measured (for example, sign-ups are lower than expected).
2. **Business hypothesis:** a claim that a specific change will move a KPI, with a reason. A useful template: *"Changing ⟨feature⟩ will increase ⟨KPI⟩ because ⟨reason⟩."* The expected direction can also be neutral or negative, for example a cost-saving change that should not hurt engagement.
3. **Statistical hypotheses:** two competing statements about the primary metric.
   - **H0:** the metric is the same in control and treatment.
   - **H1:** the metric differs between control and treatment.

### Example

A streaming service tests a new recommendation model.

- Business hypothesis: the new model will raise engagement, measured by average daily minutes watched per user, because offline tests show it predicts what users will watch more accurately.
- H0: average daily minutes per user are the same under the old and new models.
- H1: average daily minutes per user differ between the two models.

## Parameters to set before the test

- **Significance level α:** 0.05 by default. See [Significance, power and MDE](/notes/ab/significance-and-power).
- **Power:** 0.80 by default.
- **Minimum detectable effect:** the smallest lift worth detecting, for example a 1% relative lift.

In code this is a handful of constants decided before any data is seen:

```python
alpha = 0.05   # false-positive rate we accept
power = 0.80   # chance of detecting a true effect of size mde
mde = 0.10     # minimum relative lift worth detecting

p1 = 0.10              # baseline sign-up rate (control)
p2 = p1 * (1 + mde)    # sign-up rate we want to be able to detect (treatment)
```

## One-tailed or two-tailed?

- A **two-tailed** test checks for a difference in either direction (B is different from A).
- A **one-tailed** test checks for a difference in one direction only (B is better than A).

Use a one-tailed test only when you have a clear directional hypothesis and a move in the other direction would lead to the same decision as no effect. In practice most product teams use two-tailed tests, because a change that makes things worse is something they need to know about.
