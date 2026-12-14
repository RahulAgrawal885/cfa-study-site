# Alternative Investment Performance and Returns

> **Alternatives · module 2** — measuring returns, and fee calculations. Master the fee calculations.

## What you should be able to do
- Describe performance appraisal issues for alternatives.
- Calculate returns with leverage, fees and redemptions.
- Calculate management and incentive fees with hurdles and high-water marks.

## Core ideas
**Appraisal issues**: illiquid assets are valued by appraisal or models → **smoothed returns** that understate volatility and correlation. Survivorship and backfill bias in hedge fund indexes. Sharpe ratio is misleading when returns aren't normal (use Sortino, downside measures). Life-cycle (J-curve) effects for private equity: negative early returns as fees and investments precede gains.

**Return measures**
- Private equity: **IRR** (money-weighted, depends on timing) and **multiple of invested capital (MOIC)** = (realized + unrealized value)/paid-in capital.
- Hedge funds: time-weighted returns.

**Leverage**:

$$R_L = \frac{r(V_c + V_b) - r_b V_b}{V_c}$$

where $V_c$ is own capital, $V_b$ borrowed.

**Fee calculation steps**
1. Management fee: % of beginning (or ending) assets — read the question.
2. Incentive fee: % of gains, often **net of management fee**, above hurdle and above the **high-water mark**.
3. Net return to investor = (end value − fees − beginning value) / beginning value.

## Worked example
Start 100m, end 120m (before fees). Management fee 2% on ending assets; incentive 20% on gains net of management fee; no hurdle; high-water mark 100m.

Mgmt fee = 2.4m. Gain net of mgmt fee = 120 − 2.4 − 100 = 17.6m. Incentive = 3.52m. Total fees = 5.92m.
Investor net return = (120 − 5.92 − 100)/100 = **14.08%**.

Next year if value falls to 105m (below the 114.08m high-water mark), **no incentive fee**.

## Check yourself
<details><summary>1. Why do appraisal-based returns understate risk?</summary>

Appraisals are infrequent and anchored to past values, smoothing reported returns.
</details>

<details><summary>2. Hard hurdle 8%, gross gain 15%, carry 20%. Incentive as % of capital (ignoring mgmt fee)?</summary>

20% × (15 − 8) = **1.4%**.
</details>

## Go deeper
- [Investopedia: High-water mark](https://www.investopedia.com/terms/h/highwatermark.asp)
