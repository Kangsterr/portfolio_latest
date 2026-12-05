---
title: Seq2seq encoder-decoder
group: Sequence models
order: 4
summary: Encoding a sentence into a context vector and decoding it into another sequence.
---

Use cases: text suggestions in email, language translation (English to French).

## Encoder

![Seq2seq encoder](/images/notes/dl/s2s-1.webp)

![Building the context vector](/images/notes/dl/s2s-2.webp)

## Decoder

Now we need to decode the context vector.

![Seq2seq decoder](/images/notes/dl/s2s-3.webp)

![Decoding step by step](/images/notes/dl/s2s-4.webp)

![Full seq2seq model](/images/notes/dl/s2s-5.webp)
