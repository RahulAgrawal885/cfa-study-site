# Curve-Based and Empirical Fixed-Income Risk Measures

> **Fixed Income · module 13** — effective duration/convexity, key rate duration, and empirical duration.

## What you should be able to do
- Explain why yield-based measures fail for bonds with options and how effective duration fixes that.
- Describe key rate duration and non-parallel curve shifts.
- Compare analytical and empirical duration.

## Core ideas
**Effective duration and convexity**

$$\text{EffDur} = \frac{PV_- - PV_+}{2\times\Delta\text{Curve}\times PV_0} \qquad \text{EffCon} = \frac{PV_- + PV_+ - 2PV_0}{(\Delta\text{Curve})^2\times PV_0}$$

The prices come from a model (e.g. a binomial tree) after shifting the benchmark **curve**, so they capture changes in expected cash flows (calls, prepayments). Needed for callable/putable bonds and MBS, which have no well-defined YTM-based duration.

- Callable bond: effective convexity can be **negative** at low yields.
- Putable bond: effective convexity is always positive.

**Key rate (partial) duration** — sensitivity to a change in **one** maturity point on the curve, holding others constant. The sum of key rate durations = effective duration. Used to measure exposure to **twists** (non-parallel shifts: steepening, flattening, butterfly).

**Empirical duration** — estimated by regressing bond price changes on benchmark yield changes. It captures the fact that government yields and credit spreads often move in **opposite** directions (flight to quality): for high-yield bonds, empirical duration is often *lower* than analytical duration. For government bonds the two are similar.

## Check yourself
<details><summary>1. A portfolio has key rate durations 0.5 (2y), 2.0 (5y), 3.5 (10y). Effective duration?</summary>

**6.0**.
</details>

<details><summary>2. Why is empirical duration of high-yield bonds often below analytical duration?</summary>

When benchmark yields fall in a downturn, credit spreads widen, partly offsetting the price gain.
</details>

## Go deeper
- [Investopedia: Key rate duration](https://www.investopedia.com/terms/k/keyrateduration.asp)
