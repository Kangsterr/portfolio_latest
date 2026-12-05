---
title: Activation functions
group: Neural network basics
order: 4
summary: Sigmoid, tanh, ReLU and its variants (Leaky, ELU, PReLU), Swish and Softplus, compared.
---

## Sigmoid

![Sigmoid and its derivative](/images/notes/dl/af-1.webp)

### How to read the shape

**1. The peak at x = 0, height 0.25.** This is where the S-curve rises fastest. Even at its best, **the most gradient sigmoid can pass backward is 0.25.**

**2. It decays toward 0 as |x| grows.** Past roughly |x| > 3–4 the curve has flattened (hugging 0 or 1), so its slope is nearly 0. By x = ±10 the derivative is essentially 0.

Sigmoid squashes any input into (0, 1), but for large |x| the derivative drops toward 0. Backpropagation multiplies the gradient through every layer, so after many sigmoids the early layers get almost no update signal. That's **vanishing gradient** (or saturation).

**Advantages:**

1. Smooth gradient, no jumps in output.
2. Output between 0 and 1, so it reads naturally as a probability.
3. Clear predictions: outputs sit close to 0 or 1 for large |x|.

**Disadvantages:**

- Prone to vanishing gradients (saturates at both tails).
- Output isn't **zero-centered**, which slows weight updates.
- Uses an exponential, which is relatively slow.

### What zero-centered means and why it matters

A **zero-centered** activation produces outputs spread roughly symmetrically around 0, both positive and negative. That way the next layer doesn't get inputs that are all on one side of zero, which makes optimization more efficient.

During backpropagation, the gradient for each weight in a neuron is:

**∂L/∂wᵢ = (upstream gradient) × xᵢ**

If all the inputs `xᵢ` are positive (as after sigmoid or ReLU), every `∂L/∂wᵢ` has the **same sign**, so all the neuron's weights move **the same direction** in one update.

If the best update needs some weights to go up and others down, gradient descent can't head straight for the minimum. It **zig-zags** instead, which slows convergence and takes more iterations.

## tanh

![tanh](/images/notes/dl/af-2.webp)

![tanh derivative](/images/notes/dl/af-3.webp)

### Why flat means vanishing gradient

**tanh′(z) = 1 − tanh(z)²**

- If `tanh(z) ≈ 1` (large positive z) → `tanh′(z) ≈ 0`
- If `tanh(z) ≈ −1` (large negative z) → `tanh′(z) ≈ 0`

So whenever a neuron's input is far from zero in either direction, its local gradient is about **0**: the same vanishing mechanism as sigmoid, on both sides.

## ReLU

![ReLU and its derivative](/images/notes/dl/af-4.webp)

ReLU passes positive inputs unchanged and zeroes out negatives. Its gradient is a constant 1 for positive inputs, so it doesn't saturate there, which is why deep networks train much faster with ReLU than sigmoid. But a neuron pushed into the negative region outputs exactly 0 with a gradient of exactly 0. If a big update knocks its weights there, it can stop learning for good: the neuron "dies".

**Advantages:**

1. Very cheap: just a threshold at zero.
2. No saturation on the positive side, so gradients flow well in deep networks.
3. Sparse activations (many exact zeros), which act like a mild regularizer.

**Disadvantages:**

- **Dying ReLU:** negative-side neurons can get stuck with zero gradient.
- Output isn't zero-centered.
- Unbounded above, which can occasionally cause exploding activations.

### Dying ReLU

![Dying ReLU](/images/notes/dl/af-5.webp)

## Leaky ReLU

![Leaky ReLU](/images/notes/dl/af-6.webp)

The small slope (0.01) for negative inputs helps solve dying ReLU. Leaky ReLU can still hit vanishing gradients if most weights are negative.

![Leaky ReLU derivative](/images/notes/dl/af-7.webp)

## ELU (exponential linear unit)

![ELU](/images/notes/dl/af-8.webp)

**Formula:**

- **ELU(z) = z**, if z > 0
- **ELU(z) = α(eᶻ − 1)**, if z ≤ 0

`α` controls the saturation value for negative inputs (commonly α = 1).

**Shape:** like ReLU for positive z. For negative z, instead of a hard 0 it curves smoothly toward **−α**. So ELU produces **negative outputs**, unlike ReLU.

**Derivative:**

- **ELU′(z) = 1**, if z > 0
- **ELU′(z) = ELU(z) + α** (equivalently α·eᶻ), if z ≤ 0

The derivative is **never exactly 0** for negative inputs, unlike ReLU's flat 0.

**Why it exists:** if a neuron's input stays negative, ReLU outputs 0 with gradient 0 and the neuron never recovers. ELU still gives a non-zero output and gradient for negative z, so the neuron keeps learning.

