# uk-review — Excel Extraction Audit Protocol
> **Protocol để verify damodaran-input-formula-bc-map.md và doc-catalog.md**
> **Trigger:** sau khi uk-doc hoàn thành bất kỳ Excel read batch nào
> **Authority:** uk-review kiểm tra tất cả extraction output từ uk-doc trước khi coi là DONE

---

## 1. AUDIT TRIGGER

Audit TỰ ĐỘNG khi:

```
1. uk-doc thêm section mới vào damodaran-input-formula-bc-map.md
2. uk-doc cập nhật doc-catalog.md (BC status, file list, discovery table)
3. uk-doc tạo file extraction output mới (*.md trong skills/uk-doc/)
4. User gọi /fn-audit-excel
```

---

## 2. AUDIT TARGETS

| Target | File | Check gì |
|--------|------|----------|
| T1 | `.claude/skills/uk-doc/damodaran-input-formula-bc-map.md` | Cell data accuracy, formula correctness, BC mapping |
| T2 | `.claude/archive/doc-catalog.md` | File existence, BC status, discovery table |
| T3 | `.claude/archive/docs/excel/damodaran/` | Actual files on disk |

---

## 3. AUDIT PROTOCOL

### Phase 1: FILE EXISTENCE CHECK (T3)

**Mục tiêu:** Không bịa file tồn tại.

```
CHECK: Với mỗi file listed trong damodaran-input-formula-bc-map.md và doc-catalog.md:
  1. File có tồn tại trên disk không?
  2. File có đúng extension (.xls vs .xlsx) không?
  3. File có đúng tên (evalan.xls vs evavaln.xls) không?
```

**Script tự động:**

```bash
cd .claude/archive/docs/excel/damodaran
# Check all files listed in catalog vs actual files
ACTUAL=$(ls *.xls *.xlsx 2>/dev/null | sort)
# Verify each file exists
for f in evalan evavaln capbudg wacccalc ...; do
  if ! ls ${f}*.xls ${f}*.xlsx 2>/dev/null | grep -q .; then
    echo "MISSING: $f"
  fi
done
```

**Audit finding format:**

| Check | Listed | Actual | Status |
|-------|--------|--------|--------|
| evalan | evalan.xls | NOT FOUND | ❌ MISSING |
| evavaln | evavaln.xls | evavaln.xls | ✅ |

**PASS criteria:** Tất cả files listed = files on disk. Không có MISSING hoặc EXTRA.

---

### Phase 2: SHEET INVENTORY CHECK (T1)

**Mục tiêu:** Không bịa số sheets.

```
CHECK: Với mỗi file đã đọc:
  1. xlrd/openpyxl đọc → lấy wb.nsheets
  2. So sánh với sheet count ghi trong damodaran-input-formula-bc-map.md §7.4
  3. List tên tất cả sheets
```

**Script:**

```python
import xlrd, glob

for fname in sorted(glob.glob('.claude/archive/docs/excel/damodaran/*.xls')):
    wb = xlrd.open_workbook(fname)
    sheets = [(i, sh.name, sh.nrows, sh.ncols) 
              for i, sh in enumerate(wb.sheets()) if sh.nrows > 0]
    print(f"\n{fname}:")
    print(f"  Total sheets: {wb.nsheets}")
    for i, name, rows, cols in sheets:
        print(f"  [{i}] '{name}' {rows}R x {cols}C")
```

**PASS criteria:** Sheet count và names khớp với documentation.

---

### Phase 3: CELL DATA VERIFICATION (T1) — CRITICAL

**Mục tiêu:** Không bịa giá trị cell.

Đây là phase quan trọng nhất. **Mỗi numeric value** trong §7.4 phải được verify bằng cách đọc lại file.

#### Step 3a: Spot-check numeric values

```
Với mỗi verified example trong §7.4 (evavaln, ddm2st, ddm3st, implprem, optst, etc.):
  1. Đọc lại file bằng xlrd
  2. Extract giá trị tại cell đã ghi
  3. So sánh: doc_value vs actual_value
  4. Nếu |diff| > 0.01 → FAIL
```

**Spot-check list (bắt buộc):**

| File | Cell/Section | Doc Value | Expected | Tolerance |
|------|-------------|-----------|----------|-----------|
| evavaln.xls | FCFF Valuation R57 | 80367.50 | re-read | 0.01 |
| evavaln.xls | EVA Valuation R9 | 80367.50 | re-read | 0.01 |
| evavaln.xls | FCFF yr1 R43 | 2663.58 | re-read | 0.01 |
| evavaln.xls | Ke high growth R47 | 0.13375 | re-read | 0.0001 |
| ddm2st.xls | Ke R79 | 0.12225 | re-read | 0.0001 |
| ddm2st.xls | Stock value R103 | 177.54 | re-read | 0.01 |
| ddm2st.xls | EPS R20 | 5.49 | re-read | 0.01 |
| ddm3st.xls | Ke R83 | 0.1305 | re-read | 0.0001 |
| ddm3st.xls | Stock value R120 | 19.945 | re-read | 0.01 |
| implprem.xls | Index R1 | 1418.3 | re-read | 0.1 |
| implprem.xls | Implied ERP R15 | 0.041575 | re-read | 0.0001 |
| optst.xls | Call value R52 | 6.3908 | re-read | 0.001 |
| optst.xls | d1 R46 | 0.2659 | re-read | 0.0001 |
| optst.xls | Delta R47 | 0.6048 | re-read | 0.0001 |
| levbeta.xls | MV_D R11 | 12142.26 | re-read | 0.01 |
| levbeta.xls | Beta_U R16 | 1.2849 | re-read | 0.0001 |
| dividends.xls | NI year1 R8 | 6136 | re-read | 0.5 |
| dividends.xls | Beta R36 | 0.9011 | re-read | 0.0001 |
| risk.xls | Rf R0 | 0.065 | re-read | 0.0001 |
| risk.xls | ERP R0C6 | 0.055 | re-read | 0.0001 |

#### Step 3b: Formula chain verification

```
Với mỗi formula chain (§2.x):
  1. Identify inputs
  2. Plug actual values from §7.4 into formula
  3. Compute expected output
  4. Compare to documented output
  5. |diff| < tolerance → PASS
```

**Formula verification checklist:**

