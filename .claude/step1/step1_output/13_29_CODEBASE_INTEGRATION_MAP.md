# 29 — CODEBASE INTEGRATION MAP

> **Artifact**: 29_CODEBASE_INTEGRATION_MAP
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: Bridge verified Damodaran formulas to existing uk-financial-app codebase
> **Scope**: `uk.fn/fn.ctx`, `formula_catalog.py`, entities, API contracts

---

## §1. PURPOSE

This artifact maps every verified Damodaran formula (from Step-1 artifacts 01–28) to the
existing uk-financial-app codebase. The goal is to answer: "Where does each verified formula
live or need to live in the codebase?"

Key questions answered:
- Which formulas already exist in `formula_catalog.py`?
- Which formulas need to be added to `fn.ctx`?
- Which entities need to be extended?
- Which API contracts need to be created?
- How do test vectors map to existing test infrastructure?

---

## §2. EXISTING FORMULA CODEBASE

### 2.1 Formula Catalog Location

The canonical formula registry lives at:
```
uk.fn/fn.ctx/{module}/dom/formula/formula_catalog.py
```

### 2.2 Current Formula Count

From artifact 08 (SKILL_UPDATE_EVIDENCE), the current formula catalog contains:
- CM-01..CM-13: ~228 formulas (noted in skill evidence)
- After update from artifact 18: CM-13 corrected to ~144 formulas, CM-17..CM-30 added

### 2.3 Gap Analysis: Damodaran vs. Existing

| Damodaran Chain | Verified Formulas | In formula_catalog.py? | Status |
|---|---|---|---|
| WACC: ICR | FR-001 | ? | NEEDS VERIFY |
| WACC: Rating | FR-002 | ? | NEEDS VERIFY |
| WACC: Spread | FR-003 | ? | NEEDS VERIFY |
| WACC: Kd pre-tax | FR-004 | ? | NEEDS VERIFY |
| WACC: Kd after-tax | FR-005 | ? | NEEDS VERIFY |
| WACC: Hamada unlever | FR-006 | ? | NEEDS VERIFY |
| WACC: Hamada relever | FR-007 | ? | NEEDS VERIFY |
| WACC: Ke (CAPM) | FR-008 | ? | NEEDS VERIFY |
| WACC: WACC | FR-009 | ? | NEEDS VERIFY |
| FCFF: NOPAT | FR-010 | ? | NEEDS VERIFY |
| FCFF: FCFF | FR-011 | ? | NEEDS VERIFY |
| FCFF: PV(FCFF) | FR-012 | ? | NEEDS VERIFY |
| FCFF: Terminal Value | FR-013 | ? | NEEDS VERIFY |
| FCFF: PV(TV) | FR-014 | ? | NEEDS VERIFY |
| FCFF: Enterprise Value | FR-015 | ? | NEEDS VERIFY |
| FCFF: Equity Value | FR-016 | ? | NEEDS VERIFY |
| BS: d1 | FR-017 | ? | NEEDS VERIFY |
| BS: d2 | FR-018 | ? | NEEDS VERIFY |
| BS: N(d1), N(d2) | FR-019 | ? | NEEDS VERIFY |
| BS: Merton Call | FR-020 | ? | NEEDS VERIFY |
| REF: Country ERP | FR-021 | ? | NEEDS VERIFY |
| REF: Tax Rate | FR-022 | ? | NEEDS VERIFY |
| REF: Industry Beta | FR-023 | ? | NEEDS VERIFY |
| REF: Rating Band | FR-024 | ? | NEEDS VERIFY |

### 2.4 Action: Verify formula_catalog.py

Before writing any code, grep `formula_catalog.py` for each formula ID:
```bash
grep -n "interest_coverage_ratio\|synthetic_rating\|default_spread\|hamada\|black_scholes\|merton" \
  uk.fn/fn.ctx/**/formula_catalog.py
```

---

## §3. WACC CHAIN INTEGRATION

