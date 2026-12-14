# Time Value of Money in Finance

> **Quantitative Methods · module 2** — the single most reused skill on the exam. Practise it on the calculator until it is automatic.

## What you should be able to do
- Price a fixed-income instrument, a perpetuity and an annuity by discounting cash flows.
- Value equity with constant-growth (Gordon) and multi-stage dividend models.
- Find an implied return or growth rate from a price.
- Use no-arbitrage reasoning: spot rates, forward rates and implied exchange-rate forwards.

## Core ideas
Money today is worth more than money later, because it can earn a return. Everything is one equation:

$$PV = \sum_{t=1}^{N}\frac{CF_t}{(1+r)^t}$$

**Building blocks**

| Cash-flow pattern | Value |
|---|---|
| Single sum | $PV = \dfrac{FV}{(1+r)^N}$ |
| Ordinary annuity (paid at end of each period) | $PV = PMT \times \dfrac{1-(1+r)^{-N}}{r}$ |
| Annuity due (paid at the start) | Ordinary annuity × $(1+r)$ |
| Perpetuity | $PV = \dfrac{PMT}{r}$ |
| Growing perpetuity | $PV = \dfrac{CF_1}{r-g}$, needs $r > g$ |

**Bonds** are an annuity (coupons) plus a single sum (face value). A bond trades at a *premium* when its coupon rate is above the market discount rate, at *par* when equal, and at a *discount* when below.

**Equity** — a share is the PV of its future dividends.
- Constant growth (Gordon): $V_0 = \dfrac{D_1}{r-g}$, and rearranged, $r = \dfrac{D_1}{P_0} + g$ (dividend yield plus growth).
- Multi-stage: discount each high-growth dividend individually, then add the PV of a Gordon "terminal value" at the start of stable growth.

**Implied rates.** If you know the price, solve for the rate (I/Y on the calculator). The implied growth rate in a Gordon model is $g = r - D_1/P_0$.

**No-arbitrage and forwards.** Investing for two years at the 2-year spot rate must equal investing for one year and rolling into the 1-year forward rate:

$$(1+S_2)^2 = (1+S_1)(1+F_{1,1})$$

The same idea gives currency forwards: $F = S \times \dfrac{1+r_{price}}{1+r_{base}}$.

## Worked example
A 5-year bond, face 1,000, pays a 6% annual coupon. The market discount rate is 5%.

Calculator: `N` 5, `I/Y` 5, `PMT` 60, `FV` 1000, `CPT` `PV` → **−1,043.29**. Coupon > yield, so it trades at a premium.

Gordon model: D₀ = 2.00, g = 4%, r = 9%. D₁ = 2.08, so $V_0 = 2.08/0.05 = 41.60$.

## Calculator
- Set P/Y = 1 once (`2nd` `P/Y` 1 `ENTER`).
- Money out is negative, money in is positive. Leaving out the sign gives an error or nonsense.
- `2nd` `CLR TVM` before every new problem.
- Annuity due: `2nd` `BGN` `2nd` `SET` (switch back afterwards).

## Common traps
- Using D₀ instead of D₁ in the Gordon model.
- Discounting the terminal value by N+1 periods instead of N (it is valued *at* time N).
- Forgetting that semiannual bonds need N × 2, rate ÷ 2 and coupon ÷ 2.

## Check yourself
<details><summary>1. What is the PV of 100 a year forever at 8%?</summary>

100 / 0.08 = **1,250**.
</details>

<details><summary>2. A stock trades at 50, next dividend 2.00, required return 10%. Implied growth?</summary>

g = 10% − 2/50 = **6%**.
</details>

<details><summary>3. 1-year spot = 3%, 2-year spot = 4%. What is the 1-year rate one year forward?</summary>

$1.04^2 / 1.03 - 1 = 5.01\%$.
</details>

## Go deeper
- [300Hours BA II Plus guide](https://300hours.com/ba-ii-plus-guide/)
- [Khan Academy: present value](https://www.khanacademy.org/economics-finance-domain/core-finance/interest-tutorial)
