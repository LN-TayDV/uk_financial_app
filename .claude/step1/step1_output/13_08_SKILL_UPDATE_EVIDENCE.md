# 08 — SKILL UPDATE EVIDENCE

> **Artifact**: 08_SKILL_UPDATE_EVIDENCE
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: Exact line-level changes needed in each affected skill file
> **Scope**: investment-architecture, fn-formula, uk-business, uk-research, uk-review

---

## §1. INVESTMENT-ARCHITECTURE SKILL

### File: `.claude/skills/investment-architecture/SKILL.md`

### Change 1: CM Table — Add CM-17..CM-25 + Correct CM-13

**Location**: §3B CM table (~lines 113-141)

**Current state**:
```
CM-13 | Weighted ERP by country | wacccalc.xls Country ERP sheet (228 countries) | ✅ VERIFIED
```

**Change to**:
```
CM-13 | CountryERP (CORRECTED) | wacccalc.xls Country ERP sheet (158 rows = 144 countries + 11 regional + 3 other) | 🔢 xlrd
       → was "228 countries" → now "144 countries + 11 regional = 158 rows total"
       → VERIFIED → 🔢 (value confirmed, formula not extractable via xlrd)
```

**Append after CM-16 row**:
```
CM-17 | Multi-Business Beta Blend | wacccalc.xls Cost of Capital H38:L68: Revenue-weighted β_U across business segments | 🔢 xlrd
CM-18 | Operating Countries ERP | wacccalc.xls Cost of Capital H2:L22: Revenue-weighted ERP across operating countries | 🔢 xlrd
CM-19 | Operating Regions ERP | wacccalc.xls Cost of Capital H24:L35: 9 regions with revenue weights | 🔢 xlrd
CM-20 | Synthetic Rating — Large Mfg | wacccalc.xls Synthetic Rating A18:D33: 15 ICR bands, spreads 0.004–0.12 | 🔢 xlrd
CM-21 | Synthetic Rating — Sm/Risky | wacccalc.xls Synthetic Rating A38:D52: 15 ICR bands, spreads 0.024–0.20 | 🔢 xlrd
CM-22 | Operating Lease PV (wacccalc) | wacccalc.xls Operating Lease Converter: PV = CF/(1+r)^n per year + annuity for residual | 🔢 xlrd
CM-23 | Global Industry Averages | wacccalc.xls Global Industry Averages: 96 industries × 26 metrics | 🔢 xlrd
CM-24 | Country Risk & Taxes | wacccalc.xls Country Risk & Taxes: 161 countries + 10 regional summaries | 🔢 xlrd
CM-25 | Macro Duration Regression | macrodur.xls: Annual (1984-2025) + Quarterly (166q×21v) + SIC Averages (393 codes × 8 metrics) | 🔢 xlrd
```

### Change 2: §3B Evidence Section

**Location**: §3B lines ~113 (after "New verified mechanisms from Damodaran Excel")

**Append after CM-16 row**:
```
Evidence for mandatory chains (verified from Damodaran Excel, 2026-10-05):
  • WACC chain: capstru.xlsx D7 (ICR), D8/D9 (Rating/Spread), D10/D11 (Kd), B50 (Hamada), B26 (Ke)
  • FCFF chain: fcffginzu.xlsx Valuation Model (openpyxl verified)
  • BS chain: fcffginzu.xlsx B20 (d1), B23 (d2), B21 (N(d1)), B24 (N(d2)), C26 (Call)
  • Optimal CS: capstru.xlsx Optimal CS data tables (iteration required)
  • Operating Lease: wacccalc.xls C28, capstru.xlsx C33, fcffginzu.xlsx C30 (3 implementations)
```

### Change 3: CountryERP Count Correction

**Location**: Line ~145

**Current state**:
```
**CountryERP count correction:** 192 countries (verified from wacccalc.xls Country ERP sheet), NOT 228.
```

**Change to**:
```
**CountryERP count correction:** 144 countries (verified from wacccalc.xls Country ERP sheet, 158 rows including 11 regional summaries), NOT 228 or 192.
```

---

## §2. FN-FORMULA SKILL

### File: `.claude/fn-formula.md`

### Change 1: §58..§84 Parameter Tables — Mark VERIFIED

**Verify and update status for these parameter entries**:
- Default Spreads table → ✅ VERIFIED (capstru.xlsx A15:D29, openpyxl)
- Synthetic Rating Large Mfg → ✅ VERIFIED (wacccalc.xls A18:D33, xlrd)
- Synthetic Rating Sm/Risky → ✅ VERIFIED (wacccalc.xls A38:D52, xlrd)
- Industry Beta Table → ✅ VERIFIED (wacccalc.xls Global Industry Averages, xlrd)
- Corporate Tax Rate → ✅ VERIFIED (wacccalc.xls Country Risk & Taxes, xlrd)

### Change 2: RD-02 Country ERP

**Location**: §REFERENCE DATA INVENTORY, RD-02 section

**Current state**: Generic reference to "Damodaran data"

**Change to**:
```
RD-02: Country Risk Premium (ERP)
  Source: wacccalc.xls Country ERP sheet
  Size: 158 rows × 6 cols = 948 cells
  Coverage: 144 countries + 11 regional summaries + 3 other entries
  Format: 3-country repeating columns (Country | ERP | Country | ERP | Country | ERP)
  Method: xlrd (formula not extractable, values confirmed)
  Provenance: wacccalc.xls Country ERP!entire sheet
  Last verified: 2026-10-05
```

