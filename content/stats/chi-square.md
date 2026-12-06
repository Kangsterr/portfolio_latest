---
title: Chi-square tests
group: Hypothesis testing
order: 7
summary: Tests of independence and goodness of fit for categorical data, their assumptions, and a worked example.
---

The chi-square test compares observed counts with the counts you'd expect. It's used to check whether two categorical variables are related, or whether a difference between categories is just chance.

## Assumptions

| Assumption | What it means | If violated | Remedy |
| --- | --- | --- | --- |
| **Categorical data as counts** | Cells hold frequencies, not percentages, means or rates | The statistic is meaningless (its scale depends on n) | Convert back to raw counts |
| **Independent observations** | Each unit is in exactly one cell, and units don't influence each other | Type I error inflates (too many false positives) | Paired data: **McNemar**. Clustered data: Rao–Scott correction or GEE/mixed models |
| **Mutually exclusive, exhaustive categories** | Every observation fits one and only one category | Double counting or missing mass distorts expected counts | Redefine categories; add an "Other" bin |
| **Adequate expected counts** | Expected counts ≥ 5 in at least 80% of cells and none below 1 (Cochran's rule) | The χ² approximation breaks down and p-values become unreliable | **Fisher's exact test**, merge sparse categories, or permutation p-values |
| **Random sampling** | The sample represents the population | Results don't generalize | A design issue; can't be fixed afterwards |
| **Categories fixed in advance** | Bins aren't chosen after looking at the data | Inflated significance (a form of p-hacking) | Pre-specify the bins |

**Common misconceptions**

- **The data doesn't need to be normal.** The χ² distribution appears because cell counts are approximately normal when n is large, which is why the expected-count rule exists.
- **The rule is about *expected* counts, not observed ones.** An observed 0 is fine if the expected count is ≥ 5.
- **Groups don't need equal sample sizes.**

![Chi-square statistic](/images/notes/stats/cs-1.webp)

## Test of independence

Tests whether two categorical variables in a contingency table are associated. H₀ is that they're independent. For example: is there an association between gender and whether someone buys?

![Contingency table](/images/notes/stats/cs-2.webp)

### Worked example

**Step 1, hypotheses.** H₀: study hours are independent of student type. H₁: study hours depend on student type. α = 0.05.

**Step 2, totals.**

| Student | 0–2 h | 2–4 h | 4–6 h | Total |
| --- | --- | --- | --- | --- |
| Freshmen | 76 | 143 | 91 | **310** |
| Seniors | 147 | 109 | 64 | **320** |
| Total | **223** | **252** | **155** | **630** |

**Step 3, expected counts:** E = row total × column total / grand total. For freshmen, 0–2 h: 310 × 223 / 630 = 109.73.

| Student | 0–2 h | 2–4 h | 4–6 h | Total |
| --- | --- | --- | --- | --- |
| Freshmen | 109.73 | 124.00 | 76.27 | 310 |
| Seniors | 113.27 | 128.00 | 78.73 | 320 |

All expected counts are well above 5, so the assumption holds.

**Step 4, χ² cell by cell** with (O − E)²/E:

| Cell | O | E | (O−E)²/E |
| --- | --- | --- | --- |
| Freshmen, 0–2 | 76 | 109.73 | 10.37 |
| Freshmen, 2–4 | 143 | 124.00 | 2.91 |
| Freshmen, 4–6 | 91 | 76.27 | 2.84 |
| Seniors, 0–2 | 147 | 113.27 | 10.04 |
| Seniors, 2–4 | 109 | 128.00 | 2.82 |
| Seniors, 4–6 | 64 | 78.73 | 2.76 |
|  |  | **χ²** | **31.75** |

**Step 5, degrees of freedom and critical value.** df = (rows − 1)(columns − 1) = 2. The critical value at α = 0.05 is **5.991**.

**Step 6, decision.** 31.75 > 5.991 (p ≈ 1.3 × 10⁻⁷), so **reject H₀**.

## Goodness-of-fit test

Tests whether observed frequencies match the frequencies expected under a given ratio or distribution, for example a simple 1:1 split in an A/B test.

![Goodness of fit](/images/notes/stats/cs-3.webp)

![Goodness-of-fit example](/images/notes/stats/cs-4.webp)

1. **Hypotheses.** H₀: observed frequencies match the expected ones (e.g. 1:1). H₁: they don't.
2. **Expected frequencies** come from the theoretical ratio. For 1:1 in a sample of 100, expect 50 of each.
3. **Statistic:** χ² = Σ (Oᵢ − Eᵢ)² / Eᵢ
4. **Degrees of freedom:** number of categories − 1.
5. **Compare** with the critical value at your α. If χ² is larger, reject H₀.

Why use it: to test a hypothesis about how categorical data is distributed, to see whether deviations from the expected counts are real or random, and to validate that data matches an assumed ratio (genetics, marketing, quality control).
