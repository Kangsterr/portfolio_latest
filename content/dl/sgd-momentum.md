---
title: SGD with momentum
group: Optimizers
order: 3
summary: Smoothing mini-batch zig-zags with an exponentially weighted average of past gradients.
---

The idea: calculate an exponentially weighted average of the gradient.

![Exponentially weighted average](/images/notes/dl/mom-1.webp)

With mini-batches you can get a zig-zag path toward the global minimum, which can be very slow. Momentum smooths out the zig-zag by taking an exponentially weighted average of the gradients.

![SGD with momentum update](/images/notes/dl/mom-2.webp)

## The algorithm

**Step 1. Compute current gradients.** Compute `dW` and `db` on the current mini-batch, the standard backprop step, same as plain SGD.

**Step 2. Update the velocity for weights:** v_dW = β·v_dW + (1−β)·dW

**Step 3. Update the velocity for biases:** v_db = β·v_db + (1−β)·db

Both blend the previous velocity with the current gradient. Biases keep their own velocity because they're updated separately from weights.

**Step 4. Update weights and biases with the velocity, not the raw gradient:**

- W = W − α·v_dW
- b = b − α·v_db

That's the whole point of momentum: replace the noisy instantaneous gradient with an accumulated, smoothed direction.

## In one line

SGD with momentum improves regular SGD by keeping a moving average of past gradients. Instead of using only the current gradient, it combines it with the momentum built up from earlier steps, which speeds up movement in consistent directions and reduces oscillation during training.