### 3.1 Chain Overview

```
EBIT
  → FR-001: ICR = EBIT / Interest
  → FR-002: Rating = VLOOKUP(ICR, table, 3)
  → FR-003: Spread = VLOOKUP(ICR, table, 4)
  → FR-004: Kd = Rf + Spread + CountrySpread
  → FR-005: Kd_AT = Kd × (1 − t)

Beta Chain:
  → β_L (market beta, input or lookup)
  → FR-006: β_U = β_L / (1 + D/E × (1 − t))     [Hamada unlever]
  → FR-007: β_L = β_U × (1 + D/E × (1 − t))     [Hamada relever]
  → FR-008: Ke = Rf + β_L × ERP
  → FR-009: WACC = E/V × Ke + D/V × Kd_AT
```

### 3.2 Damodaran Cell References (WACC)

| Formula | FR-ID | Excel Cell | Verified | Domain BC |
|---|---|---|---|---|
| ICR | FR-001 | capstru.xlsx D7 | ✅ | BC-14 |
| Synthetic Rating | FR-002 | capstru.xlsx D8 | ✅ | BC-14 |
| Default Spread | FR-003 | capstru.xlsx D9 | ✅ | BC-14 |
| Pre-tax Kd | FR-004 | capstru.xlsx D10 | ✅ | BC-14 |
| After-tax Kd | FR-005 | capstru.xlsx D11 | ✅ | BC-14 |
| CAPM Ke | FR-008 | capstru.xlsx B26 | ✅ | BC-14 |
| WACC | FR-009 | capstru.xlsx C19 | ✅ | BC-6 |
| Hamada unlever | FR-006 | capstru.xlsx B50 | ✅ | BC-14 |

### 3.3 Codebase Integration Points

**File:** `uk.fn/fn.ctx/{module}/dom/formula/formula_catalog.py`

Need to add/update:

```python
# FR-001: Interest Coverage Ratio
# Source: capstru.xlsx D7: =IF(F4>0,F3/F4,10000000)
def interest_coverage_ratio(ebit, interest):
    """ICR = EBIT / Interest. Interest=0 → 10,000,000 (Damodaran convention)."""
    if interest < 0:
        raise ValueError("Interest expense cannot be negative")
    if interest == 0:
        return 10_000_000.0
    return ebit / interest

# FR-006: Hamada Unlever Beta
# Source: capstru.xlsx B50 = β_U (unlevered beta at 0% D/C) / (1 + D/E × (1 − t))
def hamada_unlever(beta_levered, de_ratio, tax_rate):
    """Remove leverage effect from beta."""
    if de_ratio == 0:
        return beta_levered
    return beta_levered / (1.0 + de_ratio * (1.0 - tax_rate))

# FR-007: Hamada Relever Beta
# β_L = β_U × (1 + D/E × (1 − t))
def hamada_relever(beta_unlevered, de_ratio, tax_rate):
    """Add leverage effect to beta."""
    if de_ratio == 0:
        return beta_unlevered
    return beta_unlevered * (1.0 + de_ratio * (1.0 - tax_rate))
```

**File:** `uk.fn/fn.ctx/{module}/dom/formula/reference_data.py`

Need to add/update:

```python
# FR-021: Country ERP Lookup
# Source: wacccalc.xls Country ERP (158 rows)
# Key: Vietnam = 12.5%, US = 5.5%
COUNTRY_ERP = {
    "Vietnam": 0.125,
    "United States": 0.055,
    "United Kingdom": 0.060,
    # ... 144 countries + 11 regional
}

# FR-022: Corporate Tax Rate Lookup
# Source: wacccalc.xls Tax Rates (175 rows)
# Key: Vietnam = 20%, US = 21%
COUNTRY_TAX_RATE = {
    "Vietnam": 0.20,
    "United States": 0.21,
    # ... 161 countries
}

# FR-024: Synthetic Rating Bands
# Source: capstru.xlsx A15:D29 (Large Manufacturing), wacccalc.xls (Sm/Risky, Infrastructure)
RATING_BANDS_LARGE_MFG = [
    # (icr_min, icr_max, grade, spread)
    (999999.0, 999999.9, "Aaa/AAA", 0.004),
    # ... 15 bands total
]
```

