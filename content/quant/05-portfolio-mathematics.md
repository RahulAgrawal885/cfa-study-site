# Portfolio Mathematics

> **Quantitative Methods · module 5** — the maths behind diversification, reused in Portfolio Construction.

## What you should be able to do
- Calculate a portfolio's expected return and variance from weights, variances and covariances (or correlations).
- Calculate covariance from a joint probability table.
- Use **safety-first** ratio and shortfall risk to pick a portfolio.

## Core ideas
**Expected return** is just the weighted average:

$$E(R_p) = \sum w_i E(R_i)$$

**Variance is not a weighted average** — it depends on how assets co-move. For two assets:

$$\sigma_p^2 = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\,\text{Cov}_{12}, \qquad \text{Cov}_{12}=\rho_{12}\sigma_1\sigma_2$$

With $\rho < 1$, the portfolio SD is *less* than the weighted average SD. That reduction is diversification. With $\rho = 1$, there is none; with $\rho = -1$, risk can be eliminated.

For n assets, use a covariance matrix: $\sigma_p^2 = \sum_i\sum_j w_i w_j \text{Cov}_{ij}$.

**Covariance from a joint probability table**: $\text{Cov}(R_A,R_B)=\sum P(R_{A,i},R_{B,j})\,[R_{A,i}-E(R_A)][R_{B,j}-E(R_B)]$.

**Safety-first (Roy's) ratio.** Choose the portfolio that minimizes the chance of falling below a threshold return $R_L$:

$$SFRatio = \frac{E(R_p) - R_L}{\sigma_p}$$

Pick the **highest** SFRatio. If returns are normal, P(return < $R_L$) = $N(-SFRatio)$.

## Worked example
60% in A (E = 10%, σ = 20%), 40% in B (E = 6%, σ = 10%), ρ = 0.3.

E(Rp) = 0.6 × 10 + 0.4 × 6 = 8.4%.

σp² = 0.36 × 400 + 0.16 × 100 + 2 × 0.6 × 0.4 × 0.3 × 20 × 10 = 144 + 16 + 28.8 = 188.8 → σp = 13.74% (vs weighted average 16%).

SFRatio with R_L = 2%: (8.4 − 2)/13.74 = 0.466 → shortfall probability ≈ N(−0.47) ≈ 32%.

## Common traps
- Forgetting the "2" in the covariance term.
- Mixing percent and decimal units inside the variance formula — stay in one.
- Choosing the *lowest* safety-first ratio.

## Check yourself
<details><summary>1. Two assets, ρ = −1, σ₁ = 10%, σ₂ = 20%. What weights give zero risk?</summary>

w₁ = σ₂/(σ₁+σ₂) = 20/30 = **2/3**, w₂ = 1/3.
</details>

<details><summary>2. Portfolio X: E = 9%, σ = 12%. Y: E = 7%, σ = 6%. Threshold 3%. Which has lower shortfall risk?</summary>

SF X = 0.5, SF Y = 0.67 → **Y**.
</details>

## Go deeper
- [Investopedia: Roy's safety-first criterion](https://www.investopedia.com/terms/r/roys-safety-first-ratio.asp)
