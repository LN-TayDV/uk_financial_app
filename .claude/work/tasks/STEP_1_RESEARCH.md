# STEP 1 — RESEARCH → DOMAIN KNOWLEDGE
## Master Task (consolidated from 7 files · 2026-10-06)

> **Khi user gọi task này → làm lại từ đầu: REVIEW + AUDIT + re-read Excel + re-verify legal sources.**
> Không dùng kiến thức đã consolidate trong `step1/` nếu chưa verify lại.
>
> **Hai ràng buộc bắt buộc:**
> 1. **Không sinh file mới trong `step1/`** — chỉ update file đã có, hoặc viết trực tiếp vào consolidated files (`STEP1_MASTER.md`, `STEP1_SOURCES.md`, `STEP1_COMPUTATION.json`).
> 2. **Mục tiêu duy nhất: trace công thức đến mức chính xác hoàn hảo** — không tạo artifact mới, không viết report, không sinh ma trận. Chỉ verify → fix → verify. Output = các cell/formula được xác minh đúng, không phải file mới.

---

# MỤC TIÊU

Xây nền tảng nghiên cứu để **STEP 2 có thể thiết kế Domain Model** đúng bản chất, có khả năng mô hình hóa tác động của thay đổi pháp luật VN lên doanh nghiệp, dòng tiền, vốn, rủi ro, định giá và danh mục.

**Đây KHÔNG phải:**
- đọc và tóm tắt luật
- xây Legal Database
- tạo Entity từ tên luật
- tạo thật nhiều Markdown

**Đây LÀ:**
- Financial Regulatory Computational Knowledge Graph
- Chain: Legal → Policy → Rule → Calculation → Financial Variable → Causal Transmission → Exposure → Shock → Portfolio Impact → Domain Candidate

---

# LOOP STRUCTURE (bắt buộc)

```
REVIEW → ROOT CAUSE → FIX → RESEARCH → VERIFY → UPGRADE → RE-REVIEW
```

**Dừng khi:** `SOUND` hoặc `SOUND WITH EXPLICIT GAPS` + mọi GAP có đầy đủ `WHY | IMPACT | AFFECTED MODEL | NEXT RESEARCH | STATUS`.

---

# BẮT ĐẦU TỪ ĐÂU

## A. Xóa step1/ artifacts cũ

```
.rm .claude/step1/*.md
.rm .claude/step1/*.json
.git add -A && git stash  # backup trước khi xóa
```

## B. Đọc Excel — TỪ ĐẦU

### B-1. Damodaran Corpus

```
Source: .claude/archive/docs/excel/damodaran/converted/*.xlsx

1. LibreOffice convert: .xls → .xlsx cho 37 files còn lại
   libreoffice --headless --convert-to xlsx *.xls --outdir converted/

2. openpyxl extraction (KHÔNG dùng xlrd — xlrd chỉ đọc cached VALUES, không phải formula text):
   python extract_formulas_v2.py  # hoặc viết mới

3. Label-aware resolution:
   - Build row/col label maps từ header rows
   - Resolve cell refs → semantic labels
   - Output: {file}.json per workbook

4. Đếm thực tế:
   - Tổng số formula text có thể đọc = ?
   - Tách: semantic (label-traced) vs unresolved (pure cell ref)
   - Resolution rate = semantic / total
```

### B-2. Extraction Checklist

```
✅ Mỗi formula phải đọc được: file!sheet!cell + formula text + resolved labels
✅ UNKNOWN → giữ nguyên, KHÔNG flatten thành SCALAR
✅ Cross-sheet refs: detect unquoted "Sheet!A1" patterns
✅ Audit key cells trực tiếp bằng openpyxl:
   - capstru.xlsx!B50 (Hamada β_U)
   - capstru.xlsx!B51 (Ke)
   - wacccalc.xlsx!E64 (WACC)
   - fcffginzu.xlsx!Option Value cells (Black-Scholes d1/d2)
   - macrodur.xlsx!SLOPE cells (Duration regression)
✅ Numerical reconciliation: Python engine vs Excel cell values (Δ phải = 0)
```

### B-3. Output per iteration

```
.claude/step1/extracted_v2/{file}.json  # raw extraction
.claude/step1/semantic_formula_catalog.md  # labeled formulas by domain
.claude/step1/reference_data_damodaran.md + .json  # rating tables, CRP, industry β
```

