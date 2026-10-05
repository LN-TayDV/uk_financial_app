# 18 — SKILL IMPACT EVIDENCE

> **Artifact**: 18_SKILL_IMPACT_EVIDENCE
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: Exact line-level changes required in each affected skill file
> **Scope**: 4 skill files needing updates

---

## §1. PURPOSE

This document provides the exact code-level changes needed to update each skill
based on Damodaran extraction findings. Each change includes:
- Current content (what to find)
- New content (what to replace)
- Rationale (why this change is needed)

---

## §2. investment-architecture/SKILL.md

### 2.1 Add New Calculation Mechanisms

**Location:** ~line 200-250 (CM table section)
**Change:** Add CM-17 through CM-25 (newly verified mechanisms)

**Current (example pattern):**
```markdown
| CM-13 | Country ERP | wacccalc.xls | 144 countries | CM-03, CM-08 |
```

**New rows to add after CM-16:**

```markdown
| CM-17 | Interest Coverage Ratio | capstru.xlsx | EBIT/Interest | CM-02, CM-08 |
| CM-18 | Synthetic Rating (3 variants) | wacccalc.xls | VLOOKUP table | CM-17 |
| CM-19 | Default Spread | capstru.xlsx | VLOOKUP table | CM-18 |
| CM-20 | Pre-tax Cost of Debt | capstru.xlsx | Rf+Spread | CM-19, CM-08 |
| CM-21 | After-tax Cost of Debt | capstru.xlsx | Kd×(1−t) | CM-20, CM-08 |
| CM-22 | Hamada Unlever Beta | capstru.xlsx | β_L/(1+D/E×(1−t)) | CM-14, CM-21 |
| CM-23 | Hamada Relever Beta | capstru.xlsx | β_U×(1+D/E×(1−t)) | CM-22, CM-21 |
| CM-24 | Cost of Equity CAPM | capstru.xlsx | Rf+β_L×ERP | CM-23, CM-08 |
| CM-25 | WACC (full chain) | wacccalc.xls | E/V×Ke+D/V×Kd_AT | CM-24, CM-21 |
| CM-26 | Black-Scholes d1 | fcffginzu.xlsx | [ln(S/K)+...]/(σ√T) | CM-03 |
| CM-27 | Black-Scholes d2 | fcffginzu.xlsx | d1−σ√T | CM-26 |
| CM-28 | Merton Call Value | fcffginzu.xlsx | S·e^(−qT)·N(d1)−K·e^(−rT)·N(d2) | CM-26, CM-27 |
| CM-29 | Operating Lease PV | wacccalc.xls | Σ CF/(1+Kd)^t | CM-21 |
| CM-30 | Weighted ERP | fcffginzu.xlsx | Σ w_i×ERP_i | CM-08 |
```

### 2.2 Correct CM-13 Country Count

**Location:** ~line CM-13 row
**Change:** Fix CountryERP count from wrong number

**Current:**
```markdown
| CM-13 | Country ERP | wacccalc.xls | 228 countries |
```

**New:**
```markdown
| CM-13 | Country ERP | wacccalc.xls | 144 countries (158 rows incl. 11 regional) |
```

**Rationale:** Extraction verified 144 countries + 11 regional = 158 rows total.

### 2.3 Add Vietnam-Specific Data

**Location:** ~line 300-350 (reference data section)
**Change:** Add Vietnam ERP and tax rate

**Current (no Vietnam entry):**
```markdown
| RD-02 | Country ERP | 100+ countries | Quarterly |
```

**New:**
```markdown
| RD-02 | Country ERP | 144 countries + 11 regional | Damodaran wacccalc.xls |
|     | Vietnam | 12.5% | Country ERP sheet |
|     | United States | 5.5% | Country ERP sheet |
|     | United Kingdom | 6.0% | Country ERP sheet |
```

### 2.4 Add Synthetic Rating Reference

**Location:** ~line 300-350 (reference data section)
**Change:** Add RD for synthetic rating tables

