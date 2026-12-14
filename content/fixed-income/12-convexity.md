# Yield-Based Bond Convexity and Portfolio Properties

> **Fixed Income · module 12** — adding convexity to the duration estimate.

## What you should be able to do
- Calculate approximate convexity and use it with duration to estimate price changes.
- Explain positive and negative convexity.
- Calculate portfolio duration and convexity.

## Core ideas
Duration is a straight-line (tangent) estimate; the real price–yield curve is curved. Convexity corrects it:

$$\%\Delta P \approx -\text{ModDur}\times\Delta y + \frac{1}{2}\times\text{Convexity}\times(\Delta y)^2$$

**Approximate convexity**:

$$\text{ApproxCon} = \frac{PV_- + PV_+ - 2PV_0}{(\Delta y)^2\times PV_0}$$

**Positive convexity** (option-free bonds): the convexity term is always positive → prices rise more than duration predicts when yields fall, and fall less when yields rise. Investors value convexity, so more convex bonds trade at lower yields (all else equal).

**Negative convexity**: callable bonds at low yields — price upside is capped near the call price. Putable bonds have more positive convexity.

What raises convexity: longer maturity, lower coupon, lower yield, more dispersed cash flows (a *barbell* is more convex than a *bullet* of the same duration).

**Money convexity** = convexity × full price. **Effective convexity** uses benchmark curve shifts (for bonds with options).

**Portfolio**: duration and convexity ≈ market-value-weighted averages, valid for parallel yield-curve shifts only.

## Worked example
ModDur 7.0, convexity 60. Yields rise 100 bp.

%ΔP ≈ −7.0 × 0.01 + 0.5 × 60 × 0.0001 = −7.0% + 0.3% = **−6.7%**.
Yields fall 100 bp: +7.0% + 0.3% = **+7.3%**.

## Check yourself
<details><summary>1. Does convexity's adjustment depend on the direction of the yield change?</summary>

No — (Δy)² is always positive, so the adjustment has the same sign either way.
</details>

<details><summary>2. Which has more convexity: barbell or bullet with equal duration?</summary>

Barbell.
</details>

## Go deeper
- [Investopedia: Convexity](https://www.investopedia.com/terms/c/convexity.asp)
