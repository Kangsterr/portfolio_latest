---
title: Adam
group: Optimizers
order: 6
summary: Adaptive moment estimation: momentum plus RMSprop, with bias correction.
---

Adam (adaptive moment estimation) combines two techniques: **momentum** and **RMSprop**.

Adam keeps an exponential moving average of the gradients to capture the direction of updates, and an exponential moving average of the squared gradients to adapt the learning rate for each parameter. It also applies bias correction, especially in the first iterations, to make those estimates more accurate.

## SGD with momentum and RMSprop

![Momentum and RMSprop calculations](/images/notes/dl/adam-1.webp)

## With Adam

![Adam calculations](/images/notes/dl/adam-2.webp)
