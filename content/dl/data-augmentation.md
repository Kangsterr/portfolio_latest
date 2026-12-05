---
title: Data augmentation in CNNs
group: Computer vision
order: 2
summary: Label-preserving transformations that make an image model robust and stretch a small dataset.
---

The idea is to make the CNN robust enough that it classifies images correctly whatever form they arrive in. So we augment the data: flip the image, zoom in or out, rotate it, and so on. If you had 500 images of cats, augmentation might give you 5,000, which helps the model learn better.

## The caveat: augmentations must preserve the label

A transformation can't change what the image actually is. The classic example: rotating a handwritten "6" by 180° turns it into a "9", so the label is now wrong and the model learns garbage. In the same way, flipping text horizontally, or heavy rotation where orientation matters ("is this X-ray upright?"), can hurt. Pick augmentations that respect the invariances that are actually true for your problem.

## In one line

Augmentation applies random, label-preserving transformations to training images, usually on the fly each epoch, so the model learns features that don't depend on those transformations and generalizes better.
