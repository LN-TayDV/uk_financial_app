# 16 — REGULATORY BRIDGES

> **Artifact**: 16_REGULATORY_BRIDGES
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: How Damodaran's US-centric methodology maps to Vietnamese regulatory context
> **Scope**: VAS, Thông tư 200, Transfer pricing, Lease accounting, Tax rules

---

## §1. MAPPING FRAMEWORK

```
Damodaran methodology (US-centric)
    ↓ ADJUSTMENT
Vietnamese regulatory context (VAS/Thông tư)
    ↓ DECISION
Reconciled approach for uk-financial-app
```

---

## §2. INTEREST COVERAGE RATIO BRIDGE

### 2.1 Damodaran Definition

```
Formula:  ICR = EBIT / Interest Expense
Source:   capstru.xlsx Default Spreads D7: =IF(F4>0,F3/F4,10000000)

EBIT definition (Damodaran):
  = Operating Income before Interest and Tax
  = Revenue − Operating Expenses
  = What remains to pay interest and taxes

Interest definition (Damodaran):
  = Total interest expense (all debt instruments)
  = For financial firms: long-term interest only
  = Operating lease interest: converted to debt equivalent
```

### 2.2 Vietnamese Regulatory Context

```
VAS #:
  Interest expense = Chi phí lãi vay
  Must be GREATER THAN the amount actually paid (accrual basis)
  Related-party interest: must be at arm's length (Thông tư 200/2014)
  Capitalized interest: some cases allowed under VAS

Thông tư 200/2014/TT-BTC:
  Interest that MUST be expensed:
    - Interest on borrowings for operational purposes
    - Interest on short-term working capital
  Interest that MAY be capitalized:
    - Interest during construction/qualifying asset period
    - Subject to VAS/IFRS rules

Vietnamese Interest Coverage:
  Numerator: Lợi nhuận trước lãi vay và thuế (EBIT)
           = Lợi nhuận gộp − Chi phí bán hàng − Chi phí quản lý
  Denominator: Chi phí lãi vay phải trả trong kỳ
```

### 2.3 Adjustment Bridge

```
ADJUSTMENT: ICR_adjusted = EBIT_adjusted / Interest_adjusted

Where:
  EBIT_adjusted = EBIT_reported + Capitalized_interest_reversed + Related_party_adjustments

  Interest_adjusted =
    + Interest_reported (always included)
    + Implied interest on operating leases (VAS treatment)
    + Related-party interest above arm's length (deductible portion only)

  For VAS compliance:
    - Use Lợi nhuận trước lãi vay và thuế (EBIT) as reported
    - Exclude capitalized interest from EBIT (if it was added back)
    - Include actual cash interest paid + accrual adjustments
```

---

## §3. SYNTHETIC RATING BRIDGE

### 3.1 Damodaran Rating Tables

```
Large Manufacturing: 15 ICR bands, spreads 0.4%–12%
Smaller/Risky:       15 ICR bands (shifted), spreads 0.4%–20%
Infrastructure:      15 ICR bands (same as Large Mfg)
Source: wacccalc.xls Synthetic Rating A18:D33, A38:D52
```

### 3.2 Vietnamese Rating Context

```
Vietnamese banking/credit rating agencies:
  - Vietnam Rating (Moody's local partner): Uses ICR + other metrics
  - FiinGroup: Credit risk scores for listed companies
  - SBV guidelines: For bank loan classification

ICR thresholds (domestic practice):
  ICR > 3.0   → Good debt service capacity
  ICR 2.0-3.0 → Acceptable
  ICR 1.5-2.0 → Monitor closely
  ICR < 1.5   → Sub-standard / classified loan
  ICR < 1.0   → Non-performing loan (NPL)

Transfer Pricing:
  - Related-party interest rates must be at arm's length
  - Vietnam adopts OECD Transfer Pricing Guidelines
  - Thin capitalization rules apply ( Decree 132/2020/ND-CP)
```

### 3.3 Adjustment Bridge

```
For VAS-compliant synthetic rating:
  1. Compute ICR using VAS EBIT (exclude capitalized interest from numerator)
  2. Apply Damodaran rating table (Large Mfg for industrial firms)
  3. For financial institutions: use Smaller/Risky table
  4. For regulated utilities/infrastructure: use Infrastructure table
  5. Apply country risk premium for Vietnam (ERP = 12.5%)

Thin Capitalization (Decree 132/2020):
  If D/E > 4:1 → excess interest may not be deductible
  Adjust D/E for thin cap purposes
```

---

## §4. COST OF DEBT BRIDGE

### 4.1 Damodaran Definition

```
Formula:  Kd = Rf + Default_Spread + Country_Spread
Source:   capstru.xlsx D10: =F5+D9

Rf = 10-year government bond yield
  US: 10Y Treasury yield
  Germany: Bund yield
  Vietnam: Vietnam Government Bond yield (VGB)

Default Spread = from synthetic rating
Country Spread = additional premium for country risk
```