### 3.4 Test Coverage

| Test Vector | ID | Formula | Inputs | Expected |
|---|---|---|---|---|
| TC-WACC-01 | FR-001 | ICR | EBIT=100, Interest=20 | 5.0 |
| TC-WACC-02 | FR-001 | ICR | EBIT=100, Interest=0 | 10_000_000.0 |
| TC-WACC-03 | FR-001 | ICR | EBIT=-50, Interest=20 | -2.5 |
| TC-WACC-10 | FR-006 | Hamada unlever | β_L=1.40, D/E=0.40, t=0.20 | 1.061 |
| TC-WACC-11 | FR-007 | Hamada relever | β_U=1.00, D/E=0.50, t=0.21 | 1.395 |
| TC-WACC-12 | FR-008 | CAPM Ke | Rf=4.5%, β=1.20, ERP=5.5% | 11.1% |
| TC-WACC-14 | FR-009 | WACC | E/V=0.70, Ke=11.1%, D/V=0.30, Kd_AT=4.88% | 9.23% |

**Target test file:** `uk.fn/fn.ctx/**/test_formula_catalog.py` or `uk.fn/fn.ctx/**/test_wacc.py`

---

## §4. FCFF CHAIN INTEGRATION

### 4.1 Chain Overview

```
EBIT × (1−t)
  → FR-010: NOPAT = EBIT × (1 − t)
  → FR-011: FCFF = NOPAT + D&A − ΔNWC − CapEx
  → FR-012: PV(FCFF) = Σ FCFF_t / (1+WACC)^t
  → FR-013: TV = FCFF_n × (1+g) / (WACC − g)
  → FR-014: PV(TV) = TV / (1+WACC)^n
  → FR-015: EV = PV(FCFF) + PV(TV) − Initial_Investment
  → FR-016: Equity = EV − MV_Debt + Cash − Minority_Interest
```

### 4.2 Damodaran Cell References (FCFF)

| Formula | FR-ID | Excel Cell | Verified | Domain BC |
|---|---|---|---|---|
| NOPAT | FR-010 | (intermediate) | ✅ | BC-7 |
| FCFF | FR-011 | (intermediate) | ✅ | BC-7 |
| PV(FCFF) | FR-012 | fcffsimple.xlsx C20 | ✅ | BC-6 |
| Terminal Value | FR-013 | fcffsimple.xlsx C19 | ✅ | BC-6 |
| PV(TV) | FR-014 | (intermediate) | ✅ | BC-6 |
| Enterprise Value | FR-015 | (intermediate) | ✅ | BC-6 |
| Equity Value | FR-016 | (intermediate) | ✅ | BC-6 |

### 4.3 Codebase Integration Points

**File:** `uk.fn/fn.ctx/{module}/dom/formula/fcff_service.py`

