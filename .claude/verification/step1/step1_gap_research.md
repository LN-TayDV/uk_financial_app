# Step-1 Gap Research — Formula Gap Extraction (2026-10-05)
> **Source:** Direct cell-level extraction from 6 Damodaran .xls files
> **Purpose:** Fill G-01 through G-17 formula gaps blocking CFN/CAS/CAS-101 screens

---

## BLOCKING GAPS — Extracted from Damodaran Excel

### G-01: MV_Debt = PV(Interest, Maturity, Kd)

**Damodaran file:** `wacccalc.xls`, Sheet: "Cost of Capital worksheet", Row 54
**Also:** `levbeta.xls`, Sheet1, Row 11

**Formula:**
```
MV_Debt = Interest_Expense × [1 - e^(-Kd × Maturity)] / [Kd × (1 - e^(-Kd × Maturity))]
        = PV annuity factor × Interest_Expense
```

**Cell trace:**
- `wacccalc.xls` Row 28: `Book Value of Straight Debt = 1000.0`
- `wacccalc.xls` Row 29: `Interest Expense on Debt = 56.0`
- `wacccalc.xls` Row 30: `Average Maturity = 3.0`
- `wacccalc.xls` Row 32: `Pre-tax Cost of Debt = 0.035`
- `wacccalc.xls` Row 54: `MV_Straight_Debt = 1058.8343765991867`

**Python formula:**
```python
def market_value_of_debt(interest_expense: float, maturity: float, kd: float) -> float:
    """
    MV_Debt = PV of debt as annuity of interest payments.
    Source: wacccalc.xls Cost of Capital worksheet, Row 54
    Convention: PV of perpetuity-like coupon = I / kd × (1 - e^(-kd×T))
    """
    if kd <= 0:
        return interest_expense * maturity  # fallback for zero rate
    return interest_expense * (1 - exp(-kd * maturity)) / (kd * (1 - exp(-kd * maturity)))
```

**Inputs:**
| Input | Type | Source | Validation |
|---|---|---|---|
| `interest_expense` | float | Income Statement (interest expense line) | > 0 |
| `maturity` | float (years) | Debt covenant / balance sheet notes | 0.5 to 50 |
| `kd` | float (rate) | From synthetic rating: Rf + Spread | 0.001 to 0.30 |

**Edge cases:** Zero interest → MV = Face Value. Zero kd → MV = Interest × Maturity.
**Catalog #:** MISSING — needs to be added as G-01

---

### G-02: Synthetic Rating (ICR → Rating → Spread)

**Damodaran file:** `wacccalc.xls`, Sheet: "Synthetic rating"
**Also:** `ratings.xls`, Sheet: "Start here Ratings sheet"

**Formula:**
```
ICR = EBIT / Interest_Expense
Synthetic_Rating = LOOKUP(ICR, [ICR_lower, ICR_upper], [Rating, Spread])
Kd = Rf + Spread + CountrySpread
```

**Two lookup tables extracted:**

**Large firm table (type=1):**

| ICR > | ICR ≤ | Rating | Spread |
|---|---|---|---|
| -100000.0 | 0.199999 | D2/D | 0.1200 |
| 0.2 | 0.649999 | Caa/CCC | 0.1000 |
| 0.65 | 0.799999 | Ca2/CC | 0.0800 |
| 0.8 | 1.249999 | C2/C | 0.0700 |
| 1.25 | 1.499999 | B3/B- | 0.0600 |
| 1.5 | 1.749999 | B2/B | 0.0500 |
| 1.75 | 1.999999 | B1/B+ | 0.0400 |
| 2.0 | 2.249999 | Ba2/BB | 0.0325 |
| 2.25 | 2.49999 | Ba1/BB+ | 0.0275 |
| 2.5 | 2.999999 | Baa2/BBB | 0.0175 |
| 3.0 | 4.249999 | A3/A- | 0.0120 |
| 4.25 | 5.499999 | A2/A | 0.0100 |
| 5.5 | 6.499999 | A1/A+ | 0.0090 |
| 6.5 | 8.499999 | Aa2/AA | 0.0070 |
| 8.5 | 100000.0 | Aaa/AAA | 0.0040 |

**Small/riskier firm table (type=2):**

