---

name: step-1
description: >-
  Research & Domain Knowledge Discovery — nghiên cứu nghiệp vụ, tài liệu gốc,
  công thức, business rules, events, concepts và relationships cho toàn bộ
  screens được xác định trong MATRIX.md. Output là evidence-based semantic
  knowledge package làm đầu vào cho DDD Domain Design ở STEP-2.
version: 4.0
domain: SHARED
status: ACTIVE
inputs: [Damodaran Excel workbooks, Vietnamese law corpus, academic papers, MATRIX.md]
outputs: [semantic knowledge package (entities, business rules, formulas, events, concepts, relationships)]
depends_on: [uk-doc, uk-research]
---

# /step-1 — RESEARCH & DOMAIN KNOWLEDGE DISCOVERY

> **STEP-1 là tầng Research. Không thiết kế Entity theo suy đoán.**
>
> Mục tiêu không phải đếm formula hoặc tạo database model.
> Mục tiêu là xây dựng một **Evidence-Based Domain Knowledge Base**
> đủ chính xác để STEP-2 thực hiện DDD Domain Discovery.

---

# 1. SCOPE

## 1.1 Screen Scope

`MATRIX.md` là **nguồn duy nhất xác định screen phải research**.

```text
MATRIX.md
    ↓
ALL screens
    ↓
STEP-1 Research
```

### STRICT

* Phải đọc `MATRIX.md` trước.
* Chỉ research screen xuất hiện trong `MATRIX.md`.
* Không invent screen.
* Không bỏ qua screen vì screen "đơn giản".
* Không giới hạn research vào các screen có Excel.
* Screen không có formula vẫn phải research business concept, rule, event,
  state, relationship và source.
* Nếu screen chưa đủ source → ghi `NEEDS_SOURCE`, không tự suy diễn.

---

# 2. MỤC TIÊU

STEP-1 phải trả lời:

```text
Screen này phục vụ nghiệp vụ gì?

↓
Business concepts nào tồn tại?

↓
Các concept có ý nghĩa gì?

↓
Concept liên hệ với concept nào?

↓
Business rules nào chi phối chúng?

↓
Business events nào làm thay đổi state?

↓
Có calculation / metric / formula nào?

↓
Nguồn nào chứng minh?

↓
Concept thuộc domain / subdomain nào?

↓
Điểm nào chưa xác định được?
```

STEP-1 KHÔNG quyết định cuối cùng:

* Entity
* Aggregate Root
* Aggregate boundary
* Repository
* Database table
* API
* Class
* UI component

Các quyết định đó thuộc STEP-2 trở đi.

---

# 3. CORE PRINCIPLE

## 3.1 Evidence First

```text
SOURCE
  ↓
EVIDENCE
  ↓
CLAIM
  ↓
BUSINESS CONCEPT
  ↓
RELATIONSHIP / RULE / EVENT / CALCULATION
  ↓
CANDIDATE DOMAIN
```

Không được đi ngược:

```text
UI
 ↓
Entity
 ↓
tìm lý do sau
```

---

# 4. RESEARCH LAYERS

Mỗi screen phải được research theo 8 lớp.

```text
L1 — Business Purpose
L2 — Business Concepts
L3 — Business State
L4 — Business Rules
L5 — Business Events
L6 — Relationships
L7 — Calculations / Metrics
L8 — Evidence / Source
```

---

# 5. L1 — BUSINESS PURPOSE

Xác định:

* screen phục vụ nghiệp vụ gì;
* actor/user nào sử dụng;
* business problem nào được giải quyết;
* input;
* output;
* decision;
* action;
* downstream impact.

Không mô tả UI.

### Sai

```text
Screen có table 10 columns.
```

### Đúng

```text
Screen cung cấp trạng thái và giá trị hiện tại của các investment
positions để người dùng theo dõi exposure và performance.
```

---

# 6. L2 — BUSINESS CONCEPT DISCOVERY

Mỗi screen phải tạo danh sách business concepts.

Ví dụ:

