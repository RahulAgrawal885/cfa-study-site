# Arbitrage, Replication, and the Cost of Carry in Pricing Derivatives

> **Derivatives · module 4** — the core idea behind every derivative price.

## What you should be able to do
- Explain arbitrage and the law of one price.
- Explain replication and risk neutrality.
- Calculate a forward price with costs and benefits of carry.

## Core ideas
**Arbitrage**: a riskless profit with no net investment. Markets eliminate it quickly, so two portfolios with identical future payoffs must have the **same price today** (law of one price).

**Replication**: a forward on an asset can be replicated by buying the asset with borrowed money:

$$\text{Long asset} + \text{Short forward} = \text{Risk-free bond}$$

So the forward price must be the asset price grown at the risk-free rate.

**Risk neutrality**: because the derivative can be hedged perfectly, its price doesn't depend on investors' risk preferences — we can price it by discounting expected payoffs at the risk-free rate.

**Cost of carry model** (discrete compounding):

$$F_0(T) = S_0(1+r)^T$$

With **costs** (storage, insurance) and **benefits** (dividends, coupons, convenience yield):

$$F_0(T) = (S_0 - PV(\text{benefits}) + PV(\text{costs}))\,(1+r)^T$$

Continuous version: $F_0(T) = S_0 e^{(r + c - i)T}$.

**If F is too high**: sell forward, borrow and buy the asset (cash-and-carry). **If F is too low**: buy forward, short the asset and lend (reverse cash-and-carry).

## Worked example
Stock 100, risk-free 4%, 1-year forward, no dividends: F = 104.

With a dividend of 2 in 6 months (PV = 2/1.04^0.5 = 1.961): F = (100 − 1.961) × 1.04 = **101.96**.

If the market forward is 106: sell the forward, borrow 100, buy the stock → at T deliver for 106, repay 104 → profit 2.

## Check yourself
<details><summary>1. How do storage costs affect a commodity's forward price?</summary>

They raise it.
</details>

<details><summary>2. Why can derivatives be priced as if investors are risk-neutral?</summary>

They can be replicated/hedged with the underlying and risk-free asset, so risk preferences don't enter the no-arbitrage price.
</details>

## Go deeper
- [Investopedia: Cost of carry](https://www.investopedia.com/terms/c/costofcarry.asp)
