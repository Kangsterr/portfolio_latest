---
title: Convolutional neural networks
group: Computer vision
order: 1
summary: Filters, stride, padding, max pooling and flattening, plus a vertical-edge example traced by hand.
---

A CNN is a neural network architecture designed for image data. It uses convolutional filters to learn spatial features such as edges, textures, shapes and higher-level patterns automatically, which can then be used for classification, detection or segmentation.

## How images are represented

An image is a grid of pixels. In grayscale each pixel runs from 0 (black) to 255 (white). A colour image is RGB: three grids, one each for red, green and blue, since any colour can be formed from those three.

![Image as pixels](/images/notes/dl/cnn-1.webp)

![Applying a filter](/images/notes/dl/cnn-2.webp)

## Filters

A filter is a small grid of **learnable weights** that slides across the image looking for a particular pattern:

- one filter may learn **vertical edges**
- another **horizontal edges**
- another **corners**
- deeper layers learn **textures, shapes or parts of objects**

At each position a filter does a little multiplication and addition and produces one number. Doing that over the whole image produces a new grid called a **feature map**. Early filters detect edges and corners; deeper layers combine those into more abstract shapes.

In the example above, a 6×6 image with a 3×3 filter gives a 4×4 output. The output is smaller than the input, so we're potentially losing information at the borders. Padding fixes that.

## Stride and output size

**Stride** is the number of pixels the filter moves each time it slides. A larger stride shrinks the output and reduces computation.

![Output size formula](/images/notes/dl/cnn-3.webp)

For a 5×5 image and a 3×3 filter with no padding:

- **Stride 1:** (5 − 3)/1 + 1 = **3**, so a 3×3 output
- **Stride 2:** (5 − 3)/2 + 1 = **2**, so a 2×2 output

## Padding

Padding means adding extra pixels, usually zeros, around the border of the input before convolution. It preserves the spatial size and lets the convolution capture features near the edges. Pad a 6×6 image to 8×8, and a 3×3 filter gives back a 6×6 output.

Types of padding:

- fill with zeros
- fill with the nearest values

## The convolution operation

The image matrix passes through the filter (kernel), followed by a ReLU activation, to give an output. The network learns the filter values from the training images.

![Convolution operation](/images/notes/dl/cnn-4.webp)

**How do we know the filter values?** The same way as weights in an ANN: they're updated by backpropagation.

## Max pooling

Max pooling is a downsampling step. It slides a small window (often 2×2) over a feature map and keeps only the **maximum** in each window.

1. **Reduces spatial dimensions**, so less computation and fewer parameters downstream.
2. **Keeps the strongest features**, which suits the ReLU feature maps CNNs produce.
3. **Local translation invariance:** if an edge shifts by a pixel inside the window, the max often doesn't change. The network cares that a strong activation is *present* in a region, not its exact position.

Average pooling takes the mean instead, and min pooling the minimum.

A 4×4 map with a 2×2 window and stride 2:

```txt
Input:              Output (2×2):
1   3 | 2   4
5   6 | 7   8       →    6   8
------+------            9   5
2   1 | 0   5
9   4 | 3   2
```

Each block collapses to its largest value, so width and height halve and 75% of the values are dropped.

## Flattening

A flattening layer turns the multi-dimensional feature map (height × width × channels) into a one-dimensional vector so it can go into a dense layer. It **learns nothing and doesn't change the values**, only their shape: a 2×2 grid `1 2 / 3 4` becomes `[1, 2, 3, 4]`.

The usual flow:

**Image → Convolution → ReLU → Pooling → Flatten → Dense → Output**

![CNN pipeline](/images/notes/dl/cnn-5.webp)

![CNN layers](/images/notes/dl/cnn-6.webp)

![CNN architecture](/images/notes/dl/cnn-7.webp)

## Hyperparameter tuning

A Keras tuner search can pick how many filters and layers to use, a bit like grid search.

## Worked example: finding a vertical edge

One grayscale image, one filter, so the arithmetic can be checked by hand.

**Input.** A 6×6 image with a vertical edge: dark left half, bright right half.

```txt
0    0    0   255  255  255
0    0    0   255  255  255
...  (all six rows the same)
```

**Step 1, standardize.** x' = (x − μ)/σ keeps activations in a sensible range. Here μ = σ = 127.5, so 0 → −1 and 255 → +1. (In practice μ and σ come from the whole training set, per channel.)

**Step 2, the filter.** A 3×3 vertical-edge detector. In a real CNN these weights are learned, but a trained edge filter ends up looking much like this:

```txt
-1  0  +1
-1  0  +1
-1  0  +1
```

**Step 3, padding.** Add a border of zeros (pad = 1) so the 6×6 image becomes 8×8 and the output stays 6×6.

**Step 4, convolution.** At each position multiply the 9 overlapping values and sum. Centred on the edge:

```txt
window        filter          product
-1 -1 +1      -1  0 +1     →   +1  0 +1
-1 -1 +1      -1  0 +1     →   +1  0 +1
-1 -1 +1      -1  0 +1     →   +1  0 +1
```

Sum = **+6**: a strong positive means "vertical edge here". Sliding everywhere gives:

```txt
-2   0   4   4   0  -2
-3   0   6   6   0  -3
-3   0   6   6   0  -3
-3   0   6   6   0  -3
-3   0   6   6   0  -3
-2   0   4   4   0  -2
```

The +6 band sits exactly on the edge. The negatives at the sides come from the zero padding.

**Step 5, ReLU.** max(0, x) zeroes the negatives. This is what makes the network non-linear; without it, stacked convolutions collapse into one linear operation.

**Step 6, max pooling** (2×2, stride 2) halves the map to 3×3:

```txt
0   6   0
0   6   0
0   6   0
```

The result says, in effect, "a strong vertical edge runs down the middle".

| Stage | Shape |
| --- | --- |
| Input | 6×6 |
| Standardized | 6×6 |
| Padded | 8×8 |
| Convolution + ReLU | 6×6 |
| Max pool (2×2, stride 2) | 3×3 |

A real CNN stacks many of these blocks, with dozens of filters per layer, so early layers catch edges and textures and deeper layers catch shapes and objects.