```text
Portfolio
Security
Position
Holding
Transaction
Cash
Market Price
Market Value
Cost Basis
Return
Risk
Allocation
Benchmark
Tax Lot
Corporate Action
```

## QUAN TRỌNG

**Business Concept KHÔNG đồng nghĩa Entity.**

Mỗi concept phải được phân loại sơ bộ:

```text
CONCEPT
├── Business Concept
├── State
├── Measure
├── Metric
├── Reference Data
├── Transaction
├── Event
├── Rule
├── Policy
├── Calculation
├── Projection
└── Unknown
```

Không được tự gán `Entity` ở STEP-1.

---

# 7. CONCEPT RECORD

Mỗi concept phải có record:

```markdown
### CONCEPT: Position

- Concept ID: CON-PORT-001
- Name: Position
- Meaning: ...
- Business Purpose: ...
- Source: ...
- Evidence: ...
- Related Concepts:
  - Security
  - Portfolio
  - Transaction
  - Market Price
- State: ...
- Candidate Domain: ...
- Confidence: HIGH/MEDIUM/LOW
- Status: VERIFIED / NEEDS_SOURCE
```

---

# 8. L3 — BUSINESS STATE

Research trạng thái nghiệp vụ.

Ví dụ:

```text
Order
    NEW
    SUBMITTED
    PARTIALLY_FILLED
    FILLED
    CANCELLED
    REJECTED
```

Hoặc:

```text
Position
    OPEN
    CLOSED
```

Hoặc:

```text
Tax Lot
    OPEN
    PARTIALLY_DISPOSED
    CLOSED
```

Không tự invent state.

Mỗi state phải có source hoặc đánh dấu:

```text
NEEDS_SOURCE
```

---

# 9. L4 — BUSINESS RULE DISCOVERY

Research mọi rule có ảnh hưởng đến business behavior.

Ví dụ:

```text
BR-001
Market Value = Quantity × Market Price

BR-002
A sale reduces position quantity.

BR-003
Corporate action may change quantity / cost basis.

BR-004
Performance calculation must account for external cash flows.
```

Mỗi rule:

```markdown
### BR-001

- Rule:
- Applies To:
- Trigger:
- Input:
- Output:
- Source:
- Evidence:
- Confidence:
- Status:
```

---

# 10. L5 — BUSINESS EVENT DISCOVERY

Tìm các event làm thay đổi business state.

Ví dụ:

```text
OrderPlaced
OrderExecuted
SecurityPurchased
SecuritySold
DividendReceived
CashDeposited
CashWithdrawn
CorporateActionOccurred
PortfolioRebalanced
PriceUpdated
ValuationCompleted
TaxLotCreated
TaxLotClosed
```

Không invent event.

Nếu event được suy ra từ nhiều nguồn:

```text
Status: DERIVED
Evidence: ...
```

---

# 11. L6 — RELATIONSHIP DISCOVERY

Không chỉ liệt kê Entity.

Research quan hệ nghiệp vụ:

```text
Portfolio
    owns
      ↓
Position

Position
    references
      ↓
Security

Transaction
    changes
      ↓
Position

MarketPrice
    determines
      ↓
MarketValue

Position
    contributes_to
      ↓
PortfolioAllocation
```

Mỗi relationship phải ghi:

```markdown
### REL-001

- From: Transaction
- Relation: changes
- To: Position
- Meaning: ...
- Evidence: ...
- Source: ...
- Confidence:
```

---

# 12. L7 — LABEL-AWARE FORMULA EXTRACTION

## Core Principle

```text
❌ SAI

=B37/B38
→ 1 formula
```

```text
✅ ĐÚNG

B37 → Revenue
B38 → COGS

=B37/B38
→ semantic formula
→ business metric
→ domain meaning
```

---

# 13. XLSX EXTRACTION

### Input

Tất cả `.xlsx` nằm trong:

```text
damodaran/converted/
```

và mọi spreadsheet khác được MATRIX hoặc research source xác định là relevant.

### Library

```text
openpyxl
```

### Phải extract

```text
Workbook
 └── Sheet
      ├── Row Label Map
      ├── Column Label Map
      ├── Formula Cells
      ├── Formula Dependencies
      └── Semantic Formula Trace
```

