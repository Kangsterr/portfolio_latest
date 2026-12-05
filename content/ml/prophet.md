---
title: Prophet
group: Time series
order: 1
summary: How Prophet splits a series into trend, seasonality and holidays.
---

**Prophet** is a time series forecasting model from Facebook for time-dependent data, especially daily data with yearly cycles, weekly cycles and holidays.

Prophet splits the data into **signal + noise**. The signal is broken into **trend + seasonality + holidays**, and the model assumes they add up.

For each period it returns:

- `yhat`: the prediction
- `yhat_lower`: lower bound of the prediction interval
- `yhat_upper`: upper bound of the prediction interval

## Components

1. **Trend:** the overall direction over time, modeled as a piecewise linear or logistic growth curve that adapts to trend shifts.
2. **Seasonality:** yearly and weekly patterns, modeled with Fourier series.
3. **Holiday effects:** you can pass custom holiday dates and their effects.
4. **Automatic changepoints:** it detects points where the trend shifts, so it adapts to changes in the data.
5. **Custom seasonality and special events:** add domain-specific patterns the defaults don't cover.
6. **Missing data:** handles gaps and outliers gracefully.
7. **Tuning:** hyperparameters such as seasonality strength, holiday effect and trend flexibility, with friendly defaults.
