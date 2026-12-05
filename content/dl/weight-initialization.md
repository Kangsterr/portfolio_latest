---
title: Weight initialization
group: Training problems
order: 4
summary: Why starting weights matter, and how Xavier and He initialization keep variance stable across layers.
---

## Key points

1. Weights should be small, but not so small that they cause vanishing gradients.
2. Weights should **not** all be the same.
3. Weights should have good variance.

Before training starts, weights need a starting value. The extremes to avoid:

- **All weights = 0:** every neuron in a layer computes the same output and gets the same gradient, so they all update identically forever. This is the symmetry problem: the network never differentiates its neurons.
- **Weights too large:** activations get pushed into the saturating region right away (vanishing gradient), or gradients explode.
- **Weights too small:** activations shrink toward 0 layer after layer, so the signal vanishes even before backprop starts.

## Basic uniform distribution

Weights are sampled uniformly at random from a fixed range: **w ~ U(−a, a)**. Every value between −a and a is equally likely, unlike a normal distribution where values near 0 are more likely.

A naive choice like `U(−0.5, 0.5)` ignores the size of the layer, which causes problems as networks get deeper or wider.

## Why the range should depend on layer size

If a layer has many inputs (`n_in`), the weighted sum `z = Σ(xᵢwᵢ) + b` adds up **many terms**. Even with small weights, the **variance of z grows** with `n_in`. That pushes activations toward saturation (sigmoid and tanh) or makes training unstable: the same root problem as vanishing and exploding gradients, introduced at the very first forward pass.

So the goal of a good scheme is to **keep the variance of activations roughly the same across layers**, however many neurons feed each layer.

## Xavier (Glorot)

Designed for **sigmoid and tanh**.

- **Xavier uniform:** w ~ U(−√(6/(n_in + n_out)), √(6/(n_in + n_out)))
- **Xavier normal:** w ~ N(0, √(2/(n_in + n_out)))

`n_in` is the number of inputs to the layer (fan-in) and `n_out` the number of outputs (fan-out). The formula comes from requiring the variance of outputs to equal the variance of inputs in the forward pass, and the same for gradients in the backward pass. Balancing both directions is why both fan-in and fan-out appear.

## He

Designed for **ReLU** and its variants. ReLU zeroes out roughly half its inputs, which changes the variance math.

- **He uniform:** w ~ U(−√(6/n_in), √(6/n_in))
- **He normal:** w ~ N(0, √(2/n_in))

Only fan-in is used, and the range is larger than Xavier's to make up for the half of the signal ReLU discards.

## Xavier vs He

|  | Xavier uniform | Xavier normal | He uniform | He normal |
| --- | --- | --- | --- | --- |
| **Designed for** | Sigmoid, tanh | Sigmoid, tanh | ReLU family | ReLU family |
| **Distribution** | Uniform | Normal | Uniform | Normal |
| **Target variance** | 2/(n_in+n_out) | 2/(n_in+n_out) | 2/n_in | 2/n_in |
| **a** | √(6/(n_in+n_out)) | √(2/(n_in+n_out)) | √(6/n_in) | √(2/n_in) |
| **Sampling** | [−a, a] | mean 0, std a | [−a, a] | mean 0, std a |
| **Uses fan-out?** | Yes | Yes | No | No |
| **Balances forward and backward?** | Yes | Yes | Forward only | Forward only |
| **Accounts for ReLU zeroing?** | No | No | Yes | Yes |
| **Hard cutoff on values?** | Yes | No | Yes | No |
| **Keras** | `GlorotUniform` | `GlorotNormal` | `HeUniform` | `HeNormal` |
| **PyTorch** | `xavier_uniform_()` | `xavier_normal_()` | `kaiming_uniform_()` | `kaiming_normal_()` |

## Key takeaways

- The range should **scale with the number of neurons in the layer**, not be an arbitrary constant, so activation and gradient variance stay stable across layers.
- Xavier pairs with sigmoid and tanh. He pairs with ReLU-family activations.
- Good initialization doesn't remove vanishing or exploding gradients by itself, but it gives training a much better starting point.