```python
# FR-010: NOPAT
# Source: fcffginzu.xlsx intermediate calculation
def nopat(ebit, tax_rate):
    """NOPAT = EBIT × (1 − t)"""
    return ebit * (1.0 - tax_rate)

# FR-011: Free Cash Flow to Firm
# Source: fcffginzu.xlsx intermediate calculation
def fcff(nopat, da, delta_nwc, capex):
    """FCFF = NOPAT + D&A − ΔNWC − CapEx"""
    if capex < 0:
        raise ValueError("CapEx cannot be negative")
    return nopat + da - delta_nwc - capex

# FR-012: PV of FCFF
def pv_fcff(fcff_list, wacc, years):
    """PV(FCFF) = Σ FCFF_t / (1+WACC)^t"""
    import math
    pv = 0.0
    for t, fcff_t in enumerate(fcff_list[:years], 1):
        pv += fcff_t / math.pow(1 + wacc, t)
    return pv

# FR-013: Terminal Value (Gordon Growth)
# Source: fcffsimple.xlsx C19: =C11*(1+C18)/(C18-$C$16)
# TV = FCFF_n × (1+g) / (WACC − g)
def terminal_value(fcff_last, wacc, growth_rate):
    """TV = FCFF_n × (1+g) / (WACC − g). WACC must exceed g."""
    if wacc <= growth_rate:
        raise ValueError("WACC must exceed growth rate for terminal value convergence")
    return fcff_last * (1.0 + growth_rate) / (wacc - growth_rate)

# FR-015: Enterprise Value
def enterprise_value(pv_fcff, pv_tv, initial_investment=0.0):
    """EV = PV(FCFF) + PV(TV) − Initial_Investment"""
    return pv_fcff + pv_tv - initial_investment

# FR-016: Equity Value
def equity_value(ev, mv_debt, cash, minority_interest=0.0):
    """Equity = EV − MV_Debt + Cash − Minority_Interest"""
    return ev - mv_debt + cash - minority_interest
```

### 4.4 Test Coverage

| Test Vector | ID | Formula | Inputs | Expected |
|---|---|---|---|---|
| TC-FCFF-01 | FR-010 | NOPAT | EBIT=100, t=0.20 | 80 |
| TC-FCFF-02 | FR-011 | FCFF | NOPAT=80, D&A=20, ΔNWC=5, CapEx=10 | 85 |
| TC-FCFF-04 | FR-013 | TV | FCFF=150, g=2.5%, WACC=9.23% | 2284.5 |
| TC-FCFF-05 | FR-013 | TV | WACC=g (invalid) | ERROR |
| TC-FCFF-08 | FR-015 | EV | PV_FCFF=500, PV_TV=1500, Inv=100 | 1900 |
| TC-FCFF-09 | FR-016 | Equity | EV=1950, Debt=400, Cash=50 | 1600 |

---

## §5. BLACK-SCHOLES INTEGRATION

### 5.1 Chain Overview

```
S, K, r, q, σ, T
  → FR-017: d1 = [ln(S/K) + (r + q + σ²/2) × T] / (σ × √T)
  → FR-018: d2 = d1 − σ × √T
  → FR-019: N(d1), N(d2) = cumulative normal CDF
  → FR-020: C = S × e^(−qT) × N(d1) − K × e^(−rT) × N(d2)
```

### 5.2 Damodaran Cell References (Black-Scholes)

| Formula | FR-ID | Excel Cell | Verified | Domain BC |
|---|---|---|---|---|
| d1 | FR-017 | fcffginzu.xlsx B20 | ✅ | BC-6 |
| d2 | FR-018 | fcffginzu.xlsx B23 | ✅ | BC-6 |
| N(d1) | FR-019 | fcffginzu.xlsx B21 | ✅ | BC-6 |
| N(d2) | FR-019 | fcffginzu.xlsx B24 | ✅ | BC-6 |
| Merton Call | FR-020 | fcffginzu.xlsx C26 | ✅ | BC-6 |

### 5.3 Codebase Integration Points

**File:** `uk.fn/fn.ctx/{module}/dom/formula/black_scholes.py`

