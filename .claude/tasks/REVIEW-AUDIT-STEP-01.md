# REVIEW-AUDIT-STEP-01

**Rewritten:** 2026-10-05
**Goal:** Xác minh Step 1 đã extract đúng và đầy đủ kiến thức computational mathematics từ Excel.

---

## ABSOLUTE RULE

```
KHÔNG DELETE
KHÔNG MOVE
KHÔNG RENAME
KHÔNG MERGE
KHÔNG REWRITE
```

Chỉ: READ, SCAN, EXECUTE, COMPARE, TRACE, VALIDATE, REPORT.

---

## §1. CORPUS VERIFICATION

**Claim:** 41 workbooks, 76,802 formulas.

**Thực hiện:**
1. List tất cả `.xls` + `.xlsx` trong `.claude/archive/docs/excel/damodaran/` và `converted/`
2. Count formulas bằng openpyxl cho từng workbook
3. Compare với claim "11,412 formulas"
4. Nếu khác → ghi rõ discrepancy

**Output:**
```
| Workbook | Format | Formula Count | Cached Value Count | Hidden Sheets | Status |
```

---

## §2. FORMULA FIDELITY

**Claim:** 11,412 formulas extracted exact match.

**Thực hiện:**
1. Pick 5 workbook quan trọng (capstru.xlsx, fcffginzu.xlsx, macrodur.xlsx, wacccalc.xlsx, levbeta.xlsx)
2. Với mỗi workbook: open Excel → extract formula từng cell → compare với S01_ALL_FORMULAS.md
3. Check: exact match, wrong operator, truncated, wrong cell, wrong sheet

**Output:**
```
| Workbook | Cell | Excel Formula | S01 Formula | Match? |
```

---

## §3. WACC CHAIN DEEP AUDIT

Đây là calculation chain quan trọng nhất. Phải trace từng mắt xích.

**Thực hiện:**
1. Mở capstru.xlsx, wacccalc.xlsx
2. Trace chain: EBIT → ICR → Rating → Spread → Kd → Kd_AT → MV_Debt → β_U → β_L → Ke → WACC
3. Với mỗi cell: ghi workbook, sheet, cell, formula, result, meaning
4. Compare với `13_03_INPUT_OUTPUT_MATRIX.md` và `03_STEP1_GAP_RESEARCH.md`

**Output:**
```
| Step | Cell | Formula | Result | Meaning | Excel Match? |
```

---

## §4. COMPUTATIONAL MATHEMATICS INVENTORY

**Thực hiện:**
1. Scan 41 workbooks cho các operations sau (không chỉ function name):
   - **Scalar:** +, -, ×, ÷, ^, exp, ln, sqrt, min, max, round, abs
   - **Vector:** SUMPRODUCT, AVERAGE, STDEV, SLOPE, SUM
   - **Matrix:** MMULT, MINVERSE, TRANSPOSE, MDETERM
   - **Statistical:** STDEV, SLOPE, CORREL, COVAR, AVERAGE, VAR
   - **Financial:** IRR, XIRR, NPV, VLOOKUP, HLOOKUP, INDEX/MATCH

2. Với mỗi operation, xác định:
   - Shape: SCALAR / VECTOR / MATRIX / ARRAY / TABLE
   - Operation type
   - Financial meaning
   - Evidence (cell reference)

**Output:**
```
| Operation | Formula Example | Shape | Mathematical Meaning | Financial Meaning | Source |
```

---

## §5. SEMANTIC CLASSIFICATION AUDIT

**Claim:** UNKNOWN → SCALAR là lỗi (18.5% formulas bị mất semantic).

**Thực hiện:**
1. Pick 20 formulas từ S01 bị classified là SCALAR hoặc UNKNOWN
2. Mở Excel, check cell, label, context
3. Xác định: đúng SCALAR hay sai?
4. Check: label có giúp phân loại không? Dependency có giúp không?

**Output:**
```
| Cell | Formula | S01 Classification | Excel Label | Correct Classification | Issue |
```

---

## §6. NUMERICAL RECONCILIATION

**Thực hiện:**
Pick 5 calculations chính:
1. WACC (từ capstru.xlsx)
2. Beta (từ levbeta.xlsx hoặc capstru.xlsx)
3. MV_Debt (từ wacccalc.xlsx)
4. Country ERP (từ wacccalc.xlsx)
5. FCFF (từ fcffginzu.xlsx)

