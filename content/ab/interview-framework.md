---
title: Answering an experiment question
group: Framework
order: 2
summary: A step-by-step way to talk through a product experiment in an interview, from clarifying questions to the launch call.
---

Experiment questions in product data science interviews are open-ended on purpose. A clear structure matters as much as the statistics. This is the order I follow.

## 1. Clarify the change and the goal

- What exactly is changing, on which platform, and for which users?
- Why is the team making the change? What business problem does it solve?
- Who are the stakeholders, and what would count as success for them?
- Is there earlier data, a past test or user research that motivates it?

## 2. Map the user journey

Walk through the steps a user takes (for example, visit → search → browse → view an item → purchase) and mark where the change happens. This tells you which metrics can move and which steps sit downstream of the change.

## 3. Pick the metrics

- **Primary (success) metric:** one metric that best reflects the goal and is sensitive to this change within the test window.
- **Secondary metrics:** help explain why the primary metric moved.
- **Guardrail metrics:** business and user-experience metrics that must not get worse (revenue, latency, churn, crashes), plus validity checks such as sample ratio mismatch.

Be specific. "Engagement" is not a metric; "average minutes watched per user per week" is. State the unit and the time window (daily, week over week).

See [Choosing metrics](/notes/ab/metric-hierarchy) for the full hierarchy.

## 4. State the hypotheses

Write the business hypothesis ("a better ranking model will raise orders per user"), then turn it into H0 and H1 on the primary metric. Choose α, power and the minimum detectable effect.

## 5. Design the experiment

- **Randomization unit:** usually the user; consider clusters if users interact with each other.
- **Population:** everyone, or only users the change can affect.
- **Sample size and duration:** from α, power, MDE and the metric's variance; run at least one full week to cover weekly patterns.
- **Validity checks:** A/A test, sample ratio check, sanity checks on guardrails.

## 6. Run it and analyse

Check the split and data quality first, then the primary metric, then guardrails and segments. Do not stop early because the result looks significant.

## 7. Make the call

Tie the result back to the goal and the trade-offs:

- Significant and practically meaningful, guardrails fine → recommend launch.
- Significant but tiny, or guardrails hurt → weigh the trade-off, or iterate.
- Not significant → the change did not show an effect at this sample size; consider whether the test was powered for a realistic effect.

A good closing answer is short: what we tested, what moved and by how much, what it cost elsewhere, and the recommendation.

For example, suppose a ride-hailing app tests adding a 30-second waiting period before a ride is matched. Make sure control and treatment are comparable on pickup and drop-off locations, ride length and time of day. Watch the primary metric, but also rider satisfaction, driver satisfaction and revenue per ride, so the change does not cause unintended harm. Run it long enough for a reliable result, then decide whether to roll out the waiting period.

## Trade-offs to raise

- **Cannibalization:** a new feature can win by taking usage from another part of the product (a new video format pulling time from the main feed). Measure the total, not just the new surface.
- **Long-term vs short-term:** a change that lifts clicks this week can hurt trust or retention later. Hold-out groups help measure long-term effects.
- **Mission fit:** a metric win that works against the company's mission is not a win.
