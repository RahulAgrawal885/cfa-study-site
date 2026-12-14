# Credit Risk

> **Fixed Income · module 14** — expected loss, ratings, and the drivers of credit spreads.

## What you should be able to do
- Describe the components of credit risk: probability of default, loss given default, expected loss.
- Describe credit ratings and their limitations.
- Describe the "Cs" of credit analysis.
- Explain what drives credit spreads and calculate return impact of spread changes.

## Core ideas
**Expected loss** = probability of default (POD) × loss given default (LGD).
LGD = exposure × (1 − recovery rate).

**Credit spread** ≈ expected loss + compensation for liquidity and uncertainty.

**Ratings**
- Investment grade: AAA to BBB− (S&P/Fitch), Aaa to Baa3 (Moody's). Below = high yield ("junk").
- *Issuer* rating vs *issue* rating — issues can be **notched** up or down from the issuer rating depending on seniority/collateral.
- Limitations: ratings change slowly ("lag the market"), agencies make mistakes, can't capture event risk well, conflicts of interest (issuer pays).

**Traditional credit analysis — the four Cs**
- **Capacity** to repay (cash flows, leverage, coverage).
- **Capital** (asset base, equity cushion).
- **Collateral** (assets securing the debt).
- **Covenants** (protections in the indenture).
Also: *character* (management quality and integrity).

**Credit spread drivers**: the credit cycle, economic conditions, market liquidity and dealer capacity, supply and demand of new issues, financial performance of the issuer.

**Return impact of a spread change**:

$$\%\Delta P \approx -\text{ModDur}\times\Delta\text{Spread} + \frac{1}{2}\text{Convexity}\times(\Delta\text{Spread})^2$$

## Worked example
POD 2%, recovery 40%. Expected loss = 0.02 × 0.60 = **1.2%** of exposure.

A bond with ModDur 5 and spread widening of 50 bp: ΔP ≈ −5 × 0.005 = **−2.5%**.

## Check yourself
<details><summary>1. What does notching reflect?</summary>

Differences in priority of claims/recovery for different issues of the same issuer.
</details>

<details><summary>2. Why can ratings be a poor guide to short-term price moves?</summary>

They change slowly; market spreads react faster.
</details>

## Go deeper
- [S&P Global: understanding ratings](https://www.spglobal.com/ratings/en/about/understanding-credit-ratings)