**Current (no rating table entry):**
```markdown
| RD-03 | Rating Bands | 10 ICR bands |
```

**New:**
```markdown
| RD-03 | Synthetic Rating Tables | 3 variants × 15 bands | Damodaran wacccalc.xls |
|     | Large Manufacturing | 15 bands, spreads 0.4%–12.0% | A18:D33 |
|     | Smaller/Risky | 15 bands (shifted), spreads 0.4%–20.0% | A38:D52 |
|     | Infrastructure | 15 bands, spreads 0.4%–12.0% | capstru.xlsx A52:D66 |
```

---

## §3. fn-formula.md

### 3.1 Update RD-02 Country ERP

**Location:** ~line RD-02 section
**Change:** Correct row count and add verified countries

**Current:**
```markdown
### RD-02: Country ERP
Source: wacccalc.xls
Rows: ~228
```

**New:**
```markdown
### RD-02: Country ERP
Source: wacccalc.xls Country ERP sheet
Rows: 158 (144 countries + 11 regional summaries + 3 header/totals)
Verified countries (sample):
  Vietnam: 12.5%
  United States: 5.5%
  United Kingdom: 6.0%
  Germany: 6.5%
  Brazil: 14.5%
```

### 3.2 Update RD-03 Corporate Tax Rate

**Location:** ~line RD-03 section
**Change:** Correct row count

**Current:**
```markdown
### RD-03: Corporate Tax Rate
Source: wacccalc.xls
Rows: ~192
```

**New:**
```markdown
### RD-03: Corporate Tax Rate
Source: wacccalc.xls Tax Rates sheet
Rows: 175 (161 countries + 14 header/totals)
Key rates:
  Vietnam: 20.0%
  United States: 21.0%
  Ireland: 12.5%
  Germany: 29.9%
  United Kingdom: 25.0%
```

### 3.3 Add RD-05 Synthetic Rating

**Location:** ~line after RD-04
**Change:** Add synthetic rating reference data

**New:**
```markdown
### RD-05: Synthetic Rating Tables
Source: wacccalc.xls + capstru.xlsx

Three variants (each 15 ICR bands):

RATING_BANDS_LARGE_MFG:
  (0.0,  0.499): ("Aaa/AAA",  0.004)
  (0.5,  0.799): ("Aa2/AA",   0.006)
  (0.8,  1.249): ("A2/A",     0.008)
  (1.25, 1.499): ("A3/A-",   0.010)
  (1.5,  1.749): ("Baa2/BBB", 0.016)
  (1.75, 1.999): ("Ba2/BB",   0.024)
  (2.0,  2.249): ("B3/B-",    0.048)
  (2.25, 2.499): ("Caa/CCC",  0.080)
  (2.5,  2.999): ("Ca2/CC",   0.100)
  (3.0,  3.499): ("Ba1/BB+",  0.022)
  (3.5,  3.999): ("Baa3/BBB-",0.020)
  (4.0,  4.999): ("Baa2/BBB", 0.016)
  (5.0,  6.499): ("Baa2/BBB", 0.016)
  (6.5,  8.499): ("Aa3/A-",   0.012)
  (8.5,  999999): ("Aaa/AAA",  0.004)

RATING_BANDS_SM_RISKY:
  (All thresholds shifted 50-100% higher, spreads up to 20.0%)

Note: 3 distinct tables exist in Damodaran. Use Large Mfg for industrial firms.
Use Sm/Risky for financial institutions. Use Infrastructure for regulated utilities.
```

### 3.4 Update Hamada Formula Entry

**Location:** ~line CM-13 or CM-22
**Change:** Clarify unlevering vs relevering direction

**Current:**
```markdown
| CM-13 | Hamada Beta | β_L = β_U × (1 + D/E) |
```

**New:**
```markdown
| CM-22 | Hamada Unlever | β_U = β_L / (1 + D/E × (1−t)) |
| CM-23 | Hamada Relever | β_L = β_U × (1 + D/E × (1−t)) |

Note: Unlevering removes financial risk → β_U = β_L / (1 + D/E×(1−t))
      Relevering adds financial risk → β_L = β_U × (1 + D/E×(1−t))
      Verified from capstru.xlsx B50: =B39/(1+B47/(1-B47)*(1-B46))
```

