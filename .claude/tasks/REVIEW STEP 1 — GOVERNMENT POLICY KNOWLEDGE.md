# TASK: DEEP REVIEW — STEP 1 GOVERNMENT POLICY KNOWLEDGE

## 1. MỤC TIÊU

Review toàn bộ kết quả **STEP 1 — Government Policy Research → Domain Knowledge**.

Mục tiêu là xác định:

```text
Research có đủ không?
↓
Source có đáng tin không?
↓
Văn bản gốc đã được download chưa?
↓
Policy có được extract đúng không?
↓
Rule / Parameter / Condition có bị mất không?
↓
Effective Date / Applicability có đúng không?
↓
Mathematical Meaning có được bảo toàn không?
↓
Financial Impact có đúng không?
↓
Provenance có trace được không?
↓
Domain Candidate có đủ cơ sở không?
```

**Không chấp nhận việc chỉ review file Markdown.**

Phải kiểm tra:

- Original Legal Documents
- Downloaded files
- Document Registry
- Policy Registry
- Rule Registry
- Parameter Registry
- Calculation Registry
- Provenance
- Conflict Registry
- Gap Registry
- Domain Candidates
- Code / scripts / extraction logic nếu có

---

# 2. NGUYÊN TẮC REVIEW

```text
UNKNOWN > WRONG
EVIDENCE > CLAIM
ORIGINAL SOURCE > SUMMARY
TRACEABILITY > DOCUMENT COUNT
CORRECTNESS > COVERAGE
ROOT CAUSE > PATCH
```

Không đánh giá:

> “Có nhiều tài liệu = tốt.”

Phải đánh giá:

> “Knowledge có chính xác, có nguồn, có thời gian hiệu lực, có điều kiện áp dụng và có thể dùng cho Financial Calculation hay không?”

---

# 3. REVIEW SOURCE

Kiểm tra từng Policy quan trọng:

| Check | Required |
|---|---:|
| Official source | ✓ |
| Original document downloaded | ✓ |
| Local file exists | ✓ |
| Document metadata | ✓ |
| Document number | ✓ |
| Issuing authority | ✓ |
| Issued date | ✓ |
| Effective date | ✓ |
| Amendment history | ✓ |
| Repeal/replacement | ✓ |
| Article/Clause evidence | ✓ |
| Hash / identity | ✓ |

Nếu thiếu:

```text
GAP
```

Không được tự đánh dấu PASS.

---

# 4. REVIEW DOCUMENT COVERAGE

Xác định:

```text
Policy Candidate
→ Relevant Legal Documents
→ Downloaded Documents
→ Parsed Documents
→ Extracted Knowledge
```

Tạo matrix:

| Policy | Documents Needed | Downloaded | Parsed | Extracted | Missing |
|---|---:|---:|---:|---:|---|
| Tax | ? | ✓/✗ | ✓/✗ | ✓/✗ | ... |
| Investment | ? | ✓/✗ | ✓/✗ | ✓/✗ | ... |
| Credit | ? | ✓/✗ | ✓/✗ | ✓/✗ | ... |
| FX | ? | ✓/✗ | ✓/✗ | ✓/✗ | ... |

Đặc biệt tìm:

```text
Important Policy
→ No Original Document
```

Đây là P0 gap.

---

# 5. REVIEW LEGAL EXTRACTION

Chọn mẫu đại diện và kiểm tra trực tiếp với văn bản gốc.

Phải xác minh:

```text
Document
→ Chapter
→ Article
→ Clause
→ Point
→ Rule
```

Không chấp nhận:

```text
Policy Summary
→ AI interpretation
```

nếu không trace được về Article/Clause.

Kiểm tra:

- Có bỏ sót điều kiện không?
- Có bỏ sót ngoại lệ không?
- Có đổi nghĩa câu luật không?
- Có biến “may” thành “must” không?
- Có biến điều kiện thành quy tắc toàn cục không?
- Có bỏ threshold không?
- Có bỏ bracket không?

---

# 6. REVIEW TEMPORAL MODEL

Kiểm tra mỗi Policy:

```text
Issued
Effective
Amended
Suspended
Expired
Repealed
Replaced
```

Review các trường hợp:

```text
Old Rule
→ Amendment
→ New Rule
```

Agent phải xác định:

```text
Calculation Date
→ Applicable Version
```

Không được dùng:

```text
latest document
```

thay cho:

```text
effective document at calculation date
```

### Test bắt buộc

Chọn ít nhất 5 Policy có thay đổi theo thời gian.

Kiểm tra:

```text
Date A → Rule A
Date B → Rule B
Date C → Rule C
```

---

# 7. REVIEW APPLICABILITY

Kiểm tra Policy có xác định:

| Dimension | Check |
|---|---:|
| Entity | ✓/✗ |
| Industry | ✓/✗ |
| Location | ✓/✗ |
| Revenue | ✓/✗ |
| Ownership | ✓/✗ |
| Transaction | ✓/✗ |
| Asset | ✓/✗ |
| Period | ✓/✗ |
| Eligibility | ✓/✗ |
| Exception | ✓/✗ |

Tìm lỗi nghiêm trọng:

```text
Conditional Rule
→ Global Constant
```

Ví dụ:

```text
Tax Rate = X
```

nhưng thực tế phụ thuộc:

```text
Entity
+
Income Type
+
Threshold
+
Period
+
Eligibility
```

thì kết quả hiện tại phải bị đánh dấu:

```text
LOSS OF SEMANTICS
```

---

# 8. REVIEW MATHEMATICAL SEMANTICS

Đây là phần đặc biệt quan trọng.

Kiểm tra Policy có được biểu diễn đúng dạng toán học:

| Type | Check |
|---|---:|
| Scalar | ✓/✗ |
| Percentage | ✓/✗ |
| Amount | ✓/✗ |
| Ratio | ✓/✗ |
| Vector | ✓/✗ |
| Matrix | ✓/✗ |
| Table | ✓/✗ |
| Time Series | ✓/✗ |
| Lookup | ✓/✗ |
| Piecewise | ✓/✗ |
| Threshold | ✓/✗ |
| Constraint | ✓/✗ |
| Boolean | ✓/✗ |
| Weighted | ✓/✗ |

Đặc biệt kiểm tra:

```text
Bracket
Threshold
Progressive Rule
Eligibility
Limit
Constraint
Lookup
```

có bị flatten thành một Scalar hay không.

### Critical Test

```text
Original Rule
≠
Stored Mathematical Representation
```

nếu không tương đương → FAIL.

---

# 9. REVIEW FINANCIAL SEMANTICS

Kiểm tra:

```text
Policy
→ Financial Variable
→ Calculation
→ Financial Result
```

Ví dụ:

```text
Tax Policy
→ Tax
→ NOPAT
→ FCFF
→ DCF
```

Kiểm tra các nhóm:

- Revenue
- Cost
- EBITDA
- EBIT
- Tax
- NOPAT
- Cash Flow
- CAPEX
- Working Capital
- Debt
- Interest
- WACC
- Cost of Equity
- Cost of Debt
- Valuation
- Risk
- Portfolio

Không chấp nhận mapping kiểu:

```text
Tax Policy → Tax
```

nếu chưa xác định rõ:

```text
Tax calculation
→ affected financial variable
→ downstream calculation
```

---

# 10. REVIEW CALCULATION

Chọn các Policy có ảnh hưởng trực tiếp đến calculation.

Kiểm tra:

```text
INPUT
→ CONDITION
→ TRANSFORMATION
→ CALCULATION
→ OUTPUT
```

Mỗi calculation phải có:

- Input
- Unit
- Condition
- Formula / Operation
- Output
- Source
- Applicability
- Effective Period

### Test

Tạo các test case:

```text
Normal Case
Boundary Case
Threshold Case
Exception Case
Old Policy Case
New Policy Case
Not Applicable Case
```

Nếu Policy là piecewise/conditional thì phải test từng branch.

---

# 11. REVIEW POLICY → DOMAIN

Kiểm tra Domain Candidate có thực sự xuất phát từ evidence hay không.

Ví dụ:

```text
TaxRate
TaxRule
TaxBracket
EligibilityRule
InvestmentConstraint
PolicyPeriod
RegulatoryLimit
```

Mỗi candidate phải trace được:

```text
Domain Candidate
→ Financial Meaning
→ Calculation
→ Policy Rule
→ Article
→ Original Document
```

Nếu chỉ có:

```text
TaxRule
```

nhưng không có legal evidence → không hợp lệ.

---

# 12. REVERSE TRACE TEST

Đây là test bắt buộc.

Lấy một số Financial Result:

```text
Enterprise Value
FCFF
NOPAT
Tax Expense
Interest Expense
Portfolio Constraint
```

và đi ngược:

```text
Financial Result
↓
Calculation
↓
Financial Variable
↓
Policy
↓
Rule
↓
Article
↓
Document
↓
Original File
```

Kết quả phải là:

```text
TRACEABLE
```

Nếu bị đứt:

```text
TRACEABILITY GAP
```

---

# 13. POLICY → EXCEL RECONCILIATION

Nếu STEP 1 có liên hệ với Excel research, kiểm tra:

```text
Excel Formula
↔ Calculation
↔ Policy
↔ Legal Source
```

Phân loại:

