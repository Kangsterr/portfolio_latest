---
title: AdaBoost
group: Trees and ensembles
order: 3
summary: Adaptive boosting with stumps, sample weights and "amount of say", step by step.
---

AdaBoost (adaptive boosting) is a **boosting ensemble method**. It's called adaptive because weights are reassigned to each instance after every round, with higher weights on misclassified instances.

![AdaBoost overview](/images/notes/ab-1.webp)

## Steps

**1. Assign weights.** Every data point starts with an equal weight (1/n).

**2. Pick the stump.** A stump is a one-split tree. The feature with the lowest Gini index becomes the first stump.

**3. Calculate its influence ("amount of say").** From the stump's total error (TE, the summed weight of the points it got wrong, always between 0 and 1):

`α = ½ · ln((1 − TE) / TE)`

With 1 wrong out of 5, TE = 1/5.

**4. Update the weights.** Misclassified points get more weight and correctly classified points get less, so the next stump focuses on the hard points:

`new weight = old weight · e^(±α)` (positive exponent for misclassified points, negative for correct ones)

**5. Normalize.** The updated weights no longer sum to 1, so divide each by their total.

**6. Build a new dataset.** Draw random numbers between 0 and 1 and pick the rows whose cumulative-weight bucket they fall into. Misclassified rows have bigger buckets, so they're picked more often (in the example, the misclassified point is drawn 3 times).

**7. Repeat.** On the new dataset: reset to equal weights, find the best stump by Gini, compute the amount of say and total error, update and normalize the weights. Keep going until training error is low.

With stumps DT1, DT2, DT3 built sequentially, a test point passes through all of them and the final prediction is the weighted majority.

## Summary

AdaBoost turns many weak learners into one strong learner. It starts with equal weights, fits a stump (the feature with the lowest Gini), then recomputes the weights from that stump's performance. Misclassified points get higher weights, so they're more likely to be picked when building the next dataset. It repeats with new stumps, and test data passes through every stump to get a weighted majority vote.
