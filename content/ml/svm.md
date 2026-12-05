---
title: Support vector machine
group: Classification
order: 2
summary: Hyperplanes, margins and support vectors, hard vs soft margin, kernels and the C parameter.
---

SVM is a supervised algorithm for both classification and regression. It finds the **hyperplane** that best separates two classes.

**Note:** logistic regression also finds a separating hyperplane, but it's a probabilistic approach, while SVM is based on maximizing the margin.

![SVM hyperplane and margins](/images/notes/svm-1.webp)

## Key ideas

1. **Hyperplane:** the decision boundary. In 2D it's a line; in higher dimensions it's a flat affine subspace.
2. **Margin:** the distance between the hyperplane and the closest points of either class. SVM maximizes it, creating the widest possible "street" between classes.
3. **Support vectors:** the points closest to the hyperplane. They determine its position and orientation.
4. **Soft margin:** allows some points to violate the margin (or be misclassified) but penalizes those violations. This makes the model robust to noisy, real data.

The best hyperplane is the one farthest from both classes, the one with the maximum margin.

![Choosing the maximum-margin hyperplane](/images/notes/svm-2.webp)

### Hard margin SVM

Separates the classes **perfectly**, with zero tolerance for misclassification. Problems:

1. **Fails if the data isn't perfectly separable:** the optimization has no solution.
2. **Very sensitive to outliers:** one mislabeled point can shrink the margin or make the problem infeasible.
3. **Rarely usable on real data,** which almost always has noise or overlap.

## Kernels

SVM can handle non-linear data with the **kernel trick**: it maps the data from a lower-dimensional space to a higher-dimensional one where a hyperplane can separate the classes. Which kernel to use is decided by hyperparameter tuning.

![Kernel trick: mapping to a higher dimension](/images/notes/svm-3.webp)

| Kernel | Function | Use case | Notes |
| --- | --- | --- | --- |
| **Linear** | xᵀx′ | Linearly separable data | Fastest, simplest |
| **Polynomial** | (γ xᵀx′ + r)ᵈ | Polynomial boundaries | Degree d controls complexity |
| **RBF (Gaussian)** | exp(−γ ‖x − x′‖²) | Non-linear, complex boundaries | Most flexible and most used |
| **Sigmoid** | tanh(γ xᵀx′ + r) | Neural-network-like similarity | Rarely used |

The radial (RBF) kernel effectively finds support vector classifiers in infinite dimensions.

## The C parameter

|  | Small `C` | Large `C` |
| --- | --- | --- |
| Margin | Wider | Narrower |
| Tolerance for misclassified points | High | Low |
| Bias / variance | More bias, less variance | Less bias, more variance |
| Risk | Underfitting | Overfitting |

`C` isn't an acronym. It's the conventional symbol for the **regularization parameter**, sometimes called the "cost" of violating the margin.

```py
from sklearn.svm import SVC

# Small C -> softer margin, simpler boundary
model_soft = SVC(kernel="linear", C=0.1)

# Large C -> harder margin, tighter fit to training data
model_hard = SVC(kernel="linear", C=1000)
```

```py
from sklearn.model_selection import GridSearchCV

grid = {
    "C": [0.01, 0.1, 1, 10],
    "kernel": ["linear", "poly", "rbf", "sigmoid"],
    "degree": [1, 3, 5, 7],  # for the poly kernel; pick with cross-validation
    "gamma": [0.01, 1],      # how far one training point's influence reaches
}

svm_cv = GridSearchCV(SVC(), grid, cv=5)
svm_cv.fit(X_train, y_train)
print("Best parameters:", svm_cv.best_params_)
print("Train score:", svm_cv.best_score_)
print("Test score:", svm_cv.score(X_test, y_test))
```

## Advantages

- Works well when the data is linearly separable
- Effective in high dimensions
- The kernel trick handles complex problems
- Relatively robust to outliers (soft margin)
- Useful for image classification

## Disadvantages

- Choosing a good kernel isn't easy
- Doesn't scale well to big datasets
- C and gamma are hard to tune, and their impact is hard to visualize