| Status | Meaning |
|---|---|
| VERIFIED | Excel phù hợp Policy |
| POLICY_NOT_USED_IN_MODEL | Có Policy nhưng Excel không dùng |
| UNRESOLVED_POLICY_ASSUMPTION | Excel có assumption chưa giải thích |
| CONFLICT | Excel khác Policy |
| UNKNOWN | Chưa đủ evidence |

Không sửa Excel trong review này.

---

# 14. DUPLICATE / REDUNDANCY REVIEW

Tìm:

```text
Duplicate Policy
Duplicate Document
Duplicate Parameter
Duplicate Rule
Duplicate Calculation
Duplicate Domain Candidate
Duplicate Markdown
```

Kiểm tra:

```text
One Policy
→ One Canonical Representation
```

Không được có:

```text
TaxRule_v1
TaxRule_final
TaxRule_final2
TaxRule_latest
TaxRule_new
```

Nếu có nhiều representation:

```text
DELETE
→ MERGE
→ KEEP ONE CANONICAL VERSION
```

---

# 15. GAP ANALYSIS

Không chỉ liệt kê GAP.

Mỗi GAP phải có:

| Field |
|---|
| GAP ID |
| Policy |
| Missing Item |
| Why Missing |
| Impact |
| Severity |
| Required Research |
| Resolution Status |

Severity:

```text
P0 = ảnh hưởng correctness
P1 = ảnh hưởng calculation
P2 = ảnh hưởng coverage
P3 = documentation / cleanup
```

---

# 16. ROOT CAUSE ANALYSIS

Nếu phát hiện nhiều lỗi giống nhau, không sửa từng file.

Ví dụ:

```text
20 Policy thiếu Effective Date
```

Không làm:

```text
sửa 20 file
```

Phải tìm:

```text
Tại sao extraction pipeline không lấy Effective Date?
```

Sau đó sửa **root cause**.

Nguyên tắc:

```text
Repeated Error
→ Find Common Cause
→ Fix System
→ Re-run
→ Verify
```

---

# 17. QUALITY SCORE

Chấm độc lập:

| Dimension | Score |
|---|---:|
| Source Integrity | /10 |
| Original Document Coverage | /10 |
| Legal Extraction | /10 |
| Temporal Correctness | /10 |
| Applicability | /10 |
| Mathematical Semantics | /10 |
| Financial Semantics | /10 |
| Calculation Correctness | /10 |
| Provenance | /10 |
| Domain Readiness | /10 |

Không được tự nâng điểm vì “đã có file”.

Điểm phải dựa trên evidence.

---

# 18. FINAL VERDICT

Chỉ được chọn một:

### SOUND

Nếu:

```text
Source
✓
Original Document
✓
Legal Extraction
✓
Temporal
✓
Applicability
✓
Mathematics
✓
Financial Meaning
✓
Calculation
✓
Provenance
✓
Reverse Trace
✓
```

### SOUND WITH REFACTOR

Kiến thức cơ bản đúng nhưng architecture/extraction/provenance cần sửa.

### INCOMPLETE

Có giá trị nhưng còn thiếu Policy/Document/Rule/Time/Applicability quan trọng.

### FUNDAMENTALLY UNSOUND

Nếu có một trong các lỗi nghiêm trọng:

```text
Wrong Legal Interpretation
OR
No Original Source
OR
Lost Conditions
OR
Wrong Effective Version
OR
Lost Mathematical Semantics
OR
Broken Provenance
OR
Domain Built From Guessing
```

---

# 19. SAU REVIEW PHẢI LÀM GÌ

Không kết thúc bằng:

```text
Review completed.
```

Phải tạo:

```text
1. REVIEW REPORT
2. QUALITY SCORE
3. PASS/FAIL MATRIX
4. GAP REGISTRY
5. ROOT CAUSE REGISTRY
6. CORRECTION TODO
7. RESEARCH TODO
8. RE-RUN REQUIRED LIST
9. FINAL VERDICT
```

Sau đó:

```text
REVIEW
→ FIND PROBLEM
→ FIX ROOT CAUSE
→ RE-RUN AFFECTED RESEARCH
→ VERIFY
→ REVIEW AGAIN
```

Không được chuyển sang STEP 2 nếu còn P0/P1 chưa được giải quyết hoặc được ghi rõ là **explicit gap được chấp nhận**.

# FINAL QUESTION

Review phải trả lời được duy nhất câu hỏi:

> **STEP 1 đã tạo ra một Policy Knowledge đáng tin cậy, có nguồn pháp lý gốc, có thời gian hiệu lực, có điều kiện áp dụng, có mathematical semantics, có financial semantics và đủ provenance để STEP 2 xây Domain mà không phải đoán hay chưa?**