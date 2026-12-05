---
title: Neural networks, the basics
group: Neural network basics
order: 1
summary: What an artificial neural network is, and the two activations you meet first: sigmoid and ReLU.
---

An artificial neural network (ANN) is layers of neurons. Each neuron takes a weighted sum of its inputs plus a bias, passes it through an activation function, and hands the result to the next layer. Training adjusts the weights so the network's output gets closer to the target. The pages that follow build this up step by step: training a single layer, stacking layers, backpropagation, and the problems that show up along the way.

## Sigmoid activation

![Sigmoid activation function](/images/notes/dl/intro-1.webp)

## ReLU activation

![ReLU activation function](/images/notes/dl/intro-2.webp)
