---
title: SARIMA
group: Time series
order: 3
summary: ARIMA with seasonal terms, and what P, D, Q and s mean.
---

SARIMA (Seasonal AutoRegressive Integrated Moving Average) extends ARIMA to model seasonality explicitly. On top of ARIMA's (p, d, q) it adds seasonal terms:

- **Seasonal autoregressive, P:** number of seasonal lag observations.
- **Seasonal differencing, D:** number of seasonal differencing steps.
- **Seasonal moving average, Q:** number of seasonal lagged forecast errors.
- **Seasonal period, s:** periods per season, e.g. 12 for monthly data with a yearly pattern.

The full model is written SARIMA(p, d, q)(P, D, Q)ₛ.

![SARIMA model](/images/notes/stats/sar-1.webp)