| # | Formula | File | Inputs | Expected Output | Tolerance |
|---|---------|------|--------|----------------|-----------|
| F-01 | Ke = Rf + β×ERP | evavaln | Rf=6.5%, β=1.25, ERP=5.5% | 13.375% | 0.001% |
| F-02 | WACC = Ke (0% debt) | evavaln | Ke=13.375%, D=0 | 13.375% | 0.001% |
| F-03 | EVA = NOPAT - WACC×CI | evavaln | NOPAT=2977, WACC=13.375%, CI_prev=20000 | 302.4 | 0.1 |
| F-04 | FCFF yr1 check | evavaln | NOPAT(R39C2)=2977.44, DA(R40C2)=291.25, CapEx(R41C2)=372.5, ΔWC(R42C2)=232.61 | 2663.5775 | 0.001 |
| F-05 | Firm Value = PV(FCFF) + TV PV | evavaln | sum PV + TV PV | 80367 | 1 |
| F-06 | EVA_EV = PV(EVA) + CI₀ | evavaln | 60463 + 20000 | 80463 | 1 |
| F-07 | d1 BS | optst | ln(111.41/110)+(0.0769+0.045)*0.1425 / (0.3*√0.1425) | 0.2659 | 0.0001 |
| F-08 | β_U = β_L / (1+D/E×(1-t)) | levbeta | 1.4 / (1+0.14×0.64) | 1.2849 | 0.0001 |
| F-09 | Implied ERP | implprem | Solver → Ke-Rf | 4.1575% | 0.0001% |
| F-10 | FCFE | dividends | 6136-604-(1-0.116)×(-133)+(1-0.116)×1881 | ~7310 | 10 |
| F-11 | DDM2 price | ddm2st | sum PV div + PV TV | 177.54 | 0.01 |
| F-12 | DDM3 price | ddm3st | PV(stage1)+PV(trans)+PV(TV) | 19.945 | 0.001 |

#### Step 3c: Reference data table verification

```
Với mỗi reference data table trong §7.2 và §7.3:
  1. Đọc lại file gốc
  2. Extract cùng rows/columns
  3. So sánh từng giá trị
  4. Nếu mismatch → ghi rõ row + column
```

**Reference data check list:**

| REF | Data | File | Check |
|-----|------|------|-------|
| REF-01 | Industry count | wacccalc.xls | Có ≥97 rows? |
| REF-02 | Country count | fcfeginzu.xls | Có ≥200 countries? |
| REF-03 | Rating bands | capstru.xlsx | Có 12 bands (AAA→CCC)? |
| REF-04 | σ_equity range | optlt.xls | Min/max hợp lý (0.1-1.0)? |
| REF-05 | SIC groups | macrodur.xls | Có 6 SIC groups? |
| REF-06 | ROE rows | eqmult.xls | Có data trong Sheet2? |
| REF-07 | Net margin rows | eqmult.xls | Có data trong Sheet3? |

---

### Phase 4: BC MAPPING VERIFICATION (T2)

**Mục tiêu:** Mỗi formula chain → đúng BC.

```
CHECK: Với mỗi §2.x formula chain:
  1. Inputs có trace được về §1.x input taxonomy?
  2. Output có trong §7.1 subdomain summary?
  3. BC number khớp với doc-catalog.md?
  4. Priority (P0/P1/P2) phù hợp với dependency?
```

**BC chain trace:**

| §2.x | Root formula | Required inputs (§1.x) | Output | BC | Priority |
|------|-------------|----------------------|--------|----|----------|
| WACC | WACC=ΣW×K×(1-t) | §1.1+§1.2+§1.3 | WACC | BC-1 | P0 |
| FCFF | NOPAT-ΔWC-CapEx | §1.2+§2.1 | FCFF, EV | BC-3 | P0 |
| EVA | NOPAT-WACC×CI | §1.2+§2.1 | EVA | BC-3 | P0 |
| FCFE | NI-EquityReinv | §1.2+§2.1 | FCFE, Equity | BC-4 | P0 |
| BS | BS formula | §1.1+§1.5 | Option price | BC-9 | P1 |
| Real Options | BS extension | §1.7 | Option value | BC-10 | P2 |
| Cap Structure | argmax Firm Value | §1.8 | Optimal D/E | BC-2 | P1 |
| Duration | macro regression | §1.6 | MacDur | BC-13 | P2 |
| Multiples | V=f(multiple) | §1.9 | Implied value | BC-6 | P1 |
| DDM | Gordon + multi | §1.4+§1.11 | Equity price | BC-5 | P0 |
| Implied ERP | Solver | §1.3 | ERP | BC-5 | P1 |
| LBO | IRR solve | §1.2 | IRR | BC-8 | P2 |
| Warrant | Treasury stock | §1.1 | Diluted shares | BC-9 | P1 |
| Dividend Policy | FCFE-dividends | §1.10 | FCFE forecast | BC-14 | P2 |
| Short-term Option | Dividend adj BS | §1.11 | Call value | BC-9 | P1 |

**PASS criteria:** Mỗi §2.x chain trace được qua BC đúng.

---

### Phase 5: NEGATIVE CHECK — FABRICATED DATA

**Mục tiêu:** Phát hiện dữ liệu bịa.

#### Check 5a: Unrealistic values

```
Rule: Nếu giá trị trong doc mà không nằm trong range hợp lý → FAIL
```

| Metric | Valid range | Red flag |
|--------|-------------|----------|
| Beta (β) | 0.1 – 5.0 | <0.1 hoặc >5.0 |
| Risk-free rate (Rf) | 0% – 15% | <0% hoặc >15% |
| ERP | 0% – 15% | <0% hoặc >15% |
| WACC | 1% – 25% | <1% hoặc >25% |
| Volatility (σ) | 0.01 – 2.0 | <0.01 hoặc >2.0 |
| Growth rate (g) | -20% – 50% | < -20% hoặc >50% |
| Payout ratio | 0% – 150% | <0% hoặc >150% |
| Tax rate | 0% – 60% | <0% hoặc >60% |
| EBITDA multiple | 1x – 30x | <1x hoặc >30x |
| Stock price | > 0 | ≤ 0 |
| Shares outstanding | > 0 | ≤ 0 |

#### Check 5b: Internal consistency

```
Rule: Các giá trị trong cùng file phải self-consistent.
```