## C. Đọc Legal Sources — TỪ ĐẦU

### C-1. Policy Priority

```
P0 — Luật / văn bản pháp luật chính thức
P1 — Nghị định / Thông tư
P2 — Cơ quan nhà nước
P3 — Tài liệu giải thích
P4 — Nguồn thứ cấp (chỉ discover/cross-check)
```

### C-2. Bắt buộc giữ original source

```
Mỗi văn bản:
  ONE DOCUMENT ID
  ONE CANONICAL FILE
  ONE PRIMARY LOCATION
  ONE PROVENANCE
  ONE HASH

Tất cả phải reverse trace được:
  Financial Result → Calculation → Policy Rule → Article → Document → Original File
```

### C-3. Document Registry

| Doc | Type | Number | Effective | Downloaded | Extracted |
|---|---|---|---|---|---|
| VBHN_2015.pdf | VBHN | VBHN_2015 | 2016-01-01 | ✅/❌ | ✅/❌ |
| TT 111/2013 | TT | 111/2013/TT-BTC | 2014-02-14 | ✅/❌ | ✅/❌ |
| NĐ 91/2014 | NĐ | 91/2014/NĐ-CP | 2014-08-01 | ✅/❌ | ✅/❌ |
| ... | ... | ... | ... | ... | ... |

### C-4. OCR + Verify

```
TT 111/2013: 184,692 chars extracted, p64-65 L2618-2702 → Điều 11.b.2 TNCN chứng khoán
VBHN_2015: Điều 10 (CIT rate), Điều 11 (method), Điều 13 (incentive)
NĐ 91/2014: Điều 1 (chi phí), Điều 2 (VAT), Điều 26 (tạm nộp)
```

## D. Anti-Fabrication Rules

```
✅ PHẢI: grep nguồn trước khi claim concept
✅ PHẢI: đọc fn-formula.md trước khi claim formula
✅ PHẢI: openpyxl đọc Excel (không xlrd)
✅ PHẢI: ghi UNKNOWN khi không đủ evidence
❌ KHÔNG: xlrd value cells đếm thành formula text
❌ KHÔNG: "11,412 formulas" nếu xlrd → xlrd chỉ cached values
❌ KHÔNG: claim VERIFIED nếu doc chưa download
❌ KHÔNG: UNKNOWN → SCALAR coercion
```

---

# REQUIRED MODELS (56 sections)

## §1-17. Legal Coverage (đầy đủ, không chỉ Tax)

1. Corporate / Business
2. Securities / Capital Markets
3. Investment
4. Banking / Credit / Monetary
5. Tax (TNDN, TNCN, VAT, TTĐB, XNK, quản lý thuế)
6. Accounting / Financial Reporting
7. Foreign Exchange
8. Land / Real Estate
9. Trade / Import / Export
10. Labor
11. Environment / Energy
12. Public Investment / PPP
13. Competition
14. Indirect Financial Impact
15. Legal Graph (DOC → ART → CLAUSE → RULE)
16. Regulatory / Policy Graph (POLICY → RULE → PARAM → CONDITION → EXCEPTION)
17. Temporal Model (Issued → Effective → Amended → Repealed)

## §18-27. Modeling Layers

18. Applicability Model (Entity, Industry, Location, Revenue, Threshold)
19. Computational Model (INPUT → CONDITION → TRANSFORMATION → OUTPUT)
20. Mathematical Model (SCALAR, VECTOR, TABLE, TIME_SERIES, PIECEWISE)
21. Unit / Dimension Model (Currency, Rate, Ratio, Probability)
22. Financial Semantics (Revenue → EBITDA → EBIT → Tax → NOPAT → FCFF → WACC → EV)
23. Financial Causal / Transmission Graph
24. First / Second / Higher-Order Impact
25. Policy Shock Model (ΔRATE, ΔTHRESHOLD, ΔELIGIBILITY)
26. Company Exposure Model
27. Exposure Vector / Matrix

## §28-33. Impact & Valuation

28. Portfolio Impact Graph
29. Valuation Transmission Chain
30. Scenario / Sensitivity Model
31. Market / Industry Transmission
32. Domain Discovery (entity candidates, VO candidates, service candidates)
33. Shared Domain Concept Discovery

## §34-42. Integration & Verification

