---
title: Dropout
group: Training problems
order: 3
summary: Randomly switching off neurons to fight overfitting, and what changes at test time.
---

![Dropout in hidden layers](/images/notes/dl/do-1.webp)

## The problem it solves

**Overfitting.** Multi-layer networks tend to overfit (a single neuron might underfit, but deep networks are known for overfitting). **Dropout** is a regularization technique to reduce it.

## How it works

During training, a random subset of neurons in a layer is **temporarily switched off**, based on the dropout rate.

- Dropped neurons don't take part in that forward or backward pass.
- A **different random set** is dropped every iteration.
- Each hidden layer drops neurons independently.

## Dropout rate (p)

**0 ≤ p ≤ 1**

- `p` is the probability a neuron is dropped in a pass.
- `p = 0.5` → each neuron has a 50% chance of being dropped.
- `p = 0` → no dropout.
- `p = 1` → every neuron dropped; the network learns nothing (never used).

## Why it reduces overfitting

- The network **can't rely on any single neuron** or specific combination.
- It learns **redundant, distributed representations**: several neurons capture similar useful patterns.
- It's like training many "thinned" sub-networks and averaging them, which generalizes better.

## What happens at test time

Dropout is **turned off**: every neuron is active.

That creates a scaling mismatch. During training only about `(1 − p)` of the neurons are active, so the weights expect a thinned input. At test time, with all neurons on, the signal into the next layer would be about **double** (for p = 0.5).

**Two fixes:**

1. **Scale down at test time** (original paper): multiply weights or activations by `(1 − p)`.
2. **Inverted dropout** (what TensorFlow and PyTorch do): scale **up** by `1 / (1 − p)` during training, right after dropping. Test time then needs no change.

|  | Training | Testing |
| --- | --- | --- |
| Neurons | Randomly dropped (based on `p`) | All active |
| Scaling (inverted dropout) | Activations × `1 / (1 − p)` | None |

## Key takeaway

- **Dropout** randomly deactivates neurons during training, controlled by `p`.
- It **prevents overfitting** by discouraging co-dependence between neurons.
- It's applied **only during training**.
- Common values: `p = 0.2` to `0.5`, depending on the layer and network size.