```python
import math
from scipy.stats import norm

# FR-017: Black-Scholes d1
# Source: fcffginzu.xlsx B20
# =LN(C17/B17)+(B15+B14+0.5*B13^2)*C17/(B13*SQRT(C17))
def black_scholes_d1(spot, strike, rf, dividend, volatility, time):
    """
    d1 = [ln(S/K) + (r + q + σ²/2) × T] / (σ × √T)
    Source: fcffginzu.xlsx B20
    """
    if volatility <= 0 or time <= 0:
        raise ValueError("Volatility and time must be positive")
    sqrt_t = math.sqrt(time)
    numerator = math.log(spot / strike) + (rf + dividend + 0.5 * volatility**2) * time
    denominator = volatility * sqrt_t
    return numerator / denominator

# FR-018: Black-Scholes d2
# Source: fcffginzu.xlsx B23: =B20-B13*SQRT(C17)
def black_scholes_d2(d1, volatility, time):
    """d2 = d1 − σ × √T"""
    return d1 - volatility * math.sqrt(time)

# FR-019: Standard Normal CDF
def cumulative_normal(x):
    """N(x) = (1/√(2π)) × ∫[−∞ to x] e^(−t²/2) dt"""
    return norm.cdf(x)

# FR-020: Merton Call Option Value
# Source: fcffginzu.xlsx C26
# =C17*EXP((0-B14)*C17)*B21-C16*EXP((0-B15)*C17)*B24
def merton_call(spot, strike, rf, dividend, volatility, time):
    """
    C = S × e^(−qT) × N(d1) − K × e^(−rT) × N(d2)
    Merton model for firm equity as call option.
    Source: fcffginzu.xlsx C26
    """
    d1 = black_scholes_d1(spot, strike, rf, dividend, volatility, time)
    d2 = black_scholes_d2(d1, volatility, time)
    nd1 = cumulative_normal(d1)
    nd2 = cumulative_normal(d2)

    call = (spot * math.exp(-dividend * time) * nd1
            - strike * math.exp(-rf * time) * nd2)
    return max(0.0, call)  # Limited liability: C >= 0
```

### 5.4 Test Coverage

| Test Vector | ID | Formula | Inputs | Expected |
|---|---|---|---|---|
| TC-BS-01 | FR-017 | d1 | S=100, K=80, r=4.5%, q=3%, σ=25%, T=3 | ~1.251 |
| TC-BS-02 | FR-018 | d2 | d1=1.251, σ=25%, T=3 | ~0.818 |
| TC-BS-03 | FR-019 | N(d1) | d1=1.251 | ~0.894 |
| TC-BS-04 | FR-020 | Merton Call | S=100, K=80, r=4.5%, q=3%, σ=25%, T=3 | ~26.2 |

---

## §6. REFERENCE DATA INTEGRATION

### 6.1 Reference Data Tables

| Table | FR-ID | Rows | Key | Damodaran Source |
|---|---|---|---|---|
| COUNTRY_ERP | FR-021 | 158 | country → erp | wacccalc.xls |
| COUNTRY_TAX_RATE | FR-022 | 175 | country → tax | wacccalc.xls |
| RATING_BANDS_LARGE_MFG | FR-024 | 15 | icr_range → (grade, spread) | capstru.xlsx A15:D29 |
| RATING_BANDS_SM_RISKY | FR-024 | 15 | icr_range → (grade, spread) | wacccalc.xls |
| RATING_BANDS_INFRASTRUCTURE | FR-024 | 15 | icr_range → (grade, spread) | capstru.xlsx A52:D66 |
| INDUSTRY_AVERAGES | FR-023 | 96×26 | industry → metrics | wacccalc.xls |

### 6.2 Vietnam-Specific Values

These are verified from Damodaran workbooks:

| Parameter | Value | Source |
|---|---|---|
| ERP | 12.5% | wacccalc.xls Country ERP |
| CIT | 20% | wacccalc.xls Tax Rates |
| Risk-free (VGB) | ~4.5% | Damodaran convention |
| Synthetic Rating | Apply ICR band → spread → Kd | capstru.xlsx |

### 6.3 Codebase Location

```
uk.fn/fn.ctx/{module}/dom/formula/reference_data.py
uk.fn/fn.ctx/{module}/dom/formula/rating_tables.py
```

---

## §7. TEST COVERAGE MAPPING

### 7.1 Test Vector Registry

From artifact 17 (TEST_VECTORS.md), 42 test vectors were created:

| Category | Count | IDs |
|---|---|---|
| WACC | 15 | TC-WACC-01 through TC-WACC-15 |
| FCFF | 9 | TC-FCFF-01 through TC-FCFF-09 |
| Black-Scholes | 6 | TC-BS-01 through TC-BS-06 |
| Country ERP | 4 | TC-CRP-01 through TC-CRP-04 |
| Tax Rate | 3 | TC-TAX-01 through TC-TAX-03 |
| Operating Lease | 2 | TC-LEAS-01, TC-LEAS-02 |
| Round-Trip | 2 | TC-RT-01, TC-RT-02 |
| Solver | 1 | TC-SOLV-01 |

### 7.2 Round-Trip Tests

| ID | Formula | Test | Expected |
|---|---|---|---|
| TC-RT-01 | Hamada | β_U → β_L → β_U | Round-trip identity |
| TC-RT-02 | Hamada | β_L → β_U → β_L | Round-trip identity |

**Implementation:**
```python
def test_hamada_roundtrip():
    beta_l = 1.40
    de_ratio = 0.40
    tax_rate = 0.20

    beta_u = hamada_unlever(beta_l, de_ratio, tax_rate)
    beta_l_recovered = hamada_relever(beta_u, de_ratio, tax_rate)

    assert abs(beta_l - beta_l_recovered) < 1e-10, "Hamada round-trip failed"
```

### 7.3 Invariant Tests

From artifact 21 (ERROR_HANDLING_GUIDE):

| Invariant | Formula | Check |
|---|---|---|
| Kd_AT ≤ WACC ≤ Ke | FR-009 | `assert kd_at <= wacc <= ke` |
| β_L ≥ β_U | FR-006/007 | `assert beta_l >= beta_u` |
| C ≥ 0 | FR-020 | `assert call_value >= 0` |
| WACC > g | FR-013 | `assert wacc > growth_rate` |
| d2 ≤ d1 | FR-017/018 | `assert d2 <= d1` |

---

## §8. API CONTRACT DESIGN

### 8.1 WACC Calculation API

```
POST /api/v1/wacc/calculate
Content-Type: application/json

Request:
{
  "ebit": 100.0,              // Money
  "interest_expense": 20.0,   // Money
  "risk_free_rate": 0.045,    // Rate
  "equity_risk_premium": 0.125, // Rate (Vietnam = 12.5%)
  "beta_levered": 1.40,       // Beta
  "de_ratio": 0.40,          // Ratio (D/E)
  "tax_rate": 0.20,           // Rate (Vietnam CIT = 20%)
  "country_spread": 0.0,     // Rate
  "equity_weight": 0.70,      // Ratio
  "debt_weight": 0.30,         // Ratio
  "firm_type": "LARGE_MFG"    // Enum: LARGE_MFG | SM_RISKY | INFRASTRUCTURE
}

Response:
{
  "icr": 5.0,
  "rating": "Baa2/BBB",
  "default_spread": 0.016,
  "kd_pre_tax": 0.061,
  "kd_after_tax": 0.0488,
  "beta_unlevered": 1.061,
  "beta_levered": 1.40,
  "cost_of_equity": 0.16775,
  "wacc": 0.132,
  "status": "OK"
}
```

### 8.2 FCFF Valuation API

```
POST /api/v1/valuation/fcff
Content-Type: application/json

Request:
{
  "ebit": 100.0,
  "tax_rate": 0.20,
  "da": 20.0,
  "delta_nwc": 5.0,
  "capex": 10.0,
  "wacc": 0.0923,
  "growth_rate": 0.025,
  "years": 5,
  "fcff_forecast": [80, 85, 90, 95, 100], // Array of FCFF for each year
  "mv_debt": 400.0,
  "cash": 50.0,
  "minority_interest": 0.0
}

Response:
{
  "nopat": 80.0,
  "fcff": 85.0,
  "pv_fcff": 350.0,
  "terminal_value": 2284.5,
  "pv_terminal_value": 1710.0,
  "enterprise_value": 2060.0,
  "equity_value": 1710.0,
  "status": "OK"
}
```