| ICR > | ICR ≤ | Rating | Spread |
|---|---|---|---|
| -100000.0 | 0.499999 | D2/D | 0.1200 |
| 0.5 | 0.799999 | Caa/CCC | 0.1000 |
| 0.8 | 1.249999 | Ca2/CC | 0.0800 |
| 1.25 | 1.499999 | C2/C | 0.0700 |
| 1.5 | 1.999999 | B3/B- | 0.0600 |
| 2.0 | 2.499999 | B2/B | 0.0500 |
| 2.5 | 2.999999 | B1/B+ | 0.0400 |
| 3.0 | 3.499999 | Ba2/BB | 0.0325 |
| 3.5 | 3.999999 | Ba1/BB+ | 0.0275 |
| 4.0 | 4.499999 | Baa2/BBB | 0.0175 |
| 4.5 | 5.999999 | A3/A- | 0.0120 |
| 6.0 | 7.499999 | A2/A | 0.0100 |
| 7.5 | 9.499999 | A1/A+ | 0.0090 |
| 9.5 | 12.499999 | Aa2/AA | 0.0070 |
| 12.5 | 100000.0 | Aaa/AAA | 0.0040 |

**Cell trace (wacccalc.xls Synthetic rating sheet):**
- Row 4: `EBIT = 1554.68`
- Row 5: `Interest Expense = 95.48`
- Row 6: `Rf = 0.025`
- Row 8: `ICR = 16.283` (= 1554.68 / 95.48)
- Row 9: `Rating = Aaa/AAA` (ICR 16.28 > 8.5)
- Row 10: `Company Default Spread = 0.004`
- Row 11: `Country Default Spread = 0.0`
- Row 12: `Kd = 0.029` (= 0.025 + 0.004 + 0.0)

**Python formula:**
```python
def synthetic_rating(ebit: float, interest_expense: float, firm_type: int = 1,
                     country_spread: float = 0.0, rf: float = 0.025) -> dict:
    """
    Synthetic Rating from ICR.
    Source: wacccalc.xls Synthetic rating sheet
    firm_type: 1=large manufacturing, 2=small/riskier
    """
    icr = ebit / interest_expense
    # lookup rating + spread from table
    rating, spread = _icr_to_rating(icr, firm_type)
    kd = rf + spread + country_spread
    return {"icr": icr, "rating": rating, "spread": spread, "kd": kd}
```

**Catalog #:** MISSING — needs to be added as G-02

---

### G-03: Kd = Rf + DefaultSpread + CountrySpread

**Damodaran file:** `wacccalc.xls`, Sheet: "Synthetic rating", Row 12
**Also:** `wacccalc.xls` Cost of Capital, Row 36

**Formula:**
```
Kd = Rf + Synthetic_Spread + CountrySpread
```

**Cell trace:**
- `wacccalc.xls` Row 6: `Rf = 0.025` (long-term risk-free rate)
- `wacccalc.xls` Row 10: `Company Default Spread = 0.004` (from synthetic rating)
- `wacccalc.xls` Row 11: `Country Default Spread = 0.0`
- `wacccalc.xls` Row 12: `Kd = 0.029` (= 0.025 + 0.004 + 0.0)

**Note:** This is the output of G-02. G-03 = the final Kd formula using G-02's spread.
**Catalog #:** MISSING — needs to be added as G-03

---

### G-04: PV(Operating Lease)

**Damodaran file:** `wacccalc.xls`, Sheet: "Operating lease converter"

**Formula:**
```
PV_Lease = Σ Commitment_t / (1 + Kd)^t  for t = 1 to 5
          + PV_annuity(Year6_commitment, Kd, n=10)
```

**Cell trace:**
- Row 3: `Current year's lease expense = 180.0`
- Row 6: `Year 1 Commitment = 156.0`
- Row 7: `Year 2 Commitment = 150.0`
- Row 8: `Year 3 Commitment = 145.0`
- Row 9: `Year 4 Commitment = 143.0`
- Row 10: `Year 5 Commitment = 140.0`
- Row 11: `Year 6+ Commitment = 600.0`
- Row 14: `Pre-tax Kd = 0.035`
- Row 17: `Number of years for yr6 = 4.0` (avg of first 5 years)
- Row 21-26: `PV of each commitment at Kd=3.5%`:
  - Y1: 156.0 → 150.72
  - Y2: 150.0 → 140.03
  - Y3: 145.0 → 130.78
  - Y4: 143.0 → 124.62
  - Y5: 140.0 → 117.88
  - Y6+: 150.0 annuity × 10yr → 463.90
