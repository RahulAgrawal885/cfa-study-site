# Pricing and Valuation of Options

> **Derivatives · module 8** — intrinsic and time value, factors that drive option value, and bounds.

## What you should be able to do
- Explain intrinsic value, time value and moneyness.
- Explain how each factor (S, X, T, r, σ, income, carrying costs) affects call and put values.
- Describe lower and upper bounds for European options.

## Core ideas
**Option value = intrinsic value + time value**
- Call intrinsic value = max(0, S − X); put = max(0, X − S).
- Time value ≥ 0 before expiry; it decays to zero at expiry (*theta*).

**Factors**

| Increase in… | Call value | Put value |
|---|---|---|
| Underlying price S | ↑ | ↓ |
| Exercise price X | ↓ | ↑ |
| Time to expiry T | ↑ | ↑ (usually; deep ITM European puts can fall) |
| Risk-free rate r | ↑ | ↓ |
| Volatility σ | ↑ | ↑ |
| Income on underlying (dividends) | ↓ | ↑ |
| Carrying cost | ↑ | ↓ |

Volatility increases both: options gain from big moves but losses are capped.

**Bounds for European options**

| | Lower bound | Upper bound |
|---|---|---|
| Call | $\max\left(0, S_0 - \frac{X}{(1+r)^T}\right)$ | $S_0$ |
| Put | $\max\left(0, \frac{X}{(1+r)^T} - S_0\right)$ | $\frac{X}{(1+r)^T}$ |

**American vs European**: an American option is worth at least as much as a European one. An American call on a non-dividend-paying stock should never be exercised early, so it equals the European call. American puts can be worth exercising early.

## Check yourself
<details><summary>1. Volatility rises. What happens to put value?</summary>

Rises.
</details>

<details><summary>2. S = 55, X = 50, r = 5%, T = 1. Lower bound of a European call?</summary>

55 − 50/1.05 = **7.38**.
</details>

## Go deeper
- [Investopedia: Option greeks](https://www.investopedia.com/trading/getting-to-know-the-greeks/)
