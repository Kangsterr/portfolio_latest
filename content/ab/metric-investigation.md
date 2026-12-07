---
title: Investigating a metric change
group: Practice
order: 1
summary: A structured way to answer "metric X went up or down, why?", worked through on a ride-hailing ETA case.
---

Not every product question is an experiment. "Average ETA went up by 3 minutes, what happened?" is a root-cause question. The structure is: clarify, rule out data problems, look outside and inside, then slice.

## 1. Clarify the metric

- How is ETA defined? Predicted or actual? Time to pickup, or to drop-off?
- Average over what: rides, requests, users? Is it the mean or the median?
- Over what time window, compared with what baseline? Week over week, day over day, or year over year?
- Was the jump sudden or gradual? Is it still going on?
- Is 3 minutes large for this metric? Compare with its normal variation.

## 2. Rule out data issues

- Did logging, the ETA model or the metric definition change?
- Is there missing or duplicated data, a pipeline delay, or a new app version that reports differently?

If the data is wrong, stop there.

## 3. External factors

- Weather, holidays, big events, road closures, a transit strike.
- Competitor activity (a competitor's promotion pulling drivers away).
- Seasonality: is the same pattern visible last year?

## 4. Internal factors

- A new app release, pricing or incentive change, or matching-algorithm change.
- Driver supply: fewer active drivers, or drivers concentrated in other areas.
- Demand: more ride requests than usual, or requests shifting to busier areas or times.
- Another experiment running that touches the same flow.

## 5. Slice by dimensions

Break the metric down to find where the change comes from:

- City or region, and neighbourhood within a city
- Time of day and day of week
- Ride type (standard, shared, premium)
- Platform (iOS, Android) and app version
- New vs existing riders and drivers

If the increase is concentrated in one segment, the cause usually is too.

## 6. Bridge analysis (mix vs rate)

An average can rise because each segment got worse (**rate effect**) or because more rides now come from segments that are always slower (**mix effect**). For example, if a bigger share of rides now comes from a city with long ETAs, the overall average rises even if no city got slower.

Decompose the change:

- Rate effect: Σ (new share × change in segment ETA)
- Mix effect: Σ (change in share × old segment ETA)

The two parts together explain the total change, and tell you whether to fix operations or simply explain a shift in where rides happen.

## 7. Wrap up

State the most likely cause, the evidence for it, what you would check next, and a recommendation (for example, driver incentives in the affected area at peak hours).
