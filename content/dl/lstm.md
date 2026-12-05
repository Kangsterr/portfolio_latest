---
title: LSTM
group: Sequence models
order: 2
summary: Forget, input and output gates, the cell state, and how an LSTM carries memory across a sequence.
---

**Long short-term memory.** A type of RNN designed to handle **long-term dependencies** better than a vanilla RNN.

- Uses **sigmoid** activations, which return 0 to 1 (a valve: how much to let through).
- Uses **tanh** activations, which return −1 to 1 (content).

An LSTM uses **gates** that control what information to:

1. **Forget**
2. **Input**
3. **Output**

## Forget gate

![Forget gate](/images/notes/dl/lstm-1.webp)

## Input gate

![Input gate](/images/notes/dl/lstm-2.webp)

## The gates as formulas

| Diagram label | Standard name | Value | Formula |
| --- | --- | --- | --- |
| % long-term to remember | Forget gate `f_t` | 0.997 | `f_t = σ(W_f·x_t + U_f·h_{t-1} + b_f)` |
| % potential memory to remember | Input gate `i_t` | 1.0 | `i_t = σ(W_i·x_t + U_i·h_{t-1} + b_i)` |
| Potential long-term memory | Candidate `C̃_t` | 0.97 | `C̃_t = tanh(W_c·x_t + U_c·h_{t-1} + b_c)` |
| % potential memory to output | Output gate `o_t` | 0.99 | `o_t = σ(W_o·x_t + U_o·h_{t-1} + b_o)` |

| Result | Standard name | Value | Formula |
| --- | --- | --- | --- |
| New long-term memory | Cell state `C_t` | 2.96 | `C_t = f_t·C_{t-1} + i_t·C̃_t` |
| New short-term memory | Hidden state `h_t` | 0.98 | `h_t = o_t·tanh(C_t)` |

The pattern: `W` is always the weight on the **input** `x_t`, `U` the weight on **short-term memory** `h_{t-1}`, and `b` the **bias**. The subscript says which gate owns it. Each gate has its own set, learned in training. σ squashes to 0–1; tanh squashes to −1 to 1 and produces content rather than acting as a valve.

- `f_t` is the share of old memory to keep.
- `i_t` is the share of the candidate to write.
- `o_t` is the share of memory to expose as the new hidden state.

## Through a sequence

![LSTM unrolled](/images/notes/dl/lstm-3.webp)

An LSTM processes a sequence **one timestep at a time**. Each step takes three things: the current input `x_t`, the short-term memory `h_{t-1}` and the long-term memory `C_{t-1}`. From these it computes the gates and the candidate, then produces the updated `C_t` and `h_t`.

Those two outputs **feed the next timestep** as its `h_{t-1}` and `C_{t-1}`. That's how information is carried along: each step's memory is built on all the steps before it.

The **same weights** are reused at every timestep. After the last step, the final `h_t` (and sometimes `C_t`) summarizes the whole sequence, and that's what goes to the prediction layer, usually a dense layer.

LSTMs mitigate the vanishing-gradient problem with a cell state and gates that give information and gradients a more stable path. They don't eliminate vanishing or exploding gradients completely.