### 4.2 Vietnamese Context

```
Rf for Vietnam:
  - VGB 10Y yield: ~3.5-4.5% (2024-2025)
  - Source: HNX (Hanoi Stock Exchange) or Bloomberg
  - Risk-free rate for WACC should use VGB, not US Treasury

Vietnam corporate bond market:
  - Spreads over VGB vary by credit rating
  - A-rated corporates: ~1.5-2.5% over VGB
  - BBB-rated: ~2.5-4.0% over VGB
  - Unrated: 4.0-8.0% over VGB

Bank lending rates:
  - Short-term: SBV policy rate + spread (typically 6-10% VND)
  - Long-term: Higher, typically 9-14% VND
  - Foreign currency: LIBOR/SOFR + spread
```

### 4.3 Adjustment Bridge

```
ADJUSTMENT: Kd_Vietnam = Rf_VGB + Spread_from_rating + Country_Risk

Where:
  Rf_VGB = Vietnam 10Y government bond yield (not US Treasury)
  Spread_from_rating = Damodaran synthetic spread for ICR band
  Country_Risk = Vietnam-specific additional premium

  For USD-denominated debt:
    Rf_US = US 10Y Treasury
    Spread = ICR-based spread
    Country_Risk = Vietnam sovereign spread (if USD debt)

  For VND-denominated debt:
    Rf_VN = VGB 10Y
    Apply Vietnam market spread conventions
```

---

## §5. OPERATING LEASE BRIDGE

### 5.1 Damodaran Treatment

```
Formula:  PV_Leases = Σ CF_t / (1+Kd)^t
Source:   wacccalc.xls Operating Lease Converter C28: =SUM(C22:C27)
          capstru.xlsx Operating leases C33: =SUM(C27:C32)
          fcffginzu.xlsx Operating lease C30: =SUM(C24:C29)

Three-Layer Reconciliation (verified from 3 implementations):
  Layer 1: VAS treatment — rent = expense, no balance sheet impact
  Layer 2: IFRS 16 treatment — ROU asset + liability on B/S
  Layer 3: Damodaran analytical — PV(leases) added to debt for WACC
```

### 5.2 Vietnamese Context

```
VAS 05 (Lease):
  Operating lease: Rent recognized as expense, no asset/liability on B/S
  Finance lease: Capitalized, depreciated, liability recorded
  VAS 05 equivalent to old IAS 17

IFRS 16 (adopted in Vietnam for listed companies from 2022):
  All leases (except < 12 months or low-value) → ROU + liability
  Impact: increases assets, increases liabilities, front-loads expense

Thông tư 200 on lease disclosure:
  Must disclose future lease commitments in notes
  Operating lease commitments by year bucket
```

### 5.3 Adjustment Bridge

```
ADJUSTMENT OPTIONS for uk-financial-app:

Option A: Damodaran approach (analytical)
  PV(leases) added to debt in WACC calculation
  EBIT not adjusted (rent expense stays)
  => Total leverage increases, WACC increases
  Use when: comparing across firms with different lease intensities

Option B: IFRS 16 approach (accounting)
  ROU asset depreciated → reduces EBIT
  Lease liability interest → reduces EBIT further
  => Both EBIT and debt increase
  Use when: following IFRS 16 accounting standards

Option C: VAS approach (tax/conservative)
  Rent = expense, no debt adjustment
  => No impact on WACC
  Use when: local statutory reporting only

Recommended for uk-financial-app:
  Use Damodaran analytical approach (Option A) for internal valuation
  Apply IFRS 16 (Option B) for listed company comparisons
  Track separately in DTO to enable switching
```

---

## §6. TAX RATE BRIDGE

### 6.1 Damodaran Treatment

```
Formula:  Kd_AT = Kd × (1 − t)
Source:   capstru.xlsx D11: =D10*(1-F6)

Tax rate = marginal corporate tax rate
  US: 21% (TCJA 2017)
  Vietnam: 20% (standard rate)
  Ireland: 12.5% (special regime)
```

### 6.2 Vietnamese Tax Context

```
Corporate Income Tax (CIT) in Vietnam:
  Standard rate: 20% (Law on CIT 2008, amended 2013, 2014)
  Effective rate may differ due to:
    - Tax holidays (new investment, priority zones)
    - Deductible/non-deductible expenses
    - Transfer pricing adjustments
    - Loss carryforward limitations

Tax rates by entity type:
  - Standard CIT: 20%
  - Foreign contractors: varies (1-10% on revenue depending on type)
  - Petroleum: 32-50% (production sharing contracts)
  - Credit institutions: higher CIT may apply

Transfer pricing (Decree 132/2020):
  Arm's length principle for related-party transactions
  Deductible interest: subject to thin capitalization rules
  D/E > 4:1 → excess interest non-deductible
```

