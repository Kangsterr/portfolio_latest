---
title: Theta forecasting model
group: Time series
order: 2
summary: Theta lines, decomposition and recombination, and what to tune.
---

The Theta model is a simple, effective time series forecasting method that often holds up well against more complex models, especially on seasonal data.

## How it works

1. **Decomposition:** the series is split into two or more "theta lines". The standard version uses two:
   - one keeping the original trend
   - one with the trend removed
2. **Forecasting:** each line is forecast separately, often one with simple exponential smoothing and the other with a drift model.
3. **Recomposition:** the forecasts are combined into the final forecast.

## Key points to adjust

- **Seasonal periodicity (`sp`):** match the data's cycle (e.g. 12 for monthly data with yearly seasonality).
- **Evaluation metrics:** RMSE, MAE and so on, depending on the use case.
- **Data preparation:** handle missing values and outliers first.

For external regressors or more tuning, look at `sktime`, `prophet`, `statsmodels`, or deep learning libraries.
