# Interest Rate Risk and Return

> **Fixed Income · module 10** — where a bond's return comes from, and the trade-off between reinvestment and price risk.

## What you should be able to do
- Identify the sources of return on a fixed-rate bond.
- Calculate annualized holding period returns with reinvestment.
- Explain how the investment horizon relates to Macaulay duration and interest rate risk.

## Core ideas
**Sources of return**
1. Coupon and principal payments.
2. Reinvestment income on coupons.
3. Capital gain or loss if sold before maturity.

If the bond is held to maturity and coupons are reinvested at the YTM, the realized return = YTM.

**Two opposing risks when yields change**
- **Market price risk**: yields up → price down. Matters for short horizons.
- **Coupon reinvestment risk**: yields up → reinvestment income up. Matters for long horizons.

When the **investment horizon = Macaulay duration**, the two offset (for a one-time parallel shift), and the investor is "immunized".

**Duration gap** = Macaulay duration − investment horizon.
- Positive gap (horizon shorter than duration): exposed to **rising** rates (price risk dominates).
- Negative gap (horizon longer): exposed to **falling** rates (reinvestment risk dominates).

**Annualized horizon return**: compute the sum of coupons reinvested to the horizon + sale price, then $\left(\frac{\text{total}}{\text{price paid}}\right)^{1/H}-1$.

**Credit and liquidity** also affect returns; bid–ask spreads reduce the realized return of a seller.

## Worked example
Buy a 3-year 5% annual bond at par. Yields jump immediately to 6% and stay there. Hold to maturity.

Coupons reinvested: 5 × 1.06² + 5 × 1.06 + 5 = 15.918. Total = 115.918. Return = (115.918/100)^(1/3) − 1 = **5.05%** (> 5% YTM: reinvestment gain).

## Check yourself
<details><summary>1. Macaulay duration 7, horizon 3. Which rate move hurts?</summary>

Rising rates (positive duration gap → price risk dominates).
</details>

<details><summary>2. When does realized return equal the YTM?</summary>

Held to maturity, no default, coupons reinvested at the YTM.
</details>

## Go deeper
- [Investopedia: Reinvestment risk](https://www.investopedia.com/terms/r/reinvestmentrisk.asp)