### 6.3 Adjustment Bridge

```
ADJUSTMENT: Use effective tax rate for WACC

For Vietnam-domiciled entities:
  Statutory CIT: 20% (use for WACC calculation)
  Effective CIT: may be lower due to incentives

  If entity has tax holiday:
    → Use marginal rate after holiday expires
    → Use effective rate for current-year WACC
    → Document both scenarios

  For acquisition targets with tax holidays:
    → Model with holiday rate (lower WACC) → post-holiday rate (higher WACC)
    → Sensitivity analysis

Thin capitalization (D/E > 4:1):
  Non-deductible interest = (D/E − 4) × Interest
  → Reduces tax shield
  → Increases effective after-tax cost of debt
  → Adjust Kd_AT in WACC calculation
```

---

## §7. WACC CHAIN — REGULATORY BRIDGE

```
Damodaran WACC                              Vietnamese Adjustment
────────────────────────                     ─────────────────────────
EBIT                                        EBIT (VAS) ± capitalized interest
    ↓                                          ↓
ICR = EBIT / Interest                   ICR = EBIT_adj / Interest_adj
    ↓                                          ↓
Synthetic Rating (3 tables)            Same tables, verify firm type
    ↓                                          ↓
Default Spread                          Same, no adjustment
    ↓                                          ↓
Kd = Rf + Spread + CountrySpread         Kd = Rf_VGB + Spread + CtryRisk
(Rf = US Treasury)                       (Rf = VGB 10Y, not US Treasury)
    ↓                                          ↓
Kd_AT = Kd × (1 − t)                    Kd_AT = Kd × (1 − CIT_effective)
(t = US statutory rate)                    (t = 20% or effective rate)
    ↓                                          ↓
β_U (from industry lookup)               Same (no adjustment)
    ↓                                          ↓
β_L = β_U × (1 + D/E × (1 − t))       β_L = β_U × (1 + D/E × (1 − t_adj))
                                            (t_adj = effective tax for leverage)
    ↓                                          ↓
Ke = Rf + β_L × ERP                     Ke = Rf_VGB + β_L × ERP_adj
(Rf = US, ERP = US ERP)                  (Rf = VGB, ERP = Vietnam ERP = 12.5%)
    ↓                                          ↓
WACC = E/V×Ke + D/V×Kd_AT              WACC = E/V×Ke_adj + D/V×Kd_AT_adj
```

---

## §8. COUNTRY RISK PREMIUM BRIDGE

### 8.1 Damodaran Definition

```
Formula:  ERP_country = VLOOKUP(Country, country_table, ERP_column)
Source:   wacccalc.xls Country ERP (158 rows × 6 cols)

Vietnam: 12.5% ERP (verified from extraction)
US:      5.5% ERP
UK:      6.0% ERP
Germany: 6.5% ERP
Brazil:  14.5% ERP
```

### 8.2 Vietnam-Specific Considerations

```
Vietnam country risk premium: 12.5% (verified from wacccalc.xls)

Components:
  1. Sovereign risk: Vietnam B/B+ rating → ~2-3% spread
  2. Currency risk: VND/USD volatility → premium
  3. Political risk: regulatory uncertainty → premium
  4. Liquidity risk: thin equity market → premium

Multinational firms operating in Vietnam:
  Use revenue-weighted ERP across operating countries
  Formula: ERP_blend = Σ (Rev_i / Total_Rev) × ERP_i
  Source: fcffginzu.xlsx Cost of capital K5: =IF(J5=0,0,I5*J5)

For Vietnam parent with foreign subsidiaries:
  Subsidiary ERP = subsidiary's country ERP
  Parent ERP = Vietnam ERP
  Group WACC = blend based on where cash is deployed
```

---

## §9. REGULATORY ADJUSTMENT SUMMARY TABLE

| Component | Damodaran (US) | Vietnamese Adjustment | Source |
|---|---|---|---|
| EBIT | Operating income | Lợi nhuận trước lãi vay và thuế | VAS |
| Interest | Total interest expense | Actual interest + accrual adj | Thông tư 200 |
| Rf | US 10Y Treasury | Vietnam 10Y VGB | HNX |
| Tax Rate | 21% US statutory | 20% standard CIT | Law on CIT |
| ERP | US/developed market | Vietnam 12.5% | wacccalc.xls |
| Lease | PV(leases) to debt | Option A/B/C per user decision | VAS 05 / IFRS 16 |
| D/E Cap | No cap | D/E > 4:1 → thin cap | Decree 132/2020 |
| Rating | ICR → VLOOKUP | Same (use ICR band) | wacccalc.xls |

---

*Generated: 2026-10-05 | Source: Damodaran workbooks + Vietnamese regulatory context*