---

# 14. ROW LABEL MAP

Mặc định kiểm tra:

```text
Column A
```

nhưng **không hard-code rằng label luôn nằm ở A**.

Phải xác định label column dựa trên sheet structure.

Ví dụ:

```text
37 → Revenue
38 → COGS
39 → Gross Profit
```

---

# 15. COLUMN LABEL MAP

Kiểm tra:

```text
Row 1
Row 2
Merged headers
Section headers
Period headers
Scenario headers
```

Ví dụ:

```text
B → FY2024
C → FY2025
D → FY2026
```

---

# 16. FORMULA TRACE

Với mỗi formula cell:

```text
1. đọc raw formula
2. parse references
3. resolve cell references
4. resolve row labels
5. resolve column labels
6. resolve sheet references
7. resolve named ranges nếu có
8. xác định semantic meaning
9. xác định business metric
10. xác định candidate domain
```

Ví dụ:

```text
Raw:

=IF(B37>0,B38/B37,0)

Trace:

B37 → Revenue
B38 → Gross Profit

Semantic:

Gross Profit Margin

Business Meaning:

Gross Profit / Revenue

Candidate Domain:

Financial Analysis
```

---

# 17. FORMULA KHÔNG ĐỦ LABEL

Nếu:

```text
=B37/B38
```

nhưng không xác định được B37/B38:

```text
Status: NEEDS_SOURCE
```

Không được:

```text
❌ đoán
❌ đặt tên metric
❌ dùng "thông thường"
❌ dùng kiến thức model để bù
```

---

# 18. SEMANTIC FORMULA RECORD

```markdown
### FORMULA: SF-001

- Formula ID: SF-001
- Source File:
- Sheet:
- Cell:
- Raw Formula:
- References:
- Row Labels:
- Column Labels:
- Semantic Formula:
- Metric:
- Business Meaning:
- Inputs:
- Outputs:
- Candidate Domain:
- Candidate Subdomain:
- Source:
- Evidence:
- Confidence:
- Status:
```

---

# 19. CALCULATION CHAIN

Không chỉ ghi từng formula độc lập.

Phải tìm dependency chain:

```text
Revenue
   ↓
Gross Profit
   ↓
Gross Margin
   ↓
Operating Margin
   ↓
EBIT
   ↓
ROIC
```

Hoặc:

```text
Quantity
   ↓
Market Price
   ↓
Market Value
   ↓
Portfolio Value
   ↓
Allocation
```

Mỗi chain phải thể hiện:

```text
INPUT
 ↓
TRANSFORMATION
 ↓
CALCULATION
 ↓
OUTPUT
```

---

# 20. L8 — SOURCE & EVIDENCE

## Source hierarchy

Ưu tiên:

```text
1. Official regulation / law
2. Official accounting standard
3. Official institutional documentation
4. CFA / GIPS / IFRS / authoritative standard
5. Damodaran original material
6. Academic paper
7. Official vendor documentation
8. High-quality secondary source
9. Search result / blog
```

Nguồn cấp thấp không được override nguồn cấp cao hơn.

---

# 21. SOURCE RECORD

```markdown
### SOURCE: SRC-001

- Source ID:
- Title:
- Author / Institution:
- URL / File:
- Publication Date:
- Source Type:
- Authority Level:
- Relevant Section:
- Evidence:
- Concepts Supported:
- Rules Supported:
- Formulas Supported:
```

---

# 22. CLAIM TRACEABILITY

Mọi claim quan trọng phải trace:

```text
CLAIM
 ↓
SOURCE
 ↓
EVIDENCE
```

Ví dụ:

```text
Claim:
TWR isolates investment performance from external cash flows.

Source:
GIPS / CFA

Evidence:
...

Status:
VERIFIED
```

Nếu không có:

```text
Status:
NEEDS_SOURCE
```

---

# 23. DOMAIN MAPPING

STEP-1 chỉ tạo:

```text
Candidate Domain
Candidate Subdomain
```

Không quyết định DDD architecture cuối cùng.