| Consistency check | What to verify |
|------------------|----------------|
| FCFF_EV = EVA_EV | evavaln: FCFF Firm Value = EVA Firm Value (within 1%) |
| Ke = Rf + β×ERP | evavaln, ddm2st, ddm3st, levbeta: Ke computed = Rf + β×ERP |
| WACC ≤ max(Ke, Kd×(1-t)) | evavaln: WACC cannot exceed max component cost |
| g_stable < WACC_stable | FCFF templates: terminal growth < WACC |
| β_L ≥ β_U | levbeta: levered beta ≥ unlevered beta |
| FCFE = NI - equity reinvest | dividends.xls: manual check |

#### Check 5c: Signature mismatch

```
Rule: Nếu formula ghi trong doc ≠ formula thực trong Excel → FAIL

Kiểm tra bằng cách đọc formula text (nếu xlrd không đọc được formula → dùng openpyxl cho .xlsx)
```

---

### Phase 6: CROSS-REFERENCE AUDIT

**Mục tiêu:** Đảm bảo không mâu thuẫn giữa các sections.

```
CROSS-REF CHECKLIST:
  1. §7.4 verified values → inputs trong §1.x taxonomy?
  2. §7.4 outputs → BC trong §4.1?
  3. §7.4 cell references → đúng file + sheet?
  4. §7.2 REF repos → có đủ coverage?
  5. doc-catalog.md BC status → khớp với §4.1?
  6. Input taxonomy §1.x → formula chains §2.x?
  7. Domain concept column → trùng lặp/contradiction?
```

---

## 4. AUDIT REPORT FORMAT

```markdown
# Excel Extraction Audit Report

**Auditor**: uk-review v1.0
**Date**: {ISO date}
**Scope**: {batch description}
**Mode**: read-only

---

## 1. File Existence Check

| File | Listed | On Disk | Match |
|------|--------|---------|-------|
| ... | ... | ... | ✅/❌ |

**Result**: N/N files verified. Missed: X

---

## 2. Sheet Inventory Check

| File | Doc Sheets | Actual Sheets | Match |
|------|-----------|---------------|-------|
| ... | ... | ... | ✅/❌ |

**Result**: N/N files verified.

---

## 3. Cell Data Verification

### 3a: Numeric Spot-checks

| # | File | Cell | Doc Value | Actual Value | Diff | Tolerance | Status |
|---|------|------|-----------|--------------|------|-----------|--------|
| 1 | evavaln.xls | R57 | 80367.50 | [re-read] | X | 0.01 | ✅/❌ |
| ... | | | | | | | |

**Result**: N/N values verified. FAILED: list

### 3b: Formula Chain Verification

| # | Formula | Expected | Computed | Diff | Status |
|---|---------|----------|---------|------|--------|
| F-01 | Ke = Rf + β×ERP | 13.375% | X | Y | ✅/❌ |
| ... | | | | | |

**Result**: N/N formulas verified. FAILED: list

### 3c: Reference Data Tables

| REF | Check | Status |
|-----|-------|--------|
| REF-01 | 97 industries | ✅/❌ |
| ... | | |

**Result**: N/N refs verified.

---

## 4. BC Mapping Check

| §2.x | Inputs traced? | BC correct? | Priority reasonable? | Status |
|------|---------------|-------------|---------------------|--------|
| WACC | ✅/❌ | ✅/❌ | ✅/❌ | ✅/❌ |
| ... | | | | |

---

## 5. Negative Checks

### 5a: Unrealistic Values

| Value | Doc | Range | Status |
|-------|-----|-------|--------|
| ... | ... | ... | ✅/❌ |

### 5b: Internal Consistency

| Check | Expected | Actual | Status |
|-------|----------|--------|--------|
| FCFF_EV = EVA_EV | equal | X | ✅/❌ |
| Ke = Rf + β×ERP | equal | X | ✅/❌ |
| β_L ≥ β_U | true | X | ✅/❌ |

### 5c: Signature Mismatch

| Check | Status |
|-------|--------|
| [TBD per file] | ✅/❌ |

---

## 6. Cross-Reference Audit

| Cross-ref | Status |
|-----------|--------|
| §7.4 → §1.x inputs | ✅/❌ |
| §7.4 → §4.1 BC | ✅/❌ |
| doc-catalog ↔ §4.1 | ✅/❌ |
| §1.x → §2.x chains | ✅/❌ |

---

## 7. Summary

| Category | Pass | Fail |
|----------|------|------|
| File Existence | N/N | X |
| Sheet Inventory | N/N | X |
| Cell Values | N/N | X |
| Formula Chains | N/N | X |
| Reference Data | N/N | X |
| BC Mapping | N/N | X |
| Unrealistic Values | N/N | X |
| Internal Consistency | N/N | X |
| Cross-references | N/N | X |

**VERDICT**: ✅ PASS / ❌ FAIL

---

## 8. Findings

### CRITICAL (blocks PASS):

### MAJOR (should fix):

### MINOR (nice to have):

---

**STOP — chờ user quyết định.**
```

---

## 5. AUTOMATED TEST SCRIPT

