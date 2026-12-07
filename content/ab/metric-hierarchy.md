---
title: Choosing metrics
group: Metrics
order: 2
summary: North star, driver, guardrail, secondary and segmentation metrics, with worked examples.
---

Think of experiment metrics as a hierarchy, from the company's goal down to the details of one feature.

| Level | What it is |
|---|---|
| North star metric | The single measure that best captures the company's progress toward its mission |
| Driver metric | A product- or feature-level metric that moves the north star and responds quickly; usually the A/B test's primary metric |
| Guardrail metrics | Business and validity metrics that must not get worse |
| Secondary metrics | Finer interactions with the feature that explain why the driver moved |
| Segmentation | Cuts of the metrics by group to see who the effect comes from |

## North star metric

Also called the overall evaluation criterion. A good north star:

1. Captures the value users get.
2. Contributes to revenue or profit.
3. Reflects long-term growth.

| Company | North star example |
|---|---|
| A search engine | Search queries per year |
| A social network | Total minutes spent across its apps |
| A streaming service | Number of subscribers |

## Driver metric

The north star is too slow and too broad to move in a two-week test, so the experiment uses a driver: a metric that responds to the change and is believed to move the north star.

| North star | Driver |
|---|---|
| Search queries per year | Average daily search queries per user |
| Total minutes spent | Average daily minutes per user |
| Subscribers | Average daily minutes watched per user |

Choose the driver at the platform and feature level that the change actually touches.

## Guardrail metrics

Metrics that protect against trade-offs and flag a broken experiment.

- **Business guardrails:** revenue per user, sign-ups, cancellations, latency, crash rate, churn, drop-off, privacy and safety reports.
- **Validity guardrails:** sample ratio mismatch, A/A test results, novelty checks. See [Validity threats](/notes/ab/validity-threats).

Churn, for example:

Churn rate = (users who became inactive during the period ÷ active users at the start of the period) × 100

A streaming example: a change raises minutes watched but lowers revenue (say, users downgrade plans). The driver improved, but a guardrail failed, so the change should not ship as is.

## Secondary metrics

They explain the mechanism. For a new recommendation system: views per user, searches per user, browsing time per user. Common secondary metrics also include DAU/WAU/MAU, conversion, sign-ups and retention.

## Segmentation

Split the results by location, device, browser, income band, age, membership tenure or new vs existing users. Effects often differ by segment, and a change can be rolled out only to the segments where it helps.

Be careful: slicing into many segments is a multiple-comparisons problem. Treat segment findings as hypotheses unless they were planned.

## Worked example: a new search ranking model at an online retailer

- **North star:** total sales per year.
- **Driver (primary):** average daily sales per user, or orders per recommended item shown.
- **Guardrails:** revenue, refunds per day, latency, sample ratio mismatch, A/A test, novelty check. Time spent can also be a guardrail: a ranking that makes people search longer is not necessarily better.
- **Secondary:** search count per user, cart size per user, browsing time per user.
- **Segmentation:** location, device, browser.

## Worked example: a community feature on a social app

- **North star:** average time spent per user per week = total minutes spent by active users in the week ÷ number of active users that week.
- **Secondary:** DAU/WAU/MAU, click-through rate, group participation, posts and comments, retention.
- **Guardrails:** churn, drop-off, latency, reports of account hacking, privacy and safety.
