---
title: Gradient boosting for regression
group: Trees and ensembles
order: 5
summary: Residuals as negative gradients, how trees are built, and why trees never change once fit.
---

![Gradient boosting regression, step by step](/images/notes/gbr-1.webp)

**Note:** the residual calculation is the negative-gradient calculation. That's the gradient step.

**Loss function:**

![Loss function](/images/notes/gbr-2.webp)

## How are the trees built?

Boosting builds trees step by step. Instead of using information gain on the original target, each tree is fit to the residuals (gradients), and splits are chosen to maximize loss reduction rather than purity.

### When is the loss calculated?

The surprising answer: **the loss value is essentially never calculated as part of the algorithm.** Not after every tree, not at the end. It's optional monitoring.

What each round actually computes is the loss's **gradient**, not its **value**:

- **Loss value** (a single number like 100) tells you how wrong you are. The algorithm doesn't need it.
- **Loss gradient** (a vector like [10, 0, −10]) tells you which direction to move each prediction. The algorithm needs it every round.

The gradient is computed after every tree to build the next one. The loss value is computed only if you ask for it, to print a training curve or trigger early stopping. Delete every loss-value calculation from an XGBoost run and the model trains identically; you'd just be blind to its progress.

### How does the tree modify itself to minimize the loss?

It doesn't. **Trees are never adjusted after they're built.** Once fit, a tree is frozen.

**What you might picture** (how neural networks work): one model, compute the loss, send the signal back into that same model to edit its weights, repeat.

**What boosting actually does:** the existing model is never edited. You **add a brand-new tree** next to the old ones. The loss goes down not by improving any tree but by stacking more trees, each one canceling the error the previous stack left behind.
