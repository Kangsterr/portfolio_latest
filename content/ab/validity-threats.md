---
title: Validity threats
group: Threats
order: 1
summary: Sample ratio mismatch, A/A tests, interference between groups and survivorship bias.
---

A test can be perfectly sized and still give the wrong answer if the setup is broken. Check these before trusting any result.

## Sample ratio mismatch (SRM)

A mismatch between the expected and actual share of users in each group, for example a 50/50 design that ends up 45/55.

- **Why it happens:** a faulty assignment algorithm, bugs during ramp-up, bots, or users dropping out of one variant more than the other (for example, the treatment page crashes and those visits are never logged).
- **Impact:** the groups are no longer comparable, so the result is skewed and should not be trusted.
- **How to detect it:** a chi-square goodness-of-fit test on the counts.

### Example

20,000 users should be split 50/50. Control gets 9,000 and treatment 11,000.

| Group | Observed | Expected | (O − E)² | (O − E)² / E |
|---|---|---|---|---|
| Control | 9,000 | 10,000 | 1,000,000 | 100 |
| Treatment | 11,000 | 10,000 | 1,000,000 | 100 |

χ² = 200. With 1 degree of freedom (two groups − 1) and α = 0.05 the critical value is 3.841. Since 200 > 3.841, reject H0 (the split matches the design) and conclude there is an SRM. Fix the randomization before running another experiment.

## A/A test

Run the experiment machinery with **two identical experiences**. It checks that control and treatment start from the same place.

- H0: the two groups are the same. H1: they differ.
- Use a chi-square test or a two-sample test on means or proportions.
- If you fail to reject H0, proceed with the A/B test. If the A/A test shows a significant difference, look for instrumentation errors (a latency difference, logging bugs) first.

About 5% of A/A tests will show significance by chance at α = 0.05; running many of them is a good way to check the platform's false-positive rate.

## Interference (SUTVA)

The stable unit treatment value assumption says one user's outcome does not depend on which group other users are in. It breaks when users share something:

- **Network effects:** on a social or video platform, a treated user shares content with friends in control.
- **Shared resources:** in two-sided marketplaces (ride-hailing, food delivery, rentals), treatment users can use up drivers or inventory that control users would have had.
- **Collaboration tools:** shared documents mix users from both groups.

**Impact:** the spillover contaminates control, so the measured effect is biased (usually toward zero in social networks, and sometimes exaggerated in marketplaces).

**What to do:** randomize clusters (communities, cities, regions), use switchback designs that alternate treatment over time, or apply causal inference methods that model the network. LinkedIn's engineering team has written about [detecting interference in experiments](https://www.linkedin.com/blog/engineering/ab-testing-experimentation/detecting-interference-an-a-b-test-of-a-b-tests).

## Survivorship bias

Drawing conclusions from only the users who "survived" to the end of the period.

- **Why it happens:** in a four-week test some users quit, uninstall or delete their accounts, and only completers are analysed.
- **Impact:** results describe the users who stayed, which are often the happiest ones.
- **What to do:** analyse everyone who was assigned (intention-to-treat), use survival analysis for time-to-event metrics, or causal inference methods.