|  | ReLU | ELU |
| --- | --- | --- |
| **Positive input** | z | z |
| **Negative input** | 0 | α(eᶻ − 1), a smooth negative curve |
| **Gradient for negative z** | 0 (dead neuron risk) | Small but non-zero |
| **Centered near 0?** | No (always ≥ 0) | Closer, which can speed up learning |
| **Cost** | Very cheap | More expensive (exponential) |

**Takeaway:** a smoother ReLU that allows small negative outputs, avoiding dying neurons and keeping mean activations nearer zero, at the cost of an exponential.

## PReLU (parametric ReLU)

![PReLU](/images/notes/dl/af-9.webp)

**Formula:**

- **PReLU(z) = z**, if z > 0
- **PReLU(z) = α·z**, if z ≤ 0

Here `α` is a **learnable parameter**, trained by backpropagation like any weight.

**Derivative:** 1 for z > 0, and α for z ≤ 0, a small but non-zero constant, so gradients still flow.

|  | Leaky ReLU | PReLU |
| --- | --- | --- |
| Negative slope | **Fixed** hyperparameter (commonly 0.01) | **Learned** during training |
| Flexibility | Same slope everywhere | Each neuron or channel learns its own |
| Extra parameters | None | One per neuron or channel |

PReLU is **Leaky ReLU with a trainable slope**. It avoids dying ReLU and lets each neuron pick its best negative-side behavior. The cost is a few extra parameters (minor overfitting risk on small data) and a bit more computation.

**Update rule for α:** α(new) = α(old) − η · (∂L/∂α)

It generalizes ReLU (if α learns to be 0) and Leaky ReLU (if α is fixed).

## Swish

![Swish](/images/notes/dl/af-10.webp)

![Swish derivative](/images/notes/dl/af-11.webp)

*Used for deep networks, roughly 40+ layers.*

**Swish(z) = z · σ(z)**

The input multiplied by its own sigmoid, so it's called **self-gated**: the sigmoid decides how much of z passes, and z controls the gate.

**Shape:**

- Large positive z: σ(z) → 1, so Swish(z) ≈ z (like ReLU).
- Large negative z: σ(z) → 0, so Swish(z) ≈ 0.
- **Smooth everywhere** (no corner at 0), and it dips slightly **below zero** for small negative z, so it's **not monotonic**.

**Derivative:** Swish′(z) = σ(z) + z·σ(z)·(1 − σ(z)), or equivalently Swish(z) + σ(z)·(1 − Swish(z)). Smooth across the whole range.

**Why it was introduced:** Google researchers found it through an automated search over activation functions, and it consistently beat ReLU on deeper networks.

- **Smoothness** gives a smoother gradient landscape.
- **The dip below zero** lets small negative activations through, preserving information and reducing dying neurons.
- **Unbounded above, bounded below:** no saturation for large positive inputs.

|  | ReLU | Swish |
| --- | --- | --- |
| **Formula** | max(0, z) | z · σ(z) |
| **Shape** | Sharp corner at 0 | Smooth |
| **Negative inputs** | Hard 0 | Small negative values |
| **Monotonic?** | Yes | No (small dip) |
| **Cost** | Very cheap | More expensive |
| **Dying neuron risk** | Yes | Reduced |

Used in architectures like **EfficientNet**.

## Softplus

**Softplus(z) = ln(1 + eᶻ)**, a **smooth approximation of ReLU**.

**Shape:**

- Large positive z: ≈ z.
- Large negative z: approaches 0 but stays slightly positive.
- No corner at 0, and **strictly positive everywhere**.

**Derivative:** **Softplus′(z) = σ(z)**. Its derivative is exactly the sigmoid, so Softplus is sigmoid's antiderivative. The gradient is smooth and never exactly 0.

**Why it exists:**

- Differentiable everywhere (ReLU isn't differentiable at exactly 0).
- Always positive, which helps when outputs must be positive (variances, rates).

|  | ReLU | Softplus |
| --- | --- | --- |
| **Formula** | max(0, z) | ln(1 + eᶻ) |
| **Shape** | Sharp corner at 0 | Smooth |
| **Range** | [0, ∞) | (0, ∞) |
| **Differentiable at 0?** | No | Yes |
| **Derivative** | 0 or 1 | Sigmoid (0 to 1) |
| **Cost** | Very cheap | More expensive (log + exp) |
| **Dying neuron risk** | Yes | No |

Rarely the default for hidden layers, since ReLU and its variants are cheaper, but useful when you need a smooth, strictly positive activation, such as in probabilistic models.
