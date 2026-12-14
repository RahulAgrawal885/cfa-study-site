# Pricing and Valuation of Interest Rate Swaps and Other Swaps

> **Derivatives · module 7** — swaps as a series of forwards; the swap rate; valuing a swap.

## What you should be able to do
- Describe how a swap is equivalent to a series of forward contracts (or a pair of bonds).
- Determine the swap rate (fixed rate) at inception.
- Explain how a swap's value changes after inception.

## Core ideas
**Plain vanilla interest rate swap**: one party pays fixed, the other pays floating (MRR), on a notional principal; payments are netted.

**Equivalence**
- A swap = a **series of FRAs** — each settlement is like a forward on the floating rate.
- Receive-fixed swap = long fixed-rate bond + short floating-rate note.
- Pay-fixed swap = long FRN + short fixed-rate bond.

**Swap rate at inception** — set so the swap's value is **zero**: the PV of fixed payments = PV of expected floating payments (implied forward rates). Using discount factors $DF_t = 1/(1+S_t)^t$:

$$s_N = \frac{1 - DF_N}{\sum_{t=1}^{N}DF_t}$$

This is the **par rate** for the maturity — the swap curve is a par curve.

**Valuation after inception**: if market swap rates **rise**, the **pay-fixed** side gains (it's locked into paying the old, lower rate). Value to pay-fixed ≈ (current swap rate − original swap rate) × notional × Σ discount factors for remaining periods.

**Other swaps**: currency swaps (exchange principal and interest in two currencies), equity swaps (equity return vs fixed or floating).

## Worked example
Spot rates: S₁ = 3%, S₂ = 4%. DF₁ = 0.97087, DF₂ = 0.92456.
2-year swap rate = (1 − 0.92456)/(0.97087 + 0.92456) = 0.07544/1.89543 = **3.98%**.

## Check yourself
<details><summary>1. Rates rise after you entered a pay-fixed swap. Gain or loss?</summary>

Gain.
</details>

<details><summary>2. What is a swap's value at inception?</summary>

Zero (for both parties).
</details>

## Go deeper
- [Investopedia: Interest rate swap](https://www.investopedia.com/terms/i/interestrateswap.asp)
