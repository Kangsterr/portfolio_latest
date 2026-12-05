---
title: Semi-supervised learning
group: Unsupervised
order: 4
summary: Using a little labeled data and a lot of unlabeled data: self-training and co-training.
---

Semi-supervised learning trains on both labeled and unlabeled data. It's useful when labels are scarce or expensive but unlabeled data is plentiful. The goal is better accuracy by combining a small labeled set with a large unlabeled one.

## Key concepts

1. **Labeled data:** points with features and a target label.
2. **Unlabeled data:** points with features but no label.
3. **Learning algorithms** that can use both.

## Common techniques

1. **Self-training:**
   - Train a model on the small labeled set.
   - Predict labels for the unlabeled data.
   - Add the most confident predictions to the training set.
   - Retrain, and repeat.
2. **Co-training:**
   - Train two or more models on different views (feature subsets) of the labeled data.
   - Each model labels the unlabeled data.
   - Each model is retrained on the most confident labels from the others, using the diversity between models.

## Benefits

- Needs fewer labeled examples.
- Can improve performance by using more data.
- Cheaper, since labeling is slow and costly.

## Challenges

- Poor-quality unlabeled data hurts performance.
- Wrong early predictions can propagate.
- Choosing the right technique for a problem can be hard.
