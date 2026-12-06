---
title: Hypothesis testing basics
group: Hypothesis testing
order: 1
summary: Null and alternative hypotheses, confidence and significance levels, one- and two-tailed tests.
---

A **hypothesis** is a claim about a population that we want to test with sample data.

- **Null hypothesis (H₀):** the currently accepted value for a parameter. It is presumed true until the data say otherwise.
- **Alternative hypothesis (H₁ or Hₐ):** also called the research hypothesis. It is the claim being tested.

H₀ and H₁ are mathematically opposite statements, so there are only two outcomes:

- Reject the null hypothesis.
- Fail to reject the null hypothesis.

> **Analogy:** a court presumes the suspect is innocent (H₀). The prosecution has to bring enough evidence to reject that presumption. "Not guilty" does not prove innocence, just as "fail to reject" does not prove H₀.

## Steps

1. State H₀ and H₁.
2. Choose a significance level (α).
3. Calculate a **test statistic** from the sample (for example, how far the sample mean is from the hypothesised mean).
4. Compare it with the critical value, or compute the p-value.
5. Reject or fail to reject H₀.

## Example: is the coin fair?

![Coin-toss hypothesis test sketch](/images/notes/stats/hyp-coin.webp)

- H₀: the coin is fair (P(heads) = 0.5).
- H₁: the coin is not fair.

Toss the coin 100 times. At a 95% confidence level, the region where we fail to reject H₀ covers roughly 40 to 60 heads. If the count falls far outside that range (say 30 heads or fewer), it would be very unlikely under a fair coin, so we reject H₀.

## Where do we draw the line?

### Level of confidence

How confident are we in the decision? The confidence level is the share of confidence intervals, over many repeated samples, that would contain the true parameter. A 95% level means 95% of such intervals would contain it.

It does **not** mean there is a 95% probability that the parameter lies in one particular interval. The true value is either in that interval or it isn't.

### Level of significance (α)

The probability of rejecting H₀ when it is actually true. It is usually set to **0.05**, which means we accept a 5% chance of a false rejection. Confidence level = 1 − α.

### Choosing the distribution

- Fewer than 30 samples and unknown population standard deviation: use the **t-distribution**.
- 30 or more samples: use the **normal (z) distribution**.

See [Choosing a test statistic](/notes/stats/test-statistics) for the full set of cases.

![One- and two-sample z-test formulas](/images/notes/stats/hyp-z.webp)

Compute the test statistic, look up the critical z or t value for your α, and reject H₀ if the statistic falls beyond the critical value.

![Two-tailed rejection regions at α = 0.05](/images/notes/stats/hyp-tab.webp)

## One-tailed and two-tailed tests

- A **one-tailed test** comes from an alternative hypothesis that specifies a direction: the parameter is bigger (or smaller) than the value in H₀. All of α sits in one tail.
- A **two-tailed test** comes from an alternative that does not specify a direction: the parameter is simply different. α is split between both tails (2.5% each at α = 0.05).