Với mỗi calculation:
- Ghi inputs từ Excel
- Tính lại bằng Python (numpy/pandas)
- Compare với Excel result

**Output:**
```
| Calculation | Excel Result | Python Result | Difference | Within Tolerance? |
```

---

## §7. MASTER FORMULA REGISTRY AUDIT

**Claim:** FR-001..FR-051 represent important financial formulas.

**Thực hiện:**
1. Đọc `13_27_MASTER_FORMULA_REGISTRY.md`
2. Pick 10 FR IDs ngẫu nhiên
3. Trace mỗi FR: FR ID → Excel workbook → sheet → cell → formula
4. Verify formula đúng, meaning đúng

**Output:**
```
| FR ID | Claimed Formula | Excel Source | Formula Match? | Meaning Correct? |
```

---

## §8. DETECT MISSING / WRONG / HALLUCINATED KNOWLEDGE

**MISSING:** Excel có calculation quan trọng nhưng Step 1 không extract.

**WRONG:** Step 1 ghi calculation nhưng khác Excel thực tế.

**HALLUCINATED:** Step 1 ghi calculation không có trong Excel.

**Thực hiện:**
1. Scan 5 workbook quan trọng, ghi ALL calculations có trong Excel
2. Compare với Step 1 artifacts
3. Nếu calculation có trong Excel mà không có trong Step 1 → MISSING
4. Nếu Step 1 ghi mà Excel khác → WRONG
5. Nếu Step 1 ghi mà không tìm thấy evidence → HALLUCINATED

**Output:**
```
| Type | What | Evidence | Impact |
```

---

## §9. KNOWLEDGE TRACEABILITY TEST

Chọn 5 concepts quan trọng, chạy 2 chiều:

**Forward:** Domain Concept → Excel Evidence
```
WACC → ? → capstru.xlsx D7:C19
```

**Reverse:** Excel Evidence → Domain Concept
```
capstru.xlsx D7:C19 → formula chain → WACC
```

**Output:**
```
| Concept | Forward Path | Reverse Path | Bidirectional? |
```

---

## §10. FINAL VERDICT

Trả lời 5 câu hỏi:

### Q1: Source complete?
Excel corpus đầy đủ chưa? (41 workbooks, đúng files?)

### Q2: Formula complete?
11,412 formulas đúng chưa? Extract đầy đủ chưa?

### Q3: Computational meaning correct?
Các phép toán (scalar/vector/matrix/statistical) được hiểu đúng chưa?

### Q4: Domain knowledge grounded?
WACC chain, FCFF, DDM, CAPM, Rating có trace được từ Excel không?

### Q5: Missing / Wrong / Hallucinated?
Có knowledge bị mất, hiểu sai, hoặc bịa đặt không?

---

## OUTPUT FORMAT

Kết quả trả về trong response, structured như sau:

```
# STEP 1 — EXCEL AUDIT REPORT

## §1 CORPUS
| Workbook | Count | Status |

## §2 FORMULA FIDELITY
| Workbook | Sampled | Match | Mismatch |

## §3 WACC CHAIN
[chain trace table]

## §4 COMPUTATIONAL MATHEMATICS
| Op Type | Count | Examples |

## §5 SEMANTIC CLASSIFICATION
| Correct | Wrong | Unknown |

## §6 NUMERICAL
| Calculation | Excel | Python | Δ | Status |

## §7 FORMULA REGISTRY
| FR-XXX | Verified | Issue |

## §8 MISSING/WRONG/HALLUCINATED
[table]

## §9 TRACEABILITY
[5 concepts × 2 directions]

## §10 VERDICT

| Q | Answer | Evidence |
|---|--------|----------|

**VERDICT: PASS / PASS WITH GAPS / FAIL**
```

---

## TOOLS

- openpyxl: `.venv/Scripts/python -c "import openpyxl; wb = openpyxl.load_workbook('path')"`
- xlrd: `.venv/Scripts/python -c "import xlrd; wb = xlrd.open_workbook('path')"`
- Formula scan script: xem `05_STEP1_SCAN.py` trong `.claude/step1/`
- Excel corpus: `.claude/archive/docs/excel/damodaran/` (41 files)
- Converted: `.claude/archive/docs/excel/damodaran/converted/` (37 files)
