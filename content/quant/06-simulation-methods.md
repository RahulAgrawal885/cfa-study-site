# Simulation Methods

> **Quantitative Methods · module 6** — lognormal prices, Monte Carlo and bootstrapping.

## What you should be able to do
- Explain the lognormal distribution and why it fits asset prices.
- Use continuously compounded returns and their link to the lognormal model.
- Describe Monte Carlo simulation, its steps, uses and limits.
- Describe bootstrap resampling and how it differs from Monte Carlo.

## Core ideas
**Lognormal distribution.** If $\ln X$ is normal, then X is lognormal. A lognormal variable is bounded below by **zero** and right-skewed — exactly what a price looks like (it cannot go negative). If continuously compounded returns are normal, the price is lognormal.

Continuously compounded returns add over time:

$$r_{0,T} = \ln\frac{P_T}{P_0} = r_{0,1} + r_{1,2} + \dots + r_{T-1,T}$$

If they are i.i.d. with mean μ and variance σ² per period, then over T periods mean = μT and variance = σ²T, so volatility scales with $\sqrt{T}$.

**Monte Carlo simulation**
1. Specify the quantity of interest (e.g. option value, portfolio value in 10 years).
2. Specify the model and probability distributions of the risk factors.
3. Draw random values for the risk factors (many trials).
4. Compute the outcome for each trial.
5. Average (and look at the distribution of) the outcomes.

Uses: valuing complex securities with no closed form, testing a strategy, estimating VaR, retirement planning. Limits: only as good as the assumed distributions ("garbage in, garbage out"); computationally heavy; gives statistical estimates, not exact answers.

**Bootstrap resampling** draws *repeatedly with replacement from the observed sample* instead of an assumed distribution. Good for estimating a statistic's standard error when no formula exists. It assumes the sample represents the population.

| | Monte Carlo | Bootstrap |
|---|---|---|
| Data source | Assumed distribution with chosen parameters | The actual sample, resampled with replacement |
| Main risk | Wrong distribution assumption | Sample not representative |

## Check yourself
<details><summary>1. Why is the normal distribution a poor model for stock prices?</summary>

Normal allows negative values and is symmetric; prices cannot fall below zero and are right-skewed. The lognormal fixes both.
</details>

<details><summary>2. Annual cc return volatility is 20%. What is the volatility over 4 years (i.i.d.)?</summary>

20% × √4 = **40%**.
</details>

<details><summary>3. Which method does not require you to assume a distribution?</summary>

Bootstrap resampling.
</details>

## Go deeper
- [Investopedia: Monte Carlo simulation](https://www.investopedia.com/terms/m/montecarlosimulation.asp)
