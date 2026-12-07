---
title: Practice questions
group: Practice
order: 2
summary: Experiment and metric-analysis prompts to practise with, plus short answers to common conceptual questions.
---

## Experiment design prompts

Work each one through the [framework](/notes/ab/interview-framework): goal, user journey, metrics, hypotheses, design, risks, decision.

1. A photo-sharing app wants to add a "Close Friends" button so users can share stories with a smaller group. How would you test it?
2. A food-delivery app wants to show an ETA range (for example 25–35 minutes) instead of a single time. How would you test whether it helps?
3. A music-streaming app considers a 10-second preview of songs before users play them. How would you design the experiment?
4. A professional network wants to send weekly summary emails. How would you measure whether they help or hurt?

## Metric analysis prompts

Use the [metric investigation](/notes/ab/metric-investigation) structure.

1. A short-video feature launched inside a larger video app. How would you tell whether it grows total watch time or cannibalizes the main product?
2. A home-rental company adds bookable local experiences. How would you measure whether the product is healthy?
3. How would you assess the health of a paid membership programme at an online retailer?
4. Messages sent on a messaging app dropped 5% week over week. How would you investigate?

## Conceptual questions

**What are commonly used A/B test metrics?**
Conversion rate (share of users who complete a desired action), click-through rate, average order value, bounce rate (share of visitors who leave after one page), and time on site or session length.

**One-tailed or two-tailed test?**
A one-tailed test looks for an effect in one direction (B is better than A); a two-tailed test looks for any difference. Use one-tailed only with a clear directional hypothesis where the opposite outcome would lead to the same decision as no effect. See [Formulating the hypothesis](/notes/ab/hypotheses).

**What is p-hacking?**
Manipulating the analysis, knowingly or not, until something looks significant. Common forms:

- Testing many metrics or segments and reporting only the ones that came out significant.
- Peeking at results repeatedly and stopping the test as soon as p < 0.05.
- Dropping data points, users or periods that weaken the result.
- Forming the hypothesis after seeing the data and presenting it as if it were planned.

Guard against it by fixing the primary metric, sample size and analysis plan before the test.

**What is the impact of a sample ratio mismatch?**
It signals broken randomization or logging, so the groups are no longer comparable. It also threatens power (unbalanced groups can need more data) and external validity, because whatever caused the mismatch can systematically affect one group. Treat the test as invalid until the cause is found. See [Validity threats](/notes/ab/validity-threats).

**The result came back at p = 0.06 with α = 0.05. What do you do?**
It is not significant at the agreed level, so do not launch on this result. If the effect is plausible and worth having, run a fresh test with more power (a larger sample). See [Significance, power and MDE](/notes/ab/significance-and-power).

## Watch a mock interview

Mock interviews are the fastest way to practise the structure out loud. Search for "product sense A/B testing mock interview" to find recorded examples, and time yourself answering the prompts above in about 30 minutes each.
