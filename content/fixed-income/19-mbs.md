# Mortgage-Backed Security (MBS) Instrument and Market Features

> **Fixed Income · module 19** — mortgages, prepayment risk, pass-throughs, CMOs and CMBS.

## What you should be able to do
- Describe residential mortgage features and prepayment risk (contraction and extension).
- Describe mortgage pass-throughs, prepayment measures (SMM, CPR, PSA), and weighted-average life.
- Describe CMOs: sequential-pay, PAC/support, floaters.
- Describe commercial MBS (CMBS) features.

## Core ideas
**Residential mortgages**: loan-to-value (LTV) ratio, fixed vs adjustable rate, amortization, recourse vs non-recourse, prepayment penalties.

**Prepayment risk** — borrowers can repay early:
- **Contraction risk**: rates fall → refinancing → principal comes back early, reinvested at lower rates; MBS price upside is limited (negative convexity).
- **Extension risk**: rates rise → prepayments slow → investors stuck longer with below-market coupons.

**Measures**
- *Single monthly mortality (SMM)* = prepayment in month / (beginning balance − scheduled principal).
- *Conditional prepayment rate (CPR)* = annualized SMM: $CPR = 1-(1-SMM)^{12}$.
- *PSA benchmark*: 100 PSA = CPR rises 0.2% a month to 6% at month 30, then flat. 150 PSA = 1.5× that.
- *Weighted average life (WAL)*: average time to receive principal. Higher prepayment speed → shorter WAL.

**Agency vs non-agency RMBS**: agency (government-guaranteed or GSE-backed) have little credit risk; non-agency need credit enhancement.

**Mortgage pass-throughs**: investors receive pro-rata share of all cash flows (net of servicing and guarantee fees); pass-through rate < mortgage rate.

**Collateralized mortgage obligations (CMOs)** redistribute prepayment risk:
- *Sequential-pay*: tranches receive principal in order. The first tranche gets all prepayments first, so it is protected from extension risk; later tranches are protected from contraction risk.
- *Planned amortization class (PAC)* tranches have a fixed schedule protected within a band of prepayment speeds; the **support (companion)** tranche absorbs the excess — it has the most prepayment risk.
- Floating-rate and inverse floating-rate tranches.

**CMBS**: backed by commercial property loans (non-recourse — rely on property income). Key metrics: **debt service coverage ratio** (NOI / debt service) and LTV. Call protection: prepayment lockouts, defeasance, prepayment penalty points, yield maintenance. **Balloon risk** at maturity can cause extension.

## Check yourself
<details><summary>1. Rates fall sharply. Which risk do MBS investors face?</summary>

Contraction risk.
</details>

<details><summary>2. In a PAC/support structure, which tranche has the most prepayment risk?</summary>

The support (companion) tranche.
</details>

<details><summary>3. SMM = 0.5%. CPR?</summary>

1 − 0.995¹² = **5.84%**.
</details>

## Go deeper
- [Investopedia: Mortgage-backed securities](https://www.investopedia.com/terms/m/mbs.asp)
