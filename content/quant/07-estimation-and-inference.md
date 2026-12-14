# Estimation and Inference

> **Quantitative Methods · module 7** — sampling, the central limit theorem and confidence intervals.

## What you should be able to do
- Compare sampling methods: simple random, stratified, cluster, convenience, judgmental.
- Explain the central limit theorem and the standard error of the sample mean.
- Construct a confidence interval and choose z vs t.
- Describe sampling biases.

## Core ideas
**Sampling methods**
- *Simple random*: every member equally likely.
- *Stratified random*: split population into strata (e.g. by bond rating), sample from each in proportion — used for bond index replication.
- *Cluster*: split into clusters, randomly pick whole clusters (cheaper, less precise).
- *Non-probability*: convenience (easy to get) and judgmental (expert picks). Faster, but risk of bias.

**Sampling error** = sample statistic − population parameter.

**Central limit theorem (CLT).** For a large sample (n ≥ 30) from *any* distribution with finite variance, the sample mean is approximately normal with mean μ and variance σ²/n.

**Standard error of the mean**: $\sigma_{\bar X} = \dfrac{\sigma}{\sqrt n}$ (use s when σ is unknown). Bigger samples → smaller standard error.

**Confidence interval**:

$$\bar X \pm \text{reliability factor} \times \frac{s}{\sqrt n}$$

Reliability factors (z): 90% → 1.645, 95% → 1.96, 99% → 2.58. Use **t** when σ is unknown and the sample is small (or always when σ unknown — t is never wrong there). t has fatter tails, so wider intervals.

**Good estimators** are unbiased, efficient (lowest variance) and consistent (better as n grows).

**Resampling**: jackknife (leave one out each time) and bootstrap (sample with replacement) estimate standard errors when formulas fail.

**Biases to watch**
- *Data snooping*: searching data until something "works".
- *Sample selection / survivorship bias*: only firms or funds that survived are in the database → performance looks better.
- *Look-ahead bias*: using information not available at the time.
- *Time-period bias*: results only hold for the chosen period.

## Worked example
n = 36 monthly returns, mean 1.2%, s = 3%. Standard error = 3/6 = 0.5%. 95% CI = 1.2 ± 1.96 × 0.5 = **0.22% to 2.18%**.

## Check yourself
<details><summary>1. Quadrupling the sample size does what to the standard error?</summary>

Halves it (√4 = 2).
</details>

<details><summary>2. A database of mutual funds excludes funds that closed. Which bias?</summary>

**Survivorship bias** — returns are overstated.
</details>

## Go deeper
- [Khan Academy: confidence intervals](https://www.khanacademy.org/math/statistics-probability/confidence-intervals-one-sample)
