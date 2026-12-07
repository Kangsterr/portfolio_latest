---
title: Duration and the experiment platform
group: Experiment design
order: 4
summary: How long to run a test, how traffic allocation sets duration, and how an experimentation platform fits together.
---

## Duration

Once the total sample size N is known:

Duration (days) = N / (daily unique visitors × share of traffic allocated to the experiment)

For example, 628 users needed, 100 eligible visitors a day, 50% of traffic in the experiment: 628 / (100 × 0.5) ≈ 13 days.

## How long is right?

| Duration | Verdict | Why |
|---|---|---|
| Under 7 days | Too short | Misses day-of-week patterns; users behave differently on weekends and weekdays |
| 1 to 2 weeks | Typical | Long enough to cover a full weekly cycle without delaying decisions |
| Over 2 weeks | Long | Fine when traffic is low or when you need to wait out novelty or primacy effects, but rare on large online platforms |

Other considerations:

- Run **whole weeks** so every weekday is represented equally.
- Avoid **holidays** and big external events unless that is what you are testing; behaviour then does not generalise.
- **Do not stop early** when the result first looks significant. Repeatedly checking and stopping at the first p < 0.05 inflates false positives. If you need to look early, use a sequential testing method designed for it.

## The experiment platform

A typical in-house setup has these pieces:

1. **Experiment owner:** the person who sets up the test and reads the results.
2. **Configuration UI:** where the owner defines variants, traffic split, metrics and duration.
3. **Experiment system:** stores and manages experiment definitions.
4. **Variant assignment service:** decides which variant each user gets, usually by hashing the user ID with an experiment-specific salt so assignment is random but stable.
5. **Server and client:** serve the assigned experience to the user.
6. **Logs:** collect events from user activity, tagged with the variant.
7. **Analysis pipeline:** pre-processes and aggregates logs, computes metrics and statistical tests.
8. **Dashboards and alerts:** show results and flag problems (sample ratio mismatch, guardrail breaches) during the test.

## Analysing the data

What you need to evaluate the outcome:

- **Data pipeline:** the infrastructure to apply the test, collect data and produce results.
- **Baseline performance:** what the KPI looks like on the current version.
- **Inference:** the statistical test that decides whether to launch.

When groups are not directly comparable (for example in an observational follow-up rather than a randomized test), matching methods such as propensity score matching can create comparable groups before running a t-test. That is a fallback; randomization is what makes a clean A/B test.
