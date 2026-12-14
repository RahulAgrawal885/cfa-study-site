# Option Replication Using Put–Call Parity

> **Derivatives · module 9** — put–call parity and building synthetic positions. Master this.

## What you should be able to do
- State put–call parity and use it to price an option.
- Construct synthetic calls, puts, stocks and bonds.
- Describe put–call–forward parity.

## Core ideas
**Fiduciary call** = long call + risk-free bond paying X at T. **Protective put** = long stock + long put. They have identical payoffs at expiry (max(S_T, X)), so:

$$c_0 + \frac{X}{(1+r)^T} = p_0 + S_0$$

Rearranging gives synthetic positions:
- Synthetic call: $c = p + S - PV(X)$
- Synthetic put: $p = c - S + PV(X)$
- Synthetic stock: $S = c - p + PV(X)$
- Synthetic bond: $PV(X) = p + S - c$

Same-sign rule: a long position in one asset = the combination of the others with the signs as shown.

**Put–call–forward parity** — replace the stock with a forward:

$$c_0 + \frac{X}{(1+r)^T} = p_0 + \frac{F_0(T)}{(1+r)^T}$$

**Arbitrage**: if parity fails, buy the cheap side and sell the expensive side.

**Applications**: a firm's equity is like a call on its assets with exercise price = face value of debt; debt is like a risk-free bond minus a put (limited liability).

## Worked example
S = 50, X = 50, r = 5%, T = 1, call = 6.00.
PV(X) = 47.62. p = 6.00 − 50 + 47.62 = **3.62**.

If the market put is 4.50 (too expensive): sell put, buy synthetic put (buy call, short stock, lend PV(X)) → riskless profit 0.88.

## Check yourself
<details><summary>1. Which two positions make up a protective put?</summary>

Long stock + long put.
</details>

<details><summary>2. Write a synthetic long stock.</summary>

Long call + short put + long risk-free bond paying X.
</details>

## Go deeper
- [Investopedia: Put–call parity](https://www.investopedia.com/terms/p/putcallparity.asp)
