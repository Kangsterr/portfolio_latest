---
title: Significance, power and MDE
group: Experiment design
order: 1
summary: Choosing α, power and the minimum detectable effect, and how Type I and Type II errors trade off.
---

## Significance level (α)

The significance level is how strong the evidence must be before we reject the null hypothesis. It is also the false-positive rate we accept: with α = 0.05, about 1 in 20 tests of a change that does nothing will still look significant.

| α | Risk level | When to use it |
|---|---|---|
| 0.01 | High-risk change | When a false positive would be costly, so you want strong evidence |
| 0.05 | Moderate | The usual default in A/B testing |
| 0.10 | Low-risk change | Small, safe changes such as a bug fix |

Lower α for riskier changes; it makes false positives rarer but needs a larger sample.

## Statistical power (1 − β)

Power is the probability of rejecting H0 when there really is an effect of the size we care about. Picture two bell curves: the sampling distribution of the difference under H0 (centred at 0) and under H1 (centred at the true effect). The critical value is set by α on the H0 curve. **Power is the area of the H1 curve beyond the critical value.** The area of the H1 curve on the other side of the critical value is β, the Type II error rate.

| Power | Detection | When to use it |
|---|---|---|
| 0.70 | Moderate | When sample size or test time is limited; accept more misses |
| 0.80 | High | The common default; set this first |
| 0.90 | Very high | For example, a re-run of a test that just missed at 0.80, when you are confident the effect exists |

A short video on power: [Statistical power explained](https://www.youtube.com/watch?v=Rsc5znwR5FA).

## Type I and Type II errors

| | H0 true (no effect) | H0 false (real effect) |
|---|---|---|
| Reject H0 | Type I error (α), false positive | Correct, probability = power |
| Do not reject H0 | Correct, probability = 1 − α | Type II error (β), false negative |

For fixed data, α and β pull against each other: making it harder to declare a win (smaller α) makes it easier to miss a real win (larger β). The way to reduce both is a larger sample.

## What drives power

- **Sample size:** more data narrows both curves, so power rises.
- **Effect size:** a bigger true difference separates the curves.
- **Variance:** noisier metrics overlap more, so power falls.
- **α:** a stricter α moves the critical value outward, so power falls.

## Effect size

The difference between the parameter estimates of the two groups:

- **Absolute difference:** θ₂ − θ₁ (used directly in z and t tests).
- **Relative difference (lift):** (θ₂ − θ₁) / θ₁ × 100%, easier to communicate.
- **Cohen's d:** (μ₂ − μ₁) / SD, a standardised effect size for comparing across metrics.

## Minimum detectable effect (MDE)

The MDE is the smallest effect the test is designed to detect with the chosen α and power. It is a business decision as much as a statistical one: the smallest lift that would be worth launching.

| MDE (relative lift) | When it fits |
|---|---|
| ~1% | Very large platforms with millions of users, where a 1% lift is worth a lot and traffic makes it detectable |
| ~10% | Smaller products with fewer users, where only a bigger improvement justifies the change and smaller effects would need impractically long tests |

Halving the MDE roughly quadruples the sample size needed (n ∝ 1/Δ²).

## Example: a result that just misses

A test shows an improvement with α = 0.05 and power 0.80, but p = 0.06. What next?

- Do not reject H0 and launch anyway: the result is not significant at the level agreed up front.
- Do not lower α to 0.01 and re-run: that makes significance harder, not easier.
- Do not keep the data and test again at a looser threshold: that is p-hacking.
- A reasonable step is a **fresh re-run with more power** (for example 0.90, so a larger sample), if there is good reason to believe the effect is real and worth detecting.