```python
#!/usr/bin/env python3
"""
excel_extraction_verifier.py
Tự động verify damodaran-input-formula-bc-map.md §7.4 cell values.

Usage:
  python excel_extraction_verifier.py [--file=FILENAME] [--section=SECTION]
"""

import xlrd
import openpyxl
import re
import sys
from pathlib import Path

BASE = Path('.claude/archive/docs/excel/damodaran')

# Spot-check table: (filename, sheet_idx, row, col, doc_value, tolerance)
# CRITICAL: xlrd uses 0-indexed rows AND columns
# xlrd displays row/col as 1-based in output but API uses 0-based
# Example: "R57: ['Value of Firm', '', 80367.50, ...]" → value at col=2 (0-indexed)
SPOT_CHECKS = [
    # evavaln.xls
    ('evavaln.xls',  0, 57, 2, 80367.496645086, 0.01, 'FCFF Firm Value'),
    ('evavaln.xls',  0, 43, 2, 2663.5775,        0.001, 'FCFF year 1'),
    ('evavaln.xls',  0, 47, 2, 0.13375,           0.00001, 'Ke high growth'),
    ('evavaln.xls',  1,  9, 1, 80367.496645086,  0.01, 'EVA Firm Value'),
    ('evavaln.xls',  1,  3, 2, 302.44,            0.01, 'EVA year 1'),
    ('evavaln.xls',  1,  3, 3, 1004.820890625,    0.01, 'EVA year 2'),
    ('evavaln.xls',  1,  7, 1, 20000.0,           0.01, 'Capital Invested base'),
    # ddm2st.xls
    ('ddm2st.xls',   0, 79, 3, 0.12225,           0.00001, 'Ke stable'),
    ('ddm2st.xls',   0, 20, 3, 5.49,              0.001, 'EPS'),
    ('ddm2st.xls',   0,103, 5, 177.538476519,    0.001, 'Stock price'),
    ('ddm2st.xls',   0, 44, 1, 0.344760357433,   0.00001, 'ROE'),
    # ddm3st.xls
    ('ddm3st.xls',   0, 83, 3, 0.1305,           0.00001, 'Ke high growth'),
    ('ddm3st.xls',   0,120, 5, 19.945505410,     0.001, 'Stock price'),
    # implprem.xls
    ('implprem.xls', 0,  1, 2, 1418.3,           0.01, 'Index level'),
    ('implprem.xls', 0, 15, 2, 0.04157534555252903, 0.00001, 'Implied ERP'),
    # optst.xls
    ('optst.xls',    0, 52, 3, 6.390817891680754, 0.001, 'Call value'),
    ('optst.xls',    0, 46, 2, 0.2658607524856055, 0.0001, 'd1'),
    ('optst.xls',    0, 47, 2, 0.6048267737256611, 0.0001, 'N(d1) delta'),
    ('optst.xls',    0, 49, 2, 0.1526268449833949, 0.0001, 'd2'),
    ('optst.xls',    0, 50, 2, 0.5606537231047691, 0.0001, 'N(d2)'),
    # levbeta.xls
    ('levbeta.xls',  0, 11, 4, 12142.262754158139, 0.01, 'MV of debt'),
    ('levbeta.xls',  0, 16, 4, 1.2848751835535976, 0.00001, 'Beta unlevered'),
    ('levbeta.xls',  0, 17, 4, 1.4810829981796703, 0.00001, 'Beta levered current'),
    # dividends.xls
    ('dividends.xls',1,  8, 1, 6136.0,            0.5, 'NI year 1'),
    ('dividends.xls',1,  8, 2, 2192.0,            0.5, 'DA year 1'),
    ('dividends.xls',1, 36, 3, 0.9011,             0.0001, 'Beta'),
    # risk.xls
    ('risk.xls',     0,  0, 2, 0.065,             0.00001, 'Rf current'),
    ('risk.xls',     0,  0, 6, 0.055,              0.00001, 'ERP'),
    # === BATCH 2 ===
    # capbudg.xls - sheet 0
    ('capbudg.xls',  0, 53, 2, 47927.64998482676, 0.01, 'NPV'),
    ('capbudg.xls',  0, 54, 2, 0.2355393602386762, 0.0001, 'IRR'),
    ('capbudg.xls',  0, 55, 2, 0.6011971746005914, 0.001, 'ROC'),
    ('capbudg.xls',  0, 10,10, 0.10685,            0.00001, 'Discount rate'),
    ('capbudg.xls',  0,  5,10, 0.9,                 0.001, 'Beta'),
    ('capbudg.xls',  0,  6,10, 0.08,                0.001, 'Risk-free rate'),
    ('capbudg.xls',  0,  3, 2, 50000.0,            0.5, 'Initial Investment'),
    ('capbudg.xls',  0, 48, 1,-62484.0,            0.01, 'NATCF year 0'),
    ('capbudg.xls',  0, 48, 2, 16000.0,             0.01, 'NATCF year 1'),
    # wacccalc.xls - sheet 0
    ('wacccalc.xls', 0, 54, 2, 1058.8343765991867,  0.01, 'MV Straight Debt'),
    ('wacccalc.xls', 0, 56, 2, 1127.920536988687,   0.01, 'MV Debt in leases'),
    ('wacccalc.xls', 0, 58, 2, 1.112444427253992,   0.00001, 'Lev beta'),
    ('wacccalc.xls', 0, 61, 1, 90334.71,             0.01, 'MV Equity'),
    ('wacccalc.xls', 0, 61, 2, 2186.7549135878735,  0.01, 'MV Debt'),
    ('wacccalc.xls', 0, 63, 1, 0.10428782337138168,  0.00001, 'Ke'),
    ('wacccalc.xls', 0, 63, 4, 0.10231930658266122,  0.00001, 'WACC'),
    ('wacccalc.xls', 0, 25, 1, 0.07127351392024078,  0.00001, 'Weighted ERP'),
    ('wacccalc.xls', 0, 22, 1, 0.025,                0.0001, 'Risk-free rate'),
    # eqmult.xls - sheet 0
    ('eqmult.xls',   0, 26, 3, 18.678529279625057,   0.001, 'Equity Value'),
    ('eqmult.xls',   0, 28, 3, 2.969559503914953,    0.0001, 'P/BV'),
    ('eqmult.xls',   0, 29, 3, 0.46696323199062645,  0.0001, 'P/Forward Sales'),
    ('eqmult.xls',   0, 18, 6, 0.1589825119236884,   0.0001, 'Expected ROE'),
    # eqmult.xls - sheet 2 (PBV table)
    ('eqmult.xls',   1,  2, 2, 1.07,                0.001, 'P/BV at ROE=10%'),
    ('eqmult.xls',   1,  3, 2, 1.84,                0.001, 'P/BV at ROE=15%'),
    ('eqmult.xls',   1,  6, 2, 5.47,                0.001, 'P/BV at ROE=30%'),
    # eqmult.xls - sheet 3 (PS table)
    ('eqmult.xls',   2,  4, 1, 1.61,                0.001, 'Trailing PS at NPM=10%'),
    ('eqmult.xls',   2,  4, 2, 1.93,                0.001, 'Forward PS at NPM=10%'),
    # fcfeginzu.xls - sheet 1 (Inputs)
    ('fcfeginzu.xls',1,  5, 1, 249.6,               0.1, 'Net Income'),
    ('fcfeginzu.xls',1, 25, 1, 1.03,                0.001, 'Beta'),
    ('fcfeginzu.xls',1, 26, 1, 0.045,                0.0001, 'Risk-free rate'),
    ('fcfeginzu.xls',1, 27, 1, 0.049088658672710644, 0.00001, 'ERP'),
    ('fcfeginzu.xls',1, 19, 1, 457.41333333333324,  0.001, 'Normalized NI'),
    ('fcfeginzu.xls',1, 36, 1, 0.32590903693148077,  0.00001, 'Non-cash ROE'),
    ('fcfeginzu.xls',1, 37, 1, 0.30017923878385716,  0.00001, 'Reinv Rate HG'),
    ('fcfeginzu.xls',1, 49, 1, 0.04,                 0.0001, 'g stable'),
    # fcfeginzu.xls - sheet 2 (FCFE Valuation)
    ('fcfeginzu.xls',2,  2, 3, 0.09556131843289196,  0.00001, 'Ke'),
    ('fcfeginzu.xls',2,  5, 3, 0.09783112661887189,  0.00001, 'Growth rate'),
    ('fcfeginzu.xls',2, 15, 2, 336.0519629573794,    0.01, 'FCFE year 1'),
    ('fcfeginzu.xls',2, 15, 3, 368.9283050959832,    0.01, 'FCFE year 2'),
    ('fcfeginzu.xls',2, 26, 4, 2864.8538300719465,   0.01, 'PV FCFE HG'),
    ('fcfeginzu.xls',2, 27, 4, 4268.612436635133,    0.01, 'PV Terminal Value'),
    ('fcfeginzu.xls',2, 30, 4, 7532.26626670708,     0.01, 'Equity Value'),
    ('fcfeginzu.xls',2, 31, 4, 18.92386570536663,    0.001, 'Value per share'),
    # === BATCH 3 ===
    # lboval.xls
    ('lboval.xls',  0,  2, 2, 201.0,             0.001, 'Price per share'),
    ('lboval.xls',  0,  3, 2, 21.9,              0.001, 'Shares outstanding'),
    ('lboval.xls',  0,  4, 2, 6201.9,            0.01, 'Total deal cost'),
    ('lboval.xls',  0, 29, 2, 0.08,              0.00001, 'T.Bill rate'),
    ('lboval.xls',  0, 29, 6, 0.085,             0.00001, 'ERP'),
    ('lboval.xls',  0, 30, 2, 0.40,              0.00001, 'Tax rate'),
    ('lboval.xls',  0, 30, 6, 1.05,              0.00001, 'Beta firm'),
    ('lboval.xls',  0, 70, 1, 320.708771929824,  0.001, 'CF to equity yr1'),
    ('lboval.xls',  0, 75,11, 17828.44684851793,  0.01, 'Terminal value equity'),
    ('lboval.xls',  0, 91, 2, 3.4737261533409955, 0.00001, 'Beta after LBO'),
    ('lboval.xls',  0, 94, 1, 0.14102477869685,  0.00001, 'WACC yr1'),
    ('lboval.xls',  0,101, 5, 1974.3050170631361, 0.01, 'PV CF equity'),
    # macrodur.xls - sheet 2 (Duration Calculator)
    ('macrodur.xls',2,  3, 2, 0.385944290209001,  0.0001, 'Slope vs interest FV'),
    ('macrodur.xls',2,  4, 3, 1.7818396366496092, 0.0001, 'Duration based on OI'),
    ('macrodur.xls',2,  5, 2,-1.8111415661301957, 0.0001, 'Cyclicality FV'),
    ('macrodur.xls',2,  5, 3, 0.20120564120566384, 0.0001, 'Cyclicality OI'),
    ('macrodur.xls',2,  6, 2,-0.559587986267713, 0.0001, 'Inflation sensitivity FV'),
    ('macrodur.xls',2,  6, 3, 0.3001147606242599, 0.0001, 'Inflation sensitivity OI'),
    ('macrodur.xls',2,  7, 2, 0.5361806001595312, 0.0001, 'Dollar sensitivity FV'),
    # macrodur.xls - sheet 3 (Bottom-Up)
    ('macrodur.xls',3,  6, 0, 5311.0,            0.001, 'SIC retail code'),
    ('macrodur.xls',3,  6, 3, 3.01008985448991,  0.0001, 'Duration retail SIC'),
    ('macrodur.xls',3,  6, 4,-0.297745244265188, 0.0001, 'Cyclicality retail SIC'),
    ('macrodur.xls',3,  6, 5, 1.90677838445468,  0.0001, 'Inflation retail SIC'),
    ('macrodur.xls',3,  6, 6, 0.693889182421278, 0.0001, 'Currency retail SIC'),
    # macrodur.xls - sheet 6 (SIC sector averages)
    ('macrodur.xls',6, 11, 0, 100.0,             0.001, 'SIC 100'),
    ('macrodur.xls',6, 11, 2,-5.08460507438791,  0.0001, 'Duration SIC 100 FV'),
    ('macrodur.xls',6, 11, 3, 0.224634657025635, 0.0001, 'Cyclicality SIC 100 FV'),
    # optlt.xls
    ('optlt.xls',   0,  2, 2, 500.0,             0.001, 'Stock price S'),
    ('optlt.xls',   0,  3, 2, 600.0,             0.001, 'Strike price K'),
    ('optlt.xls',   0,  4, 2, 15.0,              0.001, 'Expiration T'),
    ('optlt.xls',   0,  2, 6, 0.05,              0.00001, 'Risk-free rate'),
    ('optlt.xls',   0,  3, 6, 0.25,              0.00001, 'Variance'),
    ('optlt.xls',   0,  4, 6, 0.0,               0.00001, 'Dividend yield'),
    ('optlt.xls',   0,  7, 2, 1.2613937240902497, 0.0001, 'd1'),
    ('optlt.xls',   0,  8, 2, 0.896416485831996, 0.0001, 'N(d1)'),
    ('optlt.xls',   0, 10, 2,-0.6750979490134588, 0.0001, 'd2'),
    ('optlt.xls',   0, 11, 2, 0.24980676831305237, 0.0001, 'N(d2)'),
    ('optlt.xls',   0, 13, 2, 377.40802571635203, 0.001, 'Call value'),
    ('optlt.xls',   0, 13, 6, 160.82795736096085, 0.001, 'Put value'),
    # natres.xls
    ('natres.xls',  0, 15, 5, 100000.0,          0.001, 'Reserves units'),
    ('natres.xls',  0, 16, 5, 22.5,              0.001, 'Price per unit'),
    ('natres.xls',  0, 17, 5, 10.0,              0.001, 'Marginal cost'),
    ('natres.xls',  0, 19, 5, 0.30,              0.00001, 'Sigma'),
    ('natres.xls',  0, 21, 5, 50000.0,           0.001, 'Annual CF after dev'),
    ('natres.xls',  0, 24, 5, 1000000.0,         0.001, 'Dev cost K'),
    ('natres.xls',  0, 26, 4, 10.0,              0.001, 'Relinquishment period'),
    ('natres.xls',  0, 28, 5, 0.08,              0.00001, 'Risk-free rate'),
    # R33C2 in natres.xls = computed PV of reserves (formula output, not stored input)
    ('natres.xls',  0, 33, 6, 0.08,              0.00001, 'r'),
    ('natres.xls',  0, 32, 2, 1000000.0,         0.001, 'K strike'),
    ('natres.xls',  0, 32, 6, 0.09,              0.00001, 'Variance'),
    ('natres.xls',  0, 34, 6, 0.04,              0.00001, 'Dividend yield delta'),
    ('natres.xls',  0, 36, 2, 1.1311926261582277, 0.0001, 'd1 natres'),
    ('natres.xls',  0, 37, 2, 0.8710129387079582, 0.0001, 'N(d1)'),
    ('natres.xls',  0, 39, 2, 0.1825093281077137, 0.0001, 'd2'),
    ('natres.xls',  0, 40, 2, 0.5724084740965663, 0.0001, 'N(d2)'),
    ('natres.xls',  0, 42, 4, 472622.0847477154,  0.01, 'Natural resource option'),
    # flexval.xls - sheet 0 (Reinvestment Needs)
    ('flexval.xls', 0, 12, 3, 0.09131719969879529, 0.0001, 'Avg reinvestment %'),
    ('flexval.xls', 0, 13, 4, 0.6125043783929958, 0.0001, 'StdDev reinvestment'),
    # flexval.xls - sheet 1 (Financial Flexibility)
    ('flexval.xls', 1, 18, 5, 0.0913,              0.0001, 'S reinvestment %'),
    ('flexval.xls', 1, 20, 5, 0.6125,              0.0001, 'Sigma reinvestment'),
    ('flexval.xls', 1, 23, 5, 0.05,               0.0001, 'K can finance'),
    ('flexval.xls', 1, 24, 5, 0.17,               0.0001, 'Max flexibility'),
    ('flexval.xls', 1, 26, 5, 0.06,               0.0001, 'Risk-free rate'),
    ('flexval.xls', 1, 29, 5, 0.1222,             0.0001, 'WACC'),
    ('flexval.xls', 1, 30, 5, 0.1869,             0.0001, 'ROC'),
    ('flexval.xls', 1, 36, 2, 0.0647,             0.0001, 'Excess return'),
    ('flexval.xls', 1, 40, 2, 1.3872749504861661, 0.0001, 'd1 lower bound'),
    ('flexval.xls', 1, 40, 5,-0.6107257542030022, 0.0001, 'd1 max flex'),
    ('flexval.xls', 1, 46, 4, 0.02116950381026895, 0.0001, 'Value of flexibility'),
    # ratings.xls
    ('ratings.xls', 0,  3, 2, 2.0,                0.001, 'Firm type (smaller)'),
    ('ratings.xls', 0,  5, 5, 50.0,              0.001, 'EBIT'),
    ('ratings.xls', 0,  6, 5, 8.0,               0.001, 'Interest expense'),
    ('ratings.xls', 0,  7, 5, 0.03,              0.00001, 'T.Bond rate'),
    ('ratings.xls', 0,  9, 3, 6.25,              0.001, 'Interest coverage'),
    ('ratings.xls', 0, 10, 3, 'A2/A',            0, 'Bond rating'),
    ('ratings.xls', 0, 11, 3, 0.0078,            0.0001, 'Default spread'),
    ('ratings.xls', 0, 12, 3, 0.0378,            0.0001, 'Cost of debt'),
    # warrant.xls
    ('warrant.xls', 0,  7, 3, 10.0,              0.001, 'Stock price S'),
    ('warrant.xls', 0,  8, 3, 10.0,              0.001, 'Strike K'),
    ('warrant.xls', 0,  9, 3, 5.0,               0.001, 'Expiration T'),
    ('warrant.xls', 0, 10, 3, 0.40,              0.00001, 'Sigma'),
    ('warrant.xls', 0, 11, 3, 0.0,               0.00001, 'Dividend yield'),
    ('warrant.xls', 0, 12, 3, 0.02,              0.00001, 'T.Bond rate'),
    ('warrant.xls', 0, 13, 3, 100.0,             0.001, '# Warrants'),
    ('warrant.xls', 0, 14, 3, 1000.0,            0.001, '# Shares outstanding'),
    ('warrant.xls', 0, 20, 2, 9.39645129349891, 0.001, 'Adjusted S'),
    ('warrant.xls', 0, 21, 2, 10.0,             0.001, 'Adjusted K'),
    ('warrant.xls', 0, 25, 1, 0.48941602786581, 0.0001, 'd1 warrant'),
    ('warrant.xls', 0, 26, 1, 0.6877264044651458, 0.0001, 'N(d1)'),
    ('warrant.xls', 0, 28, 1,-0.40501116313410596, 0.0001, 'd2'),
    ('warrant.xls', 0, 29, 1, 0.3427346526981513, 0.0001, 'N(d2)'),
    ('warrant.xls', 0, 31, 2, 3.360996280621408, 0.001, 'Warrant value'),
    # synergyvaluation.xls
    ('synergyvaluation.xls',0,  1, 1, 0.0425,        0.0001, 'Risk-free rate'),
    ('synergyvaluation.xls',0,  2, 1, 0.04,         0.0001, 'ERP'),
    ('synergyvaluation.xls',0,  6, 1, 1.2,          0.001, 'Beta acquirer'),
    ('synergyvaluation.xls',0,  6, 2, 0.9,          0.001, 'Beta target'),
    ('synergyvaluation.xls',0,  6, 3, 1.0883775312683641, 0.0001, 'Beta combined'),
    ('synergyvaluation.xls',0, 11, 1, 1000.0,      0.001, 'Revenue acquirer'),
    ('synergyvaluation.xls',0, 11, 2, 500.0,        0.001, 'Revenue target'),
    ('synergyvaluation.xls',0, 21, 1, 0.0905,       0.0001, 'Ke acquirer'),
    ('synergyvaluation.xls',0, 21, 2, 0.0785,      0.0001, 'Ke target'),
    ('synergyvaluation.xls',0, 23, 1, 0.08495,     0.0001, 'WACC acquirer'),
    ('synergyvaluation.xls',0, 23, 2, 0.07415,     0.0001, 'WACC target'),
    ('synergyvaluation.xls',0, 27, 1, 0.0735,      0.0001, 'Growth rate'),
    ('synergyvaluation.xls',0, 32, 1, 458.18723334955746, 0.01, 'Value acquirer'),
    ('synergyvaluation.xls',0, 32, 2, 271.497294732754, 0.01, 'Value target'),
    ('synergyvaluation.xls',0, 32, 3, 729.7906727773976, 0.01, 'Value combined'),
    ('synergyvaluation.xls',0, 35, 1, 729.6845280823115, 0.01, 'Value independent firms'),
    ('synergyvaluation.xls',0, 37, 1, 0.10614469508607272, 0.0001, 'Value of synergy'),
]

# Formula verification: (name, inputs, formula_func, expected, tolerance)
FORMULA_CHECKS = [
    ('Ke_CAPM',
     {'Rf': 0.065, 'beta': 1.25, 'ERP': 0.055},
     lambda p: p['Rf'] + p['beta'] * p['ERP'],
     0.13375, 0.0001),
    ('EVA_yr1',
     {'NOPAT': 2977.44, 'WACC': 0.13375, 'CI_prev': 20000.0},
     lambda p: p['NOPAT'] - p['WACC'] * p['CI_prev'],
     302.4, 0.1),
    ('FCFF_yr1',
     # FCFF yr1 (evavaln col=2): NOPAT=R39C2, DA=R40C2, CapEx=R41C2, WC=R42C2
     {'NOPAT': 2977.44, 'DA': 291.25, 'CapEx': 372.5, 'WC': 232.6125},
     lambda p: p['NOPAT'] + p['DA'] - p['CapEx'] - p['WC'],
     2663.5775, 0.001),
    ('d1_BS',
     {'S_adj': 111.4104, 'K': 110.0, 'r': 0.07688, 'sigma2': 0.09, 'T': 0.14247},
     lambda p: (import math
         (math.log(p['S_adj']/p['K']) + (p['r'] + p['sigma2']/2)*p['T'])
         / (math.sqrt(p['sigma2'])*math.sqrt(p['T']))),
     0.2659, 0.0001),
    ('beta_U',
     {'beta_L': 1.4, 'DE': 0.14, 't': 0.36},
     lambda p: p['beta_L'] / (1 + p['DE'] * (1 - p['t'])),
     1.2849, 0.0001),
]

def verify_file_exists(fname: str) -> bool:
    p = BASE / fname
    return p.exists()

def verify_sheet_count(fname: str) -> tuple:
    p = BASE / fname
    if p.suffix == '.xls':
        wb = xlrd.open_workbook(str(p))
    else:
        wb = openpyxl.load_workbook(str(p), data_only=True)
    return wb.nsheets if hasattr(wb, 'nsheets') else len(wb.sheetnames)

def verify_cell_value(fname: str, sheet_idx: int, row: int, col: int, doc_val: float, tol: float) -> tuple:
    p = BASE / fname
    try:
        if p.suffix == '.xls':
            wb = xlrd.open_workbook(str(p))
            sh = wb.sheet_by_index(sheet_idx)
            actual = sh.cell_value(row, col)
        else:
            wb = openpyxl.load_workbook(str(p), data_only=True)
            sh = wb.worksheets[sheet_idx]
            actual = sh.cell_value(row, col)
        
        diff = abs(float(actual) - doc_val)
        passed = diff <= tol
        return actual, diff, passed
    except Exception as e:
        return f'ERROR: {e}', None, False

def verify_formula(name: str, inputs: dict, func, expected: float, tol: float) -> tuple:
    computed = func(inputs)
    diff = abs(computed - expected)
    passed = diff <= tol
    return computed, diff, passed

def run_all_checks() -> dict:
    results = {
        'files_checked': 0,
        'cells_checked': 0,
        'formulas_checked': 0,
        'cells_passed': 0,
        'formulas_passed': 0,
        'failed_cells': [],
        'failed_formulas': [],
    }
    
    # File existence
    all_files = set(sc[0] for sc in SPOT_CHECKS)
    for f in sorted(all_files):
        results['files_checked'] += 1
        if not verify_file_exists(f):
            results['failed_cells'].append({'file': f, 'reason': 'FILE_NOT_FOUND'})
    
    # Cell spot-checks
    for fname, sheet_idx, row, col, doc_val, tol in SPOT_CHECKS:
        results['cells_checked'] += 1
        actual, diff, passed = verify_cell_value(fname, sheet_idx, row, col, doc_val, tol)
        if passed:
            results['cells_passed'] += 1
        else:
            results['failed_cells'].append({
                'file': fname, 'sheet': sheet_idx,
                'cell': f'R{row}C{col}',
                'doc': doc_val, 'actual': actual, 'diff': diff, 'tol': tol
            })
    
    # Formula checks
    for name, inputs, func, expected, tol in FORMULA_CHECKS:
        results['formulas_checked'] += 1
        computed, diff, passed = verify_formula(name, inputs, func, expected, tol)
        if passed:
            results['formulas_passed'] += 1
        else:
            results['failed_formulas'].append({
                'name': name, 'expected': expected,
                'computed': computed, 'diff': diff, 'tol': tol
            })
    
    return results

def main():
    print("=" * 60)
    print("Excel Extraction Verification — damodaran-input-formula-bc-map.md")
    print("=" * 60)
    results = run_all_checks()
    
    print(f"\nFiles checked: {results['files_checked']}")
    print(f"Cell values:   {results['cells_passed']}/{results['cells_checked']} passed")
    print(f"Formulas:      {results['formulas_passed']}/{results['formulas_checked']} passed")
    
    if results['failed_cells']:
        print("\n❌ FAILED CELLS:")
        for c in results['failed_cells']:
            print(f"  {c}")
    
    if results['failed_formulas']:
        print("\n❌ FAILED FORMULAS:")
        for f in results['failed_formulas']:
            print(f"  {f}")
    
    if not results['failed_cells'] and not results['failed_formulas']:
        print("\n✅ ALL CHECKS PASSED")
    
    return 0 if not results['failed_cells'] and not results['failed_formulas'] else 1

if __name__ == '__main__':
    sys.exit(main())
```

