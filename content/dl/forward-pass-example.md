---
title: Forward pass, worked example
group: Neural network basics
order: 6
summary: Numbers through a 4-3-1 network: weighted sums, ReLU in the hidden layer, sigmoid at the output.
---

**Architecture:** 4 input neurons → 3 hidden neurons (ReLU) → 1 output neuron (sigmoid)

## 1. Input layer

```txt
x = [x0, x1, x2, x3] = [1.0, 2.0, -1.0, 0.5]
```

## 2. Hidden layer: weights and bias

Each hidden neuron has its own weight for every input, plus one bias.

| Neuron | w0 | w1 | w2 | w3 | bias |
| --- | --- | --- | --- | --- | --- |
| h0 | 0.5 | -0.3 | 0.8 | 0.1 | 0.2 |
| h1 | chosen so z1 = 1.2 |  |  |  |  |
| h2 | chosen so z2 = -0.05 |  |  |  |  |

Weighted sum (pre-activation) for h0:

```txt
z0 = (0.5)(1.0) + (-0.3)(2.0) + (0.8)(-1.0) + (0.1)(0.5) + 0.2
   = 0.5 - 0.6 - 0.8 + 0.05 + 0.2
   = -0.65
```

z1 = 1.2 and z2 = -0.05 (given).

## 3. Hidden layer: apply ReLU

```txt
ReLU(z) = max(0, z)

h0 = ReLU(-0.65) = 0
h1 = ReLU(1.2)   = 1.2
h2 = ReLU(-0.05) = 0
```

Hidden output: **[0, 1.2, 0]**. ReLU zeroes the negative values, so only h1 is active for this input.

## 4. Output layer: weights and bias

```txt
Output weights: [w_o0, w_o1, w_o2] = [0.6, 0.9, -0.4]
Output bias:    b_o = -0.1

z_out = (0.6)(0) + (0.9)(1.2) + (-0.4)(0) + (-0.1)
      = 0.98
```

h0 and h2 are 0, so w_o0 and w_o2 don't affect this pass.

## 5. Output layer: apply sigmoid

```txt
sigmoid(0.98) = 1 / (1 + e^(-0.98)) ≈ 0.727
```

**Final output: 0.727, a 72.7% probability of class 1.**

## 6. Decision rule

```txt
if sigmoid(z_out) >= 0.5 → predict class 1
else                     → predict class 0
```

0.727 ≥ 0.5, so the **predicted class is 1**.

## Summary flow

```txt
x (4) → [weights + bias per hidden neuron] → z
      → ReLU(z) → h (3 values)
      → [weights + bias, output neuron] → z_out
      → sigmoid(z_out) → probability (0 to 1)
```
