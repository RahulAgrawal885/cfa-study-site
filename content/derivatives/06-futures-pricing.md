# Pricing and Valuation of Futures Contracts

> **Derivatives · module 6** — mark-to-market, and when futures and forward prices differ.

## What you should be able to do
- Compare futures and forward pricing and valuation.
- Explain how daily settlement affects value.
- Explain why futures and forward prices can differ.

## Core ideas
**Daily settlement**: at the end of each day gains/losses are settled into the margin account and the contract is re-struck at the new settlement price. So a futures contract's **value resets to zero** each day; between settlements its value = change in futures price since last settlement.

**Futures price** ≈ forward price (same cost-of-carry logic).

**When do they differ?** Because of mark-to-market, futures gains are received (and losses paid) daily and can be reinvested/financed:
- If interest rates are **positively correlated** with the underlying's price → **futures price > forward price** (gains are reinvested at high rates).
- Negative correlation → futures < forward.
- If rates are constant or uncorrelated → equal.

For short-dated contracts, the difference is small and usually ignored.

**Interest rate futures** (e.g. SOFR/Eurodollar style): quoted as 100 − rate. A long position gains when rates **fall** (opposite to a long FRA). Basis point value = notional × 0.0001 × period.

**Margin mechanics**: initial margin posted; if balance falls below *maintenance margin*, a **variation margin** call restores it to the *initial* margin.

## Worked example
Long 1 futures contract on 100 units, futures price 50, initial margin 400, maintenance 300. Next day price 48: loss 200 → balance 200 < 300 → variation margin of **200** to restore 400.

## Check yourself
<details><summary>1. An interest-rate futures quote moves from 95.50 to 95.80. What happened to the implied rate?</summary>

Fell from 4.50% to 4.20%; long futures gains.
</details>

<details><summary>2. Underlying prices tend to rise when rates rise. Futures vs forward price?</summary>

Futures price higher.
</details>

## Go deeper
- [CME: Understanding futures margin](https://www.cmegroup.com/education/courses/introduction-to-futures/margin-know-what-is-needed.html)
