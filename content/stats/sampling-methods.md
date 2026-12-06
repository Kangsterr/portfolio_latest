---
title: Sampling methods and the bootstrap
group: Experiments and sampling
order: 1
summary: Stratified sampling, and when to bootstrap instead of relying on large-sample theory.
---

## Stratified sampling

**Stratified sampling** is a probability sampling technique. The population is split into **homogeneous subgroups (strata)** that share a characteristic, such as age, gender or income level, and samples are drawn at random from each one.

### Steps

1. **Divide the population into strata.** For a customer satisfaction survey, the strata could be age groups (18–25, 26–40, 41+).
2. **Randomly sample from each stratum**, either proportionally (each stratum's sample size matches its share of the population) or equally (the same number from each stratum).
3. **Combine** the stratum samples into the final sample.

It guarantees every subgroup is represented and usually gives more precise estimates than a simple random sample of the same size.

## The bootstrap

![When to use the bootstrap](/images/notes/stats/sm-1.webp)

Large-sample theory says the sample mean is approximately normal with standard error SE = σ/√n. The bootstrap is the alternative when:

1. the sample is **not** large and you can't assume the sampling distribution is normal, or
2. the standard error of your estimate is hard to work out (for a median, a ratio, or a model metric).

### How it works

![Large-sample theory compared with bootstrap resampling](/images/notes/stats/sm-2.webp)

1. Treat your sample as a stand-in for the population.
2. Draw a new sample of the same size **with replacement** and compute the statistic (for example the mean).
3. Repeat many times (often 1,000 or more).
4. The collection of resampled statistics is the **bootstrap sampling distribution**. Its standard deviation is the bootstrap standard error, and its 2.5th and 97.5th percentiles give a 95% confidence interval.
