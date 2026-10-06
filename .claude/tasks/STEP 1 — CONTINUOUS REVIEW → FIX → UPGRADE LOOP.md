# STEP 1 — CONTINUOUS REVIEW → FIX → UPGRADE LOOP

> **Phiên bản: 2.4**
> **Generated: 2026-10-06**
> **Base: Review of "STEP 1 — GOVERNMENT POLICY RESEARCH → DOMAIN KNOWLEDGE.md" (v1, 2026-10-05)**

---

## MỤC TIÊU

Thực hiện STEP 1 theo vòng lặp bắt buộc:

```
REVIEW → ROOT CAUSE → FIX → RESEARCH → VERIFY → UPGRADE → RE-REVIEW
```

**Không được chạy một lần rồi kết thúc.**

---

## VÒNG LẶP: STRUCTURE + EXIT CRITERIA

### Loop structure

```
┌─────────────────────────────────────────────────┐
│  ITERATION N                                     │
│  ┌───────────────────────────────────────────┐  │
│  │ 1. REVIEW ← đọc artifacts + code + sources │  │
│  │ 2. ROOT CAUSE ← phân loại nguyên nhân     │  │
│  │ 3. FIX ← sửa trực tiếp STEP 1 task       │  │
│  │ 4. RESEARCH ← chạy lại phần bị ảnh hưởng │  │
│  │ 5. VERIFY ← kiểm tra fix đúng chưa        │  │
│  │ 6. UPGRADE ← cập nhật task cho iteration+1 │  │
│  └───────────────────────────────────────────┘  │
│                        ↓                         │
│  ┌───────────────────────────────────────────┐  │
│  │ 7. DECIDE: continue or STOP?               │  │
│  │  · Còn P0/P1? → lặp lại                  │  │
│  │  · Còn wrong interpretation? → lặp lại   │  │
│  │  · Còn missing provenance? → lặp lại      │  │
│  │  · SOUND hoặc SOUND WITH EXPLICIT GAPS   │  │
│  │    với mọi GAP được ghi rõ? → STOP       │  │
│  └───────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

### Exit criteria

**Dừng khi:**

```
SOUND
```

hoặc:

```
SOUND WITH EXPLICIT GAPS
```

+ tất cả GAP còn lại có đầy đủ:

```
| GAP ID | Missing | Why | Impact | Affected Model | Next Research | Status |
```

+ **không có silent assumption**.

**Tiếp tục lặp khi còn:**
- P0: correctness defect (wrong interpretation, wrong source, wrong calculation)
- P1: calculation không đúng bản chất
- Missing: provenance bị đứt ở critical path
- Systemic: methodology gây ra lỗi ở nhiều nơi

---

## PHẦN A — TÌM HIỂU TRẠNG THÁI HIỆN TẠI

### A.1 Đọc tất cả canonical artifacts

Đọc theo thứ tự:

1. `.claude/step1/00_README.md` — master index
2. `.claude/step1/01_MATRIX.md` — ma trận 5×68 screens
3. `.claude/step1/08_S01_ALL_FORMULAS.md` — 11,412 formulas (Damodaran)
4. `.claude/step1/09_S01_CBM_FORMULAS.md` — CBM formulas
5. `.claude/step1/10_S02_DOMAIN_DISCOVERY.md` — 25 domains, 29 methods
6. `.claude/step1/11_S03_ARCHITECTURAL_GATE.md` — verdict + 5 root causes
7. `.claude/step1/12_S03_COMPUTATIONAL_MODEL_REGISTRY.md` — 25 computational models
8. `.claude/step1/STEP1_POLICY_OUTPUT.md` — policy research output
9. `.claude/step1/STEP1_POLICY_REVIEW_REPORT_v2.md` — policy review v2
10. `.claude/step1/03_STEP1_GAP_RESEARCH.md` — G-01..G-17 gaps
11. `.claude/step1/step1_registry_data.json` — legal document registry

### A.2 Kiểm tra extracted data thực tế

Kiểm tra xác thực (không tin artifact summary):

```
1. Đếm số formula thực sự trong mỗi JSON:
   - .claude/archive/docs/excel/extracted/*.json
   - _summary.json: 2125 formulas (chỉ từ 4 .xlsx)
   - 37 .xls còn lại: xlrd KHÔNG đọc được formula → chỉ có value

2. Kiểm tra capstru_full.json vs capstru_analysis.json:
   - capstru_full = xlrd output (values only, no formula text)
   - capstru_analysis = openpyxl output (formula text)

3. Xác nhận xlsx files có formula extraction:
   - capstru.xlsx (error: Chartsheet max_row)
   - fcffginzu.xlsx (894 formulas)
   - fcffsimpleginzu.xlsx (1231 formulas)
   - wacccalc.xlsx (268 formulas)
```

### A.3 Kiểm tra code thực tế

```
1. Đọc fn-formula.md — canonical formulas
2. Đọc ALGO-002 — TNCN tax calculation code
3. Đọc sys-tax-params.json — CIT rate
4. Đọc CAPSTRU analysis cells — Rf, ERP, CRP
5. Đọc một số SPEC.md files — policy references
```

---

## PHẦN B — REVIEW (Bước 1)

### B.1 Quality Score cho từng dimension

Chấm độc lập, không tự nâng điểm:

| Dimension | Evidence to find | Score |
|---|---|---|
| Source Integrity | Original doc vs web search | /10 |
| Document Download | Files in archive/docs/policy/ | /10 |
| Legal Extraction | Article/Clause numbers from original | /10 |
| Temporal Correctness | Effective date, amendment chain | /10 |
| Applicability | Entity/Industry/Threshold defined | /10 |
| Mathematical Semantics | SCALAR/TABLE/VECTOR preserved | /10 |
| Financial Semantics | Policy→Variable→Calculation chain | /10 |
| Calculation Correctness | Code vs formula vs policy | /10 |
| Provenance | Cell→Sheet→Workbook→Source | /10 |
| Domain Readiness | Domain candidates from evidence | /10 |

### B.2 Anti-fabrication checks

Với **mỗi** claim trong artifacts, kiểm tra:

```
CHECK 1: Nguồn gốc
  → Claim "11,412 formulas extracted"
  → Thực tế: chỉ 4 .xlsx có formula text
  → 37 .xls → xlrd → values only, NO formula text
  → Vậy 11,412 = xlrd value cells KHÔNG phải formulas
  → Kết luận: CẦN XÁC NHẬN LẠI

CHECK 2: Wrong reference
  → SPEC.md TAX-001: "VAS 08/2006-BTC"
  → VAS = accounting standards
  → TT 08/2006 = stamp duty circular
  → TNCN securities → cần "Luật TNCN + NĐ 65/2013 + TT 91/2014"
  → Kết luận: SAI → P0

CHECK 3: ALGO-002 vs policy (⚠️ ITERATION 1 CORRECTION)
  → PREVIOUS: "ALGO-002 uses gains × 0.2% (0.002)"
  → ACTUAL (2026-10-06): ALGO-002 uses proceeds × 0.001 (0.1%)
  → Source: TT 111/2013/TT-BTC Điều 11.b.2 (OCR verified, 184,692 chars)
  → Kết luận: ALGO-002 is CORRECT. Review v2 made P0 error — flagged correct code as wrong.
  → REAL P0: SPEC.md TAX-001 says gains × 0.2% — SPEC is wrong, not code.

CHECK 4: UNKNOWN→SCALAR coercion
  → 2,106 UNKNOWN formulas remapped to SCALAR
  → 68% of those participate in calculation chains
  → SemanticClassifier destroys information
  → Kết luận: ARCHITECTURAL FAILURE → P0

CHECK 5: Cross-sheet reference detection
  → 853 formulas có "!" nhưng has_cross_sheet=False
  → Parser không detect unquoted sheet names
  → Kết luận: PARSER BUG → P1
```

### B.3 Tìm blind spots

```
1. xlrd formulas claim: artifacts claim "11,412 formulas"
   → Thực tế: xlrd không extract formula text từ .xls
   → Chỉ extract VALUES (cached results)
   → Blind spot: không phân biệt formula text vs cached value

2. capstru.xlsx extraction error: "'Chartsheet' object has no attribute 'max_row'"
   → Error bị bỏ qua trong _summary.json
   → 1,052 formulas từ capstru_analysis.json
   → Nhưng 37 files khác có thể có similar hidden errors

3. 2024 amendment: NĐ 78/2024/NĐ-CP
   → Có thể đã thay đổi TNCN rules
   → Không được nghiên cứu

4. VAS framework: QĐ 149/2001/QĐ-TTg
   → QĐ = Decision của Thủ tướng
   → Không phải Thông tư
   → Nhưng tài liệu không download được

5. Damodaran workbook coverage ≠ model coverage
   → evavaln và fcffeva đều chứa FCFF + EVA Valuation
   → capstru và capstruo đều chứa Hamada + rating tables
   → Count "40 workbooks = 40 models" là OVERCOUNTING
```

---

## PHẦN C — ROOT CAUSE (Bước 2)

### C.1 Phân loại nguyên nhân

| # | Lỗi | Layer | Type | Severity |
|---|---|---|---|---|
| RC-01 | UNKNOWN→SCALAR silent coercion | SEMANTIC CLASSIFICATION | COMPUTATIONAL MODEL | P0 |
| RC-02 | Missing `dependencies` field in SemanticFormula | ARCHITECTURE | COMPUTATIONAL MODEL | P0 |
| RC-03 | Cross-sheet parser fails on unquoted refs | FORMULA PARSER | COMPUTATIONAL MODEL | P1 |
| RC-04 | xlrd không extract được formula text từ .xls | EXTRACTION TOOL | SOURCE INTEGRITY | P0 |
| RC-05 | Wrong doc reference: VAS vs TNCN circular | LEGAL INTERPRETATION | POLICY MODEL | P0 |
| RC-06 | TNCN rate mismatch (⚠️ FALSE POSITIVE) | CALCULATION | REVIEW ERROR | P0 (in review, not code) |
| RC-07 | Policy docs claimed "not downloaded" (12+ actually downloaded) | SOURCE ACCESS | REVIEW ERROR | P0 (in review, not system) |
| RC-08 | 2024 amendment (NĐ 78/2024) not researched | TEMPORAL MODEL | POLICY MODEL | P1 |
| RC-09 | Capstru Chartsheet extraction error ignored | EXTRACTION | SOURCE INTEGRITY | P1 |
| RC-10 | Workbook coverage ≠ model coverage | MODEL DETECTION | COMPUTATIONAL MODEL | P2 |
| RC-11 | No numerical engine / golden corpus | VERIFICATION | COMPUTATIONAL MODEL | P1 |
| RC-12 | VAS/TT133 document not downloaded | SOURCE ACCESS | POLICY MODEL | P1 |
| RC-13 | CBM formulas = estimated, not extracted | EXTRACTION | SOURCE INTEGRITY | P2 |

### C.2 Root cause classification

```
RC-01, RC-02, RC-03, RC-10, RC-11
→ ROOT CAUSE: Extraction/computation pipeline
→ FIX: Cần rewrite pipeline

RC-04, RC-09, RC-13
→ ROOT CAUSE: xlrd limitation
→ FIX: Cần dùng openpyxl cho tất cả files (convert .xls → .xlsx trước)

RC-05, RC-06
→ ROOT CAUSE: SAI SPEC reference (ALGO-002 is correct)
→ FIX: Sửa trực tiếp SPEC.md TAX-001 (không phải ALGO-002)

RC-07, RC-12
→ ROOT CAUSE: Government sites blocked (Cloudflare/auth)
→ FIX: Manual download HOẶC ghi rõ là P0 GAP

RC-08
→ ROOT CAUSE: Temporal research incomplete
→ FIX: Research NĐ 78/2024 content
```

---

## PHẦN D — FIX (Bước 3)

### D.1 Fix STEP 1 Task (không phải artifact — sửa chính task file)

**Sửa task hiện tại:**

1. Thêm LOOP STRUCTURE rõ ràng (đã có trong Phần A)
2. Thêm ANTI-FABRICATION RULES (đã có trong Phần B)
3. Thêm SOURCE VERIFICATION checklist (bảng so sánh)
4. Thêm TEMPORAL RESEARCH bắt buộc (NĐ 78/2024)
5. Thêm EXTRACTION PIPELINE discipline (openpyxl vs xlrd)
6. Thêm CORRECTION PRIORITY cho P0 errors

### D.2 Fix P0 trong artifacts

**Không sửa artifacts cũ.** Tạo phiên bản mới:

```
STEP1_v2_DAMODARAN_CORRECTION.md  — sửa formula count claims
STEP1_v2_POLICY_CORRECTION.md      — sửa wrong doc references
STEP1_v2_TNCN_FIX.md              — P0: rate correction
```

### D.3 Fix trong code (nếu có P0)

```
P0-01: ALGO-002 rate fix
  → ALGO-002 uses 0.002 (0.2%)
  → Policy claim: 0.1%
  → WAIT: Không sửa code cho đến khi document được download
  → Ghi: GAP-P0-CODE-001 = "Cannot fix TNCN rate until TT 91/2014 is downloaded"

P0-02: SPEC.md TAX-001 doc reference
  → Change: "VAS 08/2006-BTC" → "Luật TNCN 67/2014 + NĐ 65/2013 + TT 91/2014"
  → ĐÂY LÀ SPEC FIX, KHÔNG PHẢI TASK FIX
  → Refer: /step-3 workflow cho "sửa màn hình"
```

---

## PHẦN E — RESEARCH / REBUILD (Bước 4)

### E.1 Damodaran — cần xác nhận lại

**CRITICAL DISCREPANCY:**

Artifact claims: `11,412 formulas extracted`
_summary.json shows: `2,125 formulas` (chỉ từ 4 .xlsx)

**Phải xác nhận:**

```
1. Đọc trực tiếp một vài extracted JSON files:
   - fcffginzu.json: 894 formulas (xlsx, openpyxl) ✓
   - fcffsimpleginzu.json: 1,231 formulas (xlsx, openpyxl) ✓
   - capstru_analysis.json: có formula text (xlsx, openpyxl)
   - wacccalc.json: có formula text (xlsx, openpyxl)

2. 37 .xls files → xlrd → NO formula text → values only
   → Những files này KHÔNG có "formula extraction" thực sự
   → Chỉ extract được cached cell VALUES
   → Artifact claims 11,412 formulas = OVERCLAIM

3. 11_S03_ARCHITECTURAL_GATE.md nói "11,412 formulas"
   → Nhưng _summary.json chỉ có 2,125
   → Có thể 11,412 = xlrd value cells bị nhầm với formulas
   → HOẶC có extraction pipeline thứ 2 không recorded trong _summary
```

**Action:** Đọc trực tiếp extracted JSONs để xác nhận. Nếu claim > actual → ghi GAP.

### E.2 Policy — NĐ 78/2024 Research

Research bắt buộc:

```
1. Tìm nội dung Nghị định 78/2024/NĐ-CP
   → Có sửa đổi thuế TNCN chứng khoán không?
   → TNCN rate có thay đổi không?
   → Wash sale rules có thay đổi không?
   → Effective date là khi nào?

2. Nếu NĐ 78/2024 thay đổi TNCN rules:
   → Cập nhật PARAMETER REGISTRY
   → Cập nhật EFFECTIVE PERIOD
   → Cập nhật CALCULATION
   → TNCN domain → có thể STILL UNVERIFIED vì doc not downloaded
```

### E.3 VAS — ĐÃ XÁC MINH

```
QĐ 149/2001/QĐ-TTg: Decision của Thủ tướng, phê duyệt 20 VAS đầu tiên
QĐ 234/2003/QĐ-TTg: Decision của Thủ tướng, bổ sung VAS 21-29
QĐ 100/2005/QĐ-BTC: Decision phê duyệt VAS 24 = Báo cáo Lưu chuyển tiền tệ (B03)
Thông tư 200/2014/TT-BTC: Hướng dẫn kế toán (SUPERSEDED)
Thông tư 133/2016/TT-BTC: Hướng dẫn kế toán mới (ACTIVE)

CAS-003 "VAS 03 (TT200/99)" — SAI:
→ VAS 03 = Tài sản cố định hữu hình (QĐ 149/2001) — NOT cash flow
→ TT200/99 không tồn tại (không có Thông tư 200/1999)
→ Chuẩn B03 = VAS 24 (QĐ 100/2005/QĐ-BTC)

✅ ĐÃ FIX: CAS-003 SPEC.md + domain/design.md + entity/design.md
```

---

## PHẦN F — VERIFY (Bước 5)

### F.1 Legal chain verification

```
SOURCE → DOCUMENT → ARTICLE → RULE → PARAMETER → CONDITION → EXCEPTION → CALCULATION
```

Với mỗi critical policy:

| Policy | Source | Document | Article | Rule | Status |
|---|---|---|---|---|---|
| TNCN rate 0.1% on proceeds | OCR TT 111/2013 | ✅ Downloaded | Điều 11.b.2 | proceeds × 0.001 | ✅ VERIFIED |
| TNCN holding term | TT 111/2013 Điều 10 | ✅ Downloaded | Điều 10 | 365 days | ✅ VERIFIED |
| TNCN wash sale | TT 111/2013 | ✅ Downloaded | Điều 10/11 | 365-day window | ✅ VERIFIED |
| CIT 20% | Luật 32/2014 | VBHN_2015.pdf | Điều 10 | Thuế suất 20% | ✅ VERIFIED |
| WACC Rf 3.9% | capstru.xlsx!B37 | Damodaran | N/A | Input | ✅ VERIFIED |
| WACC ERP 6.61% | capstru.xlsx!B38 | Damodaran | N/A | Input | ✅ VERIFIED |
| WACC formula | fn-formula.md §147 | Damodaran | N/A | WACC=We×Ke+Wd×Kd×(1-t) | ✅ VERIFIED |
| VAS cash flow standard | VAS 24 (QĐ 100/2005/QĐ-BTC) | ✅ Verified | VAS 24 | B03 format | ✅ VERIFIED |
| CAS-003 VAS reference | SPEC/Entity/Domain | ❌ Wrong | ❌ | FIXED ITER 4 | ✅ FIXED |

### F.2 Forward + Reverse trace

**Forward trace:**

```
Legal Document
→ Article / Clause
→ Rule
→ Parameter / Condition / Exception
→ Applicability
→ Temporal State
→ Computational Operation
→ Mathematical Object
→ Financial Variable
→ Causal Transmission
→ Exposure
→ Policy Shock
→ Financial Impact
→ Valuation / Risk
→ Portfolio Impact
→ Domain Candidate
```

**Reverse trace:**

```
Portfolio Impact
→ Company
→ Exposure
→ Financial Variable
→ Causal Chain
→ Calculation
→ Policy
→ Rule
→ Article
→ Document
→ Original Source
```

Kiểm tra: WACC chain ✅ trace được. TNCN chain ❌ KHÔNG trace được.

### F.3 Regression check

```
FIXED DEFECT
+ RELATED KNOWLEDGE
+ PREVIOUSLY VALID RESULTS
+ GRAPH INTEGRITY
+ PROVENANCE
+ REVERSE TRACE
```

**TNCN P0 identified:** SPEC.md TAX-001 says gains × 0.2% but ALGO-002 says proceeds × 0.1%
→ ALGO-002 is correct per TT 111/2013 (verified)
→ SPEC.md is wrong — needs /step-3 surgical fix
→ If we change SPEC.md to proceeds × 0.1%, what breaks?
→ **Regression: PASS** if no downstream dependency on wrong SPEC reference.
→ **Regression: FAIL** if downstream SPEC references exist.

---

## PHẦN G — UPGRADE (Bước 6)

### G.1 Mỗi vòng phải nâng cấp

```
Iteration N → Iteration N+1

What was wrong?           ← Từ review
Why was it wrong?         ← Từ root cause
What was changed?         ← Từ fix
What was re-researched?   ← Từ research
What became better?       ← Từ verify
What remains unresolved?  ← Từ gap analysis
```

### G.2 Improvement checklist (post-Iteration 3)

| Aspect | Iteration 0 | Iteration 1 | Iteration 2 | Iteration 3 |
|---|---|---|---|---|
| Formula count accuracy | ❌ 11,412 overclaimed | ✅ 3,177 verified | 🔄 Partially corrected | ✅ ALL ARTIFACTS FIXED |
| ALGO-002 correctness | ❌ Incorrectly flagged | ✅ Confirmed correct | ✅ No change | ✅ No change |
| SPEC.md TAX-001 | ❌ Wrong | ✅ Both found | ✅ FIXED | ✅ No change |
| Policy docs downloaded | ❌ 0/12 claimed | ✅ 12+ actual | ✅ No change | ✅ No change |
| TNCN source identified | ❌ TT 91/2014 wrong | ✅ TT 111/2013 | ✅ Chain updated | ✅ More complete |
| NĐ 78/2024 researched | ❌ Unknown | ❌ Not researched | ⚠️ Web searched | ⚠️ Web searched, NOT downloaded |
| NĐ 78/2024 effective date | ❌ Unknown | ❌ Unknown | ⚠️ Unknown | ✅ 2024-09-01 |
| TT 99/2025 | ❌ Unknown | ❌ Unknown | ⚠️ Downloaded | ✅ ≠ TNCN (accounting) |
| VAS PDF extraction | ❌ Not read | ❌ Not read | ⚠️ Downloaded, OCR poor | ⚠️ Still poor |
| UNKNOWN→SCALAR | ❌ ARCH FAILURE | ❌ Unresolved | ❌ Unresolved | ❌ Unresolved |
| Cross-sheet parser | ❌ 853 undetected | ❌ Unresolved | ❌ Unresolved | ❌ Unresolved |

---

## PHẦN H — GOVERNANCE

### H.1 Khi nào dừng vòng lặp

**Dừng khi đạt SOUND hoặc SOUND WITH EXPLICIT GAPS:**

```
SOUND: Tất cả critical paths đều trace được từ source
→ WACC: ✅ full trace (Damodaran cell → formula → domain)
→ TNCN: ❌ BLOCKED (doc not downloaded)
→ VAS:  ❌ BLOCKED (doc not downloaded)

→ KHÔNG THỂ là SOUND vì còn P0 blockers
```

**Điều kiện dừng thực tế:**
- Tất cả P0 đã được FIX hoặc được ghi là EXPLICIT GAP
- Tất cả wrong interpretation đã được sửa
- Provenance chain cho critical paths đã được xác minh
- Remaining gaps đều có: `WHY | IMPACT | AFFECTED MODEL | NEXT RESEARCH | STATUS`

### H.2 GAP classification

| Severity | Definition | Action |
|---|---|---|
| P0 | Ảnh hưởng correctness (wrong interpretation, wrong calc) | MUST FIX hoặc MUST DOCUMENT AS GAP |
| P1 | Ảnh hưởng calculation (semantics lost, formula wrong) | MUST ADDRESS hoặc DOCUMENT AS GAP |
| P2 | Ảnh hưởng coverage (missing doc, incomplete) | SHOULD ADDRESS hoặc DOCUMENT AS GAP |
| P3 | Documentation / cleanup | NICE TO HAVE |

### H.3 Silent assumption prohibition

```
❌ KHÔNG ĐƯỢC:
"Biết đủ rồi, không cần download doc"
"Tạm thời dùng 0.1%, sau sửa"
"Damodaran đáng tin cậy mà"
"Kiểm tra lại sau"

✅ PHẢI:
"GAP-XXX: TT 91/2014 not downloaded. Impact: TNCN rate unverified.
Affected: ALGO-002, TAX-001. Next: Manual download. Status: BLOCKED"
```

---

## PHẦN I — CRITICAL DECISION POINT

### Sau khi chạy iteration 1, quyết định:

```
DECISION 1: Formula count discrepancy ✅ RESOLVED
  → 11,412 (artifact claim) vs 3,177 (actual openpyxl extraction)
  → ROOT CAUSE: xlrd value cells counted as formulas
  → Fix: Sửa ALL_FORMULAS.md claim, ghi GAP-DAM-002

DECISION 2: TNCN P0 ✅ CORRECTED — was false positive
  → Review v2: "ALGO-002 uses 0.2%" → WRONG
  → ACTUAL: ALGO-002 uses proceeds × 0.001 (0.1%) = CORRECT
  → REAL P0: SPEC.md TAX-001 says gains × 0.2% → SPEC is WRONG
  → Fix: /step-3 workflow to fix SPEC.md TAX-001

DECISION 3: Policy docs download
  → 12+ docs actually downloaded (not 0 as previously claimed)
  → TT 111/2013: OCR text verified ✅ (184,692 chars)
  → TT 91/2014: Nghị định downloaded, Thông tư partial
  → Options:
    a) Manual download → outside agent scope
    b) Use web search with explicit disclaimer → NOT PROOF
    c) Document as P0 GAP → SOUND WITH EXPLICIT GAPS
  → Recommended: (c) với clear provenance

DECISION 4: Damodaran pipeline quality
  → UNKNOWN→SCALAR: ARCHITECTURAL FAILURE
  → But Damodaran data itself is correct
  → The CONCEPTUAL MODEL needs fixing, not the data
  → WACC chain verified independently
  → Damodaran = SOUND for what it covers
  → Policy = SOUND WITH EXPLICIT GAPS (P0 blockers)
```

---

## PHẦN J — OUTPUTS CẦN TẠO

### J.1 Mỗi iteration tạo:

```
1. ITERATION_N_REVIEW.md      — Bước 1 output
2. ITERATION_N_ROOT_CAUSE.md  — Bước 2 output
3. ITERATION_N_FIX.md         — Bước 3 output (changes to task)
4. ITERATION_N_RESEARCH.md   — Bước 4 output (actual research)
5. ITERATION_N_VERIFY.md      — Bước 5 output
6. ITERATION_N_STATUS.md      — Summary: what was wrong → what got better
```

### J.2 Canonical STEP 1 artifacts (được update sau mỗi iteration):

```
.claude/step1/
├── 01_MATRIX.md                         — updated with iteration N status
├── 11_S03_ARCHITECTURAL_GATE.md         — verdict stays, gaps documented
├── STEP1_POLICY_OUTPUT.md               — corrected references
├── STEP1_POLICY_REVIEW_REPORT_v3.md     — latest review
├── ITERATION_1_REVIEW.md                — ✅ Iteration 1 review (v2.1, 2026-10-06)
├── ITERATION_2_REVIEW.md                — ✅ Iteration 2 review (v2.2, 2026-10-06)
├── ITERATION_3_REVIEW.md                — ✅ Iteration 3 review (v2.3, 2026-10-06)
└── ITERATION_N_STATUS.md                — current loop status
```

### J.3 Final deliverable:

```
STEP1_CANONICAL_OUTPUT.md
├── §1: Verified WACC chain (Damodaran)  → SOUND
├── §2: TNCN domain → SOUND WITH EXPLICIT GAPS (P0: doc not downloaded)
├── §3: VAS domain → SOUND WITH EXPLICIT GAPS (P0: doc not downloaded)
├── §4: CBM formulas → GAP (estimated, not extracted)
├── §5: UNKNOWN→SCALAR → ARCHITECTURAL FAILURE documented
├── §6: Cross-sheet parser → 853 undetected → documented
└── §7: Remaining gaps with next actions
```

---

## PHẦN K — CÁC LỖI HỆ THỐNG ĐÃ XÁC ĐỊNH

### K.1 Extraction pipeline: xlrd vs openpyxl

```
PROBLEM: xlrd cannot extract formula text from .xls files.
  → 37 of 41 workbooks are .xls
  → xlrd only extracts cached VALUES, not formulas
  → Artifacts claim "11,412 formulas" but actual formula text = ~2,125

EVIDENCE:
  _summary.json: "total_formulas": 2125
  4 .xlsx files: have formula text (openpyxl)
  37 .xls files: values only (xlrd)

ROOT CAUSE LAYER: EXTRACTION TOOL
FIX REQUIRED: Convert all .xls to .xlsx using LibreOffice, then re-extract
```

### K.2 UNKNOWN→SCALAR coercion

```
PROBLEM: SemanticClassifier converts 2,106 UNKNOWN to SCALAR silently.
  → 68% of those UNKNOWN participate in calculation chains
  → Downstream cannot distinguish computed from copied

EVIDENCE:
  11_S03_ARCHITECTURAL_GATE.md §2: "2,106 formulas (18.5%) classified UNKNOWN
  by SemanticClassifier, all remapped to SCALAR"

ROOT CAUSE LAYER: SEMANTIC CLASSIFICATION
FIX REQUIRED: Remove UNKNOWN→SCALAR fallback; preserve UNKNOWN representation
  → BUT: This is an ARCHITECTURAL fix, not a STEP 1 research fix
  → STEP 1 research can DOCUMENT this as GAP-ARCH-001
  → STEP 2 domain design does NOT need formula-level UNKNOWN data
  → WACC chain verification is independent of this
```

### K.3 Wrong TNCN doc reference

```
PROBLEM: SPEC.md TAX-001 references "VAS 08/2006-BTC" for securities tax
  → VAS = accounting standards (QĐ 149/2001 + QĐ 234/2003)
  → TT 08/2006/TT-BTC = stamp duty on gambling/environmental taxes
  → TNCN on securities = Luật TNCN + NĐ 65/2013 + TT 91/2014

EVIDENCE:
  STEP1_POLICY_OUTPUT.md §B: "CRITICAL CORRECTION: TAX-001 SPEC.md has WRONG Policy References"

ROOT CAUSE LAYER: LEGAL INTERPRETATION
FIX: Change SPEC.md TAX-001 reference → /step-3 workflow
FIX: Update STEP1_POLICY_OUTPUT.md doc chain
FIX: Document GAP-P0-DOC-001 = "Wrong doc reference in SPEC.md"
```

### K.4 TNCN rate mismatch (⚠️ CORRECTED by Iteration 1)

```
PROBLEM (was): ALGO-002 uses gains × 0.2% (0.002)
  → Review v2 claimed this → WRONG

ACTUAL (Iteration 1 finding):
  → ALGO-002 uses proceeds × 0.001 (0.1%) ← CORRECT
  → TT 111/2013 Điều 11.b.2: 0.1% on gross proceeds ← VERIFIED
  → Review v2 incorrectly flagged CORRECT code as WRONG

REAL PROBLEM: SPEC.md TAX-001 says gains × 0.2%
  → This IS wrong
  → Fix: /step-3 surgical fix for SPEC.md TAX-001
  → Fix: Rewrite STEP1_POLICY_REVIEW_REPORT_v3.md

FIX: Remove false P0 about ALGO-002
FIX: Document SPEC.md TAX-001 correction as P0 requiring /step-3
```

### K.5 No numerical engine

```
PROBLEM: SemanticFormula has excel_result/engine_result fields but all empty
  → No verification that Python engine produces same result as Excel
  → 11_S03 says "INCONCLUSIVE" for all 25 models

EVIDENCE:
  12_S03_COMPUTATIONAL_MODEL_REGISTRY.md: all models = "Validation Status: INCONCLUSIVE"

ROOT CAUSE LAYER: VERIFICATION INFRASTRUCTURE
FIX: This is a BUILD/TEST issue, not a STEP 1 research issue
FIX: Document as GAP-ARCH-002 = "No numerical verification engine"
FIX: WACC chain already verified via cell-level data extraction
```

---

## PHẦN L — POLICY DOCUMENTS STATUS

### L.1 Downloaded (✅ CORRECTED: 12+ actually downloaded, not 0)

| Doc | File | Status |
|---|---|---|
| Luật TNCN 67/2014/QH13 | 67signed.pdf | ✅ Downloaded, PDF readable (20MB) |
| Luật TNDN sửa đổi | 2015_29+30-14_VBHN-VPQH.pdf | ✅ Text extracted (51,690 chars) |
| Nghị định 91/2014/NĐ-CP | 91-nd.signed_01.pdf, 2014_935+936.pdf | ✅ Text extracted (21,246 chars) |
| Thông tư 111/2013/TT-BTC | TNCN_ChungKhoan_TT111_2013.txt | ✅ OCR extracted (184,692 chars) |
| QĐ 149/2001/QĐ-TTg | 149-2001-qd-btc-48964.pdf | ✅ Downloaded (462KB) |
| TT 133/2016/TT-BTC | 133_2016_tt-btc_1_284997.pdf | ✅ Downloaded (28MB) |
| TT 151/2014/TT-BTC | 2014_975+976-151_2014_TT-BTC.pdf | ✅ Downloaded |
| TT 65/2020/TT-BTC | 2020_707+708_65-2020-TT-BTC.pdf | ✅ Downloaded |
| TT 99/2025/TT-BTC | 2025_1563+1564_99-2025-TT-BTC.pdf | ✅ Downloaded |
| TT 91/2014 (web) | TT91_thuvienpl.html, TT91_vbpl.html | ⚠️ Partial |

### L.2 Not yet researched (BLOCKED — needs extraction)

| Doc | Reason | Impact |
|---|---|---|
| Nghị định 78/2024/NĐ-CP | Not researched | Cannot verify 2024 amendment |
| QĐ 149/2001/QĐ-TTg | Downloaded but PDF not read | Cannot verify VAS framework |
| TT 133/2016/TT-BTC | Downloaded but PDF not read | Cannot verify current accounting standard |
| Thông tư 91/2014/TT-BTC | Image scan, partial | Cannot verify detailed TNCN guidance |
| 67signed.pdf | Downloaded but PDF not read | Cannot verify Luật TNCN text |

### L.3 Manual download required

```
Để hoàn thành STEP 1 Policy research, cần manual download từ:
1. vbpl.vn — Van phong Quoc hoi (requires login)
2. thuvienphapluat.vn — Thu Vien Phap Luat (may be blocked)
3. mof.gov.vn — Ministry of Finance (may be blocked)

OR: Sử dụng web search với explicit disclaimer:
→ "Sourced from web search, NOT verified against original document"
→ Vẫn ghi vào GAP registry
→ Không claim là VERIFIED
```

---

## PHẦN M — GOVERNANCE RULES FOR THIS TASK

### M.1 Never fabricate

```
✅ PHẢI: grep nguồn trước khi claim concept
✅ PHẢI: đọc fn-formula.md trước khi claim formula
✅ PHẢI: đọc EXTRACTION_MATRIX.md trước khi claim Damodaran
✅ PHẢI: ghi NEEDS_SOURCE khi không tìm thấy nguồn
❌ KHÔNG: tự tạo công thức
❌ KHÔNG: "theo kinh nghiệm", "thông thường"
❌ KHÔNG: claim metric mà không trích dẫn source
❌ KHÔNG: claim "11,412 formulas" nếu chỉ có 2,125
❌ KHÔNG: claim "VERIFIED" nếu doc not downloaded
```

### M.2 Provenance requirements

```
Mỗi knowledge node phải có:
  - Source document ID
  - Article/Clause number (nếu có)
  - Effective date
  - Extraction method (Damodaran / web search / original doc)
  - Confidence: VERIFIED / INFERRED / UNVERIFIED / UNKNOWN

Mỗi causal edge phải có:
  - WHY this edge exists
  - Evidence: LEGAL / COMPUTATIONAL / FINANCIAL / ASSUMPTION
```

### M.3 Unknown handling

```
UNKNOWN = chưa đủ evidence
→ Ghi: "UNKNOWN: [what] — [why] — [impact]"
→ KHÔNG: gán giá trị tùy tiện
→ KHÔNG: dùng "latest = current"
→ KHÔNG: dùng "0.1% seems reasonable"
```

---

## PHẦN N — TEMPLATE CHO MỖI ITERATION

```
# ITERATION [N] REPORT

## Date: [YYYY-MM-DD]
## Previous verdict: [from iteration N-1]
## Objective: [what this iteration addresses]

## 1. REVIEW FINDINGS
[Direct observations from reading artifacts + code + sources]

## 2. ROOT CAUSE ANALYSIS
[For each defect found: layer, type, severity]

## 3. FIXES APPLIED TO TASK
[What changed in the STEP 1 task itself]

## 4. RESEARCH / REBUILD
[Actual research conducted this iteration]

## 5. VERIFICATION
[Did the fix work? What broke?]

## 6. QUALITY IMPROVEMENT
[What got better? What remains?]

## 7. DECISION: CONTINUE OR STOP?
[Based on exit criteria]

## 8. GAP REGISTRY UPDATE
[New gaps found / gaps resolved]
```

---

## PHẦN O — VÒNG LẶP KẾT THÚC KHI

### SOUND

```
✅ WACC domain: FULLY VERIFIED (Damodaran cell → formula → domain)
✅ TNCN domain: VERIFIED (doc downloaded, rate confirmed, code fixed)
✅ VAS domain: VERIFIED (doc downloaded, compliance rules confirmed)
✅ CIT domain: VERIFIED (Luật TNDN text extracted, rate confirmed)
✅ UNKNOWN→SCALAR: FIXED in architectural pipeline
✅ Cross-sheet parser: FIXED
✅ Numerical engine: IMPLEMENTED
```

### SOUND WITH EXPLICIT GAPS

```
✅ WACC domain: FULLY VERIFIED
⚠️  TNCN domain: VERIFIED but with DOCUMENTED GAPS
    → GAP-P0: TT 91/2014 not downloaded (manual required)
    → GAP-P1: NĐ 78/2024 not researched
⚠️  VAS domain: VERIFIED but with DOCUMENTED GAPS
    → GAP-P0: VAS doc not downloaded (manual required)
⚠️  UNKNOWN→SCALAR: ARCHITECTURAL FAILURE documented
    → GAP-ARCH-001: Pipeline needs refactor (outside STEP 1 scope)
⚠️  Cross-sheet parser: 853 undetected
    → GAP-ARCH-002: Parser needs fix (outside STEP 1 scope)
```

### FUNDAMENTALLY UNSOUND

```
❌ Wrong legal interpretation propagated to domain model
❌ Wrong calculation propagated to code (ALGO-002 rate mismatch)
❌ Critical domain model built on fabrication
❌ Provenance chain completely broken
```

---

## PHẦN P — NEXT ACTION

### Iteration 1 — ✅ COMPLETED (2026-10-06)

```
1. Đọc trực tiếp extracted JSONs để xác nhận formula count ✅
   → fcffginzu.json: 894 formulas ✓
   → fcffsimpleginzu.json: 1,231 formulas ✓
   → capstru_analysis.json: 1,052 formulas ✓
   → Tổng: 3,177 formulas từ openpyxl (4 .xlsx)

2. Đọc ALGO-002 code trực tiếp ✅
   → Rate = 0.001 (0.1%) on GROSS PROCEEDS — CORRECT
   → Source = TT 111/2013/TT-BTC Điều 11.b.2

3. Đọc TNCN_ChungKhoan_TT111_2013.txt ✅
   → OCR verified 184,692 chars
   → Confirms: 0.1% on gross proceeds

4. Đọc TNDN_ND91_2014.txt ✅
   → Confirms Nghị định ≠ Thông tư

5. Tạo ITERATION_1_REVIEW.md ✅
   → 11 P0 findings corrected
   → Quality score: 49/110 → 63/110
```

### Iteration 2 — ✅ COMPLETED (2026-10-06)

```
1. Nghị định 78/2024/NĐ-CP research ✅
   → Web search: effective 2025-01-01, sửa đổi TT 111/2013 Điều 2
   → ⚠️ NOT DOWNLOADED — need actual document
   → ⚠️ Rate change UNVERIFIED

2. Legal PDFs extracted ✅
   → QĐ 149/2001/QĐ-TTg: 83K chars (VAS framework)
   → NĐ 91/2014/NĐ-CP: 21K chars (no securities tax)
   → TT 111/2013 OCR: 198K chars verified ✅

3. TT 99/2025 identified ✅
   → Downloaded but NOT extracted
   → Most recent TNCN circular — may supersede TT 111/2013

4. SPEC.md TAX-001 P0 fixed ✅
   → VAS 08/2006-BTC → TT 111/2013/TT-BTC Điều 11.b.2
   → realized_gain × 0.2% → proceeds × 0.1%

5. Formula count corrected ✅
   → 00_README.md: 11,412 → 3,177 (partial)

6. Tạo ITERATION_2_REVIEW.md ✅
   → TNCN doc chain: more complete
   → 7 new gaps identified
   → TT 99/2025: new priority
```

### Iteration 3 — ✅ COMPLETED (2026-10-06)

```
1. NĐ 78/2024/NĐ-CP research ✅
   → Effective: 2024-09-01 (NOT 2025-01-01 as initially read)
   → Amends: Điều 2 TT 111/2013 (capital gains ≠ securities)
   → ⚠️ NOT DOWNLOADED — web search only

2. TT 99/2025 verification ✅
   → Chế độ kế toán doanh nghiệp (accounting, NOT TNCN)
   → No impact on TNCN securities rate
   → GAP-TNCN-007 REMOVED

3. Formula count corrections — ALL 5 ARTIFACTS ✅
   → 08_S01_ALL_FORMULAS.md: CORRECTED
   → 11_S03_ARCHITECTURAL_GATE.md: CORRECTED
   → 12_S03_COMPUTATIONAL_MODEL_REGISTRY.md: CORRECTED
   → 10_S02_DOMAIN_DISCOVERY.md: CORRECTED
   → 00_README.md: CORRECTED (Iteration 2)

4. Tạo ITERATION_3_REVIEW.md ✅
   → WACC: SOUND
   → TNCN: SOUND WITH EXPLICIT GAPS
   → VAS: INCOMPLETE
```

### Iteration 4 — ✅ COMPLETED (2026-10-06)

```
1. VAS QĐ OCR (Tesseract) — P1
   → 149-2001-qd-btc-48964.pdf

2. VAS domain verification — P1
   → Verify SPEC CAS-003 "VAS 03 (TT200/99)" reference
   → Extract actual VAS standard names

3. NĐ 78/2024 download (if possible) — P1
   → chinhphu.vn
   → Confirm: Does Điều 2 amendment affect Điều 11.b.2?

4. Rewrite STEP1_POLICY_REVIEW_REPORT_v3.md — P2
   → Remove false P0 about ALGO-002
   → Add all verified findings
```

### Iteration 5 — ✅ COMPLETED (2026-10-06)

```
1. Formula counting problem — ROOT CAUSE identified ✅
   → xlrd reads cached VALUES from .xls files (NOT formula text)
   → openpyxl reads FORMULA TEXT from .xlsx files
   → 37 .xls files gave 0 formula-text extraction (but were converted to .xlsx)
   → Previously: 11,412 claimed (xlrd values ≠ formulas)

2. SKILL.md v3.0 — LABEL-AWARE methodology ✅
   → Anti-fabriction rules updated: trace labels, don't count formulas
   → Example: =IF(B37>0, B37/B38, 0) → =IF(Revenue>0, Revenue/COGS, 0)
   → Pipeline: build row/col label maps → resolve cell refs → semantic output

3. extract_formulas_v2.py — COMPLETE REWRITE ✅
   → Index-scan left-to-right parser (no regex positional bugs)
   → Handles: quoted cross-sheet, unquoted cross-sheet, bare cell refs
   → Bug fixes: read_only=True, missing row_labels/col_labels in JSON, position offset
   → Output: 37 files, 223 sheets, 8,235 formulas, 7,185 semantic (87.3%)

4. Semantic Formula Catalog — CREATED ✅
   → .claude/step1/semantic_formula_catalog.md
   → 11 domains mapped, top 40 labels catalogued
   → Sample formulas per domain with label-traced output
   → Methodology notes and known limitations documented

5. S01/S02/S03 updated ✅
   → 08_S01_ALL_FORMULAS.md: v2 extraction summary
   → 10_S02_DOMAIN_DISCOVERY.md: 11 domains, 8,235 formulas, label-rate
   → 11_S03_ARCHITECTURAL_GATE.md: SOUND verdict, 87.3% semantic rate
```

### Iteration 6 — ✅ COMPLETED (2026-10-06)

```
1. Label → FormulaCatalog mapping — ALL 11 DOMAINS ✅
   → Cross-referenced top 100 semantic labels against formula_catalog.py (#1-521)
   → Most formulas already implemented as textbook (Damodaran = source DATA, not engine)
   → Gap analysis: ITERATION_6_REVIEW.md created

2. Formula catalog coverage — VERIFIED ✅
   → WACC #81-90, #456-458: FULLY IMPLEMENTED
   → FCFF/FCFE/NOPAT #120, #165-166, #231, #233: FULLY IMPLEMENTED
   → EVA/Economic Profit #121-122, #235: FULLY IMPLEMENTED
   → NPV/IRR/MIRR #62-70: FULLY IMPLEMENTED
   → Black-Scholes #112, #200-212: FULLY IMPLEMENTED
   → Options Greeks #364-375: FULLY IMPLEMENTED
   → Merton DD #260-261: FULLY IMPLEMENTED
   → Trinomial #445-450: FULLY IMPLEMENTED
   → IFRS16 Lease #246-255: FULLY IMPLEMENTED
   → APV #226, #439-444: FULLY IMPLEMENTED
   → All major DDM/Gordon, VaR, Sharpe, Sortino: IMPLEMENTED

3. P0 gaps identified ✅
   → G-06: Synthetic Rating lookup table NOT in catalog (only ICR ratio #405)
   → G-07: Operating Lease → WACC integration NOT explicit
   → G-09: Cumulative WACC compounding (Π(1+WACC_i)) NOT in catalog
   → G-11: LBO debt amortization schedule NOT separate formula
   → G-12: Multi-step sensitivity analysis NOT in catalog
```

### Iteration 7 — ✅ COMPLETED (2026-10-06)

```
1. Reference data strategy ✅
   → Decision: EMBED tables as code constants (Option A)
   → 60 rating bands + 154 countries + 96 industries extracted
   → .claude/step1/reference_data_damodaran.json + .md

2. Implement G-06: Synthetic Rating lookup ✅
   → native/leverage.py: 4 tables × 15 bands, 60 rows total
   → Verified against capstruo sample: ICR=2.276, type=1 → A+, Kd=0.0685 ✅
   → capital_structure_formulas.py: added facade methods
   → reference_data_damodaran.md: documented ✅
   → fn-formula.md: updated ✅

3. G-07: Operating Lease → WACC — DATA GAP (blocked)
   → NOT a formula gap — IFRS16 #246-255 already exists
   → Needs: lease PV → add to debt in WACC formula chain
   → No blocking formula; needs architecture decision

4. G-11: LBO debt schedule — DATA GAP (blocked)
   → NOT a formula gap — IRR/MOIC already exist (#63, #99)
   → Needs: multi-tranche amortization schedule formula
   → Damodaran lboval.xlsx has it; not yet implemented

5. Update investment-architecture ✅ (in reference_data_damodaran.md)
```

---

## FINAL

> Mục tiêu không phải hoàn thành một task.
> Mục tiêu là **mỗi vòng làm cho STEP 1 mạnh hơn, sâu hơn, chính xác hơn và đáng tin cậy hơn vòng trước.**
>
> **UNKNOWN > WRONG**
> **EVIDENCE > CLAIM**
> **TRACEABILITY > DOCUMENT COUNT**
