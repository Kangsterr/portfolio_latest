---
title: ARIMA
group: Time series
order: 2
summary: Autoregression, differencing and moving-average terms, and what ARIMA(p, d, q) means.
---

ARIMA stands for **AutoRegressive Integrated Moving Average**. It combines three parts: autoregression (AR), differencing (I, for integrated) and a moving average (MA).

## Components

**1. Autoregressive (AR)**

- Models the relationship between an observation and some number of **lagged observations** (past values).
- **Order p:** how many lags are included. Written AR(p).

**2. Integrated (I)**

- **Differencing** the raw observations to make the series stationary.
- **Order d:** how many times the data is differenced. Written I(d).
- Differencing removes trends and seasonality to stabilize the mean: Y′ₜ = Yₜ − Yₜ₋₁. If d > 1, repeat.

**3. Moving average (MA)**

- Models the relationship between an observation and **past forecast errors**.
- **Order q:** how many lagged errors are included. Written MA(q).
- Yₜ = μ + εₜ + θ₁εₜ₋₁ + θ₂εₜ₋₂ + … + θ_qεₜ₋q, where θ are the parameters, μ the series mean and εₜ the error at time t.

## Notation

**ARIMA(p, d, q)**

- **p:** number of lag observations (AR)
- **d:** number of times the series is differenced (I)
- **q:** size of the moving-average window (MA)

## Example: ARIMA(2, 1, 1)

- **AR(2):** two lagged values of the series.
- **I(1):** differenced once to make it stationary.
- **MA(1):** one lagged error term.

Y′ₜ = φ₁Y′ₜ₋₁ + φ₂Y′ₜ₋₂ + εₜ + θ₁εₜ₋₁, where Y′ₜ = Yₜ − Yₜ₋₁.
