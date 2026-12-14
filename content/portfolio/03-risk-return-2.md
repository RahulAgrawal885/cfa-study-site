# Portfolio Risk and Return: Part II (CAPM)

> **Portfolio Construction · module 3** — CML vs SML, beta, CAPM and performance ratios. Master these.

## What you should be able to do
- Describe the capital market line (CML) and the market portfolio.
- Explain systematic vs nonsystematic risk.
- Calculate beta and use the CAPM and security market line (SML).
- Calculate and interpret Sharpe, Treynor, M² and Jensen's alpha.

## Core ideas
**Capital market line (CML)**: the CAL when the risky portfolio is the **market portfolio** (under homogeneous expectations):

$$E(R_p) = R_f + \frac{E(R_m) - R_f}{\sigma_m}\sigma_p$$

Portfolios on the CML are efficient. Left of the market: *lending*; right: *borrowing* (leveraged).

**Systematic vs nonsystematic risk**
- Total risk = systematic (market, can't be diversified away) + nonsystematic (firm-specific, diversifiable).
- Investors are rewarded only for **systematic** risk.

**Beta**:

$$\beta_i = \frac{\text{Cov}(R_i,R_m)}{\sigma_m^2} = \rho_{i,m}\frac{\sigma_i}{\sigma_m}$$

**CAPM / SML**:

$$E(R_i) = R_f + \beta_i[E(R_m) - R_f]$$

| | CML | SML |
|---|---|---|
| X-axis | Total risk σ | Beta |
| Applies to | Efficient portfolios only | Any security or portfolio |

A stock plotting **above** the SML is undervalued (expected return > required); below is overvalued.

**CAPM assumptions**: risk-averse, utility-maximizing investors; frictionless markets; one-period horizon; homogeneous expectations; infinitely divisible assets; price-takers.

**Performance measures**

| Measure | Formula | Uses |
|---|---|---|
| Sharpe | $(R_p - R_f)/\sigma_p$ | Total risk; not diversified portfolios |
| Treynor | $(R_p - R_f)/\beta_p$ | Systematic risk; well-diversified portfolios |
| M² | $(R_p - R_f)\frac{\sigma_m}{\sigma_p} - (R_m - R_f)$ | Same ranking as Sharpe, in % return vs market |
| Jensen's alpha | $R_p - [R_f + \beta_p(R_m - R_f)]$ | Return above CAPM required return |

## Worked example
Rf = 3%, E(Rm) = 9%, β = 1.2 → required return = 3 + 1.2 × 6 = **10.2%**. If the analyst forecasts 12% → alpha +1.8%, undervalued.

Portfolio: Rp = 11%, σp = 18%, βp = 1.1; market σ = 15%.
Sharpe = 8/18 = 0.44. Treynor = 8/1.1 = 7.27. M² = 8 × 15/18 − 6 = **0.67%**. Jensen's α = 11 − (3 + 6.6) = **1.4%**.

## Check yourself
<details><summary>1. ρ(i,m) = 0.6, σi = 30%, σm = 20%. Beta?</summary>

0.6 × 30/20 = **0.9**.
</details>

<details><summary>2. A stock plots below the SML. Over- or undervalued?</summary>

Overvalued.
</details>

<details><summary>3. Why is the Treynor ratio inappropriate for an undiversified portfolio?</summary>

It ignores nonsystematic risk, which such a portfolio still carries.
</details>

## Go deeper
- [Investopedia: CAPM](https://www.investopedia.com/terms/c/capm.asp)
