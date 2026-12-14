# Yield and Yield Spread Measures for Fixed-Rate Bonds

> **Fixed Income · module 7** — periodicity, street vs true yield, current yield, yield-to-call/worst, and spreads.

## What you should be able to do
- Convert yields between compounding frequencies.
- Calculate current yield, YTM, yield-to-call and yield-to-worst.
- Calculate and interpret G-spread, I-spread and Z-spread, and option-adjusted spread.

## Core ideas
**Periodicity conversion** — equate effective rates:

$$\left(1+\frac{APR_m}{m}\right)^m = \left(1+\frac{APR_n}{n}\right)^n$$

A yield with more frequent compounding is *lower* for the same effective return.

**Street convention** yield assumes payments on scheduled dates (ignoring weekends); **true yield** uses actual dates (slightly lower). *Government equivalent yield* restates a 30/360 yield as actual/actual.

**Current yield** = annual coupon / flat price. Ignores capital gains — crude.

**Yield-to-call**: compute YTM using call date and call price instead of maturity and par. **Yield-to-worst** = lowest of YTM and all yields-to-call. Investors use it for callable bonds.

**Option-adjusted yield**: yield of a callable bond after removing the value of the call option.

**Spreads** (extra yield over a benchmark)
- **G-spread**: over the interpolated government bond yield.
- **I-spread**: over the swap rate of the same maturity.
- **Z-spread (zero-volatility spread)**: constant spread added to **every spot rate** on the government spot curve that makes PV = price. More accurate than G-spread when the curve isn't flat.
- **Option-adjusted spread (OAS)** = Z-spread − option cost. For callable bonds OAS < Z-spread.

Spreads compensate for credit risk, liquidity risk and tax differences.

## Worked example
A bond yields 6% with semiannual compounding. Equivalent annual-pay yield = $(1.03)^2 - 1 = 6.09\%$.

Callable bond: YTM 5.8%, yield-to-first-call 5.2%, yield-to-second-call 5.5% → yield-to-worst **5.2%**.

## Check yourself
<details><summary>1. A callable bond's Z-spread is 180 bp, option cost 40 bp. OAS?</summary>

**140 bp**.
</details>

<details><summary>2. Which spread uses the whole spot curve rather than a single yield?</summary>

Z-spread.
</details>

## Go deeper
- [Investopedia: Z-spread](https://www.investopedia.com/terms/z/zspread.asp)