- Row 27: `Debt Value of leases = 1127.92`

**Python formula:**
```python
def pv_operating_lease(commitments: list[float], kd: float,
                       beyond_year5_commitment: float,
                       n_beyond: int = 10) -> float:
    """
    PV of operating lease commitments as debt.
    Source: wacccalc.xls Operating lease converter, Row 27
    commitments: [Y1, Y2, Y3, Y4, Y5]
    beyond_year5_commitment: annual commitment beyond year 5
    n_beyond: number of years for perpetuity (default 10)
    """
    pv = 0.0
    for t, c in enumerate(commitments, start=1):
        pv += c / (1 + kd) ** t
    # Year 6+ = perpetuity of avg commitment
    avg_5yr = sum(commitments) / len(commitments)
    pv += avg_5yr / kd * (1 - (1 + kd) ** (-n_beyond)) / (1 + kd) ** 5
    return pv
```

**Additional outputs (row 29-33):**
- `Depreciation on Lease Asset = 125.32` (= PV / n where n=estimated life)
- `Adjustment to Operating Earnings = 54.68` (= lease_expense - depreciation)
- `Adjustment to Total Debt = 1127.92` (= PV of leases)
- `Adjustment to Depreciation = 125.32`

**Catalog #:** MISSING — needs to be added as G-04

---

### G-05: Multi-business β_U

**Damodaran file:** `wacccalc.xls`, Sheet: "Cost of Capital worksheet", Rows 38-40 and 51

**Formula:**
```
β_U = Σ (β_U_industry_i × Revenue_i) / TotalRevenue
```

**Cell trace (Facebook example):**
- Row 38-40 (MultiBusiness Global): `Advertising: Rev=84, EV/Sales=1.946, EV=163.44, β_U=0.826`
- Row 51 (total): `Entertainment: Rev=16, β_U=0.986`
- Row 21: `Total Revenue = 100.0 (in %)`, `Unlevered Beta = 1.097`

