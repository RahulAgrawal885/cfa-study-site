# Valuing a Derivative Using a One-Period Binomial Model

> **Derivatives · module 10** — risk-neutral probabilities and the hedge ratio. Master this.

## What you should be able to do
- Value a European option with a one-period binomial model using risk-neutral probabilities.
- Explain the hedge ratio and replicating portfolio.

## Core ideas
The underlying moves up by factor u or down by factor d over one period.

$$S^+ = uS_0, \quad S^- = dS_0$$

Option payoffs at expiry: $c^+ = \max(0, S^+ - X)$, $c^- = \max(0, S^- - X)$.

**Risk-neutral probability** of an up move:

$$\pi = \frac{(1+r) - d}{u - d}$$

**Option value** = expected payoff under π, discounted at the risk-free rate:

$$c_0 = \frac{\pi c^+ + (1-\pi)c^-}{1+r}$$

Note: the actual probability of an up move does **not** matter.

**Hedge ratio** (number of shares per option to make a riskless portfolio):

$$h = \frac{c^+ - c^-}{S^+ - S^-}$$

A portfolio of h shares and short one call is riskless, so it earns r — which gives the same option price. For puts the hedge ratio is negative.

## Worked example
S₀ = 100, u = 1.20, d = 0.85, r = 5%, X = 100.

S⁺ = 120, S⁻ = 85. c⁺ = 20, c⁻ = 0.
π = (1.05 − 0.85)/(1.20 − 0.85) = 0.20/0.35 = 0.5714.
c₀ = 0.5714 × 20 / 1.05 = **10.88**.
Hedge ratio h = 20/35 = 0.571 shares per call.

Put with X = 100: p⁺ = 0, p⁻ = 15. p₀ = 0.4286 × 15 / 1.05 = **6.12**. Check with parity: 10.88 + 95.24 − 100 = 6.12 ✓.

## Check yourself
<details><summary>1. u = 1.1, d = 0.9, r = 2%. Risk-neutral probability of up?</summary>

(1.02 − 0.9)/0.2 = **0.60**.
</details>

<details><summary>2. Why don't actual probabilities matter?</summary>

The option can be replicated with the underlying and borrowing, so its price is set by no-arbitrage.
</details>

## Go deeper
- [Investopedia: Binomial option pricing model](https://www.investopedia.com/terms/b/binomialoptionpricing.asp)