Record:

```markdown
### DOMAIN-CANDIDATE: DC-001

- Concept:
- Candidate Domain:
- Candidate Subdomain:
- Reason:
- Evidence:
- Alternative:
- Confidence:
- Status:
```

Ví dụ:

```text
Concept: Performance

Candidate Domain:
Portfolio Analytics

Alternative:
Investment Management

Reason:
...

Confidence:
MEDIUM
```

---

# 24. BUSINESS CONCEPT → DOMAIN GRAPH

Phải xây graph:

```text
Security
   │
   ├── referenced_by → Transaction
   │
   └── priced_by → Market Price
                       │
                       ↓
Position ← changed_by ← Transaction
   │
   ├── valued_by → Market Value
   ├── measured_by → Performance
   └── analyzed_by → Risk
```

Graph này là input cho STEP-2.

---

# 25. KHÔNG ĐƯỢC SUY DIỄN ENTITY

STEP-1 tuyệt đối không ghi:

```text
Position = Entity
Portfolio = Aggregate Root
Performance = Entity
```

Thay vào đó:

```text
Position
Candidate Classification:
Business State / Candidate Entity

Reason:
...

Requires STEP-2 validation:
YES
```

---

# 26. DDD CLASSIFICATION CANDIDATE

Có thể ghi candidate:

```text
Entity
Value Object
Aggregate Candidate
Domain Service Candidate
Domain Event Candidate
Policy Candidate
Specification Candidate
Projection Candidate
Calculation Result
Reference Data
External Data
Transaction
```

Nhưng phải luôn có:

```text
Reason
Evidence
Confidence
```

STEP-2 mới ra quyết định chính thức.

---

# 27. CROSS-SCREEN RECONCILIATION

Một concept xuất hiện trên nhiều screen phải được reconcile.

Ví dụ:

```text
Portfolio
```

xuất hiện:

```text
PFL-001
PFL-002
ANL-001
RISK-001
```

Không tạo:

```text
Portfolio-A
Portfolio-B
Portfolio-C
```

Chỉ vì UI khác nhau.

Phải tạo:

```text
Shared Concept:
Portfolio
```

và ghi:

```text
Appears In:
PFL-001
PFL-002
ANL-001
...
```

---

# 28. CROSS-SCREEN CONCEPT REGISTRY

Tạo:

```text
step1/cross_screen_concept_registry.md
```

Format:

```markdown
| Concept | Screens | Meaning Consistent | Conflicts | Source | Status |
|---|---|---|---|---|---|
| Portfolio | PFL-001,PFL-002 | YES | - | ... | VERIFIED |
| Position | PFL-001,ANL-001 | PARTIAL | ... | ... | REVIEW |
```

---

# 29. CONFLICT DETECTION

Nếu hai screen định nghĩa khác nhau:

```text
Screen A:
Position = ...

Screen B:
Position = ...
```

Không tự chọn.

Ghi:

```text
CONFLICT
```

và:

```text
CONFLICT-ID
Concept
Screen A
Screen B
Difference
Sources
Resolution Required
```

---

# 30. GAP DETECTION

Mỗi screen phải có:

```text
Verified Knowledge
+
Needs Source
+
Conflict
+
Unknown
```

Không được che gap bằng inference.

---

# 31. ANTI-FABRICATION RULES

## STRICT

```text
✅ PHẢI trace source
✅ PHẢI trace formula
✅ PHẢI resolve label
✅ PHẢI ghi evidence
✅ PHẢI ghi confidence
✅ PHẢI ghi NEEDS_SOURCE khi thiếu evidence
✅ PHẢI phân biệt fact / inference / interpretation

❌ KHÔNG tự tạo formula
❌ KHÔNG tự tạo business rule
❌ KHÔNG tự tạo event
❌ KHÔNG tự tạo Entity
❌ KHÔNG dùng "thông thường"
❌ KHÔNG dùng kiến thức model để biến assumption thành fact
❌ KHÔNG lấy UI label làm domain truth
```

---

# 32. EVIDENCE STATUS

