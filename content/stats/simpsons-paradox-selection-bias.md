---
title: Simpson's paradox and selection bias
group: Experiments and sampling
order: 3
summary: When aggregated data reverses a trend, and when the sample isn't the population you think it is.
---

## Simpson's paradox

Simpson's paradox happens when a trend that appears in **separate groups** disappears or **reverses** when the groups are combined. It usually happens because the groups have different sizes or compositions, and a third variable is linked to both the grouping and the outcome.

Example: comparing conversion rates for Website A and Website B.

![Simpson's paradox example](/images/notes/stats/sp-1.webp)

**In an A/B test,** design and analyze the data so important variables don't get hidden by aggregation. Before looking only at the overall metric, ask whether country, device, new vs existing user, acquisition channel or customer tier could affect both who ends up in each group and the outcome.

## Selection bias

Selection bias happens when the people or observations in your sample are **systematically different from the population you want to draw conclusions about**. Your sample isn't representative because of how it was selected.

**Example:** Netflix launches a feature and asks "How satisfied are you with this new feature?", but shows the survey **only to users who actively use it**. If 85% say they're satisfied, you can't conclude that 85% of all users like it. Users who disliked or ignored the feature may never have used it, so they never saw the survey.
