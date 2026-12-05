---
title: Multi-layer neural network
group: Neural network basics
order: 3
summary: Layer shapes, weight matrix dimensions, loss and the full training cycle.
---

![Multi-layer network](/images/notes/dl/mlnn-1.webp)

## Network architecture

**Layers:**

- **Input layer:** 4 neurons (x0, x1, x2, x3)
- **Hidden layer 1:** 3 neurons (f11, f12, f13)
- **Hidden layer 2:** 2 neurons (f21, f22)
- **Output layer:** 1 neuron (f31), which produces **ŷ**

**Weight matrix shapes** (the key structural idea):

- Input → hidden 1: **4 × 3** (4 inputs into 3 neurons)
- Hidden 1 → hidden 2: **3 × 2**
- Hidden 2 → output: **2 × 1**

**Notation:**

- `f_ij`: the neuron at layer i, position j (weighted sum + activation)
- `O_ij`: that neuron's **output** after activation, passed to the next layer
- `w_ij`: a weight connecting two neurons (e.g. w11, w21)

Each layer's output is the next layer's input: **weighted sum → bias → activation → pass forward.**

## Forward pass

```txt
Input (4×3) → Hidden L1 → (3×2) → Hidden L2 → (2×1) → Output (ŷ)
```

## Loss

**Loss = (y − ŷ)²**, where y is the actual value and ŷ is the prediction.

## Gradient descent

The loss-vs-weight curve is bowl-shaped:

- **Negative slope** (left side) → the weight should **increase**
- **Positive slope** (right side) → the weight should **decrease**

Gradient descent always moves opposite to the slope, so it heads downhill toward the minimum from either side.

## Weight update rule

**W_new = W_old − η · (∂L/∂w)**

- **W_old:** current weight
- **η (eta):** learning rate, the step size
- **∂L/∂w:** gradient of the loss with respect to that weight (e.g. ∂L/∂w21)

A negative gradient increases the weight; a positive gradient decreases it. This happens for **every weight in every layer** during backpropagation.

## Full training cycle

1. **Forward pass** → data flows through all layers → ŷ
2. **Loss** → compare ŷ to y with (y − ŷ)²
3. **Backward pass** → compute ∂L/∂w for every weight
4. **Update** → `W_new = W_old − η·∂L/∂w` for each weight
5. Repeat until the loss converges near the bottom of the curve
