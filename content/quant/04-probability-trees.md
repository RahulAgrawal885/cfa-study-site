# Probability Trees and Conditional Expectations

> **Quantitative Methods · module 4** — how to combine scenarios, update beliefs, and compute expected values and variances.

## What you should be able to do
- Calculate expected value, variance and standard deviation of a random variable from scenario probabilities.
- Use probability trees and conditional expectations.
- Apply the total probability rule and **Bayes' formula**.

## Core ideas
**Expected value and variance from scenarios**

$$E(X)=\sum P_i X_i \qquad \sigma^2(X)=\sum P_i\,[X_i-E(X)]^2$$

**Conditional expectation** $E(X \mid S)$ is the expected value given that scenario S happens. The **total probability rule for expected value** ties them together:

$$E(X) = E(X\mid S)P(S) + E(X\mid S^c)P(S^c)$$

A *probability tree* draws this: first branches are scenarios (e.g. economy good / bad), second branches are outcomes within each scenario. Multiply along a path to get its joint probability; add paths to get totals.

**Bayes' formula** updates a prior probability when new information arrives:

$$P(\text{Event}\mid\text{Info}) = \frac{P(\text{Info}\mid\text{Event})}{P(\text{Info})}\times P(\text{Event})$$

where $P(\text{Info})$ comes from the total probability rule across all events.

## Worked example: Bayes
A firm beats earnings 60% of the time when its sector is strong (prior 40% strong), and 20% of the time when the sector is weak. The firm just beat. What is the probability the sector is strong?

P(beat) = 0.6 × 0.4 + 0.2 × 0.6 = 0.24 + 0.12 = 0.36.

P(strong | beat) = 0.24 / 0.36 = **66.7%**. The beat raised your belief from 40% to 67%.

## Worked example: expected value and variance
EPS will be 2.60 with probability 0.25, 2.45 with 0.55, 2.20 with 0.20.

E(EPS) = 0.65 + 1.3475 + 0.44 = 2.4375.

Variance = 0.25(0.1625)² + 0.55(0.0125)² + 0.20(−0.2375)² = 0.006602 + 0.000086 + 0.011281 = 0.017969 → SD = 0.134.

## Common traps
- Adding probabilities along a branch (you multiply along a path, add across paths).
- In Bayes, forgetting to compute the *unconditional* probability of the information in the denominator.

## Check yourself
<details><summary>1. Scenario probabilities 0.3/0.7, conditional expected returns 12% and 5%. Overall expected return?</summary>

0.3 × 12 + 0.7 × 5 = **7.1%**.
</details>

<details><summary>2. Why is a probability tree useful for valuation?</summary>

It makes you assign probabilities to scenarios and compute an expected value consistently, and shows the dispersion of outcomes, not just a single forecast.
</details>

## Go deeper
- [Khan Academy: conditional probability and Bayes](https://www.khanacademy.org/math/statistics-probability/probability-library)
