---
title: Vanishing gradient
group: Training problems
order: 1
summary: Why sigmoid's tiny derivative stops early layers from learning, with a worked example.
---

![Sigmoid and its derivative](/images/notes/dl/vg-1.webp)

**This is a problem with sigmoid (and tanh) activations.**

## The setup

A neuron computes **z = Σ(x·w) + b** and passes it through the sigmoid, **σ(z) = 1 / (1 + e⁻ᶻ)**, which squashes any input into (0, 1). That's why it was popular for hidden layers.

## The problem: sigmoid's derivative is tiny

**0 ≤ σ′(z) ≤ 0.25**

- Its maximum is only 0.25, at z = 0.
- As z moves away from 0, the derivative shrinks toward 0.

Backpropagation uses the chain rule, and the activation's derivative is multiplied in at **every layer**.

## Why gradients vanish

For a weight in an early layer (e.g. w¹11), the chain rule multiplies one derivative term per layer on the way back to the loss:

**∂L/∂w¹11 = ∂O21/∂O11 · ∂O11/∂w¹11 · (…)**

Each sigmoid term is at most 0.25, often much less, so the product **shrinks exponentially** with depth.

**Worked example (4 layers):** ∂L/∂w¹11 = 0.20 × 0.1 × 0.05 × 0.008 ≈ **10⁻⁴**

## Effect on the update

With η = 1 and W_old = 2.5:

W₁₁(new) = 2.5 − (1 × 0.00004…) ≈ **2.499959**

**So W₁₁(new) ≈ W₁₁(old).** The weight barely moves.

## Why it matters

- In deep networks, early layers' gradients are multiplied by many small terms and **vanish**.
- **Early layers stop learning** while layers near the output keep learning.
- This is a major reason:
  - sigmoid and tanh fell out of favor for hidden layers
  - **ReLU** became the default (its derivative is 0 or 1, so no shrinking in the active region)
  - **batch normalization**, **residual / skip connections** (ResNets) and better weight initialization were developed