34. Financial / Investment Domain Integration
35. Excel Reconciliation (Excel ↔ Computational ↔ Policy ↔ Legal Source)
36. Provenance (KnowledgeID, SourceDocument, Article, Evidence, Confidence)
37. Conflict Model (Law, Decree, Circular, Amendment → check Authority + EffectiveDate)
38. Required Graph Types (13 graph types → Unified Knowledge Graph)
39. Node / Edge Identity (stable IDs: DOC-001, ART-001, RULE-001...)
40. Required Registries (Legal, Policy, Computational, Financial, Causal, Gap)
41. Research Process (DISCOVER → IDENTIFY → DOWNLOAD → VERIFY → PARSE → MODEL → TRACE)
42. Root-Cause Debugging (Domain Candidate ← Financial ← Mathematical ← Computational ← Policy ← Legal)

## §43-56. Quality & Governance

43. Anti-Overmodeling
44. Domain Quality Test
45. STEP 1 / STEP 2 Boundary
46. Critical Rules (30 rules)
47. Final Quality Gate (forward + reverse trace)
48. SOUND / SOUND WITH GAPS / FUNDAMENTALLY UNSOUND definitions
49. Final Deliverable definition
50. Định nghĩa thành công
51. Final Principle
52. VERDICT template
53. Output artifacts
54. Iteration template
55. Governance rules
56. Next research

---

# QUALITY GATE

## Forward trace (bắt buộc)

```
LEGAL SOURCE
→ POLICY
→ RULE
→ PARAMETER / CONSTRAINT
→ APPLICABILITY
→ TEMPORAL STATE
→ COMPUTATIONAL OPERATION
→ MATHEMATICAL OBJECT
→ FINANCIAL VARIABLE
→ CAUSAL TRANSMISSION
→ EXPOSURE
→ POLICY SHOCK
→ FINANCIAL IMPACT
→ VALUATION / RISK
→ PORTFOLIO IMPACT
→ DOMAIN CANDIDATE
```

## Reverse trace (bắt buộc)

```
PORTFOLIO IMPACT
→ COMPANY
→ EXPOSURE
→ CAUSAL CHAIN
→ FINANCIAL VARIABLE
→ CALCULATION
→ POLICY
→ RULE
→ ARTICLE
→ DOCUMENT
→ ORIGINAL SOURCE
```

## Verdict

| Verdict | Condition |
|---|---|
| **SOUND** | Tất cả critical paths trace được từ source |
| **SOUND WITH EXPLICIT GAPS** | Tất cả GAP có: `WHY | IMPACT | AFFECTED MODEL | NEXT RESEARCH | STATUS` |
| **FUNDAMENTALLY UNSOUND** | Legal source mất / Policy→Financial Impact từ suy đoán / UNKNOWN→assumed constant |

---

# OUTPUT STRUCTURE

```
.claude/step1/
├── STEP1_MASTER.md           # §A-L: 5 matrices + domain knowledge
├── STEP1_SOURCES.md          # §1-4: Legal registry + extracted evidence
├── STEP1_COMPUTATION.json    # All numeric parameters
├── STEP1_ITERATIONS.md      # Iteration loop history
├── semantic_formula_catalog.md  # Damodaran formulas by domain
├── reference_data_damodaran.md  # Rating tables, CRP, industry β
├── reference_data_damodaran.json
└── 11_S03_ARCHITECTURAL_GATE.md  # Extraction methodology + verdict
```

---

# GAP REGISTRY FORMAT

Mỗi GAP phải có:

```
| GAP ID | Missing | Why | Impact | Affected Model | Next Research | Status |
```

**Severity:**

| Level | Definition |
|---|---|
| P0 | Ảnh hưởng correctness (wrong interpretation, wrong calc) |
| P1 | Ảnh hưởng calculation (semantics lost, formula wrong) |
| P2 | Ảnh hưởng coverage (missing doc, incomplete) |

**Silent assumption prohibition:**

```
❌ "Biết đủ rồi"
✅ "GAP-XXX: doc not downloaded. Impact: X. Next: manual download. Status: BLOCKED"
```

---

# EXCEL AUDIT CHECKLIST

Mỗi iteration phải verify:

```
1. Đếm số formula thực tế (openpyxl, không phải xlrd)
2. Label-aware resolution rate = semantic / total
3. Audit key cells: Hamada, CAPM, WACC, Black-Scholes, SLOPE
4. Numerical reconciliation: Python engine vs Excel (Δ = 0)
5. Cross-sheet parser: detect unquoted "!" patterns
6. UNKNOWN → KHÔNG flatten thành SCALAR
```

