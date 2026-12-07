---
title: Novelty, primacy and other time effects
group: Threats
order: 2
summary: Why a result can change over the course of a test, and what to do about novelty, primacy, holidays and more.
---

The effect measured in week one is not always the long-run effect. These patterns show up when you plot the metric for control and treatment over time, ideally including a pre-period before the test and a period after launch.

## Primacy effect (change aversion)

A temporary **drop** in the KPI because existing users resist change. A redesigned interface (for example, a new inbox layout) can annoy users who were used to the old one.

- **Impact:** increases the chance of a Type II error. The team may miss a change that would have paid off once users adapted.
- **What to do:** segment users into new and existing; new users have no habits to break. Or run the experiment longer so existing users can adapt.

## Novelty effect

A temporary **rise** in the KPI because users are curious about something new. Over time interest fades and the metric returns to normal.

- **Example:** a new standalone app or feature from a big platform gets a rush of sign-ups and activity, then usage settles much lower.
- **Impact:** increases the chance of a Type I error. The team sees a lift that will not last.
- **What to do:** compare new users to existing ones (new users don't experience novelty the same way), look at how the effect changes over the weeks of the test, or run it longer.

## Holiday effect

During holidays, behaviour shifts: people shop more around major sales and gift-giving seasons, or stream more during time off.

- **Impact:** a lift observed then may not hold for the rest of the year (Type I error risk).
- **What to do:** avoid running experiments over holidays unless the holiday is the point.

## Other effects to watch

- **Day-of-week effect:** metrics vary across the week, for example more streaming on weekends. Run whole weeks.
- **Instrumentation effect:** bugs in the experiment set-up distort results. The change itself might add latency, which hurts the metric for reasons unrelated to the idea being tested.
- **Competition:** a competitor's activity can move the KPI during the test, for instance a rival's sitewide sale in the same week as your pricing experiment. Randomization protects the comparison, but the effect may not generalise to normal weeks.
