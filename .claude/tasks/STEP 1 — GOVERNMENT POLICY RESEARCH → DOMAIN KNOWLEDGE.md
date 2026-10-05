# TASK: STEP 1 — GOVERNMENT POLICY RESEARCH → DOMAIN KNOWLEDGE

## 1. MỤC TIÊU

Xây dựng **Policy Knowledge có nguồn gốc từ văn bản pháp luật chính thức**, phục vụ:

* Financial Analysis
* Investment Analysis
* Financial Modeling
* Valuation
* Tax
* Cash Flow
* Financing
* Risk
* Portfolio / Investment Decision
* Financial Domain Design ở STEP 2

Pipeline bắt buộc:

```text
Government Source
→ Official Legal Document
→ Download Original Document
→ Legal Text
→ Policy
→ Rule
→ Parameter / Constraint
→ Applicability
→ Effective Period
→ Mathematical Meaning
→ Financial Meaning
→ Calculation
→ Domain Candidate
```

Mục tiêu không phải là “đọc nhiều luật”.

Mục tiêu là:

```text
LEGAL KNOWLEDGE
→ COMPUTATIONAL KNOWLEDGE
→ FINANCIAL KNOWLEDGE
→ DOMAIN KNOWLEDGE
```

---

# 2. NGUYÊN TẮC SOURCE OF TRUTH

Ưu tiên:

| Priority | Source                               |
| -------- | ------------------------------------ |
| P0       | Luật / văn bản pháp luật chính thức  |
| P1       | Nghị định                            |
| P1       | Thông tư                             |
| P1       | Văn bản sửa đổi / bổ sung / thay thế |
| P2       | Cơ quan nhà nước / cơ quan ban hành  |
| P3       | Tài liệu giải thích chính thức       |
| P4       | Nguồn thứ cấp                        |

### RULE

```text
Secondary source chỉ dùng để DISCOVER / CROSS-CHECK.

Critical Policy phải được VERIFY bằng Official Source.
```

Không được coi các nội dung sau là Source of Truth:

* Search snippet
* Blog
* Báo chí
* Website tư vấn
* AI summary
* Bài phân tích
* Forum

nếu chưa truy ngược được về văn bản chính thức.

---

# 3. BẮT BUỘC DOWNLOAD VĂN BẢN GỐC

Đây là yêu cầu bắt buộc.

Agent phải:

```text
SEARCH
→ IDENTIFY OFFICIAL DOCUMENT
→ DOWNLOAD
→ STORE
→ HASH
→ PARSE
→ EXTRACT
```

Không được chỉ:

```text
Search
→ đọc snippet
→ tóm tắt
→ tạo Policy
```

### Mỗi văn bản phải có Document Registry

| Field                   | Required     |
| ----------------------- | ------------ |
| Document ID             | YES          |
| Title                   | YES          |
| Document Type           | YES          |
| Number                  | YES          |
| Issuing Authority       | YES          |
| Issued Date             | YES          |
| Effective Date          | YES          |
| Expiry Date             | IF AVAILABLE |
| Status                  | YES          |
| Amendment / Replacement | YES          |
| Official Source URL     | YES          |
| Local File              | YES          |
| Retrieved At            | YES          |
| File Hash               | YES          |
| Provenance              | YES          |

### RULE

```text
Không có văn bản gốc
→ chưa được coi là VERIFIED POLICY.
```

Nếu không download được:

```text
STATUS = SOURCE_NOT_DOWNLOADED
```

Không được tự suy diễn để biến thành VERIFIED.

---

# 4. LƯU VĂN BẢN GỐC

Không xóa source document sau khi extract.

Phải giữ:

```text
Original Document
↓
Parsed Text
↓
Extracted Knowledge
```

để có thể reverse trace:

```text
Financial Result
→ Calculation
→ Policy Rule
→ Article / Clause
→ Legal Document
→ Original File
```

Không tạo nhiều bản sao không cần thiết.

Mỗi document có:

```text
ONE CANONICAL DOCUMENT
ONE DOCUMENT ID
ONE PRIMARY LOCATION
```

---

# 5. POLICY TAXONOMY

Chỉ nghiên cứu policy có Financial Impact rõ ràng.

| Policy                | Financial Impact       |
| --------------------- | ---------------------- |
| Tax                   | Tax / NOPAT / FCFF     |
| Accounting            | Financial Statements   |
| Investment            | CAPEX / NPV / IRR      |
| Securities            | Equity / Market        |
| Banking / Credit      | Debt / Interest        |
| Monetary              | Interest Rate / Risk   |
| FX                    | Currency / Cash Flow   |
| Import / Export       | Revenue / Cost         |
| Labor                 | OPEX / Cash Flow       |
| Land / Property       | Asset / CAPEX          |
| Environment           | CAPEX / Liability      |
| Industry Policy       | Revenue / Cost / Risk  |
| Price / Tariff        | Revenue / Cost         |
| Subsidy / Incentive   | Cash Flow              |
| Regulatory Constraint | Investment / Portfolio |

