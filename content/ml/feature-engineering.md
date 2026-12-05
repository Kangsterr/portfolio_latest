---
title: Feature engineering
group: Practice
order: 1
summary: Feature selection, the curse of dimensionality, scaling, encoding, outliers and missing values.
---

## Feature selection

Why it matters:

1. Avoids the curse of dimensionality.
2. Redundant features cost compute without adding value.
3. Improves computational efficiency.

### Curse of dimensionality

Problems that appear when data has a very large number of features.

**Core intuition:** as you add dimensions, the volume of the space grows exponentially but your data doesn't. The same number of points becomes increasingly sparse, and points that felt close in 2D or 3D become nearly equidistant in high dimensions.

- **Distance concentration:** the ratio between nearest and farthest neighbor distances approaches 1. That breaks distance-based methods like KNN and k-means.
- **Data sparsity:** the samples needed to keep the same density grow exponentially with dimensions. A dataset that's large in 10 dimensions can be effectively empty in 100.
- **Overfitting risk:** with more features than the data can support, models find false patterns.

**Where it bites:** distance-based clustering and classification, regression with many features relative to sample size, and naive one-hot encoding of high-cardinality categoricals.

### Methods

1. **Tree feature importance:** keep features that help the model, ranked by information gain.
2. **Regularization:** L1 pushes coefficients of unhelpful features to 0.
3. **PCA.**
4. **Domain-driven feature engineering** instead of throwing everything in.
5. **Models less sensitive to dimensionality:** tree-based methods handle it better than distance-based ones.

**Wrapper methods:**

- **Sequential (forward) feature selection:** start with zero features, add the one that gives the best cross-validated score, then the best second one, and so on until you reach the number you want.
- **Backward feature selection:** start with all features and remove them one at a time until you reach the number you want.

## Feature scaling

Algorithms based on Euclidean distance (KNN, k-means) need scaled features. Algorithms using gradient descent converge faster with them. Decision trees aren't affected by scaling.

1. **Normalization** scales features to 0–1. Common in image recognition.

![Normalization formula](/images/notes/fe-1.webp)

2. **Standardization** transforms features to mean 0 and standard deviation 1. It works well for most ML models.

![Standardization formula](/images/notes/fe-2.webp)

In a normal distribution, about 68% of points fall within one standard deviation of the mean, 95% within two and 99.7% within three.

```py
sc = StandardScaler()
X_train = sc.fit_transform(X_train)
X_test = sc.transform(X_test)
```

`StandardScaler` computes a **separate mean and std for every column**, not one global mean. With 3 features (`age`, `income`, `credit_score`) you get 3 means and 3 stds:

```py
sc.mean_   # e.g. [35.2, 62000.0, 680.5]   one value per feature
sc.scale_  # e.g. [12.1, 24000.0, 55.3]    one value per feature
```

Each value is scaled as `(x − mean_c) / std_c` using only its own column's stats.

**Why reuse the training stats on test data?** The test set stands in for future, real-world data that often arrives one point at a time. You can't compute "the mean of one number", so the model has to use the training stats.

**What breaks if you fit on test:** say train `income` has mean 62,000 and test has 70,000. The same income of 65,000 becomes:

- with train stats: `(65000 − 62000) / 24000 ≈ 0.125`
- with test stats: `(65000 − 70000) / 24000 ≈ −0.208`

The model learned with the first convention. Feeding it the second means the same real income looks different, so predictions become meaningless even though nothing crashes.

## Categorical encoding

**What if a variable has 1,000 meaningful categories?** See if they can be mapped to a higher-level category. For example, map companies to industries.

### One-hot encoding

One binary column per category.

- **Pros:** no false ordering; works with linear models and neural nets; simple.
- **Cons:** explodes dimensionality for high-cardinality features (thousands of merchant IDs); needs fallback logic for unseen categories.

### Ordinal / label encoding

Each category gets an integer (0, 1, 2, …).

- **Pros:** compact; fine for tree models, which split on integer boundaries without assuming meaning.
- **Cons:** implies a false order to linear models and neural nets.

### Target / mean encoding

Replace each category with the mean target for that category (e.g. merchant → historical fraud rate).

- **Pros:** one column; strong signal; handles high cardinality.
- **Cons:** **high leakage risk.** Fit it on training data only, and smooth it (e.g. toward the global mean for rare categories) to avoid overfitting.

## Outliers

On large datasets, find outliers with visual and statistical methods:

- Boxplots
- Z-score
- Interquartile range (IQR)

### Z-score

**Rule:** a point whose |Z| is above 3 is an outlier.

1. For each point compute `Z = (xᵢ − mean) / std`.
2. Flag points where |Z| > 3.

### IQR

**Rule:** points more than 1.5 × IQR above Q3 or below Q1 are outliers.

## Missing values

**Numerical features:**

- Mean, median or mode imputation
- **KNN imputer** (based on similar rows)
- **Interpolation** (time series)
- **Model-based imputation** (predict the missing value)

**Categorical features:**

- Mode (most frequent value)
- A new category such as "Unknown" or "Missing"