---

## 6. GATE CRITERIA

```
AUDIT PASS khi và chỉ khi:
  ✓ Tất cả files listed tồn tại trên disk (Phase 1)
  ✓ Tất cả sheet counts khớp (Phase 2)
  ✓ ≥95% cell spot-checks pass (Phase 3a, tolerance ≤ 0.01)
  ✓ 100% formula chain verifications pass (Phase 3b)
  ✓ Reference data tables verified (Phase 3c)
  ✓ BC mapping traceable (Phase 4)
  ✓ 0 unrealistic values (Phase 5a)
  ✓ Internal consistency checks pass (Phase 5b)
  ✓ Cross-references consistent (Phase 6)

AUDIT FAIL khi bất kỳ:
  ✗ File listed không tồn tại → P0
  ✗ Sheet count mismatch → P0
  ✗ Cell value diff > tolerance → P1 (với evidence)
  ✗ Formula verification fail → P1 (với evidence)
  ✗ Unrealistic value → P0
  ✗ Internal inconsistency (FCFF_EV ≠ EVA_EV) → P0
  ✗ BC mapping wrong → P1
  ✗ Cross-ref contradiction → P1
```

---

## 7. TEST CASE DEFINITIONS

### TC-EXCEL-001: File Existence

```
Test: Mọi file liệt kê trong §7.4 phải tồn tại trên disk
Input: damodaran-input-formula-bc-map.md §7.4 file list
Expected: ls *.xls *.xlsx | sort = files listed
Pass: 100% match
Fail: Bất kỳ file nào MISSING
Severity: P0
```