### RULE

```text
No Financial Impact
→ Không đưa vào Financial Policy Knowledge.
```

---

# 6. STEP-BY-STEP RESEARCH

## STEP 1 — IDENTIFY POLICY

Xác định:

* Policy
* Authority
* Document
* Document Number
* Article
* Clause
* Status
* Effective Period

---

## STEP 2 — EXTRACT LEGAL RULE

Mỗi Rule phải trả lời:

```text
WHO
WHAT
WHEN
WHERE
CONDITION
EXCEPTION
```

Ví dụ:

```text
Tax Rule
→ áp dụng cho ai?
→ loại thu nhập nào?
→ mức nào?
→ thời kỳ nào?
→ điều kiện gì?
→ ngoại lệ gì?
```

---

## STEP 3 — EXTRACT PARAMETER

Không lưu đơn giản:

```text
Tax = 20%
```

Phải lưu:

```text
Parameter
Value
Unit
Type
Effective From
Effective To
Applicability
Condition
Source
Article
```

Ví dụ:

```text
TaxRate
20%
Percentage
Corporate Income Tax
Effective: ...
Applicable To: ...
Source: Article ...
```

---

# 7. TEMPORAL MODEL

Policy phải có thời gian.

Phân biệt:

```text
Issued
Effective
Amended
Suspended
Expired
Repealed
Replaced
```

Không được dùng:

```text
LATEST POLICY
```

một cách mù quáng.

Phải xác định policy theo:

```text
Calculation Date
+
Effective Period
+
Amendment History
```

### RULE

```text
No Effective Date
→ NOT CALCULATION-READY
```

---

# 8. APPLICABILITY

Không biến policy có điều kiện thành Global Constant.

Phải extract:

| Dimension   |
| ----------- |
| Entity      |
| Industry    |
| Location    |
| Revenue     |
| Ownership   |
| Transaction |
| Asset       |
| Period      |
| Eligibility |
| Tax Status  |

Ví dụ:

```text
Tax Rule
→ Entity Type
→ Revenue Threshold
→ Industry
→ Location
→ Period
→ Eligibility
```

---

# 9. COMPUTATIONAL SEMANTICS

Mọi Policy có tác động tính toán phải được chuyển thành:

```text
INPUT
→ CONDITION
→ TRANSFORMATION
→ CALCULATION
→ OUTPUT
```

Ví dụ:

```text
Taxable Income
→ Apply Tax Bracket
→ Calculate Tax
→ Tax Expense
```

---

# 10. MATHEMATICAL SEMANTICS

Phải xác định Policy tạo ra kiểu toán học nào:

| Type        | Ví dụ                   |
| ----------- | ----------------------- |
| Scalar      | Tax Rate                |
| Percentage  | 20%                     |
| Amount      | Tax Expense             |
| Ratio       | Debt Ratio              |
| Vector      | Tax Rates               |
| Matrix      | Rate Matrix             |
| Table       | Tax Bracket Table       |
| Time Series | Annual Tax Rate         |
| Lookup      | Eligibility Lookup      |
| Piecewise   | Progressive Tax         |
| Threshold   | Revenue Threshold       |
| Constraint  | Investment Limit        |
| Boolean     | Eligible / Not Eligible |
| Weighted    | Weighted Rate           |

### RULE

Không được flatten:

```text
Tax Bracket
→ Tax Rate
```

nếu bản chất là:

```text
Piecewise Function
```

Phải bảo toàn mathematical semantics.

---

# 11. FINANCIAL SEMANTICS

Map Policy vào Financial Variables:

```text
Revenue
COGS
OPEX
EBITDA
EBIT
EBT
Tax
NOPAT
Net Income
Operating Cash Flow
FCFF
FCFE
CAPEX
Working Capital
Debt
Interest Expense
Equity
WACC
Cost of Debt
Cost of Equity
Terminal Value
NPV
IRR
Risk
Portfolio Return
Portfolio Risk
Valuation
```

---

# 12. POLICY → CALCULATION MATRIX

| Policy          | Calculation                | Output           |
| --------------- | -------------------------- | ---------------- |
| Tax             | Taxable Income × Rate      | Tax              |
| Tax             | EBIT − Tax                 | NOPAT            |
| Tax             | NOPAT + D&A − CAPEX − ΔNWC | FCFF             |
| Incentive       | Eligible Amount × Rate     | Tax Benefit      |
| Interest        | Debt × Rate                | Interest Expense |
| FX              | Exposure × FX Change       | FX Gain/Loss     |
| Investment Rule | Eligible CAPEX             | Investment       |
| Credit Rule     | Allowed Debt               | Financing        |

