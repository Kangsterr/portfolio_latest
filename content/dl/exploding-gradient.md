---
title: Exploding gradient
group: Training problems
order: 2
summary: How large weights make gradients blow up, and how it compares to vanishing gradients.
---

This affects every activation function (sigmoid, ReLU and so on). It's mostly a **weight initialization** problem.

![Exploding gradient](/images/notes/dl/eg-1.webp)

## The setup

Same network: input → f11 → f21 → f31 → ŷ → loss, with weights w11, w21 and biases b1, b2.

The sigmoid derivative bound, **0 ≤ φ′(z) ≤ 0.25**, is what caused vanishing gradients. But the full chain rule term is also **multiplied by the weight**, and that's the difference here.

## The key chain rule term

**∂O21/∂O11 = ∂φ(z)/∂z × ∂z/∂O11**

With `z = w21 · O11 + b2`, we get `∂z/∂O11 = w21`, so:

**∂O21/∂O11 = φ′(z) × w21**

## Where "exploding" comes from

φ′(z) is bounded, but **w21 is not**. If weights start or grow large, the term gets huge:

∂O21/∂O11 = φ′(z) × w21 ≤ 0.25 × 500 = **125**

In the vanishing case each layer's term was ≤ 0.25. Here, with w21 = 500, it can be **125**, well above 1.

## Why it explodes across layers

**∂L/∂w¹11 = ∂O31/∂O21 × ∂O21/∂O11 × ∂O11/∂w¹11**

If each term is large (e.g. 200 × 125 × 100), the gradient **grows exponentially** with depth.

## Effect on the update

**W₁₁(new) = W₁₁(old) − η · (∂L/∂w¹11)**

An enormous gradient turns a small nudge into a massive jump. Weights swing wildly, the model **fails to converge**, and the loss often becomes **NaN** from numerical overflow.

## Vanishing vs exploding

|  | Vanishing gradient | Exploding gradient |
| --- | --- | --- |
| **Cause** | Multiplying many small activation derivatives (≤ 0.25) | Multiplying large weights along with the derivatives |
| **Per-layer term** | Much less than 1 | Much greater than 1 |
| **Early-layer weights** | Barely update | Jump by huge, unstable amounts |
| **Symptom** | Training stalls; early layers don't learn | Loss spikes, goes NaN or diverges |
| **Common fixes** | ReLU, batch norm, residual connections, better init | Gradient clipping, weight regularization, careful init, batch norm |

## Key takeaway

Both come from the **same root cause**: backpropagation multiplies many per-layer terms together. Consistently **small** terms make the gradient vanish; consistently **large** terms (usually from large weights) make it explode. Deeper networks have more terms, so they're more exposed.
