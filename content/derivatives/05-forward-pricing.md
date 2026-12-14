# Pricing and Valuation of Forward Contracts

> **Derivatives · module 5** — price vs value of a forward, and forward rate agreements.

## What you should be able to do
- Distinguish a forward's **price** from its **value**.
- Calculate the value of a forward during its life.
- Explain forward rate agreements (FRAs) and implied forward rates.

## Core ideas
**Price vs value**
- The *forward price* F₀(T) is fixed at inception so that the contract's value is **zero**.
- During its life, the *value* to the long position is:

$$V_t(T) = S_t - PV(\text{benefits}) + PV(\text{costs}) - \frac{F_0(T)}{(1+r)^{T-t}}$$

At expiry: $V_T = S_T - F_0(T)$.

**Forward rate agreement (FRA)**: a forward on an interest rate. The long (buyer) gains if rates **rise** above the FRA rate (it's like locking in a borrowing rate). Settled in cash on the notional, usually discounted to the start of the loan period.

**Implied forward rates** from spot rates:

$$(1+S_B)^B = (1+S_A)^A(1+IFR_{A,B-A})^{B-A}$$

**Forwards on bonds and currencies** follow the same carry logic: a bond's coupons are benefits; a currency's foreign interest rate is a benefit (covered interest parity).

## Worked example
Six months ago you went long a 1-year forward at 104. Now the stock is 108, r = 4%, 6 months remain.

V = 108 − 104/1.04^0.5 = 108 − 101.98 = **6.02** to the long.

## Check yourself
<details><summary>1. What is a forward's value at inception?</summary>

Zero.
</details>

<details><summary>2. A company expects to borrow in 3 months and fears rates will rise. Long or short FRA?</summary>

Long (buy) the FRA.
</details>

## Go deeper
- [Investopedia: Forward rate agreement](https://www.investopedia.com/terms/f/fra.asp)
