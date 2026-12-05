---
title: Gradient boosting for classification
group: Trees and ensembles
order: 6
summary: Starting from log-odds, residual trees and turning the sum back into a probability.
---

Where regression starts from the mean of the target, classification starts from the **log-odds**: `log(p / (1 − p))`.

![Initial prediction as log-odds](/images/notes/gbc-1.webp)

![Converting log-odds to probability and computing residuals](/images/notes/gbc-2.webp)

![First residual tree](/images/notes/gbc-3.webp)

![Leaf output values](/images/notes/gbc-4.webp)

![Updated predictions](/images/notes/gbc-5.webp)

**Residual tree #2**

![Second residual tree](/images/notes/gbc-6.webp)

**New prediction**

![Final prediction](/images/notes/gbc-7.webp)
