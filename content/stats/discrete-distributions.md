---
title: Bernoulli, binomial and Poisson
group: Distributions
order: 2
summary: The three discrete distributions that come up most: one trial, n trials, and counts in an interval.
---

## Bernoulli distribution

A Bernoulli distribution models **a single yes/no trial** with two outcomes:

- **Success (1)** with probability p
- **Failure (0)** with probability 1 − p

![Bernoulli distribution](/images/notes/stats/bern-1.webp)

Examples: a coin flip where heads (1) has p = 0.5, or a system test where the system either fails (1) or doesn't (0).

**Relation to other distributions**

- A **binomial** is a sum of independent Bernoulli trials: if X₁ … Xₙ are i.i.d. Bernoulli(p), then X₁ + … + Xₙ ~ Binomial(n, p).
- A **geometric** distribution counts the Bernoulli trials until the first success.

## Binomial distribution

The binomial counts **the number of successes in a fixed number n of independent trials**, each with the same probability of success p and failure 1 − p. Flipping a coin n times and counting heads is the classic example.

![Binomial distribution](/images/notes/stats/bin-1.webp)

![Binomial worked example](/images/notes/stats/bin-2.webp)

The nCk term counts the different orders the successes can appear in. Four heads in six flips could be the first four flips, the last four, or any other arrangement, and the formula has to include all of them.

## Poisson distribution

The Poisson models **the number of times an event happens in a fixed interval** (of time, space, area…), assuming:

1. Events happen independently.
2. The average rate λ is constant.
3. Two events can't happen at exactly the same instant.

It's often used for rare events: emails received in an hour, customers arriving per minute, defects per metre of fabric.

### Formula

![Poisson PMF](/images/notes/stats/poi-1.webp)

![Poisson worked example](/images/notes/stats/poi-2.webp)

![Poisson worked example, continued](/images/notes/stats/poi-3.webp)
