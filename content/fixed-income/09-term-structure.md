# The Term Structure of Interest Rates: Spot, Par, and Forward Curves

> **Fixed Income · module 9** — the three ways to describe the yield curve and how they relate.

## What you should be able to do
- Define spot rates, par rates and forward rates and the curves they form.
- Price a bond with spot rates.
- Calculate forward rates from spot rates and vice versa.
- Explain how yield curve shapes relate (spot vs par vs forward).

## Core ideas
**Spot rate** $S_t$: yield on a zero-coupon bond maturing at t. Pricing with spot rates discounts each cash flow at its own rate:

$$P = \frac{PMT}{(1+S_1)}+\frac{PMT}{(1+S_2)^2}+\dots+\frac{PMT+FV}{(1+S_N)^N}$$

This is the **no-arbitrage** price.

**Par rate**: the coupon rate that would make a bond priced at par given the spot curve. Par curve is used to set coupons on new issues.

**Forward rate** $F_{A,B-A}$ (e.g. "2y1y" = 1-year rate starting in 2 years):

$$(1+S_B)^B = (1+S_A)^A(1+F_{A,B-A})^{B-A}$$

A spot rate is the geometric average of the 1-period forward rates up to that maturity.

**Shapes**
- Upward-sloping spot curve → forward curve **above** spot curve, par curve slightly **below** spot curve.
- Downward-sloping → the reverse.
- Flat → all three coincide.

**Yield curve theories** (brief): expectations (forward rates = expected future spot rates), liquidity preference (term premium), segmented markets, preferred habitat.

## Worked example
S₁ = 2%, S₂ = 3%, S₃ = 3.5%.

1y1y forward: $1.03^2/1.02 - 1 = 4.01\%$.
2y1y forward: $1.035^3/1.03^2 - 1 = 4.51\%$.

Price of a 3-year 4% annual coupon bond: 4/1.02 + 4/1.03² + 104/1.035³ = 3.922 + 3.770 + 93.802 = **101.49**.

## Check yourself
<details><summary>1. The spot curve slopes up. Where is the forward curve?</summary>

Above the spot curve.
</details>

<details><summary>2. Why price a bond with spot rates rather than one YTM?</summary>

Each cash flow has a different maturity; spot rates give the no-arbitrage price.
</details>

## Go deeper
- [US Treasury: daily yield curve rates](https://home.treasury.gov/resource-center/data-chart-center/interest-rates)
