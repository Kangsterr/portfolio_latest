---
title: RMSprop and Adadelta
group: Optimizers
order: 5
summary: Fixing Adagrad's ever-shrinking learning rate with a decaying average of squared gradients.
---

![Adagrad's learning rate problem](/images/notes/dl/rms-1.webp)

## The problem with Adagrad

```txt
η_t = η / (√(α_t) + ε)        α_t keeps growing
α_t = Σᵢ₌₁ᵗ (∂L/∂wᵢ)²
```

In Adagrad, α_t in the denominator can get very large as iterations go on. That makes η_t tiny, so the weights update very slowly. An ever-growing sum of squared gradients eventually kills the learning rate.

## What RMSprop does

RMSprop replaces the ever-growing sum with an **exponentially weighted average** of squared gradients, so old gradients fade out:

![RMSprop update](/images/notes/dl/rms-2.webp)

```txt
S_dW = β·S_dW + (1−β)·dW²
W    = W − η · dW / (√S_dW + ε)
```

Because S_dW is an average rather than a sum, it doesn't keep growing, and the effective learning rate stays usable for the whole run. Adadelta follows the same idea of a decaying average in place of Adagrad's running sum.