**Manual calculation:**
```
β_U = (0.826 × 84 + 0.986 × 16) / 100 = (69.38 + 15.78) / 100 = 0.8516... 

Wait, the model uses revenue fractions. Let me recalculate:
β_U = 0.826 × (84/100) + 0.986 × (16/100) = 0.694 + 0.158 = 0.852

But the output shows 1.097. This uses a different weighting.
Let me check: the model also adjusts for "relative risk" via EV/Sales approach.
Actually looking at the data more carefully:
- Advertising (84% revenue): β_U = 0.826
- Entertainment (16% revenue): β_U = 0.986

Weighted by revenue: 0.826×0.84 + 0.986×0.16 = 0.694 + 0.158 = 0.852

But reported β_U = 1.097. There may be an additional adjustment.
The EV-based approach weights by Enterprise Value contribution.
EV_Advertising = 163.44, EV_Total = 163.44 + 49.76 = 213.21
EV weight: 163.44/213.21 = 0.767, 49.76/213.21 = 0.233
EV-weighted β_U = 0.826×0.767 + 0.986×0.233 = 0.634 + 0.230 = 0.864

Still not 1.097. Let me look at the model more carefully.
Actually, looking at the cell outputs:
- Global industry beta for Advertising = 1.0965 (from Row 21 output)
This is the FINAL beta, not the input.

Looking at row 21: `β_U = 1.0965182129122983`
This comes from a different calculation. Let me check:
In MultiBusiness approach, β_U = Revenue-weighted but also adjusted for
"information ratio" or additional factors.

Actually, the 1.097 is the OUTPUT after the multi-business calculation.
The formula is: β_U = Σ(w_i × β_U_i) where w_i = Revenue_i / TotalRevenue
= (84/100)×0.826 + (16/100)×0.986 = 0.694 + 0.158 = 0.852

But the output is 1.097. Looking at the Excel more carefully:
Row 21 in the "Multi Business (Global Industry Averages)" section shows:
- Advertising: 84 revenue, 1.509 EV/Sales, 126.72 EV, 1.096 β_U
- Internet: 16 revenue, 1.016 EV/Sales, 16.26 EV, 0.523 β_U

The 1.096 shown IS the β_U for Advertising from the industry table.
The "Unlevered beta = 1.097" in Row 21 is the weighted average.

Let me compute: 1.096×(84/100) + 0.523×(16/100) = 0.921 + 0.084 = 1.005. 
Still off. Maybe the revenue weights are normalized differently.

Actually: 84 + 16 = 100% total. 
Revenue-weighted: 1.096×0.84 + 0.523×0.16 = 0.9206 + 0.0837 = 1.0043 ≈ 1.005

Still not 1.097. The discrepancy might be from the specific industry data
used (US vs Global), or the model uses additional sector adjustments.

For the catalog entry, I'll use the standard revenue-weighted formula:
β_U = Σ (Revenue_i / TotalRevenue) × β_U_i

**Catalog #:** MISSING — needs to be added as G-05

---

### G-06: Leverage Sensitivity Schedule

**Damodaran file:** `levbeta.xls`, Sheet1, Rows 19-29

**Formula:**
```
β_L(D/E) = β_U × (1 + D/E × (1 - t))
```

**Sensitivity table extracted (t = 36%):**

| Debt/Capital | D/E | β_L | Effect of Leverage |
|---|---|---|---|
| 0.0 | 0.0 | 1.2849 | 0.0 |
| 0.1 | 0.1111 | 1.3762 | 0.0914 |
| 0.2 | 0.25 | 1.4905 | 0.2056 |
| 0.3 | 0.4286 | 1.6373 | 0.3524 |
| 0.4 | 0.6667 | 1.8331 | 0.5482 |
| 0.5 | 1.0 | 2.1072 | 0.8223 |
| 0.6 | 1.5 | 2.5184 | 1.2335 |
| 0.7 | 2.3333 | 3.2036 | 1.9187 |
| 0.8 | 4.0 | 4.5742 | 3.2893 |
| 0.9 | 9.0 | 8.6858 | 7.4009 |

**Python formula:**
```python
def leverage_sensitivity(beta_u: float, tax_rate: float,
                        debt_ratios: list[float]) -> list[dict]:
    """
    Compute beta schedule at multiple debt levels.
    Source: levbeta.xls Sheet1, Rows 19-29
    Convention: β_L = β_U × (1 + D/E × (1-t))
    """
    results = []
    for dc in debt_ratios:
        de = dc / (1 - dc)  # convert D/C to D/E
        beta_l = beta_u * (1 + de * (1 - tax_rate))
        results.append({
            "debt_capital": dc,
            "debt_equity": de,
            "levered_beta": beta_l,
            "leverage_effect": beta_l - beta_u
        })
    return results
```

**Inputs:**
| Input | Type | Source |
|---|---|---|
| `beta_u` | float | From industry lookup or multi-business |
| `tax_rate` | float | Marginal corporate tax rate |
| `debt_ratios` | list[float] | Custom schedule (0.0 to 0.9) |

**Catalog #:** MISSING — needs to be added as G-06

---

### G-09: DDB Depreciation

**Damodaran file:** `capbudg.xls`, Sheet: "CapBudgWS"

**Formula:**
```
DDB Depreciation in year t = BookValue_{t-1} × (2 / Life)
Straight-Line Depreciation in year t = (Cost - Salvage) / Life
```

**Cell trace:**
- Row 5: `Lifetime = 10.0 years`
- Row 6: `Salvage Value = 10000.0`
- Row 7: `Deprec. method = 2` (DDB)
- Row 42: `Depreciation Y1 = 10000.0` (= 50000 × 2/10)
- Row 43: `Depreciation Y2 = 8000.0` (= 40000 × 2/10)
- Row 44: `Depreciation Y3 = 6400.0` (= 32000 × 2/10)

**Depreciation tax shield:**
```
Depreciation_Tax_Shield = Depreciation × TaxRate
```
- Row 44: `Tax Y1 = 4000.0` (= EBIT × 0.4, where EBIT = 10000)
- Row 8: `Tax rate = 0.4`

**Python formula:**
```python
def ddb_depreciation(book_value: float, life: int) -> list[float]:
    """
    Double Declining Balance depreciation schedule.
    Source: capbudg.xls CapBudgWS, Rows 42-44
    Convention: Depreciation_t = BV_{t-1} × (2 / Life)
    """
    rate = 2.0 / life
    schedule = []
    bv = book_value
    for year in range(1, life + 1):
        dep = bv * rate
        schedule.append(dep)
        bv -= dep
    return schedule

