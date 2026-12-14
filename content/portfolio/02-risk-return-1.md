# Portfolio Risk and Return: Part I

> **Portfolio Construction · module 2** — risk aversion, utility, the efficient frontier and the capital allocation line.

## What you should be able to do
- Describe historical risk/return of asset classes.
- Explain risk aversion and utility theory; use indifference curves.
- Calculate portfolio variance for two assets and explain diversification.
- Describe the minimum-variance frontier, efficient frontier, the capital allocation line (CAL) and the optimal portfolio.

## Core ideas
**Major return measures** (recap): holding period, arithmetic/geometric mean, money- and time-weighted, annualized, real, leveraged. Historically, higher risk assets (small caps, equities) have earned higher long-run returns than bonds and bills.

**Risk aversion**: given equal expected returns, a risk-averse investor prefers less risk. Risk-seeking prefers more; risk-neutral is indifferent.

**Utility**:

$$U = E(r) - \frac{1}{2}A\sigma^2$$

A = risk aversion coefficient (higher = more averse; A = 0 risk-neutral; A < 0 risk-seeking). Use returns in decimals.

**Indifference curves**: combinations with equal utility; steeper for more risk-averse investors. Higher curves = higher utility.

**Two-asset portfolio**: $\sigma_p^2 = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\rho\sigma_1\sigma_2$. Lower correlation → more diversification.

**Frontiers**
- *Minimum-variance frontier*: lowest risk for each expected return.
- *Global minimum-variance portfolio*: lowest risk overall.
- *Efficient frontier*: the upper part of the frontier — highest return for each risk level.

**Capital allocation line (CAL)**: combining a risk-free asset with a risky portfolio gives a straight line:

$$E(R_p) = R_f + \frac{E(R_i) - R_f}{\sigma_i}\sigma_p$$

The best CAL is tangent to the efficient frontier at the **optimal risky portfolio** (highest Sharpe ratio). Each investor then picks a point on that CAL where it touches their highest indifference curve — the **optimal investor portfolio**. This is the **two-fund separation theorem**: the investment decision (optimal risky portfolio) is separate from the financing decision (how much in risk-free).

## Worked example
Portfolio: E(r) = 10%, σ = 20%. Investor A = 3.
U = 0.10 − 0.5 × 3 × 0.04 = **0.04 (4%)**.

## Check yourself
<details><summary>1. Investor with A = 0. How do they choose?</summary>

Risk-neutral: pick the highest expected return regardless of risk.
</details>

<details><summary>2. Which portfolio do all investors hold as their risky part, under two-fund separation?</summary>

The optimal risky (tangency) portfolio.
</details>

## Go deeper
- [Investopedia: Efficient frontier](https://www.investopedia.com/terms/e/efficientfrontier.asp)
