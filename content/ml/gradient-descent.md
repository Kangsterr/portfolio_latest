---
title: Gradient descent
group: Foundations
order: 2
summary: The update rule, learning rate, and batch vs stochastic vs mini-batch.
---

For linear regression, the cost function is the MSE between predicted and actual values. Gradient descent finds the coefficients that minimize it.

![Cost function](/images/notes/gd-1.webp)

## The update rule

![Convergence algorithm](/images/notes/gd-2.webp)

![Expanded update rule](/images/notes/gd-3.webp)

The equation above expands the cost function on the right. **All coefficients are updated simultaneously, using the old values for every gradient, not the newly updated ones:**

```txt
1. Using current w1, w2, w3, c → compute ŷᵢ for every row
2. Using those same ŷᵢ → compute all 4 gradients
3. Then update all 4 at once:
   w1_new = w1 − α·∂J/∂w1
   w2_new = w2 − α·∂J/∂w2
   w3_new = w3 − α·∂J/∂w3
   c_new  = c  − α·∂J/∂c
```

Gradient descent optimizes the cost (objective) function to reach the minimum. It starts from initial coefficient values and updates them iteratively until the cost stops decreasing.

![Gradient descent steps](/images/notes/gd-4.webp)

## Learning rate

α is the **learning rate**: how big a step to take down the slope. Too large and you can overshoot the minimum; too small and training is slow and wastes compute. You need a value that balances the two.

![Learning rate too large vs too small](/images/notes/gd-5.webp)

## Stochastic gradient descent

**SGD** updates the parameters using **one randomly picked data point** per step, instead of the whole dataset (that full-data version is **batch gradient descent**).

![SGD update rule](/images/notes/gd-6.webp)

**Why use SGD if it's noisier?**

- **Speed per update:** with a million rows, batch GD makes one update per pass. SGD makes a million updates in the same pass (an **epoch**).
- **Escaping local minima and saddle points:** the noise can kick it out of shallow dips on non-convex surfaces like neural network losses.
- **Memory:** you never need the full dataset in memory.

**The tradeoff:**

- It never fully converges; it keeps oscillating around the minimum. That's why SGD is often paired with a **decaying learning rate**.
- The loss curve is jagged rather than smooth.

## Batch gradient descent

Uses the **entire training set** to compute the gradient at every step.

- **Accurate:** the gradient is the true gradient, so the path to the minimum is smooth.
- **Slow:** with a million rows, you sum over all of them for every step.
- **Memory-heavy:** the whole dataset has to be available.

**When it's the right choice:** small-to-medium datasets that fit in memory, convex costs (linear / logistic regression) with one global minimum, and when you need fully reproducible results.

## Mini-batch gradient descent

The middle ground: each step uses a small random **subset**, typically 32, 64, 128 or 256 rows.

- **Hardware efficiency:** GPUs process a batch of 128 almost as fast as 1 row.
- **Controlled noise:** enough randomness to escape shallow minima without erratic convergence.
- **Memory-manageable:** only one batch in memory at a time.

![Batch vs stochastic vs mini-batch](/images/notes/gd-7.webp)
