---
title: PCA
group: Unsupervised
order: 1
summary: Principal components, eigenvalues vs eigenvectors, and choosing how many to keep.
---

**Principal component analysis (PCA)** is an **unsupervised dimensionality-reduction** technique. It turns many correlated features into a smaller set of **uncorrelated principal components**, while keeping as much variance as possible.

A principal component is a normalized linear combination of the original features.

## How PCA works

1. **Standardize** the features, especially if they're on different scales.
2. Compute the **covariance matrix**, which describes how features vary together.
3. Find its **eigenvectors and eigenvalues**.
   - **Eigenvectors** give the directions of the principal components (where the data varies most).
   - **Eigenvalues** give how much variance each component captures.
4. Sort the components by explained variance.
5. Keep the top K components.

## First and second components

**The first principal component** is the linear combination of the original features that captures the most variance. It's the line closest to the data: it minimizes the sum of squared distances between the points and the line. No other component can capture more variance.

**The second principal component (Z²)** captures the remaining variance and is uncorrelated with Z¹:

`Z² = Φ₁₂X₁ + Φ₂₂X₂ + Φ₃₂X₃ + … + Φₚ₂Xₚ`

Because the two components are uncorrelated, their directions are orthogonal. Every later component follows the same idea. For n × p data, you can build min(n − 1, p) components.

The directions are found without using the target Y, so PCA is unsupervised.

*Note: partial least squares (PLS) is a supervised alternative. It gives more weight to features strongly related to the target.*

## How do you choose K?

Look at the **cumulative explained variance**. For example, if PC1 explains 50% and PC2 explains 25%, the first two components together explain 75%. Keep adding components until you reach the share of variance you need (often 90–95%).