**xlrd warning:**
```
xlrd chỉ đọc cached cell VALUES từ .xls
openpyxl mới đọc được formula TEXT
→ "11,412 formulas" trong artifacts = xlrd cached values, KHÔNG phải formula text
→ Phải LibreOffice convert .xls → .xlsx trước
```

---

# POLICY REVIEW CHECKLIST

Mỗi Policy phải kiểm tra:

```
WHO + WHAT + WHEN + WHERE + CONDITION + EXCEPTION + LIMIT
+ Effective Date
+ Amendment Chain
+ Applicability (Entity/Industry/Location/Threshold)
```

**Critical corrections từ iteration trước:**

```
✅ TNCN chứng khoán: TT 111/2013 Điều 11.b.2 — 0.1% trên GROSS PROCEEDS (không phải realized gains)
✅ CIT VN: VBHN_2015 Điều 10 — 20% standard (không phải 22%)
✅ VAS 03 ≠ Cash Flow Statement — VAS 03 = TSCĐ hữu hình
✅ Nghị định ≠ Thông tư — tách rõ
✅ SPEC.md TAX-001: VAS 08/2006 → TT 111/2013/TT-BTC Điều 11.b.2
```

---

# ITERATION OUTPUT

Mỗi vòng tạo:

```
1. ITERATION_N_REVIEW.md
2. ITERATION_N_FIX.md (nếu có fix)
3. ITERATION_N_RESEARCH.md
4. ITERATION_N_STATUS.md
```

Loop structure:

```
Iteration N:
  1. REVIEW ← đọc artifacts + code + sources
  2. ROOT CAUSE ← phân loại nguyên nhân
  3. FIX ← sửa trực tiếp
  4. RESEARCH ← chạy lại phần bị ảnh hưởng
  5. VERIFY ← kiểm tra fix
  6. UPGRADE ← cập nhật task cho iteration+1
  7. DECIDE: continue or STOP?
```

---

# DEFINITION OF SUCCESS

> Một thay đổi cụ thể trong hệ thống pháp luật Việt Nam có thể được biểu diễn thành một thay đổi có cấu trúc trong Regulatory Graph; thay đổi đó được truyền qua các rule, constraint, computational relationships và financial causal relationships để xác định exposure; từ đó mô hình hóa policy shock, cash-flow impact, risk impact, valuation impact và portfolio impact; đồng thời toàn bộ chuỗi có thể reverse trace về văn bản pháp luật gốc.

---

# CRITICAL RULES (30)

```
R1  UNKNOWN > WRONG
R2  Official Source > Secondary Source
R3  Original Document > Search Snippet
R4  Law Name ≠ Financial Impact
R5  Financial Domain ≠ Tax Domain
R6  Direct Impact ≠ Total Impact
R7  Indirect and second-order impacts must be preserved
R8  Policy is time-aware
R9  Applicability must be explicit
R10 Do not flatten mathematical semantics
R11 Do not hard-code policy constants
R12 Do not invent financial formulas
R13 Do not create Entity from noun frequency
R14 Do not create Entity from Law name
R15 Do not use LATEST as temporal semantics
R16 Every critical node must have provenance
R17 Every critical causal edge must have evidence
R18 Every important financial result must support reverse trace
R19 Conflicts remain explicit until resolved
R20 Policy changes must be representable as shocks
R21 Indirect / second-order effects must be representable
R22 Company exposure must be representable
R23 Portfolio exposure must be representable
R24 Shared concepts must be identified across domains
R25 Do not duplicate the same underlying concept under different names
R26 Root cause > patch
R27 Step 1 creates evidence and candidates
R28 Step 2 creates final DDD architecture
R29 Do not build a collection of disconnected registries
R30 The final model must be graph-connected
```

---

**Created:** 2026-10-06
**Consolidated from:** "STEP 1 — GOVERNMENT POLICY RESEARCH → DOMAIN KNOWLEDGE" (56 sections) + "STEP 1 — CONTINUOUS REVIEW → FIX → UPGRADE LOOP" (iterations 1-7) + "REVIEW-AUDIT-STEP-01" (Excel audit) + "REVIEW STEP 1 — GOVERNMENT POLICY KNOWLEDGE" (policy review)
**Replaces:** 6 files in `tasks/`