### TC-EXCEL-002: Sheet Inventory

```
Test: Số sheets trong mỗi file khớp với doc
Input: §7.4 sheet count per file
Expected: wb.nsheets hoặc len(wb.sheetnames)
Pass: 100% match
Fail: Count mismatch
Severity: P0
```

### TC-EXCEL-003: Cell Value Spot-check

```
Test: Giá trị cell trong §7.4 khớp với xlrd/openpyxl read
Input: §7.4 (filename, row, col, value) entries
Expected: xlrd.read_cell() = doc value ± tolerance
Pass: ≥95% pass
Fail: >5% fail hoặc bất kỳ P0 fail
Severity: P1 (per value), P0 (systematic)
```

### TC-EXCEL-004: Formula Chain Verification

```
Test: Formula output computed từ §7.4 inputs = §7.4 output
Input: §2.x formula + §7.4 input values
Expected: computed output ≈ documented output
Pass: 100% pass
Fail: Bất kỳ formula fail nào
Severity: P1
```

### TC-EXCEL-005: FCFF-EVA Reconciliation Invariant

```
Test: FCFF_EV = EVA_EV trong evavaln.xls
Input: §7.4 evavaln FCFF Firm Value và EVA Firm Value
Expected: |FCFF - EVA| / FCFF < 1%
Pass: diff < 1%
Fail: diff ≥ 1%
Severity: P0 (critical invariant)
```

