---
title: Building an ANN in Keras
group: Neural network basics
order: 8
summary: A small Keras classifier, and what actually happens inside one epoch, batch by batch.
---

```py
# Initializing the ANN
classifier = Sequential()
# Input layer and first hidden layer (11 input attributes)
classifier.add(Dense(units=6, kernel_initializer='he_uniform', activation='relu', input_dim=11))
# Second hidden layer
classifier.add(Dense(units=6, kernel_initializer='he_uniform', activation='relu'))
# Output layer
classifier.add(Dense(units=1, kernel_initializer='he_uniform', activation='sigmoid'))
model_history = classifier.fit(X_train, Y_train, validation_split=0.33, batch_size=10, epochs=100)
```

```txt
Epoch 1/100
536/536 ━━━━━━━━━━━━━━━━━━━━ 8s 9ms/step - accuracy: 0.5537 - loss: 0.9709 - val_accuracy: 0.7743 - val_loss: 0.5094
Epoch 2/100
536/536 ━━━━━━━━━━━━━━━━━━━━ 4s 8ms/step - accuracy: 0.7911 - loss: 0.4785 - val_accuracy: 0.8069 - val_loss: 0.4478
Epoch 3/100
536/536 ━━━━━━━━━━━━━━━━━━━━ 4s 8ms/step - accuracy: 0.8194 - loss: 0.4213 - val_accuracy: 0.8122 - val_loss: 0.4407
...
Epoch 100/100
536/536 ━━━━━━━━━━━━━━━━━━━━ 5s 9ms/step - accuracy: 0.7845 - loss: 0.6355 - val_accuracy: 0.7940 - val_loss: 0.6219
```

## How an epoch works

The setup:

- `X_train, Y_train`: the training data, after the `validation_split=0.33` carve-out
- `batch_size=10`: process 10 samples at a time
- `epochs=100`: repeat the whole pass 100 times

**A common misconception:** that one epoch sends all the batches through, then computes the loss, then does one backward pass. In fact the loss → backprop → weight-update cycle happens **once per batch**. With about 47 batches, the weights are updated **47 times within a single epoch**.

1. **Split into batches.** Say `X_train` has 469 rows after the validation carve-out. Keras cuts it into chunks of 10: rows 0–9, 10–19 and so on, with a smaller last batch (46 batches of 10 plus 1 of 9).
2. **For each batch:**
   - **Forward pass:** the 10 rows flow through the network and give 10 predictions.
   - **Loss:** compare them with the true labels using binary cross-entropy (sigmoid output, one unit).
   - **Backward pass:** compute the gradient of that batch's loss for every weight.
   - **Weight update:** the optimizer (Adam, SGD…) nudges every weight to reduce the loss.
3. **Repeat for every batch.** That's the full dataset seen once, with 47 updates along the way.
4. **Validation check.** `validation_split=0.33` held out 33% of the data before training started. It's never trained on. At the end of each epoch Keras runs the current weights on it to get validation loss and accuracy, your real signal for overfitting.
5. **Log the results** as one row of `model_history.history`: `loss`, `accuracy`, `val_loss`, `val_accuracy`.

Batch by batch:

- **Batch 1** (rows 0–9): forward pass → loss₁ → backprop → update #1
- **Batch 2** (rows 10–19): forward pass **using the weights from update #1** → loss₂ → backprop → update #2
- **Batch 3**: uses the weights from update #2 → update #3
- … and so on until **batch 47**, which uses the weights from update #46 → update #47
