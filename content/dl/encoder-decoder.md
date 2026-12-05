---
title: Encoder-decoder for time series
group: Sequence models
order: 3
summary: Forecasting the next 24 hours from the past week, and where encoder-only and decoder-only models fit.
---

The running example: hourly electricity demand for a city, and we want to forecast the next 24 hours from the past week (168 hours).

## The seq2seq framing

Input sequence (the past 168 values) → output sequence (the next 24). That's exactly the encoder-decoder pattern.

- The **encoder** reads the 168 timesteps and builds a representation of what's been happening: the trend, the daily cycle, the weekly pattern, recent anomalies.
- The **decoder** uses that representation to generate the 24 future values, one step at a time.

## LSTM encoder-decoder

**Encoder.** Feed the 168 values into an LSTM one at a time. After the last step, its final hidden state is a single vector summarizing the week: the **context vector**. Each timestep is usually a feature vector, not just the demand value: `[demand, hour_of_day, day_of_week, temperature, is_holiday]`.

**Decoder.** Another LSTM starts from the context vector. To predict hour 169 it takes the context and outputs a value. For hour 170 it feeds its own hour-169 prediction back in, and so on for 24 steps. Feeding your own output back in is **autoregressive** generation.

**The weakness.** The whole week has to squeeze through one fixed-size context vector. If tomorrow at 6pm depends on last Monday at 6pm (168 steps back), that signal has to survive 168 sequential LSTM updates. Long-range dependencies degrade.

## A pattern, not an algorithm

Encoder-decoder says: one component compresses the input into a representation, another expands it into an output. How you build each part is a separate choice:

- **RNNs, LSTMs, GRUs:** the original seq2seq
- **CNNs:** convolutional seq2seq, and image tasks
- **Transformers and attention:** the modern default
- **Mixtures:** a CNN encoder with an LSTM decoder is the classic image-captioning setup

When to use which:

- **Output is a sequence** (forecast the next 24 hours, translate a sentence, caption an image): use the full encoder-decoder, or a decoder-style generator.
- **Output is a single value or label:** you usually don't need a decoder. Use the encoder alone and attach a small head.

## The caveat for time series

**Position works differently.** In text, transformers add positional encodings because self-attention is otherwise order-blind. In time series position carries meaning: hour 3 vs hour 15 encodes time of day. Time-series transformers often inject explicit time features (hour, day, month) rather than relying only on abstract positional encodings.

There's also a live debate. Elaborate time-series transformers (Informer, Autoformer, FEDformer) were popular, but the 2022 paper "Are Transformers Effective for Time Series Forecasting?" showed a plain linear model beating many of them on standard benchmarks. Attention's flexible all-to-all mixing is partly wasted on series dominated by trend and seasonality. Transformers win more clearly with many correlated series, rich covariates or complex non-stationary patterns. So, unlike NLP, they aren't the automatic default for time series.

## Encoder-only and decoder-only

- **Encoder-only:** for *understanding* a sequence rather than generating one, like classifying an ECG as normal or abnormal or flagging an anomaly in a sensor stream. Encode the window and add a classification head (BERT's role).
- **Decoder-only:** increasingly common for forecasting itself. Treat the series like language and predict the next value autoregressively. Recent time-series foundation models such as Amazon's Chronos and Google's TimesFM take this GPT-style route, tokenizing the series and predicting the next token.
