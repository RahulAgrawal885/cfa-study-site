# Bond Valuation: Prices and Yields

> **Fixed Income · module 6** — price a bond from its yield, accrued interest, matrix pricing. "Price from yield" is a master-this skill.

## What you should be able to do
- Calculate a bond's price given its yield-to-maturity (YTM) and vice versa.
- Describe the relations between price, coupon, maturity and yield.
- Calculate flat price, accrued interest and full (dirty) price.
- Describe matrix pricing.

## Core ideas
**Price = PV of cash flows at the YTM**

$$P = \sum_{t=1}^{N}\frac{PMT}{(1+r)^t}+\frac{FV}{(1+r)^N}$$

**Relationships**
1. Price and yield move **inversely**.
2. Coupon > yield → premium; coupon = yield → par; coupon < yield → discount.
3. **Convexity**: for the same yield change, the price rise when yields fall is larger than the price drop when yields rise.
4. Longer maturity → more price sensitivity (generally).
5. Lower coupon → more price sensitivity.
6. **Constant-yield price trajectory**: premium and discount bonds "pull to par" as they approach maturity.

**Between coupon dates**
- *Full (dirty, invoice) price* = $PV_{full} = PV \times (1+r)^{t/T}$ — what the buyer pays.
- *Accrued interest* = $\frac{t}{T}\times PMT$ (t = days since last coupon, T = days in period).
- *Flat (clean, quoted) price* = full price − accrued interest.

Day counts: actual/actual for government bonds, 30/360 for many corporates.

**Matrix pricing**: price an illiquid or new bond using yields of comparable, liquid bonds (same credit quality, similar maturity) — interpolate a yield, then compute the price.

## Worked example
3-year, 8% annual coupon, YTM 6%: `N` 3, `I/Y` 6, `PMT` 8, `FV` 100, `CPT` `PV` → **105.35**.

Semiannual version: N 6, I/Y 3, PMT 4 → 105.42.

## Check yourself
<details><summary>1. YTM rises from 5% to 6% for a 10-year bond. Price direction?</summary>

Falls.
</details>

<details><summary>2. Which bond is more price-sensitive: 2% coupon or 8% coupon, same maturity and yield?</summary>

The 2% coupon bond.
</details>

<details><summary>3. Quoted price 98.50, accrued interest 1.20. What does the buyer pay?</summary>

99.70 (full price).
</details>

## Go deeper
- [300Hours BA II Plus guide](https://300hours.com/ba-ii-plus-guide/)
