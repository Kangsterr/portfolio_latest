---
title: Probability distributions
group: Distributions
order: 1
summary: Discrete vs continuous distributions, and what the PDF, PMF and CDF each describe.
---

A probability distribution is **a function that describes all the values a random variable can take and how likely each one is**. It's the umbrella concept, not one specific distribution like the normal.

![Probability distribution](/images/notes/stats/pd-1.webp)

## PDF example

The **probability density function** describes continuous variables, such as height.

- 165 cm is the most likely height, since it's the peak of the curve.
- Heights close to 165 cm are more likely than others.
- To get the probability of a range (say 160–170 cm), integrate the area under the curve over that interval.

![Probability density function](/images/notes/stats/pd-2.webp)

## Two main types

```txt
Probability distributions
├── Discrete
│   ├── Bernoulli
│   ├── Binomial
│   └── Poisson
└── Continuous
    ├── Normal
    ├── Uniform
    ├── Exponential
    └── t-distribution
```

**Discrete** distributions take **countable values**: number of purchases, clicks, customers who convert, the number on a die. Common ones are Bernoulli, binomial and Poisson.

**Continuous** distributions can take any value in a range: height, weight, time on a website. Common ones are normal, uniform, exponential and t.

## PMF and CDF

The PMF and CDF are **not distributions**. They're functions that describe one.

- **Probability mass function (PMF):** the probability of each value of a discrete variable, for example rolling a die.
- **Cumulative distribution function (CDF):** how those probabilities add up to 1. It tells you how likely an outcome is to be less than or equal to some value.

Rolling a die: P(outcome < 4) = P(1) + P(2) + P(3) = 1/6 + 1/6 + 1/6 = 0.5.

![PMF and CDF of a die roll](/images/notes/stats/pd-3.webp)
