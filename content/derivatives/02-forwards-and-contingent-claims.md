# Forward Commitment and Contingent Claim Features and Instruments

> **Derivatives · module 2** — forwards, futures, swaps (firm commitments) vs options and credit derivatives (contingent claims). Option payoffs are a master-this item.

## What you should be able to do
- Distinguish forward commitments from contingent claims.
- Describe forwards, futures, swaps, options and credit derivatives.
- Calculate payoffs and profits of long/short forwards and options.

## Core ideas
**Forward commitments** — both parties are **obligated**: forwards, futures, swaps. Payoffs are linear (symmetric).

**Contingent claims** — the payoff depends on an event; the buyer has a **right, not an obligation**: options, credit default swaps. Payoffs are asymmetric.

**Forward**: agree today to buy (long) or sell (short) the underlying at price F₀(T) at time T. Long payoff at T: $S_T - F_0(T)$. Zero value at inception.

**Futures**: standardized, exchange-traded forwards with **daily settlement (mark-to-market)**, initial and maintenance margin, variation margin calls.

**Swaps**: exchange a series of cash flows — e.g. fixed vs floating interest. Equivalent to a series of forwards.

**Options**
- *Call*: right to **buy** at exercise price X. *Put*: right to **sell** at X.
- Buyer (long) pays a premium; seller (writer, short) receives it.
- European (exercise only at expiry) vs American (any time up to expiry).

| Position | Payoff at expiry | Profit |
|---|---|---|
| Long call | $\max(0, S_T - X)$ | payoff − premium |
| Short call | $-\max(0, S_T - X)$ | premium − payoff (unlimited loss) |
| Long put | $\max(0, X - S_T)$ | payoff − premium |
| Short put | $-\max(0, X - S_T)$ | premium − payoff |

Breakeven: call at X + premium; put at X − premium.

**Moneyness** (calls): in-the-money S > X; at-the-money S = X; out-of-the-money S < X (reverse for puts).

**Credit default swap (CDS)**: protection buyer pays a periodic premium; protection seller pays if a **credit event** (default, bankruptcy, restructuring) occurs.

## Worked example
Call with X = 50, premium 3. At expiry S = 58.
Long call payoff = 8, profit = **5**. Short call profit = **−5**. Breakeven = 53.

Put with X = 50, premium 2, S = 45: long put payoff 5, profit **3**.

## Check yourself
<details><summary>1. Which position has unlimited potential loss?</summary>

Short call.
</details>

<details><summary>2. Maximum loss for a put buyer?</summary>

The premium paid.
</details>

## Go deeper
- [Options Industry Council: options basics](https://www.optionseducation.org/optionsoverview)
