---
title: Probability rules
group: Probability
order: 1
summary: Mutually exclusive and independent events, and the addition and multiplication rules.
---

## Mutually exclusive events

Events that **can't happen together**. Heads and tails on one coin toss, or turning left and turning right, or drawing a king and an ace as a single card.

**Addition rule:** P(A ∪ B) = P(A) + P(B)

## Not mutually exclusive

Events that **can happen together**. Drawing a king and a heart (the king of hearts), or turning left and scratching your head.

**Addition rule:** P(A ∪ B) = P(A) + P(B) − P(A ∩ B)

Probability of a king or a heart = 4/52 + 13/52 − 1/52 = 16/52.

![Mutually exclusive vs not](/images/notes/stats/prob-1.webp)

## Independent events

One event doesn't affect the other. Getting heads on one toss doesn't change the next toss.

**Multiplication rule:** P(A ∩ B) = P(A) × P(B)

## Dependent events

One event changes the probability of the other.

**Multiplication rule:** P(A ∩ B) = P(A) × P(B | A), the probability of B given that A has already happened.

Example: drawing an ace and then a king **without replacement** = 4/52 × 4/51.

- **With replacement:** you put the card back before the next draw.
- **Without replacement:** you don't, so the second draw depends on the first.

![Independent and dependent events](/images/notes/stats/prob-2.webp)