Chỉ sử dụng các trạng thái:

```text
VERIFIED
DERIVED
PARTIAL
NEEDS_SOURCE
CONFLICT
UNKNOWN
```

### VERIFIED

Có authoritative source.

### DERIVED

Có thể suy ra trực tiếp từ verified evidence.

### PARTIAL

Chỉ xác định được một phần.

### NEEDS_SOURCE

Chưa đủ evidence.

### CONFLICT

Nguồn hoặc screen mâu thuẫn.

### UNKNOWN

Chưa xác định được.

---

# 33. CONFIDENCE

Chỉ sử dụng:

```text
HIGH
MEDIUM
LOW
```

Không dùng confidence để thay thế source.

```text
HIGH + NO SOURCE
```

vẫn phải:

```text
NEEDS_SOURCE
```

---

# 34. OUTPUT STRUCTURE

Tạo/cập nhật:

```text
.claude/step1/
│
├── semantic_formula_catalog.md
├── business_concept_catalog.md
├── business_rule_catalog.md
├── business_event_catalog.md
├── business_relationship_catalog.md
├── calculation_dependency_graph.md
├── cross_screen_concept_registry.md
├── source_registry.md
├── evidence_registry.md
├── gap_registry.md
├── conflict_registry.md
└── HANDOFF_MANIFEST.md
```

Raw extraction:

```text
.claude/archive/docs/excel/extracted_v2/
```

hoặc canonical extraction location đã được project chỉ định.

### KHÔNG TẠO S02 / S03

`S02_DOMAIN_DISCOVERY_v2.md` và `S03_ARCHITECTURAL_GATE_v2.md` **KHÔNG** thuộc STEP-1.

Đây là artifact của STEP-2. STEP-1 chỉ ghi `HANDOFF_MANIFEST.md` — danh sách file +
trạng thái mỗi artifact STEP-2 phải đọc.

---

# 34b. HANDOFF MANIFEST (bắt buộc)

Tạo `step1/HANDOFF_MANIFEST.md`:

```markdown
# STEP-1 → STEP-2 HANDOFF MANIFEST

| Artifact | File | Status | Consumed By STEP-2 |
|---|---|---|---|
| Business Concept Catalog | business_concept_catalog.md | VERIFIED/PARTIAL/NEEDS_SOURCE | §3 Domain Concepts |
| Business Rule Catalog | business_rule_catalog.md | ... | §14 Business Rules |
| Business Event Catalog | business_event_catalog.md | ... | §13 Domain Events |
| Business Relationship Catalog | business_relationship_catalog.md | ... | §6 Relationships |
| Semantic Formula Catalog | semantic_formula_catalog.md | ... | §16 ALGO |
| Calculation Dependency Graph | calculation_dependency_graph.md | ... | §16 ALGO |
| Source Registry | source_registry.md | ... | §3 Source of Truth |
| Evidence Registry | evidence_registry.md | ... | §3 Source of Truth |
| Cross-Screen Concept Registry | cross_screen_concept_registry.md | ... | §27 Reconciliation |
| Gap Registry | gap_registry.md | ... | §29 Domain Gap Policy |
| Conflict Registry | conflict_registry.md | ... | §29 Domain Gap Policy |
| Candidate Domain Mapping | business_concept_catalog.md §DOMAIN-CANDIDATE | ... | §7 Bounded Context |
```

---

# 34c. STEP-2 KHÔNG ĐƯỢC LÀM LẠI VIỆC STEP-1

STEP-1 đã xác định xong:

```text
Business Purpose (L1)
Business Concepts (L2)
Business State (L3)
Business Rules (L4)
Business Events (L5)
Relationships (L6)
Calculations / Metrics (L7)
Evidence / Source (L8)
Candidate Domain / Subdomain
```

STEP-2 **đọc** các artifact trên và **không research lại**.

Nếu STEP-2 cần thêm knowledge:

```text
STEP-2 → NEEDS_RESEARCH → STEP-1 → new evidence → STEP-2
```

