---
title: Training a neural network
group: Neural network basics
order: 2
summary: A single-layer network: forward pass, loss, backpropagation and the weight update.
---

## Single-layer network

![Single-layer network](/images/notes/dl/tnn-1.webp)

### Forward pass

Each input is multiplied by its weight, the results are summed, a bias is added, and the total goes through an activation:

![Forward pass and weight update, worked through](/images/notes/dl/tnn-2.webp)

The same rule applies to every weight in the network (w₁, w₂, w₃, w₄, …): each is nudged slightly in the direction that reduces the loss.

### Key takeaways

- **Forward pass** → compute the prediction (ŷ)
- **Loss function** → measure the error between actual (y) and predicted (ŷ)
- **Backward pass (backpropagation)** → compute the gradient of the loss with respect to each weight
- **Gradient descent update** → adjust the weights, scaled by the learning rate, to reduce the loss
- This forward → loss → backward → update cycle repeats over many epochs until the loss is low enough.
