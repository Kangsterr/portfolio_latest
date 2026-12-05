---
title: Clustering and new points
group: Unsupervised
order: 2
summary: How k-means, hierarchical clustering and DBSCAN do (or don't) assign new data points.
---

## The core issue

K-means, hierarchical clustering and DBSCAN aren't designed to predict on new points the way supervised models are. They run once on a fixed dataset and assign clusters for that data. None has a built-in "here's a new point, tell me its cluster" step, so you add one, and the right way depends on the algorithm.

## K-means generalizes reasonably well

```txt
K-means produces explicit centroids (a mean point per cluster), which is
exactly what you need to classify a new point:

For a new point X:
    compute distance(X, centroid_1), …, distance(X, centroid_K)
    assign X to the closest centroid
```

**Trace-through:**

```txt
Centroids from training: C1 = (2.33, 2.67), C2 = (8.5, 8.5)
New point X = (3, 3)

dist(X, C1) = √((3 − 2.33)² + (3 − 2.67)²) ≈ 0.75
dist(X, C2) = √((3 − 8.5)² + (3 − 8.5)²)   ≈ 7.78

X is closer to C1 → Cluster 1
```

K-means keeps a simple reusable summary (the centroids), which is why scikit-learn's `KMeans` has a `.predict()` method that does exactly this, with no retraining.

## Hierarchical clustering doesn't generalize, by design

```txt
It builds a dendrogram from all pairwise distances in the original data.
There's no summary object (like a centroid) that stands for a cluster on
its own.
```

Your options for a new point:

```txt
Option A: Refit from scratch. Add the point and rerun the whole algorithm.
          Expensive (O(N²) to O(N³)), and it can change the entire
          dendrogram, not just add one leaf.

Option B: Approximate. Compute the point's distance to existing points,
          or to each cluster's centroid / medoid, and assign it to the
          closest. That's a workaround you design, borrowing k-means'
          logic after the fact.
```

This is a practical downside worth remembering next to its O(N³) scaling. Hierarchical clustering is great for a one-off analysis of a fixed dataset ("cluster these 500 merchants for a report"), but poor for pipelines where new points arrive continuously, like scoring live transactions.

## DBSCAN partially generalizes

```txt
DBSCAN has no centroids, but it keeps the core points from training:

For a new point X:
    check X's distance to all core points from the training run
    IF X is within ε of at least one core point:
        → assign X to that core point's cluster
    ELSE:
        → X is noise / an outlier
```