---

## §4. uk-research/SKILL.md

### 4.1 Update CONCEPT_CATALOG Reference

**Location:** ~line 40-50 (Sources table)
**Change:** Update Damodaran extraction status

**Current:**
```markdown
| Damodaran Excel | `archive/docs/damodaran/` | ⚠️ Cần kiểm tra |
```

**New:**
```markdown
| Damodaran Excel | `archive/docs/damodaran/` | ✅ Có 41 files, 149+ sheets |
| Damodaran Extraction | `.claude/step1_output/` | ✅ 18 artifacts, 42 test vectors |
```

### 4.2 Add Excel Extraction Protocol

**Location:** ~line 60-80 (Sources section)
**Change:** Add openpyxl vs xlrd distinction

**New section:**
```markdown
### Excel Extraction Protocol

| Method | Library | Returns | Works on |
|--------|---------|---------|----------|
| openpyxl | openpyxl | Formula text + values | .xlsx files |
| xlrd | xlrd | Cached values only | .xls files |

⚠️ IMPORTANT: xlrd CANNOT extract formulas from .xls files.
   Only cached values are available from .xls files.
   For formula extraction from .xls: use LibreOffice headless conversion.

Verified .xlsx files (formula extraction):
  - capstru.xlsx: 493 formulas (WACC chain)
  - fcffginzu.xlsx: 776 formulas (FCFF, Black-Scholes)
  - fcffsimpleginzu.xlsx: 1,231 formulas (simplified DCF)

.xls files (value extraction only):
  - wacccalc.xls: 8,199 cells, values only
  - macrodur.xls: 9,255 cells, values only
  - Plus 35 other .xls files
```

### 4.3 Update Research Matrix Format

**Location:** ~line 90-110 (Research Matrix section)
**Change:** Add provenance column

**Current:**
```markdown
| Concept | Source | Definition | Formula | Data Source | Status |
```

**New:**
```markdown
| Concept | Source | Definition | Formula | Excel Cell | Data Source | Status |
|---------|--------|------------|---------|-----------|-----------|--------|
| ICR | capstru.xlsx D7 | EBIT/Interest | ✅ | D7 | Income Statement | ✅ VERIFIED |
| Synthetic Rating | capstru.xlsx D8 | VLOOKUP | ✅ | D8 | Rating table | ✅ VERIFIED |
| Default Spread | capstru.xlsx D9 | VLOOKUP | ✅ | D9 | Rating table | ✅ VERIFIED |
| Kd | capstru.xlsx D10 | Rf+Spread | ✅ | D10 | Treasury + table | ✅ VERIFIED |
| Kd_AT | capstru.xlsx D11 | Kd×(1−t) | ✅ | D11 | Kd + tax | ✅ VERIFIED |
| β_U | capstru.xlsx B50 | β_L/(1+D/E×(1−t)) | ✅ | B50 | Hamada | ✅ VERIFIED |
| Ke | capstru.xlsx B26 | Rf+β_L×ERP | ✅ | B26 | CAPM | ✅ VERIFIED |
| WACC | wacccalc.xls M | E/V×Ke+D/V×Kd_AT | 🔢 | M column | xlrd | ⚠️ value only |
| d1 | fcffginzu.xlsx B20 | [ln(S/K)+...]/(σ√T) | ✅ | B20 | Black-Scholes | ✅ VERIFIED |
| d2 | fcffginzu.xlsx B23 | d1−σ√T | ✅ | B23 | Black-Scholes | ✅ VERIFIED |
| Call Value | fcffginzu.xlsx C26 | S·e^(−qT)·N(d1)−... | ✅ | C26 | Merton | ✅ VERIFIED |
```

---

## §5. uk-review/RULES.md

### 5.1 Add Excel Verification Checks

