---
title: Sample size
group: Experiment design
order: 2
summary: The sample size formula, what each term does, and two worked examples for means and proportions.
---

## The formula

For a two-sided test comparing two groups, the sample size **per group** is:

n = (z₁₋α/₂ + z₁₋β)² × σ²_pooled / Δ²

- **z₁₋α/₂:** critical value for the significance level (1.96 for α = 0.05, two-sided).
- **z₁₋β:** critical value for power (0.84 for 80% power, 1.28 for 90%).
- **σ²_pooled:** variance of the difference, which adds the variances of the two groups.
- **Δ:** the absolute difference we want to detect, set by the MDE.

## The variance term

| | One sample | Two samples |
|---|---|---|
| Mean | σ² estimated by s² = Σ(xᵢ − x̄)² / (k − 1) | σ²_pooled ≈ s₁² + s₂² (≈ 2s² if equal) |
| Proportion | σ² = p(1 − p) | σ²_pooled = p₁(1 − p₁) + p₂(1 − p₂) |

Estimate the variance from historical data or earlier tests. When unsure, choose the more conservative (larger) variance so the test is not underpowered.

## Rule of thumb

With α = 0.05 (two-sided) and 80% power, (1.96 + 0.84)² ≈ 7.84, and with two equal-variance groups σ²_pooled = 2σ², so:

n ≈ 16σ² / Δ² per group

## How each input moves n

| Input | Change | Effect on sample size |
|---|---|---|
| α | Smaller (higher confidence) | More samples |
| Power | Higher | More samples. Going from 80% to 90% power raises (z₁₋α/₂ + z₁₋β)² from 7.84 to about 10.5, roughly 1.34× more data |
| Variance | Larger | More samples; n grows in proportion to σ² |
| Δ (MDE) | Smaller | More samples; n grows with 1/Δ², so halving Δ needs 4× the data |

## Example 1: a mean

Two-sided test, α = 0.05, power 80%, relative MDE 10%. Baseline mean 10, variance 20. Two groups.

- z₁₋α/₂ = 1.96, z₁₋β = 0.84
- μ₂ = 10 × (1 + 10/100) = 11, so Δ² = (11 − 10)² = 1
- σ²_pooled ≈ 2 × 20 = 40
- n = (1.96 + 0.84)² × 40 / 1 = 313.6 → **314 per group**
- Total: 2 × 314 = **628 users**

## Example 2: a proportion

Baseline click-through rate 15%, relative MDE 20%.

- CTR₂ = 0.15 × (1 + 20/100) = 0.18
- Δ² = (0.18 − 0.15)² = 0.0009
- σ²_pooled = 0.15 × 0.85 + 0.18 × 0.82 = 0.1275 + 0.1476 = 0.2751
- n = 7.84 × 0.2751 / 0.0009 ≈ 2,397 per group, about 4,800 in total

## When the sample is too small

- Run the test longer.
- Allocate more traffic to the experiment.
- Reduce variance: use a less noisy metric, cap outliers, or use pre-experiment data (CUPED).
- Accept a larger MDE, if the business case still holds.
