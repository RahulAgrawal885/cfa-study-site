# Statistical Measures of Asset Returns

> **Quantitative Methods · module 3** — the language for describing a return distribution: centre, spread, shape, and co-movement.

## What you should be able to do
- Calculate and interpret mean, median, mode, quantiles (quartiles, deciles, percentiles).
- Calculate range, mean absolute deviation, variance, standard deviation, target downside deviation, coefficient of variation.
- Interpret skewness and kurtosis and what they mean for risk.
- Interpret covariance and correlation, and know correlation's limits.

## Core ideas
**Central tendency**: mean (sensitive to outliers), median (middle value; robust), mode (most frequent).

**Location — quantiles.** The position of the *y*-th percentile in n sorted observations is $L_y = (n+1)\frac{y}{100}$. Interpolate if it falls between two observations. The *interquartile range* = Q3 − Q1.

**Dispersion**
- Sample variance: $s^2 = \dfrac{\sum (X_i - \bar X)^2}{n-1}$ (divide by n − 1 for a sample).
- Standard deviation $s = \sqrt{s^2}$ — same units as the returns.
- Mean absolute deviation: average of $|X_i - \bar X|$.
- **Target downside deviation** (target semideviation) only counts observations *below* a target B: $\sqrt{\sum_{X_i<B}(X_i-B)^2/(n-1)}$. It measures the risk investors actually fear.
- **Coefficient of variation** $CV = s/\bar X$: risk per unit of return. Lower is better.

**Shape**
- *Skewness*: positive (right) skew → long right tail, mean > median > mode. Negative (left) skew → mean < median < mode, and bigger crash risk. Investors prefer positive skew.
- *Kurtosis* measures tail weight. Normal = 3. *Excess kurtosis* = kurtosis − 3. Positive excess (leptokurtic, "fat tails") means extreme returns are more common than the normal distribution predicts — typical of real asset returns.

**Co-movement**
- Covariance: $s_{XY} = \dfrac{\sum (X_i-\bar X)(Y_i-\bar Y)}{n-1}$ — sign tells direction, size is hard to interpret.
- Correlation: $\rho = \dfrac{s_{XY}}{s_X s_Y}$, between −1 and +1.
- Correlation only captures **linear** relationships; it is distorted by outliers; and it does not imply causation. Watch for *spurious correlation*.

## Worked example
Returns: 4%, −2%, 6%, 8%, −1%. Mean = 3%. Deviations: 1, −5, 3, 5, −4 → squared 1, 25, 9, 25, 16 = 76. $s^2 = 76/4 = 19$, s = 4.36%. CV = 4.36/3 = 1.45.

Target downside deviation, target 0%: only −2 and −1 count: (4 + 1)/4 = 1.25 → 1.12%.

## Calculator
`2nd` `DATA`: enter X01, X02 … (Y can stay 1). `2nd` `STAT`, choose 1-V, scroll: x̄, Sx (sample SD), σx (population SD). For two variables use LIN and read r (correlation).

## Common traps
- Using n instead of n − 1 for a sample.
- Reading skew from the mean–median gap backwards. Mean is pulled *toward* the long tail.
- Concluding "no relationship" from a correlation of zero (it could be non-linear).

## Check yourself
<details><summary>1. A distribution has mean 5, median 7. Which skew?</summary>

Mean < median → **negative (left) skew**.
</details>

<details><summary>2. Excess kurtosis of 2.1 means?</summary>

Fat tails: extreme outcomes are more likely than under a normal distribution. A normal-based risk estimate understates tail risk.
</details>

<details><summary>3. Fund A: mean 10%, SD 15%. Fund B: mean 6%, SD 8%. Which has less risk per unit of return?</summary>

CV A = 1.5, CV B = 1.33 → **B**.
</details>

## Go deeper
- [Investopedia: Kurtosis](https://www.investopedia.com/terms/k/kurtosis.asp)
