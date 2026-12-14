# Rates and Returns

> **Quantitative Methods · module 1** — every later topic quotes returns, so get the vocabulary exact now.

## What you should be able to do
- Break an interest rate into the real risk-free rate plus premiums for inflation, default, liquidity and maturity.
- Calculate holding period, arithmetic, geometric, harmonic and trimmed/winsorized means of returns.
- Tell money-weighted from time-weighted return, and say which one judges a manager.
- Convert between periodic, annualized and continuously compounded returns.
- Compute gross vs net, pre-tax vs after-tax, nominal vs real and leveraged returns.

## Core ideas
**An interest rate is a price for waiting plus a price for risk.**

$$r \approx r_{real} + \pi_{expected} + \text{default} + \text{liquidity} + \text{maturity premium}$$

The first two together are the *nominal risk-free rate* (roughly a T-bill yield).

**Holding period return (HPR)** is the return over the whole time you held the asset:

$$HPR = \frac{P_1 - P_0 + D_1}{P_0}$$

**Averaging returns over several periods**

| Mean | Use it when | Note |
|---|---|---|
| Arithmetic | Best guess of *next single period's* return | Always ≥ geometric |
| Geometric | The compound growth rate actually earned | $\left[\prod(1+R_t)\right]^{1/T}-1$ |
| Harmonic | Average *cost per share* when you invest a fixed amount each period (cost averaging) | ≤ geometric |
| Trimmed / winsorized | Data have outliers | Trim drops extremes; winsorize replaces them with the cutoff values |

Order for any non-constant series: **arithmetic ≥ geometric ≥ harmonic**.

**Money-weighted vs time-weighted**
- *Money-weighted return (MWR)* is the IRR of the investor's cash flows. It is hurt or helped by the *timing* of deposits and withdrawals.
- *Time-weighted return (TWR)* chains the sub-period returns between cash flows and takes the geometric mean. It strips out timing, so it is the right measure of a **manager** who does not control client flows. GIPS requires TWR.

**Annualizing**: $r_{annual} = (1+r_{period})^{c} - 1$ where $c$ is periods per year (e.g. weekly → 52).

**Continuous compounding**: $r_{cc} = \ln(1+HPR)$. Continuously compounded returns *add* across time, which is why they are used in models.

**Other return types**
- Net return = gross return − fees. After-tax return removes taxes.
- Real return: $(1+r_{nominal}) = (1+r_{real})(1+\pi)$.
- Leveraged return: $R_L = R_p + \frac{V_B}{V_E}(R_p - r_D)$ — leverage magnifies both gains and losses.

## Worked example: MWR vs TWR
You buy 1 share at 100 at t = 0. At t = 1 the price is 120 and you buy one more share. At t = 2 the price is 110 and you sell both. No dividends.

*TWR*: period 1 = 120/100 − 1 = 20%; period 2 = 110/120 − 1 = −8.33%. TWR = $\sqrt{1.20 \times 0.9167} - 1 = 4.88\%$ a year.

*MWR*: cash flows −100, −120, +220. Solve $-100 - \frac{120}{1+r} + \frac{220}{(1+r)^2} = 0$. On the calculator: CF0 = −100, C01 = −120, C02 = 220, `IRR` `CPT` → **0.0%**. You added money just before the price fell, so MWR < TWR.

The lesson: bad timing of your own flows drags MWR below TWR.

## Calculator
- IRR / MWR: `CF` → CF0, C01, F01 … → `IRR` `CPT`. Clear with `2nd` `CLR WORK`.
- Geometric mean: multiply the (1+R) terms, then `y^x` with 1/T, subtract 1.

## Common traps
- Using the arithmetic mean for "what did I actually earn over 5 years" — use geometric.
- Forgetting that annualizing a short return compounds it (don't just multiply).
- Mixing up which return a manager should be judged on (TWR).

## Check yourself
<details><summary>1. Returns are +50% then −50%. What are the arithmetic and geometric means?</summary>

Arithmetic = 0%. Geometric = $\sqrt{1.5 \times 0.5} - 1 = -13.4\%$. You actually lost money: 100 → 150 → 75.
</details>

<details><summary>2. A 3-month T-bill returns 1.2%. What is its annualized return?</summary>

$(1.012)^4 - 1 = 4.89\%$.
</details>

<details><summary>3. Which measure is unaffected by when a client adds money?</summary>

The time-weighted return.
</details>

## Go deeper
- [CFA Institute Learning Ecosystem](https://www.cfainstitute.org/programs/cfa-program/learning-ecosystem) — official reading and end-of-module questions.
- [Investopedia: Time-weighted vs money-weighted return](https://www.investopedia.com/terms/t/time-weightedror.asp)