STEP-2 KHÔNG được:
```text
❌ research lại business purpose
❌ research lại business concept đã có trong step1 catalog
❌ research lại formula đã có trong semantic_formula_catalog
❌ research lại source đã có trong source_registry
❌ tự đặt Candidate Domain mới khi step-1 đã mapping
```

---

# 35. SCREEN RESEARCH RECORD

Mỗi screen phải có research record:

```markdown
# SCREEN: PFL-001

## 1. Business Purpose

...

## 2. Actors

...

## 3. Business Concepts

...

## 4. States

...

## 5. Business Rules

...

## 6. Business Events

...

## 7. Relationships

...

## 8. Calculations

...

## 9. Formula Traces

...

## 10. Sources

...

## 11. Candidate Domains

...

## 12. Cross-Screen Concepts

...

## 13. Gaps

...

## 14. Conflicts

...

## 15. Evidence Status

VERIFIED / PARTIAL / NEEDS_SOURCE / CONFLICT
```

---

# 36. SCREEN RESEARCH KHÔNG CÓ EXCEL

Không được bỏ qua.

Nếu screen không có spreadsheet:

```text
Research:

Business Purpose
Business Concepts
Business Rules
Events
States
Relationships
Regulatory context
Calculation references
Sources
Gaps
```

Formula extraction chỉ là **một research method**, không phải toàn bộ STEP-1.

---

# 37. SCREEN CÓ FORMULA

Phải làm:

```text
Screen
 ↓
Formula
 ↓
Cell
 ↓
Label
 ↓
Concept
 ↓
Calculation
 ↓
Business Meaning
 ↓
Domain Candidate
```

---

# 38. SCREEN CÓ REGULATORY LOGIC

Phải trace:

```text
Screen
 ↓
Rule
 ↓
Regulation
 ↓
Article / Clause
 ↓
Business Meaning
```

Không được ghi:

```text
"The system normally..."
```

nếu không có source.

---

# 39. SCREEN CÓ FINANCIAL CALCULATION

Phải trace:

```text
Input
 ↓
Formula
 ↓
Intermediate Result
 ↓
Metric
 ↓
Interpretation
 ↓
Business Decision
```

Ví dụ:

```text
Cash Flow
 ↓
XIRR
 ↓
Money-Weighted Return
 ↓
Investment Performance
```

---

# 40. CALCULATION ONTOLOGY

Mọi calculation phải được phân biệt:

```text
RAW DATA
   ↓
OBSERVATION
   ↓
TRANSFORMATION
   ↓
CALCULATION
   ↓
METRIC
   ↓
ANALYSIS
   ↓
DECISION
```

Ví dụ:

```text
Transaction
    ↓
Cash Flow
    ↓
XIRR
    ↓
MWR
    ↓
Performance Analysis
```

Không biến tất cả thành Entity.

---

# 41. DOMAIN KNOWLEDGE PACKAGE

STEP-1 cuối cùng phải tạo một package:

```text
DOMAIN KNOWLEDGE PACKAGE
│
├── Concepts
├── Rules
├── Events
├── Relationships
├── Calculations
├── Formula Traces
├── Sources
├── Evidence
├── Candidate Domains
├── Conflicts
└── Gaps
```

Package này là **input chính thức của STEP-2**.

---

# 42. HANDOVER CONTRACT TO STEP-2

STEP-2 được phép sử dụng:

```text
1. Business Concept Catalog
2. Business Rule Catalog
3. Business Event Catalog
4. Business Relationship Catalog
5. Semantic Formula Catalog
6. Calculation Dependency Graph
7. Source Registry
8. Evidence Registry
9. Cross-Screen Concept Registry
10. Gap Registry
11. Conflict Registry
12. Candidate Domain Mapping
```

STEP-2 không được bỏ qua evidence.

---

# 43. STEP-2 KHÔNG ĐƯỢC LÀM NGƯỢC

STEP-2 không được:
```text
Entity
↓
invent business meaning
```

STEP-2 KHÔNG research lại step-1 đã làm. Xem §34c.

Nếu cần thêm knowledge:
```text
STEP-2
↓
NEEDS_RESEARCH
↓
STEP-1
↓
new evidence
↓
STEP-2
```