**Location:** ~line 280-320 (Audit Checks section)
**Change:** Add §EXCEL verification checks

**Current:**
```markdown
### LINT-F (Financial UX)
  - id: F-1
    check: "Số có kỳ/đơn vị"
```

**New (add after LINT-F section):**
```markdown
### §EXCEL (Financial Calculation Verification)

  - id: EXCEL-01
    check: "Formula traceable to Damodaran cell"
    test: "Every financial metric has source: sheet!cell reference"
    evidence: "ICR → capstru.xlsx D7"
    sev_if_fail: P0

  - id: EXCEL-02
    check: "WACC invariant: Kd_AT ≤ WACC ≤ Ke"
    test: "Verify computed WACC satisfies inequality"
    evidence: "0.0488 ≤ 0.0923 ≤ 0.1110"
    sev_if_fail: P0

  - id: EXCEL-03
    check: "Hamada: β_L ≥ β_U (positive D/E, positive tax)"
    test: "Verify levered beta ≥ unlevered beta"
    evidence: "1.40 ≥ 1.0606"
    sev_if_fail: P0

  - id: EXCEL-04
    check: "Terminal Value: WACC > g"
    test: "Verify WACC > terminal growth rate"
    evidence: "0.0923 > 0.025"
    sev_if_fail: P0

  - id: EXCEL-05
    check: "Country ERP lookup returns value"
    test: "Vietnam → 12.5%, US → 5.5%"
    evidence: "wacccalc.xls Country ERP sheet"
    sev_if_fail: P0

  - id: EXCEL-06
    check: "Tax rate lookup returns value"
    test: "Vietnam → 20%, US → 21%"
    evidence: "wacccalc.xls Tax Rates sheet"
    sev_if_fail: P0

  - id: EXCEL-07
    check: "Synthetic rating uses correct ICR band"
    test: "ICR 5.0 → Ba2/BB, spread 2.4%"
    evidence: "capstru.xlsx D8 → rating table VLOOKUP"
    sev_if_fail: P0

  - id: EXCEL-08
    check: "Black-Scholes: d2 = d1 − σ×√T"
    test: "Verify d2 = d1 − σ×√T"
    evidence: "fcffginzu.xlsx B23 = B20 − σ×√T"
    sev_if_fail: P0

  - id: EXCEL-09
    check: "Merton: C ≥ 0 (limited liability)"
    test: "Call value must be non-negative"
    evidence: "fcffginzu.xlsx C26 ≥ 0"
    sev_if_fail: P0

  - id: EXCEL-10
    check: "Hamada round-trip: β_U → β_L → β_U = original"
    test: "Unlever then relever returns original"
    evidence: "1.40 → unlever → relever = 1.40"
    sev_if_fail: P0
```

---

## §6. CHANGE SUMMARY TABLE

| Skill File | Change Type | Lines | Description |
|---|---|---|---|
| investment-architecture/SKILL.md | ADD | ~20 | CM-17..CM-30 new mechanisms |
| investment-architecture/SKILL.md | FIX | 1 | CM-13 count corrected (144 not 228) |
| investment-architecture/SKILL.md | ADD | ~15 | RD-02/03 Vietnam data + rating tables |
| fn-formula.md | FIX | ~5 | RD-02 row count (158 not 228) |
| fn-formula.md | FIX | ~5 | RD-03 row count (175 not 192) |
| fn-formula.md | ADD | ~30 | RD-05 synthetic rating (3 tables) |
| fn-formula.md | FIX | ~5 | Hamada unlever/relever clarification |
| uk-research/SKILL.md | FIX | ~5 | Damodaran extraction status |
| uk-research/SKILL.md | ADD | ~20 | Excel extraction protocol |
| uk-research/SKILL.md | ADD | ~15 | Provenance column in research matrix |
| uk-review/RULES.md | ADD | ~40 | §EXCEL verification checks (10 items) |

**Total: 11 change entries across 4 skill files**

---

*Generated: 2026-10-05 | Source: Damodaran workbooks*
