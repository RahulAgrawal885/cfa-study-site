# Fixed-Income Cash Flows and Types

> **Fixed Income · module 2** — principal repayment structures, coupon structures and embedded options.

## What you should be able to do
- Describe bullet, amortizing and sinking fund structures.
- Describe floating-rate notes, step-up coupons, inflation-linked bonds, deferred coupons, PIK bonds.
- Describe callable, putable and convertible bonds.

## Core ideas
**Principal repayment**
- *Bullet*: all principal at maturity.
- *Fully amortizing*: equal payments covering interest and principal (like a mortgage).
- *Partially amortizing*: balloon payment at the end.
- *Sinking fund*: issuer retires part of the issue each year (call at par or buy in the market) — reduces credit risk but adds reinvestment risk for holders.

**Coupon structures**
- *Floating-rate notes (FRNs)*: coupon = market reference rate (MRR, e.g. SOFR) + quoted margin. Caps protect issuers; floors protect investors. *Inverse floaters* pay more when rates fall.
- *Step-up coupons*: rise on a schedule; *credit-linked coupons*: rise if credit rating falls.
- *Payment-in-kind (PIK)*: interest paid in more bonds — used in highly leveraged deals.
- *Deferred coupon*: no coupons early, then normal coupons.
- *Index-linked (inflation-linked)*: principal or coupon adjusted for inflation (e.g. TIPS, linkers). *Capital-indexed* is the common design.

**Embedded options**
- *Callable bond*: issuer may redeem early (usually after a lockout, at a call price) — benefits issuer; investors demand a higher yield. Types: American, European, Bermudan. *Make-whole call*: call price = PV of remaining payments at a small spread, so rarely exercised.
- *Putable bond*: holder may sell back at par — benefits investor; lower yield.
- *Convertible bond*: holder may convert into shares. Conversion ratio = shares per bond; conversion price = par / conversion ratio; conversion value = conversion ratio × share price. Lower coupon than straight debt.
- *Contingent convertible (CoCo)*: converts automatically when a trigger (e.g. capital ratio) is breached — used by banks.
- *Warrants*: separate options to buy shares at a set price.

**Value relations**: callable = straight − call option; putable = straight + put option.

## Check yourself
<details><summary>1. Par 1,000, conversion ratio 25, share price 45. Conversion value?</summary>

25 × 45 = **1,125**.
</details>

<details><summary>2. Which embedded option benefits the bondholder?</summary>

A put (also the conversion option).
</details>

## Go deeper
- [Investopedia: Callable bonds](https://www.investopedia.com/terms/c/callablebond.asp)
