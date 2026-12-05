---
title: Adagrad
group: Optimizers
order: 4
summary: A per-parameter learning rate that shrinks as squared gradients accumulate, and why it can stop learning.
---

![Adagrad notes](/images/notes/dl/ada-1.webp)

## The core idea

Every optimizer so far (GD, SGD, mini-batch SGD, momentum) uses the **same learning rate η for every parameter** at every step:

```txt
W_t = W_{t-1} - η · ∂L/∂W_{t-1}
```

**Adagrad's idea:** give **each parameter its own adaptive learning rate η_t** that shrinks over time based on how much that parameter's gradient has moved. Parameters with large or frequent gradients get a smaller learning rate. Parameters with small or rare gradients keep a relatively larger one.

```txt
W_t = W_{t-1} - η_t · ∂L/∂W_{t-1}
```

## How η_t is computed

```txt
η_t = η / (√(α_t) + ε)
```

- **η:** the base learning rate, a fixed hyperparameter.
- **α_t:** the accumulated sum of squared gradients for this parameter, from the start of training to step t.
- **ε:** a tiny positive number (like 1e-8) to avoid division by zero.

```txt
α_t = Σᵢ₌₁ᵗ (∂L/∂wᵢ)²
```

`t` is the current iteration: one forward pass, backward pass and weight update. α_t is a running sum, so at t=1 it holds one squared gradient, at t=2 two, and so on.

## Why η_t shrinks

α_t sits in the denominator, and it only grows, because squares are never negative. So **α_t ↑ means η_t ↓**: the effective learning rate for each parameter decays slowly as training goes on, toward small values like 0.01 or below.

## Why it's useful

α_t is tracked **per parameter**, so:

- Parameters with large historical gradients take smaller steps (they've already moved a lot).
- Parameters with small historical gradients take bigger steps (they still need to explore).

This helps with **sparse data**, like NLP with rare words: rarely updated parameters can still learn, while frequently updated ones are reined in.

## The big weakness

Because α_t **only accumulates and never decays**, η_t can shrink so much over a long run that learning effectively stops, even when there are still useful gradients. **RMSprop** fixes this by using an exponentially decaying average of squared gradients, so old gradients fade out instead of inflating the denominator forever.