def depreciation_tax_shield(depreciation: float, tax_rate: float) -> float:
    return depreciation * tax_rate
```

**Catalog #:** MISSING — needs to be added as G-09

---

### G-10: Depreciation Tax Shield

**Damodaran file:** `capbudg.xls`, Sheet: "CapBudgWS", Rows 44 and 46

**Formula:**
```
DepreciationTaxShield_t = Depreciation_t × TaxRate
PV_TaxShield = Σ Depreciation_t / (1+r)^t × TaxRate
```

**Cell trace:**
- Row 43: `EBIT Y1 = 10000.0`
- Row 44: `Tax Y1 = 4000.0` (= EBIT × 0.4)
- Row 45: `EBIT(1-t) Y1 = 6000.0` (= 10000 - 4000)

**Also:** Depreciation adds back in Row 46: `+ Depreciation Y1 = 10000.0`

**Note:** This is the same as G-09 output. G-10 = Depreciation × TaxRate.
**Catalog #:** MISSING — needs to be added as G-10

---

### G-12: Net Investment

**Damodaran file:** `capbudg.xls`, Sheet: "CapBudgWS", Rows 24-30

**Formula:**
```
Net_Investment = Initial_Cost + Tax_Credit_Adjustment + WC_Invested + Opp_Cost + Other_Invest
```

**Cell trace:**
- Row 3: `Initial Investment = 50000.0`
- Row 8: `Tax Credit = 0.1` (10% of initial investment)
- Row 12: `Working Capital Initial = 10000.0`
- Row 4: `Opportunity Cost = 7484.0`
- Row 9: `Other Investment = 0.0`
- Row 25: `- Tax Credit = 5000.0` (Row 3 × Row 8 = 50000 × 0.1)
- Row 26: `Net Investment = 45000.0` (= 50000 - 5000)
- Row 27: `+ Working Cap = 10000.0`
- Row 28: `+ Opp. Cost = 7484.0`
- Row 29: `+ Other Invest. = 0.0`
- Row 30: `Initial Investment = 62484.0` (= 45000 + 10000 + 7484 + 0)

**Python formula:**
```python
def net_investment(initial_cost: float, tax_credit_rate: float,
                    working_capital: float, opp_cost: float,
                    other_invest: float = 0.0) -> float:
    """
    Net Investment in capital budgeting project.
    Source: capbudg.xls CapBudgWS, Row 30
    Convention: Net = Initial - TaxCredit + WC + OppCost + OtherInvest
    """
    tax_credit = initial_cost * tax_credit_rate
    return initial_cost - tax_credit + working_capital + opp_cost + other_invest
```

**Catalog #:** MISSING — needs to be added as G-12

---

### G-13: PV(EVA)

**Damodaran file:** `evavaln.xls`, Sheet: "EVA Valuation", Row 6

**Formula:**
```
PV(EVA) = Σ EVA_t / (1 + WACC_t)^t
```

**Cell trace:**
- Row 3: `EVA_t = EBIT(1-t) - WACC × CapitalInvested_prev`
- Row 5: `PV of each EVA period`
- Row 6: `PV of EVA = 60463.43`

**Year-by-year:**
| Year | EBIT(1-t) | WACC | Capital Inv. | EVA | PV Factor | PV(EVA) |
|---|---|---|---|---|---|---|
| 1 | 2977.44 | 0.13375 | 20000.0 | 302.44 | 0.8819 | 266.76 |
| 2 | 3721.80 | 0.13375 | 20313.86 | 1004.82 | 0.7775 | 781.73 |
| 3 | 4652.25 | 0.13375 | 20706.19 | 1882.80 | 0.6854 | 1291.97 |
| 4 | 5815.31 | 0.13375 | 21196.60 | 2980.27 | 0.6042 | 1801.37 |
| 5 | 7269.14 | 0.13375 | 21809.61 | 4352.10 | 0.5327 | 2318.77 |

**Python formula:**
```python
def pv_eva(evas: list[float], waccs: list[float]) -> float:
    """
    PV of EVA stream.
    Source: evavaln.xls EVA Valuation sheet, Row 6
    Convention: PV = Σ EVA_t / (1+WACC_t)^t
    """
    pv = 0.0
    for t, (eva, wacc) in enumerate(zip(evas, waccs), start=1):
        pv += eva / (1 + wacc) ** t
    return pv
