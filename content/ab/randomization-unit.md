---
title: Randomization unit
group: Experiment design
order: 3
summary: User, cookie, session, event and device randomization, when each fits, and how the analysis unit changes the maths.
---

The randomization unit is the "who" that gets assigned to control or treatment. Randomizing removes bias: before the change, both groups should have the same baseline behaviour. In a real test the split is never exactly 50/50, but it should be close.

## The options

| Unit | Pros | Cons |
|---|---|---|
| **User ID** (log-in used across platforms and devices) | Stable over time and across platforms | Identifiable, so handle with care for privacy; only works for logged-in users |
| **Cookie** (anonymous ID per browser and device) | Anonymous; works without sign-in | Users can clear cookies; not consistent across devices or browsers |
| **Event** (a page view or session) | Much finer granularity, so many more units and more power | One user can land in both groups; only suitable when the change is invisible to users |
| **Device ID** | Fixed to one device | Identifiable; mostly limited to mobile apps |

### User-level randomization

Each user stays in the same group for the whole test, across sessions and days. This gives a consistent experience, avoids spillover across a user's own sessions, and lets you measure longer-term behaviour such as retention. The cost: users need to be signed in, and identity data must be handled confidentially.

### Session or event-level randomization

A session is a continuous period of activity that usually ends after about 30 minutes of inactivity. Session-level randomization treats every session as independent, so one user can see different variants. It provides more units and more power to detect small changes, but gives an inconsistent experience. Do not use it when the change is visible to users.

## Which one to choose?

The deciding question is whether users will notice the change.

- **Major visible change** (a new layout, button colour, page design): user-level randomization is **required**, so each person has a consistent experience.
- **Non-visible change** (back-end ranking algorithm, page speed): user-level is **not required**; finer units can work and give more power.

## Cluster randomization

When users interact (social networks, marketplaces, shared documents), treating one user can affect another in control. Randomizing groups instead, such as communities, cities or time slots, reduces this spillover. See [Validity threats](/notes/ab/validity-threats).

## Randomization unit vs analysis unit

If you randomize by user but measure per session (for example click-through rate per page view), the sessions of the same user are correlated. A naive test treats them as independent, underestimates the variance and finds too many significant results.

Two ways to compute the "average" can give different answers:

- **Session-level mean:** total clicks ÷ total sessions, pooled across everyone. Heavy users dominate.
- **User-level mean:** compute each user's own rate, then average over users. Every user counts once.

```python
# df has one row per session: user_id, group, clicks
session_level = df.groupby("group")["clicks"].mean()

per_user = df.groupby(["group", "user_id"])["clicks"].mean().reset_index()
user_level = per_user.groupby("group")["clicks"].mean()
```

When the analysis unit is finer than the randomization unit, aggregate to the randomization unit first, or use the delta method or a bootstrap over users to get the variance right. The same applies to cluster randomization: compute cluster-level means and treat each cluster as one observation.
