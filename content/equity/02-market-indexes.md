# Security Market Indexes

> **Equity · module 2** — how indexes are built, weighted and maintained.

## What you should be able to do
- Calculate price-weighted, equal-weighted, market-cap-weighted and fundamental-weighted indexes.
- Distinguish price return and total return.
- Describe rebalancing and reconstitution and the uses of indexes.

## Core ideas
**Price return** uses price changes only; **total return** adds income (dividends, interest).

**Weighting methods**

| Method | Weight | Pros | Cons |
|---|---|---|---|
| Price-weighted (e.g. Dow, Nikkei) | Price ÷ sum of prices | Simple | High-priced stocks dominate; splits change weights; divisor must be adjusted |
| Equal-weighted | 1/n | Simple, no size bias | Needs frequent rebalancing; overweights small caps |
| Market-cap weighted (float-adjusted) | Market cap ÷ total cap | Reflects investable market; self-rebalancing | Overweights overvalued (momentum) stocks |
| Fundamental-weighted | Book value, sales, earnings, dividends | Value tilt; avoids bubble overweighting | Departures from market portfolio |

**Price-weighted index** = sum of prices / divisor. After a split, the divisor is changed so the index value doesn't jump.

**Float adjustment**: only shares available to the public count.

**Maintenance**: *rebalancing* (reset weights, especially for equal-weight); *reconstitution* (change members).

**Uses**: gauge of market sentiment, proxy for returns and risk (beta), performance benchmarks, model portfolios for index funds and ETFs.

**Other indexes**: fixed-income indexes (huge universe, illiquid bonds, frequent turnover), commodity indexes (futures-based; returns include roll yield and collateral return), real estate, hedge fund indexes (self-reporting and survivorship bias).

## Worked example
Stocks A 50 (100 shares), B 20 (1,000 shares), C 10 (500 shares). Prices become 55, 18, 12.

Price-weighted return: (85 − 80)/80 = **6.25%**.
Equal-weighted: average of +10%, −10%, +20% = **6.67%**.
Market-cap: start 5,000 + 20,000 + 5,000 = 30,000; end 5,500 + 18,000 + 6,000 = 29,500 → **−1.67%**.

## Check yourself
<details><summary>1. Which weighting changes weights when a stock splits?</summary>

Price-weighted.
</details>

<details><summary>2. Which weighting tends to have a value tilt?</summary>

Fundamental weighting.
</details>

## Go deeper
- [S&P Dow Jones Indices methodology](https://www.spglobal.com/spdji/en/methodology/)
