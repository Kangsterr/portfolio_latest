---
title: Recurrent neural networks
group: Sequence models
order: 1
summary: Hidden state, shared weights across timesteps, backpropagation through time, and why RNNs forget.
---

RNNs work well with **sequence data**: time series, text generation.

- In sequential data **order matters**: the output at each step depends on the current input *and* everything before it. An RNN reads inputs one at a time and carries a **hidden state** that accumulates context.
- **Text:** turning words into vectors (embeddings) doesn't destroy order; you still have an ordered list. What destroys it is **pooling** them into one vector, since "dog bites man" and "man bites dog" then look the same. An RNN reads the vectors **in order**, so what it remembers at word 5 depends on words 1–4 and how they're arranged.
- **Text generation:** predict the next token from the sequence so far, feed it back in, repeat.
- **Time series:** sales data and forecasting use the same machinery with numeric inputs.
- **Caveat:** plain RNNs forget long-range context (vanishing gradients), so in practice you use **LSTM or GRU**. For text, **Transformers** have largely replaced RNNs: they process every position at once and add order back with **positional encodings**. But the RNN is the right mental model for *why* sequence matters.

## Architecture

Unlike a feed-forward network that treats each input independently, an RNN processes a sequence one element at a time and carries a hidden state, a memory vector, from step to step. At each timestep it combines the current input with the previous hidden state to make a new one, so the output at any point depends on everything seen so far. **The same weights are reused at every timestep**, which is how it handles sequences of any length with a fixed number of parameters.

It's inherently sequential: to process word 500, words 1 to 499 must already be done, because word 500 needs the hidden state coming out of word 499.

### The mechanism

Each step computes `hₜ = tanh(xₜ·W + hₜ₋₁·W₁)`. There are three weight matrices: W maps the input in, W₁ carries the previous hidden state forward (the recurrent connection that makes it an RNN), and a third maps the final hidden state to the output. For sentiment classification you take only the last hidden state and pass it through softmax; for sequence-to-sequence tasks you emit an output at every step.

### One layer, unrolled

There is **only one layer**: one set of neurons and one set of weights. The boxes in an unrolled diagram are that single layer **shown at different moments in time**. Think of a security camera taking one photo of a room each second: four photos side by side, but only ever one room.

![RNN unrolled through time](/images/notes/dl/rnn-1.webp)

![RNN hidden state](/images/notes/dl/rnn-2.webp)

![RNN weights](/images/notes/dl/rnn-3.webp)

### Worked example

Input-to-hidden weights W (rows are input dimensions, columns hidden neurons):

```txt
        h₁     h₂     h₃
x₁  [  0.6   −0.2    0.3 ]
x₂  [  0.1    0.7   −0.4 ]
x₃  [ −0.3    0.2    0.5 ]
```

**t = 1.** There's no previous state (`O₀ = [0, 0, 0]`), so only the word counts. With x = [0.9, 0.1, 0.2]:

```txt
h₁ = tanh(0.9·0.6 + 0.1·0.1 + 0.2·(−0.3)) = tanh(0.49) = 0.45
h₂ = tanh(0.9·(−0.2) + 0.1·0.7 + 0.2·0.2) = tanh(−0.07) = −0.07
h₃ = tanh(0.9·0.3 + 0.1·(−0.4) + 0.2·0.5) = tanh(0.33) = 0.32
```

So `O₁ = [0.45, −0.07, 0.32]`.

**t = 2.** The hidden layer adds **two sources**: the new word "was" through W, **plus** the previous state O₁ through W₁. For hidden neuron 1:

```txt
From the new word x = [0.2, 0.8, 0.1] through W:
   0.2·0.6 + 0.8·0.1 + 0.1·(−0.3)  =  0.17

From memory O₁ = [0.45, −0.07, 0.32] through W₁:
   0.45·0.2 + (−0.07)·(−0.2) + 0.32·0.1  =  0.14

h₁ = tanh(0.17 + 0.14) = tanh(0.31) = 0.30
```

## Training

Unroll the network across the sequence, do a full forward pass, compute the loss, then backpropagate through every timestep: **backpropagation through time**. Because the weights are shared, each timestep contributes a gradient to the same matrices, and those are summed into one update per sequence.

## The limitation

The gradient has to flow back through every timestep, and multiplying by the same recurrent weight again and again makes it shrink toward zero (or blow up). So vanilla RNNs forget early context. LSTMs and GRUs fix this with gates that let information persist across many steps, and Transformers replace recurrence altogether with attention, which trains in parallel and captures long-range dependencies better.

![Vanishing and exploding gradients in an RNN](/images/notes/dl/rnn-4.webp)
