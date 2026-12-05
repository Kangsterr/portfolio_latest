---
title: Stochastic gradient descent
group: Optimizers
order: 1
summary: Gradient descent, SGD and mini-batch SGD differ only in how much data each update uses.
---

Gradient descent uses the whole dataset per step, which makes it accurate but computationally heavy. Stochastic gradient descent uses one data point at a time, which makes it noisy but fast per step. Mini-batch SGD, what we usually use in practice, uses small batches like 32 or 64 samples and balances speed and stability. The noise in SGD can help escape shallow local minima, but it can also make convergence bouncy.

## Three variants

| Variant | Data points per update | Loss |
| --- | --- | --- |
| **Gradient descent** | All n points | Σᵢ₌₁ⁿ (y−ŷ)² |
| **Stochastic gradient descent** | 1 point | (y−ŷ)² |
| **Mini-batch SGD** | k points (k ≪ n) | Σᵢ₌₁ᵏ (y−ŷ)² |

## The trade-off

- **GD:** one gradient step from the *entire* dataset. A smooth, accurate direction, but expensive and slow on large data, since everything is processed before a single update.
- **SGD:** one random data point per update. Much faster per step and updates often, but each gradient is a noisy estimate of the true one.
- **Mini-batch SGD:** a small batch of k points. The practical middle ground, used in almost all modern deep learning, and it suits GPU batch processing.

## The noisy path

On a contour plot of the loss, SGD's path to the minimum zig-zags instead of heading straight in. Each update is based on a single noisy point, so consecutive updates can point in conflicting directions, even though the overall trend still moves toward the minimum.

## Key takeaways

- The **weight update formula is the same** for GD, SGD and mini-batch SGD. Only the amount of data used for the gradient changes.
- GD is accurate but slow, SGD fast but noisy, mini-batch the compromise.
- SGD's noise isn't only a bug: it can help the optimizer escape shallow local minima that plain GD might get stuck in.