### TC-EXCEL-006: Ke = Rf + β × ERP

```
Test: Ke documented = Rf + β × ERP (cho tất cả files)
Input: §7.4 Ke, Rf, β, ERP values
Expected: |Ke - (Rf + β×ERP)| < 0.001%
Pass: 100% pass across all files
Fail: Bất kỳ mismatch
Severity: P0 (wrong CAPM calculation)
```

### TC-EXCEL-007: Unrealistic Value Detection

```
Test: Không có giá trị bất hợp lý
Input: Tất cả numeric values trong §7.4
Expected: Beta ∈ [0.1, 5.0], Rf ∈ [0%, 15%], ERP ∈ [0%, 15%], WACC ∈ [1%, 25%]
Pass: 100% in range
Fail: Bất kỳ giá trị ngoài range
Severity: P0 (fabricated data)
```

### TC-EXCEL-008: β_L ≥ β_U (Hamada)

```
Test: Levered beta ≥ Unlevered beta
Input: §7.4 levbeta.xls β_L và β_U
Expected: β_L ≥ β_U
Pass: True
Fail: β_L < β_U
Severity: P0
```

### TC-EXCEL-009: BC Mapping Traceability

```
Test: Mỗi §2.x chain có trace về §1.x inputs và §4.1 BC
Input: damodaran-input-formula-bc-map.md §2.x + §1.x + §4.1
Expected: Mọi formula chain trace được ngược về inputs và đúng BC
Pass: 100% traceable
Fail: Break trong chain
Severity: P1
```

