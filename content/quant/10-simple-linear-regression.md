# Simple Linear Regression

> **Quantitative Methods · module 10** — fitting, reading and testing a one-variable regression; read output tables fluently.

## What you should be able to do
- Describe the model, its assumptions and how least squares estimates the coefficients.
- Read ANOVA output: SST, SSR, SSE, R², standard error of estimate, F.
- Test the slope, calculate a prediction and its interval.
- Recognise functional forms: log-lin, lin-log, log-log.

## Core ideas
**The model**: $Y_i = b_0 + b_1 X_i + \varepsilon_i$.

Ordinary least squares picks $b_0, b_1$ to minimize the sum of squared residuals:

$$\hat b_1 = \frac{\text{Cov}(X,Y)}{\text{Var}(X)}, \qquad \hat b_0 = \bar Y - \hat b_1\bar X$$

**Assumptions**: linear relationship; homoskedasticity (constant error variance); independent errors; normally distributed errors. Look at residual plots to spot violations.

**Decomposing variation (ANOVA)**

| Source | Sum of squares | df | Mean square |
|---|---|---|---|
| Regression | SSR = Σ(Ŷ − Ȳ)² | 1 | MSR = SSR/1 |
| Error | SSE = Σ(Y − Ŷ)² | n − 2 | MSE = SSE/(n − 2) |
| Total | SST = SSR + SSE | n − 1 | |

- $R^2 = SSR/SST$ — share of Y's variation explained by X. In simple regression, $R^2 = r^2$.
- Standard error of estimate $s_e = \sqrt{MSE}$ — typical size of a residual.
- $F = MSR/MSE$; in simple regression $F = t_{b_1}^2$.

**Testing the slope**: $t = \dfrac{\hat b_1 - B_1}{s_{\hat b_1}}$, df = n − 2. Usually H₀: B₁ = 0.

**Prediction**: $\hat Y = \hat b_0 + \hat b_1 X$. The prediction interval is $\hat Y \pm t_c \times s_f$, wider the further X is from its mean.

**Functional forms** — when the relation is curved, transform:
- Log-lin: $\ln Y = b_0 + b_1X$ (Y grows at a constant rate).
- Lin-log: $Y = b_0 + b_1\ln X$.
- Log-log: $\ln Y = b_0 + b_1\ln X$ — b₁ is an *elasticity*.

## Worked example
A regression of a stock's excess return on the market's excess return: b₀ = 0.2, b₁ = 1.15, s(b₁) = 0.25, n = 62, SST = 400, SSE = 240.

R² = 160/400 = 40%. t for slope = 1.15/0.25 = 4.6 → significant. Test whether beta differs from 1: t = 0.15/0.25 = 0.6 → not significant. MSE = 240/60 = 4, sₑ = 2. F = 160/4 = 40.

## Check yourself
<details><summary>1. r between X and Y is −0.6. What is R²?</summary>

0.36.
</details>

<details><summary>2. Which assumption is violated if residuals fan out as X grows?</summary>

Homoskedasticity (it is heteroskedastic).
</details>

<details><summary>3. In ln(Sales) = 2 + 0.8 ln(Ads), what does 0.8 mean?</summary>

A 1% increase in advertising is associated with a 0.8% increase in sales.
</details>

## Go deeper
- [Investopedia: Regression basics](https://www.investopedia.com/terms/r/regression.asp)
