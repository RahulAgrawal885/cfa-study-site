# Yield and Yield Spread Measures for Floating-Rate Instruments

> **Fixed Income · module 8** — quoted vs required margin, discount margin, and money-market yields.

## What you should be able to do
- Explain quoted margin vs required (discount) margin and how they affect FRN prices.
- Calculate money-market yields: discount rate, add-on rate, bond equivalent yield.

## Core ideas
**Floating-rate notes**: coupon = MRR + **quoted margin** (set at issue). The **required margin (discount margin)** is the spread the market demands today.

- Required margin = quoted margin → FRN priced at **par** on reset dates.
- Required > quoted (credit worsened) → **discount**.
- Required < quoted (credit improved) → **premium**.

Because the coupon resets, FRNs have very little interest-rate risk; their price risk comes from changes in credit spreads.

**Money-market instruments** use simple interest and different quote conventions.

*Discount rate basis* (T-bills, commercial paper, bankers' acceptances):

$$PV = FV\times\left(1-\frac{\text{Days}}{\text{Year}}\times DR\right)$$

*Add-on rate basis* (CDs, repos, bank deposits):

$$PV = \frac{FV}{1+\frac{\text{Days}}{\text{Year}}\times AOR}$$

A discount rate **understates** the investor's return (it is computed on face value, not the price invested). To compare, convert to a **bond equivalent yield** — an add-on rate on a 365-day year.

## Worked example
90-day T-bill, face 100, discount rate 4%, 360-day year: PV = 100 × (1 − 0.25 × 0.04) = **99.00**.

Add-on yield (365 days): (100/99 − 1) × 365/90 = **4.10%**.

## Check yourself
<details><summary>1. An FRN's issuer is downgraded. Where does the price go relative to par?</summary>

Below par (required margin > quoted margin).
</details>

<details><summary>2. Why is a discount rate lower than the true return?</summary>

It divides interest by face value instead of the amount invested, and usually uses a 360-day year.
</details>

## Go deeper
- [Investopedia: Discount margin](https://www.investopedia.com/terms/d/discountmargin.asp)