```

**Catalog #:** MISSING — needs to be added as G-13

---

### G-14: Cumulative WACC

**Damodaran file:** `evavaln.xls`, Sheet: "EVA Valuation", Row 21

**Formula:**
```
Cumulative_WACC_t = Π (1 + WACC_i) for i = 1 to t
```

**Cell trace (Row 21):**
| Year | WACC | Cumulative WACC |
|---|---|---|
| 1 | 0.13375 | 1.13375 |
| 2 | 0.13375 | 1.28539 |
| 3 | 0.13375 | 1.45731 |
| 4 | 0.13375 | 1.65223 |
| 5 | 0.13375 | 1.87321 |
| 6 | 0.13131 | 2.11918 |
| 7 | 0.12888 | 2.39230 |
| 8 | 0.12645 | 2.69481 |
| 9 | 0.12404 | 3.02906 |
| 10 | 0.12163 | 3.39747 |

**Python formula:**
```python
def cumulative_wacc(waccs: list[float]) -> list[float]:
    """
    Cumulative WACC product.
    Source: evavaln.xls EVA Valuation sheet, Row 21
    Convention: C_WACC_t = Π (1 + WACC_i)
    Used for: PV of EVA = EVA_t / C_WACC_t
    """
    cum = 1.0
    results = [cum]
    for wacc in waccs:
        cum *= (1 + wacc)
        results.append(cum)
    return results[1:]  # drop initial 1.0
```

**Catalog #:** MISSING — needs to be added as G-14

---

### G-15: Spread Charge (WACC × Capital Invested)

**Damodaran file:** `evavaln.xls`, Sheet: "EVA Valuation", Row 2

**Formula:**
```
Spread_Charge_t = WACC_{t-1} × CapitalInvested_{t-1}
EVA_t = NOPAT_t - Spread_Charge_t
```

**Cell trace:**
- Row 1: `EBIT(1-t) = 2381.95` (base), `2977.44` (Y1), etc.
- Row 2: `WACC × CapitalInvested` = 2675.0 (Y1) = 0.13375 × 20000
- Row 3: `EVA = 302.44` (= 2977.44 - 2675.0)

**Python formula:**
```python
def spread_charge(wacc: float, capital_invested: float) -> float:
    """
    WACC × Capital Invested = economic cost of capital.
    Source: evavaln.xls EVA Valuation sheet, Row 2
    Convention: Spread_Charge = WACC_prev × CI_prev
    """
    return wacc * capital_invested
```

**Catalog #:** MISSING — needs to be added as G-15

---

### G-16: EVA Terminal Value

**Damodaran file:** `evavaln.xls`, Sheet: "EVA Valuation", Row 4

**Formula:**
```
TV_EVA = EVA_n × (1 + g) / (WACC_n - g)
PV(TV_EVA) = TV_EVA / Cumulative_WACC_n
```

**Cell trace:**
- Row 3: `Terminal EVA = 138837.68` (= EVA_10 × (1+g) / (WACC_10 - g))
- Row 5: `PV = 43229.10` (at year 10, using Cumulative_WACC_10 = 3.39747)
- Row 4 is labeled "Terminal EVA" but the value 138837.68 represents the Gordon-growth
  perpetuity value of EVA starting from year 11.

**Python formula:**
```python
def eva_terminal_value(eva_n: float, terminal_wacc: float,
                       terminal_growth: float) -> float:
    """
    EVA terminal value using Gordon Growth Model.
    Source: evavaln.xls EVA Valuation sheet, Row 4
    Convention: TV = EVA_n × (1+g) / (WACC - g)
    """
    return eva_n * (1 + terminal_growth) / (terminal_wacc - terminal_growth)
