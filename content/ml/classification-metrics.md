---
title: Classification metrics
group: Evaluation
order: 2
summary: Precision, recall, F1, ROC-AUC vs PR-AUC, and what to use for fraud detection.
---

## ROC-AUC in one answer

ROC (receiver operating characteristic) is a curve showing the tradeoff between the true positive rate (recall) and the false positive rate across classification thresholds. As we lower the threshold we catch more positives, so recall rises, but we also flag more negatives, so FPR rises.

ROC-AUC measures a classifier's overall **ranking** ability. When data is highly imbalanced, as in fraud detection, ROC-AUC can be less informative: there are so many true negatives that even a lot of false positives give a small FPR.

In those cases **PR-AUC** is often more useful, because it looks at precision vs recall. Precision is: of the transactions flagged as fraud, how many were fraud. Recall is: of the actual fraud, how much did the model catch.

AUC is the area under the curve. For ROC-AUC it has a probabilistic meaning: an AUC of 0.90 means that if you pick one random positive and one random negative, there's a 90% chance the model scores the positive higher.

## Precision and recall

**Precision:** of all positive predictions, how many were correct. `TP / (TP + FP)`

**Recall (sensitivity):** of all actual positives, how many did the model find. `TP / (TP + FN)`

- **Precision** is about the quality of positive predictions.
- **Recall** is about coverage of actual positives.

Use **precision** when false positives are costly (spam, fraud blocks). Use **recall** when false negatives are costly (cancer, security breaches). Use **F1** when you need a balance.

## AUC-ROC

ROC curves show sensitivity (recall) against the false positive rate. They evaluate a **binary classifier across every threshold**, instead of judging it at one.

![ROC curve](/images/notes/mm-1.webp)

The ROC curve plots **TPR** against **FPR** at different thresholds, separating the signal from the noise. To draw it, compute TPR and FPR at every threshold.

**AUC = the probability that a randomly chosen positive gets a higher score than a randomly chosen negative.**

> With AUROC = 0.90: if I pick one fraud and one legitimate transaction at random, there's a 90% chance the model gives the fraud a higher score.

AUC ranges from 0 to 1. An AUC of 0.5 means no discrimination beyond a coin flip.

- **TPR (recall):** the share of the positive class the model correctly identifies.
- **FPR:** the share of actual negatives incorrectly classified as positive.

![TPR and FPR](/images/notes/mm-2.webp)

High recall comes at the cost of more false positives.

- **FPR = 0:** no negatives misclassified.
- **FPR = 1:** every negative misclassified.

FPR goes on the x-axis and TPR on the y-axis. A good model has low FPR and high TPR, so its curve rises steeply toward the top-left corner.

## Metrics for fraud detection

When it matters both to catch fraud and to avoid flagging legitimate transactions:

1. **Precision:** how many flagged transactions were actually fraud. High precision reduces the cost of blocking good customers.
2. **Recall:** how many actual fraud cases were caught. High recall minimizes missed fraud.
3. **F1 score:** the harmonic mean of the two, useful as a single number to compare models.

In practice, a false positive is a legitimate account flagged as fake, and a false negative is a fake account passed as legitimate.

## F1 / F-beta score

![F1 and F-beta formulas](/images/notes/mm-3.webp)

F1 is the harmonic mean of precision and recall. Unlike ROC-AUC or PR-AUC, which evaluate across thresholds, F1 is calculated at one specific threshold.