Mỗi mapping phải có evidence.

Không được tự tạo công thức chỉ vì “có vẻ hợp lý”.

---

# 13. POLICY → DOMAIN CANDIDATE

Policy Knowledge chỉ tạo **Domain Candidate**.

| Knowledge        | Candidate            |
| ---------------- | -------------------- |
| Tax Rate         | TaxRate              |
| Tax Rule         | TaxRule              |
| Tax Bracket      | TaxBracket           |
| Eligibility      | EligibilityRule      |
| Incentive        | InvestmentIncentive  |
| Restriction      | InvestmentConstraint |
| Effective Period | PolicyPeriod         |
| Regulatory Limit | RegulatoryLimit      |
| Calculation Rule | CalculationRule      |

### RULE

```text
STEP 1 ≠ FINAL DOMAIN DESIGN
```

STEP 1 chỉ cung cấp evidence + candidate.

STEP 2 mới quyết định:

* Entity
* Value Object
* Aggregate
* Domain Service
* Specification
* Policy
* Calculation
* Projection
* Event
* Reference Data

---

# 14. POLICY IMPACT MATRIX

| Policy                 | Tax | Cash Flow | WACC | DCF | Risk | Portfolio |
| ---------------------- | --: | --------: | ---: | --: | ---: | --------: |
| Tax Policy             |   ✓ |         ✓ |      |   ✓ |      |           |
| Interest Policy        |     |         ✓ |    ✓ |   ✓ |    ✓ |           |
| FX Policy              |     |         ✓ |      |   ✓ |    ✓ |         ✓ |
| Investment Restriction |     |         ✓ |      |   ✓ |    ✓ |         ✓ |
| Subsidy                |   ✓ |         ✓ |      |   ✓ |      |           |
| Credit Regulation      |     |         ✓ |    ✓ |   ✓ |    ✓ |         ✓ |

Chỉ đánh dấu `✓` khi có evidence.

---

# 15. POLICY DEPENDENCY GRAPH

Bắt buộc xây graph:

```text
Policy
→ Rule
→ Parameter / Constraint
→ Financial Variable
→ Calculation
→ Financial Result
→ Valuation / Decision
```

Ví dụ:

```text
Tax Policy
→ Tax Rate
→ Tax Expense
→ NOPAT
→ FCFF
→ DCF
→ Enterprise Value
```

Phải hỗ trợ reverse trace:

```text
Enterprise Value
→ DCF
→ FCFF
→ NOPAT
→ Tax Expense
→ Tax Rule
→ Legal Article
→ Original Document
```

---

# 16. PROVENANCE

Mọi Critical Knowledge phải có:

| Field             |
| ----------------- |
| Knowledge ID      |
| Source Document   |
| Article           |
| Clause            |
| Evidence          |
| Effective Date    |
| Extraction Method |

### RULE

```text
Missing Source
→ UNKNOWN
```

Không được tự bổ sung bằng suy luận.

---

# 17. CONFLICT RESOLUTION

Khi có:

```text
Law
vs
Decree
vs
Circular
vs
Amendment
vs
Replacement
```

phải kiểm tra:

1. Authority
2. Effective Date
3. Amendment
4. Replacement
5. Repeal

Nếu chưa giải quyết được:

```text
CONFLICT_UNRESOLVED
```

Không chọn đại một phiên bản.

---

# 18. EXCEL RECONCILIATION

So sánh:

```text
Excel Formula
↔ Financial Calculation
↔ Policy
↔ Legal Source
```

Các trạng thái:

```text
VERIFIED
UNRESOLVED_POLICY_ASSUMPTION
POLICY_NOT_USED_IN_MODEL
CONFLICT
UNKNOWN
```

### RULE

Không sửa Excel trong STEP này.

Chỉ xác định:

```text
Excel đang giả định gì?
Policy chính thức nói gì?
Hai bên có khớp không?
```

---

# 19. OUTPUT

Bắt buộc tạo:

### 1. Document Registry

```text
Document → Source → File → Status → Effective Period
```

### 2. Policy Registry

```text
Policy → Authority → Document → Status
```

### 3. Rule Registry

```text
Rule → Condition → Action → Exception
```

### 4. Parameter Registry

```text
Parameter → Value → Unit → Period → Applicability → Source
```

### 5. Calculation Registry

```text
Policy → Input → Operation → Output → Financial Impact
```

### 6. Policy → Financial Matrix

### 7. Policy → Domain Matrix

