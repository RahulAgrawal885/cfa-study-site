# Hypothesis Testing

> **Quantitative Methods · module 8** — the six-step process, test statistics, errors and p-values.

## What you should be able to do
- Write null and alternative hypotheses (one- and two-tailed).
- Run the steps of a test and read the decision.
- Explain Type I and Type II errors, significance level, power and p-values.
- Pick the right test: t-test for a mean, difference in means, paired comparisons, chi-square for a variance, F for two variances.

## Core ideas
**The six steps**
1. State the hypotheses. H₀ contains the equality ("=", "≤", "≥"); Hₐ is what you hope to show.
2. Identify the test statistic and its distribution.
3. Specify the significance level α.
4. State the decision rule (critical values).
5. Collect data and calculate the statistic.
6. Make the statistical decision and an economic/investment decision.

**Test statistic** (general form):

$$\text{test statistic} = \frac{\text{sample statistic} - \text{hypothesized value}}{\text{standard error}}$$

For a mean: $t = \dfrac{\bar X - \mu_0}{s/\sqrt n}$ with n − 1 degrees of freedom.

**Errors**

| | H₀ true | H₀ false |
|---|---|---|
| Reject H₀ | Type I error (prob = α) | Correct (prob = power = 1 − β) |
| Fail to reject | Correct | Type II error (prob = β) |

Lowering α reduces Type I errors but raises Type II errors, unless you increase the sample size.

**p-value** = smallest α at which you would reject H₀. Rule: **reject if p-value < α**.

**Which test?**

| Question | Test |
|---|---|
| One mean | t (z if σ known, large n) |
| Two independent means | t-test (pooled variance if variances assumed equal) |
| Two dependent samples (same firms, before/after) | Paired comparisons t-test on differences |
| One variance | Chi-square, df = n − 1: $\chi^2 = (n-1)s^2/\sigma_0^2$ |
| Two variances | F = $s_1^2/s_2^2$ (larger on top) |

**Multiple testing.** Run many tests and some will "pass" by chance. Adjust (e.g. the Benjamini–Hochberg false-discovery-rate method) before believing them.

## Worked example
A manager claims mean monthly alpha > 0. n = 25, x̄ = 0.6%, s = 1.5%. H₀: μ ≤ 0; Hₐ: μ > 0. t = 0.6/(1.5/5) = **2.0**. One-tailed critical t at 5%, 24 df ≈ 1.711. 2.0 > 1.711 → **reject H₀**: evidence of positive alpha.

## Check yourself
<details><summary>1. p-value 0.03, α = 0.05. Decision?</summary>

Reject H₀.
</details>

<details><summary>2. You conclude a strategy works when it doesn't. Which error?</summary>

Type I error.
</details>

<details><summary>3. Comparing returns of the same 30 stocks before and after a rule change. Which test?</summary>

Paired comparisons t-test.
</details>

## Go deeper
- [Investopedia: Hypothesis testing](https://www.investopedia.com/terms/h/hypothesistesting.asp)
