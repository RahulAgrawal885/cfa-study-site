# Yield-Based Bond Duration Measures and Properties

> **Fixed Income · module 11** — Macaulay, modified, approximate and money duration, and price value of a basis point. Master this.

## What you should be able to do
- Calculate Macaulay, modified and approximate modified duration.
- Explain the properties of duration (coupon, maturity, yield effects).
- Calculate money duration and the price value of a basis point (PVBP).

## Core ideas
**Macaulay duration** = weighted-average time to receive the cash flows, using PV weights.

$$\text{MacDur} = \sum_{t=1}^{N} t\times\frac{PV(CF_t)}{P}$$

**Modified duration** — the % price change for a 1% (100 bp) change in yield:

$$\text{ModDur} = \frac{\text{MacDur}}{1+r} \qquad \%\Delta P \approx -\text{ModDur}\times\Delta y$$

(r = yield per period; divide by periods per year to annualize.)

**Approximate modified duration** — from pricing the bond at yields up and down:

$$\text{AppModDur} = \frac{PV_- - PV_+}{2\times\Delta y\times PV_0}$$

**Effective duration** uses the same formula but for changes in a *benchmark curve* — needed for bonds with embedded options.

**Properties**
- Zero-coupon bond: MacDur = maturity.
- Lower coupon → higher duration.
- Higher yield → lower duration.
- Longer maturity → higher duration (usually; exceptions for deep-discount long bonds).
- Callable bonds: duration shortens as yields fall (negative convexity region). Putable: duration shortens as yields rise.
- FRN: duration ≈ time to next reset.

**Money duration** = ModDur × full price (in money terms). **PVBP (or DV01)** = price change for a 1 bp change = $\frac{PV_- - PV_+}{2}$ for a 1 bp move.

**Portfolio duration** ≈ weighted average of the bonds' durations (market-value weights), assuming parallel shifts.

## Worked example
Price 100.00; at yield +10 bp price 99.30; at −10 bp price 100.71.
AppModDur = (100.71 − 99.30) / (2 × 0.001 × 100) = **7.05**.
If yields rise 50 bp: %ΔP ≈ −7.05 × 0.005 = **−3.53%**.

## Check yourself
<details><summary>1. MacDur 6.0, YTM 5% annual. ModDur?</summary>

6.0/1.05 = **5.71**.
</details>

<details><summary>2. Which has the higher duration: 10-year zero or 10-year 6% coupon?</summary>

The zero (duration = 10).
</details>

<details><summary>3. Why use effective duration for callable bonds?</summary>

Their cash flows change with rates, so yield-based duration is misleading.
</details>

## Go deeper
- [Investopedia: Duration](https://www.investopedia.com/terms/d/duration.asp)