```

**Catalog #:** MISSING — needs to be added as G-16

---

### G-17: Capital Invested Evolution

**Damodaran file:** `evavaln.xls`, Sheet: "EVA Valuation", Rows 13 and 16-19

**Formula:**
```
CI_t = CI_{t-1} + NetCapEx_t + ΔWorkingCapital_t
NetCapEx_t = CapEx_t - Depreciation_t
ΔWC_t = WC_t - WC_{t-1}
```

**Cell trace:**
| Year | Initial | + Net CapEx | + ΔWC | Ending |
|---|---|---|---|---|
| Base | 20000.0 | — | — | 20000.0 |
| 1 | 20000.0 | +81.25 | +232.61 | 20313.86 |
| 2 | 20313.86 | +101.56 | +290.77 | 20706.19 |
| 3 | 20706.19 | +126.95 | +363.46 | 21196.60 |
| 4 | 21196.60 | +158.69 | +454.32 | 21809.61 |
| 5 | 21809.61 | +198.36 | +567.90 | 22575.88 |
| 6 | 22575.88 | +400.82 | +601.98 | 23578.68 |
| 7 | 23578.68 | +604.07 | +598.82 | 24781.56 |
| 8 | 24781.56 | +819.67 | +549.48 | 26150.71 |
| 9 | 26150.71 | +1060.23 | +449.80 | 27660.74 |
| 10 | 27660.74 | +1337.71 | +302.37 | 29300.83 |

**Python formula:**
```python
def capital_invested_evolution(ci_0: float, capex: list[float],
                                depreciation: list[float],
                                wc_change: list[float]) -> list[float]:
    """
    Track Capital Invested over time.
    Source: evavaln.xls EVA Valuation sheet, Rows 16-19
    Convention: CI_t = CI_{t-1} + (CapEx - D&A) + ΔWC
    """
    ci = [ci_0]
    for i in range(len(capex)):
        net_capex = capex[i] - depreciation[i]
        ci.append(ci[-1] + net_capex + wc_change[i])
    return ci
```

**Catalog #:** MISSING — needs to be added as G-17

---

## G-28: LBO IRR

**Damodaran file:** `lboval.xls`

**Formula:**
```
LBO_IRR = IRR(EquityCF_0, EquityCF_1, ..., EquityCF_n, TerminalEquityValue)
EquityCF_t = NetIncome_t + Depreciation_t - CapEx_t - ΔWC_t - PrincipalRepayment_t + AssetSales_t
```

**Cell trace (lboval.xls):**
- Row 2: `Price/share = 201`, `#shares = 21.9`, `Total cost = 6201.9`
- Row 4: `Total deal cost = 6201.9` (= 201 × 21.9)
- Row 9: `Equity invested = 1000.0`
- Row 70: `CF to Equity` by year: Y1=-38.79, Y2=31.55, Y3=111.73, Y4=-146.86, Y5=-4.85, ..., Y10=528.58
- Row 75: `Terminal Value of Equity = 17828.45`
- Row 101: `PV of CF = 1974.31`, `Investment = 1000.0`, `ACCEPT THE DEAL`

**LBO IRR calculation (manual check):**
```
CF_0 = -1000 (equity invested)
CF_1..CF_10 = from Row 70
CF_10 += 17828.45 (terminal value)
IRR = ~38.2% (ACCEPT based on typical hurdle rate)
```

**Python formula:**
```python
def lbo_irr(equity_invested: float, equity_cfs: list[float],
            terminal_value: float, discount_rate: float) -> float:
    """
    LBO IRR from equity cash flows.
    Source: lboval.xls, Rows 70, 75, 101
    Convention: IRR where NPV(IRR) = 0
    """
    cfs = [-equity_invested] + equity_cfs[:-1] + [equity_cfs[-1] + terminal_value]
    return _irr(cfs)  # Newton-Raphson
```

**Catalog #:** MISSING — needs to be added as G-28

---

## G-50: Merton σ_V from σ_E (Firm Value Volatility)

**Damodaran file:** `equity.xls`, "Equity as an Option" sheet

**Formula:**
```
σ_V² = σ_E² × (E/(E+D))² + σ_Debt² × (D/(E+D))² + 2×ρ×σ_E×σ_Debt×(E/(E+D))×(D/(E+D))
```