### 8. Provenance Matrix

### 9. Conflict Registry

### 10. Gap Registry

Các trạng thái:

```text
UNKNOWN
MISSING_SOURCE
SOURCE_NOT_DOWNLOADED
MISSING_DATE
MISSING_RULE
MISSING_APPLICABILITY
CONFLICT
UNRESOLVED
```

---

# 20. QUALITY GATE

Sau mỗi Policy Group phải chạy:

```text
RESEARCH
→ DOWNLOAD
→ VERIFY SOURCE
→ EXTRACT
→ STRUCTURE
→ CALCULATE
→ TRACE
→ REVIEW
```

Nếu phát hiện lỗi:

```text
STOP
→ FIND ROOT CAUSE
→ RESEARCH AGAIN
→ CORRECT
→ RE-CHECK
→ CONTINUE
```

Không được chỉ ghi:

```text
Need more research.
```

Mà phải ghi rõ:

```text
GAP
WHY
IMPACT
NEXT REQUIRED RESEARCH
```

---

# 21. CRITICAL RULES

```text
RULE 1
UNKNOWN > WRONG

RULE 2
Không có Official Source
→ không VERIFIED

RULE 3
Không download được Original Document
→ SOURCE_NOT_DOWNLOADED

RULE 4
Không có Effective Date
→ không Calculation-Ready

RULE 5
Không có Applicability
→ không được coi là Universal

RULE 6
Không hard-code Policy Constant

RULE 7
Bảo toàn Mathematical Semantics

RULE 8
Bảo toàn Financial Semantics

RULE 9
Không tạo Domain Entity chỉ vì Policy có tên giống Entity

RULE 10
STEP 1 tạo Domain Candidate, không quyết định Final Domain

RULE 11
Một Legal Document chỉ có một Canonical Representation

RULE 12
Không xóa Original Source

RULE 13
Mọi Critical Knowledge phải Reverse Trace được về Legal Source

RULE 14
Không được dùng "Latest" thay cho Effective Version

RULE 15
Nếu chưa đủ evidence → UNKNOWN / GAP
```

---

# 22. FINAL QUALITY MATRIX

| Dimension                    | Required |
| ---------------------------- | -------: |
| Official Source              |        ✓ |
| Original Document Downloaded |        ✓ |
| Document Metadata            |        ✓ |
| Legal Article                |        ✓ |
| Rule                         |        ✓ |
| Parameter                    |        ✓ |
| Effective Period             |        ✓ |
| Applicability                |        ✓ |
| Mathematical Meaning         |        ✓ |
| Financial Meaning            |        ✓ |
| Calculation                  |        ✓ |
| Provenance                   |        ✓ |
| Domain Candidate             |        ✓ |
| Reverse Trace                |        ✓ |

Thiếu critical field:

```text
GAP
```

Không được đánh dấu PASS nếu chỉ có summary.

---

# 23. FINAL VERDICT

### PASS

Khi có đầy đủ:

```text
Source
→ Original Document
→ Rule
→ Parameter
→ Time
→ Applicability
→ Mathematics
→ Calculation
→ Financial Impact
→ Domain Candidate
→ Provenance
```

### PASS WITH EXPLICIT GAPS

Khi thiếu dữ liệu nhưng đã ghi rõ:

```text
GAP
WHY
IMPACT
NEXT REQUIRED RESEARCH
```

### FAIL — POLICY KNOWLEDGE LOSS

Nếu mất:

* Source
* Legal Evidence
* Rule
* Effective Period
* Applicability
* Mathematical Meaning
* Financial Meaning
* Provenance

---

# FINAL FLOW

```text
SEARCH
↓
OFFICIAL SOURCE
↓
DOWNLOAD ORIGINAL DOCUMENT
↓
DOCUMENT REGISTRY
↓
LEGAL TEXT
↓
POLICY
↓
RULE
↓
PARAMETER / CONDITION / CONSTRAINT
↓
EFFECTIVE PERIOD
↓
APPLICABILITY
↓
MATHEMATICAL SEMANTICS
↓
FINANCIAL SEMANTICS
↓
CALCULATION
↓
FINANCIAL IMPACT
↓
DOMAIN CANDIDATE
↓
PROVENANCE
↓
QUALITY GATE
↓
STEP 2 — DOMAIN DESIGN
```

## FINAL GOAL

Không phải:

> “Agent đọc rất nhiều văn bản pháp luật.”

Mà phải đạt được:

> **Agent có thể chứng minh một Financial Calculation xuất phát từ Policy nào, được quy định ở văn bản nào, Điều/Khoản nào, có hiệu lực thời gian nào, áp dụng cho ai, được tính như thế nào và cuối cùng tạo ra Domain Concept nào.**
