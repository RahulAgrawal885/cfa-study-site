# Equity Valuation: Concepts and Basic Tools

> **Equity · module 8** — dividend discount models, free cash flow models and multiples. Gordon growth and multistage models are "master these".

## What you should be able to do
- Compare intrinsic value and market price; describe present value, multiple and asset-based models.
- Calculate value with the **Gordon growth** and **multistage** dividend discount models, and value preferred stock.
- Describe FCFE/FCFF models.
- Calculate and interpret P/E, P/B, P/S, P/CF and EV/EBITDA; use justified multiples.

## Core ideas
If intrinsic value > market price → undervalued (buy); < → overvalued.

**Three model families**
1. *Present value (discounted cash flow) models*: dividends, FCFE, FCFF.
2. *Multiplier (relative valuation) models*: price or enterprise value multiples.
3. *Asset-based models*: value assets minus liabilities (good for resource firms, financial firms, liquidation).

**Dividend discount models**

Preferred stock (perpetual): $V_0 = D/r$.

Gordon (constant) growth:

$$V_0 = \frac{D_1}{r-g} = \frac{D_0(1+g)}{r-g}$$

Requires r > g and stable growth. Sustainable g = b × ROE.

Multistage: PV of each explicit dividend + PV of terminal value $V_n = D_{n+1}/(r-g)$ discounted n periods.

**FCFE model**: value equity by discounting FCFE at r_e. **FCFF model**: discount FCFF at WACC to get firm value, subtract debt to get equity. Useful when the firm pays no dividends.

**Multiples**
- **P/E** — most popular. Justified (leading) P/E from Gordon: $\frac{P_0}{E_1} = \frac{D_1/E_1}{r-g} = \frac{1-b}{r-g}$.
- **P/B** — for financial firms; book values may not reflect intangibles.
- **P/S** — for loss-making firms; ignores costs.
- **P/CF** — harder to manipulate than earnings.
- **EV/EBITDA** — EV = market cap + debt + preferred + minority interest − cash. Capital-structure neutral; good for comparing leveraged firms.

*Method of comparables*: compare a firm's multiple with peers — assumes the peers are fairly priced. *Justified multiples* come from fundamentals.

## Worked example: multistage
D₀ = 1.00. Growth 20% for 2 years, then 5% forever. r = 11%.

D₁ = 1.20, D₂ = 1.44, D₃ = 1.512. V₂ = 1.512/0.06 = 25.20.

V₀ = 1.20/1.11 + (1.44 + 25.20)/1.11² = 1.081 + 21.621 = **22.70**.

## Check yourself
<details><summary>1. Payout 40%, r = 10%, g = 6%. Justified leading P/E?</summary>

0.40 / 0.04 = **10×**.
</details>

<details><summary>2. Which multiple is best for comparing firms with different leverage?</summary>

EV/EBITDA.
</details>

<details><summary>3. Preferred share pays 5 a year, required return 8%. Value?</summary>

**62.50**.
</details>

## Go deeper
- [Investopedia: Gordon growth model](https://www.investopedia.com/terms/g/gordongrowthmodel.asp)
