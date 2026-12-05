---
title: Autoencoders
group: Sequence models
order: 5
summary: Compressing data through a bottleneck and rebuilding it, and using reconstruction error to catch anomalies.
---

Autoencoders are **unsupervised** neural networks.

## The mechanics

- The **encoder** compresses the input `x` into a small **latent vector** `z` (the bottleneck, or code).
- The **latent space** holds what the network considers important for rebuilding the input. For a face image, instead of every pixel it might capture shape, orientation, lighting and so on.
- The **decoder** tries to reconstruct the original `x` from `z` alone.
- The **loss** is the reconstruction error, the difference between the attempted recreation and the original, for example `L = ||x − x̂||²` (MSE).

## Why compress at all?

If the network could copy everything straight through, it would learn x → x, which isn't useful. A small latent space forces it to find **structure and patterns** in the data.

```txt
1000 input features
        ↓
      Encoder
        ↓
   32 latent features
        ↓
      Decoder
        ↓
1000 reconstructed features
```

The network has to represent the important information with only those 32 values.

![Autoencoder architecture](/images/notes/dl/ae-1.webp)

Because `z` is **much smaller** than `x` (an *undercomplete* autoencoder), the network can't just copy. If `x` is 784 pixels and `z` is 32 numbers, it has to squeeze the input through a 32-dimensional funnel and rebuild it, which means learning which features matter and which are redundant. Reconstruction is the pretext task that forces this. Minimizing reconstruction error across the dataset, the network learns to exploit the data's natural structure to find an efficient lower-dimensional representation.

## Anomaly detection

```txt
Original:       [100, 2, 0.5, 10]
Reconstructed:  [102, 2.1, 0.48, 9.8]
Reconstruction error → LOW → probably normal
```

An unusual transaction:

```txt
Original:       [9000, 15, 8.0, 200]
Reconstructed:  [1200, 4, 1.2, 30]
Reconstruction error → HIGH → potentially anomalous
```

The autoencoder learned the patterns of **normal** transactions. When it sees something very different, it can't reconstruct it well. Pick a threshold:

**Anomaly if reconstruction error > threshold**

## LSTM autoencoder

An autoencoder usually doesn't predict the 31st value. It **reconstructs the 30 values you gave it**:

```txt
Input           [1, 2, 3, ..., 30]
                      ↓
                LSTM encoder
                      ↓
                Latent vector
                      ↓
                LSTM decoder
                      ↓
Reconstruction  [1̂, 2̂, 3̂, ..., 30̂]
```

The next window is `[2, 3, 4, ..., 31]`, reconstructed the same way. You're not predicting 31 from 1–30; you're reconstructing 1–30 from 1–30.
