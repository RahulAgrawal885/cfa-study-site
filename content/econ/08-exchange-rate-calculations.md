# Exchange Rate Calculations

> **Economics · module 8** — the calculation-heavy part of Economics: percentage changes, cross rates, forward rates and forward points.

## What you should be able to do
- Calculate the percentage change in a currency against another.
- Calculate cross rates.
- Convert forward points to an outright forward rate and the reverse.
- Calculate a forward rate from spot and interest rates (covered interest rate parity).

## Core ideas
**Quote convention**: A/B = units of A per one unit of B (B is base).

**Percentage change of the base currency** = (new quote / old quote) − 1. To get the price currency's change, invert both quotes first.

**Cross rates** — make the common currency cancel:

$$\frac{\text{USD}}{\text{EUR}} \times \frac{\text{EUR}}{\text{GBP}} = \frac{\text{USD}}{\text{GBP}}$$

Simplest rule: write each as A/B and multiply or divide so that the middle currency cancels. E.g. USD/EUR × EUR/GBP = USD/GBP.

**Forward points**: quoted ×10,000 for most pairs (×100 for JPY quotes).

$$F = S + \frac{\text{points}}{10{,}000}$$

**Covered interest rate parity** (no arbitrage):

$$F_{f/d} = S_{f/d}\times\frac{1+i_f\left(\frac{\text{days}}{360}\right)}{1+i_d\left(\frac{\text{days}}{360}\right)}$$

Write it so the numerator rate belongs to the *price* currency and the denominator rate to the *base* currency. The currency with the **higher interest rate trades at a forward discount**.

## Worked example 1: cross rate
USD/EUR = 1.0800 and JPY/USD = 150.00. JPY/EUR = 150.00 × 1.0800 = **162.00**.

## Worked example 2: forward rate
Spot USD/GBP = 1.2500. 1-year USD rate 5%, GBP rate 4% (annual). F = 1.2500 × 1.05/1.04 = **1.2620**. The GBP (lower rate) trades at a forward premium. Forward points = (1.2620 − 1.2500) × 10,000 = +120.

## Worked example 3: percentage change
USD/EUR rises from 1.05 to 1.10. EUR appreciated by 1.10/1.05 − 1 = **4.76%**. USD depreciated: EUR/USD went from 0.9524 to 0.9091 → −4.55%.

## Common traps
- Applying the percentage change to the wrong currency — the quoted number measures the *base* currency.
- Putting the interest rates in the wrong place in covered parity.
- Forgetting the days/360 adjustment for periods under a year.

## Check yourself
<details><summary>1. CAD/USD = 1.35, USD/EUR = 1.10. CAD/EUR?</summary>

1.35 × 1.10 = **1.485**.
</details>

<details><summary>2. Spot JPY/USD = 150, forward points −250 (JPY quote, ÷100). Outright forward?</summary>

150 − 2.50 = **147.50**.
</details>

## Go deeper
- [Investopedia: Covered interest rate parity](https://www.investopedia.com/terms/c/covered-interest-rate-parity.asp)