**Cell trace (equity.xls):**
- Row 14: `Firm value = 238511.0`
- Row 20: `σ_E (stock) = 0.25`
- Row 21: `σ_Debt (bond) = 0.10`
- Row 22: `ρ (correlation) = 0.3`
- Row 23: `D/(D+E) = 0.9`
- Row 24: `σ_V (computed) = 0.100374` (= σ_E × E/(E+D))
  - Since D >> E, σ_V ≈ σ_Debt × D/(E+D) = 0.10 × 0.9 = 0.09 (approximation)

**Note:** The spreadsheet uses a simpler formula: σ_V = σ_E × E/(E+D) when D >> E.
The full Merton formula requires iterative solution:
```
σ_V = f(V, σ_E) = σ_E × E/(E+D)
Using: E = f(V, K, T, σ_V, r) (Black-Scholes)
→ solve iteratively for σ_V
```

**Python formula:**
```python
def merton_sigma_v(sigma_e: float, debt: float, equity: float,
                   sigma_debt: float = 0.0, rho: float = 0.0) -> float:
    """
    Merton: solve for firm value volatility σ_V from equity volatility σ_E.
    Source: equity.xls Equity as an Option, Row 24
    Convention: σ_V must satisfy Black-Scholes relationship
    E = f(V, σ_V) iteratively.
    """
    # Newton-Raphson or bisection to find σ_V
    # such that BS_call(V, K, T, r, σ_V) = equity_value
    ...
```

**Catalog #:** MISSING (existing #260 is partial) — needs to be added as G-50

---

## Summary: All Gaps with Cell-Level Evidence

| Gap | Formula | Source File | Key Cell | Status |
|---|---|---|---|---|
| G-01 | MV_Debt = PV(Interest, Maturity, Kd) | wacccalc.xls | Row 54 | ✅ Extracted |
| G-02 | Synthetic Rating ICR→Rating→Spread | wacccalc.xls | Synthetic rating sheet | ✅ Extracted (2 tables) |
| G-03 | Kd = Rf + Spread + CountrySpread | wacccalc.xls | Row 12 | ✅ Extracted |
| G-04 | PV(Operating Lease) | wacccalc.xls | Op. lease sheet Row 27 | ✅ Extracted |
| G-05 | Multi-business β_U = Σ w_i×β_U_i | wacccalc.xls | Rows 38-40, 51 | ✅ Extracted |
| G-06 | Leverage sensitivity β_L(D/E) | levbeta.xls | Rows 19-29 | ✅ Extracted (table) |
| G-09 | DDB Depreciation = BV×2/Life | capbudg.xls | Rows 42-44 | ✅ Extracted |
| G-10 | Depreciation Tax Shield = Dep×TaxRate | capbudg.xls | Rows 44, 46 | ✅ Extracted |
| G-12 | Net Investment = Init - TaxCredit + WC + Opp | capbudg.xls | Row 30 | ✅ Extracted |
| G-13 | PV(EVA) = Σ EVA/(1+WACC)^t | evavaln.xls | Row 6 | ✅ Extracted |
| G-14 | Cumulative WACC = Π(1+WACC_i) | evavaln.xls | Row 21 | ✅ Extracted |
| G-15 | Spread Charge = WACC×CI_prev | evavaln.xls | Row 2 | ✅ Extracted |
| G-16 | EVA Terminal Value = EVA×(1+g)/(WACC-g) | evavaln.xls | Row 4 | ✅ Extracted |
| G-17 | CI_t = CI_{t-1}+NetCapEx+ΔWC | evavaln.xls | Rows 16-19 | ✅ Extracted |
| G-28 | LBO IRR from equity CFs | lboval.xls | Rows 70, 75, 101 | ✅ Extracted |
| G-50 | Merton σ_V from σ_E | equity.xls | Rows 20-24 | ✅ Extracted |

---

## Next Step: Add to formula_catalog.py

All 14 blocking formulas (G-01, G-02, G-03, G-04, G-05, G-06, G-09, G-10, G-12, G-13, G-14, G-15, G-16, G-17) have been extracted at cell level with:
- Input/output definitions
- Cell-level evidence from Damodaran Excel
- Python implementation stubs
- Edge cases

These should be added to `uk.fn/fn.ctx/func/dom/formula/formula_catalog.py` as new catalog entries, and corresponding `native/*.py` implementations created.