### Change 3: RD-03 Corporate Tax Rate

**Location**: §REFERENCE DATA INVENTORY, RD-03 section

**Current state**: Generic reference

**Change to**:
```
RD-03: Corporate Tax Rate
  Source: wacccalc.xls Country Risk & Taxes sheet
  Size: 175 rows × 5 cols = 875 cells
  Coverage: 161 countries + 10 regional summaries + 4 other entries
  Format: 3-country repeating columns
  Method: xlrd (formula not extractable, values confirmed)
  Provenance: wacccalc.xls Country Risk & Taxes!entire sheet
  Last verified: 2026-10-05
```

### Change 4: RD-05 Synthetic Rating

**Location**: §REFERENCE DATA INVENTORY, RD-05 section

**Current state**: Single table reference

**Change to**:
```
RD-05: Synthetic Rating (3 variants)
  RD-05a: Large Manufacturing / Financial Firms
    Source: wacccalc.xls Synthetic Rating A18:D33
    Size: 16 rows × 4 cols (15 bands + header)
    Spreads: 0.004 (Aaa) to 0.120 (C/C)
    Also in: capstru.xlsx Default Spreads A15:D29 (openpyxl verified)
    Method: xlrd (wacccalc), openpyxl (capstru)
  RD-05b: Smaller and Riskier Firms
    Source: wacccalc.xls Synthetic Rating A38:D52
    Size: 15 rows × 4 cols (15 bands, no header)
    Spreads: 0.024 (Ba2/BB) to 0.200 (C3/C)
    ICR thresholds SHIFTED HIGHER vs Large Mfg
    Method: xlrd
  RD-05c: Infrastructure / Utilities
    Source: capstru.xlsx Default Spreads A52:D66
    Size: 15 rows × 4 cols (15 bands)
    Same thresholds as Large Mfg, applied to regulated businesses
    Method: openpyxl
```

---

## §3. UK-BUSINESS SKILL

### File: `.claude/skills/uk-business/SKILL.md`

### Change: Research Template — Provenance Column

**Location**: §5, step about research format

**Add to research template**:
```
## Formula
```
{FORMULA}
```
Provenance: {file}.xlsx {sheet}!{cell}  [openpyxl | xlrd value]

## Inputs
| Input | Type | Source | Cell Reference |
|---|---|---|---|
| ... | ... | ... | {file}.xls {sheet}!{cell} |
```

---

## §4. UK-RESEARCH SKILL

### File: `.claude/skills/uk-research/SKILL.md`

### Change: CONCEPT_CATALOG Provenance Column

**Location**: CONCEPT_CATALOG format section

**Add provenance column**:
```
## Research Matrix (cho mỗi screen)
| Concept | Source | Definition | Formula | Data Source | Cell Provenance | Status |
|---|---|---|---|---|---|---|
| WACC | fn-formula.md | ✅ | ✅ | Damodaran | capstru.xlsx D10 | VERIFIED |
| ICR | fn-formula.md | ✅ | ✅ | Damodaran | capstru.xlsx D7 | VERIFIED |
| Synthetic Rating | fn-formula.md | ✅ | ✅ | Damodaran | wacccalc.xls A18:D33 | xlrd |
| ERP | fn-formula.md | ✅ | ✅ | Damodaran | wacccalc.xls Country ERP | xlrd |
```

---

## §5. UK-REVIEW SKILL

### File: `.claude/skills/uk-review/SKILL.md`

### Change: Add Damodaran Formula Verification Check

**Location**: §9 or §LINT section

**Add new check**:
```
### §EXCEL — Damodaran Formula Verification

| ID | Check | Evidence | Sev |
|---|---|---|---|
| EX-1 | Formula has cell reference | capstru.xlsx!D7, fcffginzu.xlsx!B20 | P0 |
| EX-2 | xlrd data marked as value-only | "🔢 xlrd" tag | P1 |
| EX-3 | WACC chain traceable | EBIT→ICR→Rating→Spread→Kd→β→Ke→WACC | P0 |
| EX-4 | BS chain traceable | S,K,r,q,σ,T→d1→d2→N(d1)→N(d2)→Call | P0 |
| EX-5 | Country ERP from lookup table | 144-country table, not hardcoded 5.5% | P0 |
```

---

## §6. UPDATE SUMMARY TABLE

| Skill | File | Section | Change Type | Lines Affected |
|---|---|---|---|---|
| investment-architecture | SKILL.md | §3B CM table | Add rows + correct | ~30 lines |
| investment-architecture | SKILL.md | §3B evidence | Append | ~5 lines |
| investment-architecture | SKILL.md | §3 CM-13 note | Correct count | 1 line |
| fn-formula | fn-formula.md | §REFERENCE DATA | Expand RD-02, RD-03, RD-05 | ~30 lines |
| uk-business | SKILL.md | Research template | Add provenance column | ~5 lines |
| uk-research | SKILL.md | CONCEPT_CATALOG | Add provenance column | ~5 lines |
| uk-review | SKILL.md | §LINT | Add EXCEL checks | ~10 lines |

---

*Generated: 2026-10-05 | Source: Damodaran workbooks*