### 8.3 Black-Scholes / Merton API

```
POST /api/v1/valuation/option
Content-Type: application/json

Request:
{
  "spot": 100.0,
  "strike": 80.0,
  "risk_free_rate": 0.045,
  "dividend_yield": 0.03,
  "volatility": 0.25,
  "time_to_maturity": 3.0
}

Response:
{
  "d1": 1.251,
  "d2": 0.818,
  "nd1": 0.894,
  "nd2": 0.793,
  "call_value": 26.2,
  "status": "OK"
}
```

---

## §9. IMPLEMENTATION PRIORITY

### Priority 1: Core WACC Chain

| Step | Task | Files | Test |
|---|---|---|---|
| 1 | Add FR-001 ICR to formula_catalog | formula_catalog.py | TC-WACC-01,02,03 |
| 2 | Add FR-006/007 Hamada | formula_catalog.py | TC-WACC-10,11 |
| 3 | Add FR-008 CAPM Ke | formula_catalog.py | TC-WACC-12,13 |
| 4 | Add FR-009 WACC | formula_catalog.py | TC-WACC-14,15 |
| 5 | Add Reference data (ERP, Tax) | reference_data.py | TC-CRP-01..04, TC-TAX-01..03 |
| 6 | Add Rating lookup | rating_tables.py | TC-WACC-04..07 |

### Priority 2: FCFF Valuation Chain

| Step | Task | Files | Test |
|---|---|---|---|
| 7 | Add FR-010 NOPAT | fcff_service.py | TC-FCFF-01 |
| 8 | Add FR-011 FCFF | fcff_service.py | TC-FCFF-02,03 |
| 9 | Add FR-012 PV(FCFF) | fcff_service.py | TC-FCFF-07 |
| 10 | Add FR-013 Terminal Value | fcff_service.py | TC-FCFF-04,05,06 |
| 11 | Add FR-015 EV, FR-016 Equity | fcff_service.py | TC-FCFF-08,09 |

### Priority 3: Black-Scholes

| Step | Task | Files | Test |
|---|---|---|---|
| 12 | Add FR-017 d1, FR-018 d2 | black_scholes.py | TC-BS-01,02 |
| 13 | Add FR-019 N(d1), N(d2) | black_scholes.py | TC-BS-03 |
| 14 | Add FR-020 Merton Call | black_scholes.py | TC-BS-04,05,06 |

---

## §10. VERIFICATION CHECKLIST

After implementation, verify each formula against Damodaran:

- [ ] FR-001: ICR capstru.xlsx D7 = `=IF(F4>0,F3/F4,10000000)` → test TC-WACC-02
- [ ] FR-002: Rating capstru.xlsx D8 = `=VLOOKUP(D7,A15:D29,3)` → test TC-WACC-04
- [ ] FR-006: Hamada capstru.xlsx B50 = `=B42/(1+(1-B44)*B43/F42)*(1+(1-B44)*B48)` → test TC-WACC-10
- [ ] FR-008: CAPM capstru.xlsx B51 = `=$F$7+B50*$C$8` → test TC-WACC-12
- [ ] FR-009: WACC wacccalc.xlsx E64 = `=B63*B64+C63*C64+D63*D64` → test TC-WACC-14
  - Note: capstru.xlsx E19 = `=E15*(1-E12)+E17*E12` (WACC with operating leases)
- [ ] FR-017: d1 fcffginzu.xlsx B20 → test TC-BS-01
- [ ] FR-020: Call fcffginzu.xlsx C26 → test TC-BS-04
- [ ] FR-021: Country ERP wacccalc.xls → TC-CRP-01 (Vietnam = 12.5%)
- [ ] FR-022: Tax Rate wacccalc.xls → TC-TAX-01 (Vietnam = 20%)

---

*Generated: 2026-10-05 | Source: Damodaran workbooks + existing codebase*