### TC-EXCEL-010: Cross-reference Consistency

```
Test: doc-catalog.md BC status khớp với §4.1 trong damodaran-input-formula-bc-map.md
Input: doc-catalog.md BC table + §4.1 BC mapping
Expected: BC number, files, status đồng nhất
Pass: 100% match
Fail: Mismatch
Severity: P1
```

### TC-EXCEL-011: Black-Scholes Call Value

```
Test: optst.xls Call value = BS(S_adj, K, T, r, σ)
Input: §7.4 optst BS inputs
Expected: BS computed ≈ 6.3908
Pass: |diff| < 0.001
Fail: diff ≥ 0.001
Severity: P1
```

### TC-EXCEL-012: DDM Stock Price

```
Test: ddm2st.xls và ddm3st.xls stock price = sum PV dividends + PV terminal
Input: §7.4 DDM inputs + documented price
Expected: Computed price ≈ documented price
Pass: |diff| < 0.01
Fail: diff ≥ 0.01
Severity: P1
```

---

## 8. AUDIT SCHEDULE

```
SAU UK-DOC HOÀN THÀNH EXCEL READ BATCH → UK-REVIEW CHẠY:
  1. python3 excel_extraction_verifier.py  (automated)
  2. Manual Phase 4 (BC mapping)
  3. Manual Phase 5 (negative checks)
  4. Manual Phase 6 (cross-ref)
  5. Viết report
  6. Gửi cho user

TRIGGER CHECKLIST:
  [ ] uk-doc thêm section mới vào damodaran-input-formula-bc-map.md
  [ ] uk-doc cập nhật doc-catalog.md BC status
  [ ] uk-doc thêm verified example vào §7.4
  [ ] user gọi /fn-audit-excel
```
