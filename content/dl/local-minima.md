---
title: Global and local minima
group: Optimizers
order: 2
summary: Why gradient descent can stall at local minima and saddle points, and what helps it keep moving.
---

![Loss curves with local and global minima](/images/notes/dl/gm-1.webp)

## The core idea

On a loss-vs-weight curve `L(w)`, training wants the weight with the **lowest possible loss** across the whole curve. A bumpy loss surface has **several** low points, and gradient descent doesn't know which is best.

## Key terms

- **Global minimum:** the lowest point on the entire curve, the weight we actually want.
- **Local minimum:** lower than its neighbors but not the lowest overall. A false bottom.
- **Local maximum:** higher than its neighbors, not the highest overall.
- **Global maximum:** the highest point on the curve.
- **Saddle point:** the slope is momentarily flat (∂L/∂w = 0) but it's neither a minimum nor a maximum. The curve keeps going the same way on both sides.

## Why the update rule alone isn't enough

**W_new = W_old − η × ∂L/∂W_old** always moves downhill locally. But **∂L/∂w = 0 at every flat point**: local minima, maxima, the global minimum and saddle points. The gradient looks identical (zero) at all of them, so training can stall at any one.

| Point | Gradient | Problem for training |
| --- | --- | --- |
| **Global minimum** | 0 | None, this is the goal |
| **Local minimum** | 0 | Can trap the optimizer |
| **Local or global maximum** | 0 | Unstable, a small nudge pushes away, rarely a trap |
| **Saddle point** | 0 (briefly) | Training can slow down a lot passing through |

## Convex vs non-convex

- A **convex** (bowl-shaped) loss, like simple linear regression, has one minimum, so plain gradient descent always converges to it.
- A **non-convex** loss, typical for deep networks, is full of bumps. Gradient descent can settle in a local minimum even though a much lower one exists.

## What helps

- **SGD's noisy path** can kick the optimizer out of shallow local minima and saddle points.
- **Momentum-based optimizers** (SGD with momentum, RMSprop, Adam) use accumulated past gradients to keep moving through flat regions instead of stalling.
