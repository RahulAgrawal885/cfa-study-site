# Parametric and Non-Parametric Tests of Independence

> **Quantitative Methods · module 9** — testing whether a correlation is real and whether two categorical variables are related.

## What you should be able to do
- Explain parametric vs non-parametric tests and when to use the latter.
- Test whether a population correlation is zero.
- Use the Spearman rank correlation.
- Run a chi-square test of independence on a contingency table.

## Core ideas
**Parametric tests** assume a distribution (usually normal) and test a parameter (mean, variance). **Non-parametric tests** make few assumptions. Use them when data are ranks or categories, when the distribution is clearly not normal (outliers), or when the question is not about a parameter.

**Testing a correlation** (H₀: ρ = 0):

$$t = \frac{r\sqrt{n-2}}{\sqrt{1-r^2}}, \quad df = n-2$$

**Spearman rank correlation** — rank both variables, then:

$$r_s = 1 - \frac{6\sum d_i^2}{n(n^2-1)}$$

where $d_i$ is the difference in ranks. Robust to outliers. For n > 30 test it with the same t formula.

**Chi-square test of independence** on a contingency table (e.g. fund style vs size):

$$\chi^2 = \sum \frac{(O_{ij}-E_{ij})^2}{E_{ij}}, \qquad E_{ij} = \frac{\text{row total}_i \times \text{column total}_j}{\text{grand total}}$$

Degrees of freedom = (rows − 1)(columns − 1). A large χ² → reject independence.

## Worked example
r = 0.40, n = 27. t = 0.40 × 5 / √0.84 = 2.0 / 0.9165 = **2.18**. Critical t (two-tailed, 5%, 25 df) ≈ 2.06 → reject ρ = 0: the correlation is significant.

## Check yourself
<details><summary>1. A 3 × 4 contingency table. Degrees of freedom?</summary>

(3 − 1)(4 − 1) = **6**.
</details>

<details><summary>2. Your data have extreme outliers. Pearson or Spearman?</summary>

Spearman (rank-based, non-parametric).
</details>

## Go deeper
- [Investopedia: Chi-square statistic](https://www.investopedia.com/terms/c/chi-square-statistic.asp)
