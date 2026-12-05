---
title: Chain rule in backpropagation
group: Neural network basics
order: 5
summary: How a weight deep in the network gets its gradient, by multiplying local derivatives along every path to the loss.
---

![Chain rule through a two-hidden-layer network](/images/notes/dl/cr-1.webp)

## The core idea

To update a weight deep inside the network (for example `w¹11` in hidden layer 1), we need to know how much that weight contributed to the final loss, even though it sits several layers away from the output.

The weight's effect passes **through multiple layers** before it reaches the loss, so we can't compute `∂L/∂w¹11` directly. Instead we use the **chain rule** and multiply together the influence of each layer on the path.

## Network structure

- **Input:** x1, x2 (and a third input feeding f13)
- **Hidden layer 1:** f11, f12, f13 → outputs O11, O12, O13
- **Hidden layer 2:** f21, f22 → outputs O21, O22
- **Output layer:** f31 → output O31 (= ŷ), compared with y to give the **loss**

Weights are named `w^(layer)_(ij)`. For example `w¹11` connects an input to f11, `w²11` connects f11's output to f21, and `w³21` connects f21's output to f31.

## Chain rule expansion

To find how the loss changes with respect to `w²11` (the weight from f11 to f21), chain every step in between:

**∂L/∂w²11 = (∂L/∂O31 × ∂O31/∂O21 × ∂O21/∂w²11) + (∂L/∂O31 × ∂O31/∂O22 × ∂O22/∂w²11)**

**Why two terms added together?** f11's output doesn't flow through just one path to the output. It feeds both f21 and f22, so its influence on the loss splits across several paths, and **all paths are summed** (the multivariate chain rule).

Reading each term left to right:

- `∂L/∂O31`: how the loss changes with the final output
- `∂O31/∂O21` (or `∂O22`): how the output neuron changes with the previous layer's output
- `∂O21/∂w²11`: how that previous output changes with the weight we're solving for

Each factor is a *local* derivative from one layer to the next. Multiplying them gives the *total* derivative all the way back to the weight.

## Weight update

**w²11(new) = w²11(old) − η · ∂L/∂w²11**, where η is the learning rate.

Loss for reference: **Loss = Σᵢ (yᵢ − ŷᵢ)²**

## My worked version

![Backpropagation worked by hand](/images/notes/dl/cr-2.webp)

![Fully expanded chain rule](/images/notes/dl/cr-3.webp)

The fully expanded version is mathematical, so you can skip it. The idea is that if the weights are small, and on top of that the derivatives range between 0 and 0.25 (as with sigmoid), multiplying many of them leads to the vanishing gradient problem.

## Key takeaways

- **Backpropagation is repeated application of the chain rule**, working backward from the loss through each layer.
- Every weight's gradient is a product of local derivatives along the path(s) from that weight to the loss.
- If a neuron feeds several neurons in the next layer, its gradient is the **sum** of the chain-rule products through each path.
- Deeper networks mean longer chains and more terms, so the backward pass costs more.