---

# 44. RESEARCH ORDER

Thực hiện theo thứ tự:
```text
1. Read MATRIX.md
2. Enumerate ALL screens
3. Enumerate source materials
4. Build source registry
5. Research business purpose (L1)
6. Extract business concepts (L2)
7. Extract states (L3)
8. Extract business rules (L4)
9. Extract business events (L5)
10. Extract relationships (L6)
11. Extract formulas (L7)
12. Build semantic formula traces
13. Build calculation dependencies
14. Map candidate domains
15. Reconcile cross-screen concepts
16. Detect conflicts
17. Detect gaps
18. Build HANDOFF_MANIFEST.md
19. Run final validation
```

---

# 45. PARALLELIZATION

Có thể parallelize research nhưng:

```text
SOURCE REGISTRY
CONCEPT REGISTRY
RULE REGISTRY
EVENT REGISTRY
FORMULA REGISTRY
```

phải được reconcile trước khi ghi final artifacts.

Không cho nhiều agent tự tạo các definition khác nhau của cùng concept.

---

# 46. SINGLE SOURCE OF TRUTH

Trong STEP-1:

```text
MATRIX.md
    ↓
Screen Scope

Source Registry
    ↓
Evidence Scope

Business Concept Registry
    ↓
Concept Definition

Semantic Formula Catalog
    ↓
Calculation Meaning
```

Không tạo duplicate definitions ở nhiều nơi nếu có thể reference canonical record.

---

# 47. FINAL VALIDATION

STEP-1 chỉ PASS khi:

```text
[ ] MATRIX.md đã được đọc
[ ] ALL screens trong MATRIX đã được research
[ ] Không invent screen
[ ] Business purpose đã xác định
[ ] Concepts đã được catalog
[ ] States đã được catalog nếu có
[ ] Rules đã được catalog
[ ] Events đã được catalog
[ ] Relationships đã được catalog
[ ] Formula đã được label-trace
[ ] Formula dependency đã được trace
[ ] Sources đã được registry
[ ] Claims có evidence
[ ] NEEDS_SOURCE đã được đánh dấu
[ ] Conflicts đã được ghi nhận
[ ] Cross-screen concepts đã được reconcile
[ ] Candidate domain mapping đã có
[ ] Không biến assumption thành fact
[ ] Không tự tạo Entity
[ ] HANDOFF_MANIFEST.md đã tạo
```

**Không tạo S02 / S03.**

---

# 48. STOP CONDITION

STEP-1 chỉ được đánh dấu `DONE` khi:

```text
ALL MATRIX SCREENS
        ↓
RESEARCHED
        ↓
SEMANTICALLY MAPPED
        ↓
EVIDENCE TAGGED
        ↓
CROSS-SCREEN RECONCILED
        ↓
GAPS / CONFLICTS EXPLICIT
        ↓
DOMAIN CANDIDATES MAPPED
```

**Không yêu cầu mọi concept phải VERIFIED.**

Một concept thiếu source vẫn có thể hoàn thành research nếu được đánh dấu:

```text
NEEDS_SOURCE
```

Điều cấm là:

```text
UNKNOWN → invented certainty
```

---

# 49. FINAL OUTPUT FOR STEP-2

STEP-1 phải bàn giao:

```text
┌──────────────────────────────────────┐
│       DOMAIN KNOWLEDGE PACKAGE       │
├──────────────────────────────────────┤
│                                      │
│ Business Concepts                    │
│ Business Rules                       │
│ Business Events                      │
│ Business Relationships               │
│ Semantic Formulas                    │
│ Calculation Dependencies             │
│ Sources                              │
│ Evidence                             │
│ Candidate Domains                    │
│ Cross-Screen Concepts                │
│ Conflicts                            │
│ Gaps                                 │
│                                      │
└──────────────────────────────────────┘
                    ↓
                 STEP-2
                    ↓
             DDD DOMAIN DESIGN
```

> **STEP-1 does not design the domain.**
>
> **STEP-1 discovers and proves the knowledge from which the domain can be designed.**
