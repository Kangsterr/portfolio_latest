---
title: Time series concepts
group: Time series
order: 1
summary: Trend, seasonality and noise, residuals, autocorrelation, stationarity and moving averages.
---

## Components of a time series

- **Trend:** the long-term direction of the data: up, down or flat.
- **Seasonality:** regular, repeating patterns within fixed periods such as days, months, quarters or years.
- **Irregular (noise):** random, unpredictable variation not explained by trend, seasonality or cycles. Often caused by unexpected events, measurement error or other random factors.

**Time series = trend + seasonality + cyclical + irregular**

## Residuals

Residuals are the differences between the observed values and the model's predictions: the part of the data the model can't explain.

Checking residuals validates the model. Ideally they behave like **white noise**: mean zero, constant variance and no autocorrelation. Patterns left in the residuals (trends, cycles, autocorrelation) mean the model has missed something and needs improving.

## Autocorrelation

Autocorrelation (serial correlation) is the correlation between observations at different lags. Autocorrelated residuals mean there's still structure the model hasn't captured. Check it with the **ACF** and **PACF**.

- **Positive:** high (or low) values tend to be followed by high (or low) values.
- **Negative:** high values tend to be followed by low values, and vice versa.
- **None:** no predictable relationship between current and past values.

## Stationarity

A series is stationary when its statistical properties don't change over time: constant mean, variance and autocorrelation structure. Many models, ARIMA included, assume stationarity.

**Testing for it**

- **Visual inspection:** plot the series and look for trends, changing variance or periodic patterns.
- **Augmented Dickey-Fuller (ADF):** tests for a unit root. Rejecting the null means the series is stationary.
- **KPSS:** tests for stationarity around a deterministic trend. Failing to reject the null means it's stationary.
- **Phillips-Perron:** another unit-root test, adjusted for serial correlation and heteroscedasticity.

**Making a series stationary**

- **Differencing:** subtract the previous observation to remove trends.
- **Transformation:** logs or square roots to stabilize the variance.
- **Decomposition:** split into trend, seasonal and residual parts, then analyze the residual.

## Moving averages

Moving averages smooth out short-term fluctuations to highlight longer-term trends or cycles. They reduce noise so the underlying trend is easier to see, and they're used widely in finance, economics and weather forecasting.
