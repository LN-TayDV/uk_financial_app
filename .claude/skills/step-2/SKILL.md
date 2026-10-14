---

name: step-2
description: >-
  Domain Design skill — xây dựng Domain SoT cho toàn bộ screen được xác định bởi
  MATRIX.md theo DDD. Trọng tâm: Bounded Context → Domain Concept → Entity/VO/Enum →
  Aggregate → Event → Business Rule → Domain Service → ALGO → Use Case → DTO →
  Screen Item Traceability. STEP-2 KHÔNG thiết kế UI; chỉ tạo domain contract để STEP-3
  dùng làm nguồn duy nhất cho Screen Design.
version: 3.0
domain: SHARED
status: ACTIVE
inputs: [semantic knowledge package from step-1, MATRIX.md]
outputs: [Domain SoT (Bounded Context, Entity/VO/Enum, Aggregate, Event, Business Rule, Domain Service, ALGO, Use Case, DTO, Screen Item Traceability)]
depends_on: [step-1, uk-business, uk-domain]
---

# /step-2 — Domain Design v3.0

> **DOMAIN LÀ SOURCE OF TRUTH.**
>
> STEP-2 xây dựng nghiệp vụ và contract cho STEP-3.
>
> Luồng bắt buộc:
>
> `STEP-1 Evidence → DOMAIN → USE CASE → DTO → ALGO → SCREEN CONTRACT → STEP-3 SPEC`
>
> **STEP-2 KHÔNG được thiết kế UI để lấp chỗ trống.**
>
> **STEP-3 KHÔNG được tự phát minh Domain để thiết kế UI.**

---

# 1. MỤC TIÊU

Với mỗi screen được xác định bởi `MATRIX.md`, tạo một **Domain Design hoàn chỉnh**, có thể bàn giao trực tiếp cho STEP-3.

STEP-2 phải xác định được:

* Bounded Context
* Subdomain
* Domain Concepts
* Entity
* Value Object
* Enum
* Aggregate Root
* Aggregate Boundary
* Domain State
* Domain Event
* Command
* Query
* Business Rule
* Invariant
* Domain Service
* Application Service / Use Case
* Calculation / ALGO
* Request DTO
* Result DTO / View Model contract
* Domain → Screen Item Traceability
* Data lineage
* Source / Evidence
* Domain gaps / unresolved items

---

# 2. NGUYÊN TẮC CỐT LÕI

## 2.1 MATRIX là nguồn duy nhất xác định phạm vi

Chỉ xử lý screen tồn tại trong:

`.claude/MATRIX.md`

Không được:

* invent screen
* invent screen code
* tạo domain cho screen không có trong MATRIX
* tự thêm child screen không có trong MATRIX

Nếu screen trong MATRIX nhưng chưa đủ source:

`DOMAIN_GAP / BLOCKED`

Không được tự suy đoán.

---

# 3. SOURCE OF TRUTH

Thứ tự ưu tiên:

```text
1. STEP-1 research/evidence
2. Domain framework
3. ACC-001 canonical domain/design.md
4. Existing domain artifacts
5. Existing SPEC / mock chỉ để tham khảo context
6. Không dùng UI/mock để tạo business meaning
```

### Quan trọng

`SPEC.md` **KHÔNG phải prerequisite bắt buộc để tạo Domain Model.**

STEP-2 được phép đọc SPEC nếu SPEC đã tồn tại để:

* hiểu screen context
* đối chiếu field hiện hữu
* phát hiện conflict
* trace lại requirement

Nhưng:

```text
SPEC KHÔNG được phép quyết định:
Entity
Aggregate
Business Rule
Domain Event
Domain Service
ALGO
Domain Meaning
```

Nếu SPEC mâu thuẫn với Domain/Step-1:

```text
DOMAIN + STEP-1 thắng.
SPEC phải được sửa ở STEP-3.
```

---

# 4. REQUIRED INPUT

Trước khi thiết kế bất kỳ screen nào, PHẢI đọc:

```text
.claude/MATRIX.md

.claude/archive/docs/ddd/DOMAIN-DESIGN-FRAMEWORK.md

.claude/screens/ACC/001/a/domain/design.md

STEP-1 outputs (đọc TRƯỚC — KHÔNG research lại):
- semantic_formula_catalog.md
- business_concept_catalog.md
- business_rule_catalog.md
- business_event_catalog.md
- business_relationship_catalog.md
- calculation_dependency_graph.md
- source_registry.md
- evidence_registry.md
- gap_registry.md
- conflict_registry.md
- cross_screen_concept_registry.md
- HANDOFF_MANIFEST.md

.claude/skills/investment-architecture/ARCHITECTURE.md
```

---

# 4b. KHÔNG RESEARCH LẠI STEP-1

STEP-1 đã research xong:

```text
L1 — Business Purpose
L2 — Business Concepts
L3 — Business State
L4 — Business Rules
L5 — Business Events
L6 — Relationships
L7 — Calculations / Metrics
L8 — Evidence / Source
Candidate Domain / Subdomain
```

STEP-2 **đọc** các artifact trên và **KHÔNG research lại**.

STEP-2 KHÔNG được:
```text
❌ research lại business purpose
❌ research lại business concept đã có trong step1 catalog
❌ research lại formula đã có trong semantic_formula_catalog
❌ research lại source đã có trong source_registry
❌ tự đặt Candidate Domain mới khi step-1 đã mapping
❌ tự tạo business rule mới khi step-1 đã catalog
❌ tự tạo business event mới khi step-1 đã catalog
❌ tự tạo relationship mới khi step-1 đã catalog
```

Nếu STEP-2 cần thêm knowledge:

```text
STEP-2 → NEEDS_RESEARCH → STEP-1 → new evidence → STEP-2
```

STEP-2 chỉ được research lại khi STEP-1 artifact ghi `NEEDS_SOURCE` hoặc `DOMAIN_GAP`
và STEP-2 có source mới (regulation, paper, template) chưa có trong step-1 registry.

---

Nếu có:

```text
existing domain/design.md
existing entity/design.md
existing ALGO files
existing UC files
existing SPEC.md
```

phải đọc trước khi overwrite.

---

# 5. KHÔNG CÓ CIRCULAR DEPENDENCY VỚI STEP-3

STEP-2 KHÔNG được yêu cầu:

```text
SPEC §5 phải hoàn chỉnh
SPEC §7 phải hoàn chỉnh
SPEC §4 phải có wireframe
SPEC §10 phải có
SDL phải quyết định Domain
```

Thay vào đó:

```text
STEP-1
   ↓
STEP-2
   ↓
Domain Concept
   ↓
Entity / VO / Aggregate
   ↓
Rule / Event
   ↓
Use Case
   ↓
DTO Contract
   ↓
ALGO
   ↓
Screen Item Contract
   ↓
STEP-3
   ↓
SPEC.md
```

---

# 6. DDD PIPELINE — 11 STEPS (STEP-1 đã làm Bước 1)

## Bước 1 — [STEP-1 DONE] Business Purpose & Concepts

STEP-1 đã research xong:

```text
L1 — Business Purpose
L2 — Business Concepts
L3 — Business State
L4 — Business Rules
L5 — Business Events
L6 — Relationships
L7 — Calculations / Metrics
L8 — Evidence / Source
Candidate Domain / Subdomain
```

STEP-2 **đọc** step-1 artifact và **không research lại**. Xem §4b.

STEP-2 bắt đầu từ Bước 2.

---

## Bước 2 — Identify Domain Concepts

Từ STEP-1 evidence xác định:

* Business Concept
* Business Object
* Business State
* Business Relationship
* Business Event
* Business Rule
* Calculation

### QUAN TRỌNG

```text
Business Concept ≠ Entity
Business Concept ≠ Database Table
Business Concept ≠ Screen Field
```

STEP-2 chỉ classify thành Entity/VO/etc khi có đủ evidence.

STEP-2 KHÔNG tự tạo business concept mới.
Nếu step-1 catalog chưa có concept đó → `NEEDS_RESEARCH` → STEP-1.

---

# 7. STEP 3 — BOUNDED CONTEXT & SUBDOMAIN

STEP-1 đã tạo `Candidate Domain` / `Candidate Subdomain` (xem business_concept_catalog.md §DOMAIN-CANDIDATE).

STEP-2 **đọc** mapping đó và **chuyển thành quyết định chính thức**.

STEP-2 KHÔNG research lại candidate domain.
Nếu step-1 ghi `Confidence: LOW` hoặc `Status: NEEDS_SOURCE`:
→ STEP-2 ghi `DOMAIN_GAP` và không tự quyết định.

Phân loại:

```text
Core
Supporting
Generic
```

Phải ghi:

| Field           | Value                   | Evidence (STEP-1) |
| --------------- | ----------------------- | ----------------- |
| Bounded Context | ...                     | ...               |
| Subdomain       | ...                     | ...               |
| Subdomain Type  | Core/Supporting/Generic | ...               |
| Reason          | ...                     | ...               |

Không được chọn `Core` chỉ vì screen quan trọng.

---

# 8. STEP 4 — BUSINESS LOGIC PATTERN

Chọn:

```text
Domain Model
Event-Sourced
Active Record
Transaction Script
```

Phải có lý do.

Ví dụ:

```text
Pattern: Domain Model
Reason: complex invariants + state transitions + financial calculations
Evidence: ...
```

Không được chọn pattern chỉ vì template.

---

# 9. STEP 5 — ARCHITECTURE

Chọn:

```text
Ports & Adapters
CQRS
Layered
```

Chỉ chọn khi phù hợp với domain.

Phải ghi:

```text
Architecture
Reason
Evidence
```

---

# 10. STEP 6 — ENTITY / VO / ENUM / AGGREGATE

## 10.1 Entity

Mỗi Entity phải có:

| Field            | Required |
| ---------------- | -------- |
| Entity ID        | YES      |
| Business meaning | YES      |
| Identity reason  | YES      |
| Lifecycle        | YES      |
| Source           | YES      |
| Related concepts | YES      |

### Rule

Không được tạo Entity chỉ vì:

```text
có một table
có một screen
có một field
```

---

## 10.2 Value Object

VO phải có:

* meaning
* immutable semantics
* equality by value
* validation/invariant
* source

Ví dụ:

```text
Money
Percentage
DateRange
SecurityIdentifier
Currency
Quantity
```

Không được tạo VO nếu chỉ là alias cho primitive mà không có business meaning.

---

## 10.3 Enum

Enum chỉ tạo khi business có tập giá trị có ý nghĩa.

Mỗi enum phải có:

```text
Code
Label/Meaning
Business usage
Source
```

---

# 11. STEP 7 — AGGREGATE & INVARIANT

Aggregate phải nhỏ.

```text
Aggregate Root
 ├── Entity
 ├── Value Object
 └── invariant
```

Aggregate khác chỉ tham chiếu bằng ID.

### STRICT RULE

Không được đưa nhiều aggregate vào một aggregate chỉ vì chúng cùng xuất hiện trên screen.

Không được dùng:

```text
"cần update nhiều entity cùng lúc"
```

làm lý do duy nhất để gom chúng vào một aggregate.

Phải chứng minh strong consistency boundary.

---

# 12. STEP 8 — DOMAIN STATE

Mỗi aggregate/stateful concept phải xác định:

```text
State
Allowed transition
Trigger
Invariant
Forbidden transition
```

Format:

```text
CURRENT STATE
    ↓ Event / Command
NEXT STATE
```

Ví dụ:

```text
DRAFT
  → Submit
SUBMITTED
  → Approve
APPROVED
  → Post
POSTED
```

Không invent state nếu STEP-1/domain source không hỗ trợ.

---

# 13. STEP 9 — DOMAIN EVENT / COMMAND / QUERY

## Domain Event

Event phải:

* past tense
* domain meaningful
* represent something that happened

Format:

```text
Event
Meaning
Producer
Trigger
Payload
Consumers
```

## Command

Command = intention.

Format:

```text
Command
Actor
Target Aggregate
Preconditions
Business Rule
Result
```

## Query

Query = read requirement.

Format:

```text
Query
Purpose
Input
Read Model / Projection
Output
```

---

# 14. STEP 10 — BUSINESS RULE & INVARIANT

STEP-1 đã catalog business rules (business_rule_catalog.md).
STEP-2 **đọc** catalog và **chuyển thành invariant** trong Entity/Aggregate.

STEP-2 KHÔNG:
```text
❌ invent business rule mới khi step-1 đã catalog
❌ research lại rule đã có source trong step-1
```

Nếu step-1 catalog chưa có rule đó → `NEEDS_RESEARCH` → STEP-1.
Nếu step-1 ghi `NEEDS_SOURCE` → STEP-2 ghi `DOMAIN_GAP` và không tự điền.

Mỗi rule phải có:

```text
BR-ID
Name
Business meaning
Owner
Trigger
Condition
Outcome
Source
Evidence
STEP-1 Rule ID (trace)
```

Ví dụ:

```text
BR-ACC-001
Cash balance cannot become negative when overdraft is disabled.
```

### STRICT

Không được dùng:

```text
theo kinh nghiệm
thông thường
best practice
nên là
reasonable threshold
```

cho financial/business rule.

Nếu không có source:

```text
NEEDS_SOURCE
```

Nếu rule chưa xác định được:

```text
DOMAIN_GAP
```

Không tự điền.

---

# 15. STEP 11 — DOMAIN SERVICE & ALGO

## 15.1 Logic placement

```text
Logic chỉ dùng data + invariant của ONE Aggregate
    → Aggregate method

Logic cần MULTIPLE Aggregate
    → Domain Service

Logic chỉ orchestration Use Case
    → Application Service

Logic chỉ read/query
    → Query / Projection
```

---

# 16. ALGO RULE

Mỗi **Domain Service method có calculation/business algorithm** phải có đúng một ALGO file:

```text
domain/service/ALGO-{ID}.md
```

Không tạo ALGO cho CRUD đơn giản nếu không có algorithm.

### ALGO bắt buộc có

````markdown
# ALGO-{ID}

## 1. Purpose

## 2. Business Meaning

## 3. Source / Evidence

## 4. Inputs

| Input | Type | Meaning | Source |
|---|---|---|---|

## 5. Outputs

```typescript
interface ...
````

## 6. Formula / Logic

## 7. Calculation Dependency

## 8. Pseudocode

## 9. Edge Cases

## 10. Validation / Preconditions

## 11. Example

## 12. Traceability

````

### Financial calculation

Bắt buộc:

```text
formula
input semantics
output semantics
source
dependency
````

Không được tự tạo formula.

---

# 17. STEP 12 — USE CASE

Mỗi complete business operation có Use Case.

Format:

```markdown
# UC-{ID}

## Actor

## Goal

## Trigger

## Preconditions

## Input

## Main Flow

1.
2.
3.

## Alternative Flow

## Business Rules

## Domain Events

## Domain Services

## Output

## Failure / Error

## Postconditions
```

Tên Use Case:

```text
Actor + Verb + Object
```

Ví dụ:

```text
Investor Rebalance Portfolio
Accountant Register Transaction
User Update Tax Profile
```

Không đặt:

```text
OpenScreen
ClickButton
LoadPage
RenderTable
```

vì đó là UI operation, không phải Use Case.

---

# 18. DTO CONTRACT

DTO là contract giữa Application Layer và UI/API.

DTO **KHÔNG phải Entity**.

DTO **KHÔNG phải database model**.

DTO phải xuất phát từ:

```text
Use Case
Query
Command
Application Service
```

---

## 18.1 Request DTO

```typescript
interface {Name}Request {
  ...
}
```

Mỗi field:

```text
Field
Type
Meaning
Required
Validation
Source
```

---

## 18.2 Result DTO

```typescript
interface {Name}Result {
  ...
}
```

Mỗi field phải trace được:

```text
Result DTO
    ↓
Use Case / Query
    ↓
Domain Concept / Calculation
    ↓
Source
```

---

# 19. SCREEN CONTRACT — CẦU NỐI SANG STEP-3

Đây là phần quan trọng nhất để STEP-3 chạy ổn định.

STEP-2 **không thiết kế UI**, nhưng phải cung cấp **Screen Contract**.

Screen Contract trả lời:

```text
Screen được phép hiển thị thông tin gì?
Screen được phép thực hiện operation gì?
Screen được phép chuyển state nào?
```

---

## 19.1 Screen Item Contract

Không cần ép >=30 item.

Chỉ ghi các item có business meaning.

Format:

| Item ID | Business Concept | Meaning | Source DTO | ALGO | Use Case | Event/Action | State |
| ------- | ---------------- | ------- | ---------- | ---- | -------- | ------------ | ----- |

Ví dụ:

```text
ACC001-ITEM-01
Cash Balance
Current available cash
CashBalanceDTO.availableAmount
-
GetCashBalance
Refresh
LOADED
```

---

## 19.2 Item Types

Có thể gồm:

```text
KPI
FIELD
TABLE
TABLE_COLUMN
CHART
FILTER
SEARCH
SELECT
ACTION
FORM
STATUS
SUMMARY
LINK
TAB_DATA
```

Nhưng:

> **Type chỉ mô tả cách screen consume domain contract.**
>
> Không được dùng Type để invent business concept.

---

# 20. SCREEN ITEM TRACEABILITY

`domain/design.md §6.1` phải có Screen Item Traceability.

### Canonical format

```text
| Item ID | Screen Item | Type | Domain Concept | Domain Meaning | DTO | ALGO | Use Case | Event/Action | State |
```

### PASS

Một item được xem là valid khi:

```text
Domain Concept
+
Domain Meaning
+
Data Source / DTO
+
Operation / Use Case nếu interactive
+
State nếu stateful
```

### KHÔNG CÓ QUOTA

Không còn rule:

```text
>=30 items
```

Không được tạo item giả để đạt 30.

Nếu screen chỉ có 12 business items:

```text
12 items = PASS
```

miễn là toàn bộ business contract đã được cover.

---

# 21. DOMAIN → SCREEN TRACEABILITY

Phải có 2 chiều:

## Direction A

```text
Domain
→ Use Case
→ DTO
→ Screen Item
```

## Direction B

```text
Screen Item
→ DTO
→ Use Case / Query
→ Domain Concept
→ Source
```

Nếu một screen item không đi được cả hai chiều:

```text
TRACEABILITY_FAIL
```

---

# 22. CALCULATION TRACEABILITY

Mọi calculated value phải đi:

```text
Screen KPI/Chart/Calculated Field
        ↓
Result DTO
        ↓
Use Case / Query
        ↓
ALGO
        ↓
Formula / Calculation Dependency
        ↓
STEP-1 Evidence
```

Nếu thiếu một mắt xích:

```text
DOMAIN_GAP
```

Không được tự viết formula.

---

# 23. CRUD RULE

Không phải CRUD operation nào cũng cần Domain Service.

```text
Simple CRUD
→ Application Service / Repository

CRUD + invariant
→ Aggregate method

CRUD + multiple aggregates + business logic
→ Domain Service
```

Không tạo:

```text
ALGO-CreateEntity.md
ALGO-UpdateEntity.md
```

chỉ để làm đẹp architecture nếu không có algorithm.

---

# 24. DOMAIN DESIGN STRUCTURE

Mỗi screen:

```text
domain/{CTX}/{SCREEN}/
├── design.md
├── entity/
│   └── design.md
├── usecase/
│   └── UC-*.md
├── rule/
│   └── BR-*.md
└── service/
    └── ALGO-*.md
```

---

# 25. CANONICAL `domain/design.md`

Mỗi `design.md` phải có:

```markdown
# {SCREEN} — Domain Design

## 1. Bounded Context & Sub-domain

## 2. Business Purpose

## 3. Core Domain Concepts

## 4. Value Objects & Enums

## 5. Entities & Aggregate Roots

## 6. Business Rules & Invariants

## 7. Domain State

## 8. Domain Events / Commands / Queries

## 9. Domain Services & Use Cases

## §6.1 Screen Item Traceability

## §6.2 Domain Traceability Summary

## §6.3 I18N / Business Terminology

## 10. Service Algorithm Index

## 11. DTO Contract

## 12. Data Lineage

## 13. Source / Evidence

## 14. Domain Gaps / Conflicts
```

> Có thể giữ numbering của ACC-001 nếu canonical hiện tại đã được các artifact khác tham chiếu. Không tự ý phá numbering chỉ để đổi template.

---

# 26. §6.2 DOMAIN TRACEABILITY SUMMARY

Bắt buộc có summary:

```text
Screen
 ↓
Business Purpose
 ↓
Bounded Context
 ↓
Domain Concepts
 ↓
Aggregates
 ↓
Business Rules
 ↓
Use Cases
 ↓
DTOs
 ↓
ALGO
 ↓
Screen Contract
```

Phải chỉ ra gap nếu có.

---

# 27. §6.3 I18N / BUSINESS TERMINOLOGY

STEP-2 không thiết kế label UI hoàn chỉnh.

Chỉ xác định:

```text
Business Term
Canonical Meaning
Domain Source
Possible I18N Key
```

STEP-3 sẽ quyết định label/UI placement.

Không hardcode UI text vào domain model.

---

# 28. DATA LINEAGE

Mỗi calculated/output concept quan trọng phải có:

```text
Source
→ Raw Data
→ Transformation
→ Domain Concept
→ Calculation
→ DTO
→ Screen Contract
```

Ví dụ:

```text
Transaction
→ Position
→ Holding
→ Market Value
→ Allocation
→ Portfolio Result DTO
→ PFL screen
```

---

# 29. DOMAIN GAP POLICY

Nếu thiếu thông tin:

```text
DOMAIN_GAP
```

Nếu source chưa xác minh:

```text
NEEDS_SOURCE
```

Nếu hai source conflict:

```text
CONFLICT
```

Nếu chỉ suy ra được nhưng chưa đủ evidence:

```text
DERIVED
```

Không được biến:

```text
NEEDS_SOURCE
DERIVED
CONFLICT
DOMAIN_GAP
```

thành VERIFIED bằng cách suy đoán.

---

# 30. EXISTING ARTIFACT RECONCILIATION

Nếu `domain/design.md` đã tồn tại:

1. đọc toàn bộ file
2. giữ lại phần đúng
3. đối chiếu STEP-1
4. đối chiếu DDD framework
5. sửa phần sai
6. bổ sung phần thiếu
7. loại duplicate
8. ghi một canonical version duy nhất

### STRICT

Không được:

```text
append version 2
append version 3
copy section cũ rồi viết section mới
```

Không được tạo:

```text
## 6. Business Rules
## 6. Business Rules — Updated
## 6.1 Business Rules New
```

Mỗi section chỉ có **một canonical version**.

---

# 31. EXISTING SPEC RECONCILIATION

Nếu SPEC tồn tại:

```text
READ → COMPARE → REPORT CONFLICT → DOMAIN WINS
```

Không rewrite SPEC trong STEP-2.

Nếu phát hiện:

```text
SPEC có KPI nhưng Domain không có
SPEC có field nhưng DTO không có
SPEC có action nhưng Use Case không có
SPEC có formula nhưng ALGO không có
```

ghi:

```text
STEP-3 INPUT GAP
```

và không tự tạo domain chỉ để làm SPEC hợp lệ.

---

# 32. ANTI-FABRICATION — STRICT

## MUST

```text
MUST read STEP-1 evidence
MUST read DDD framework
MUST read ACC-001 canonical
MUST trace financial calculations
MUST trace business rules
MUST trace entities
MUST trace DTOs
MUST create Use Cases for real business operations
MUST create ALGO only for real algorithms
MUST create Screen Contract
MUST document gaps
```

## MUST NOT

```text
DO NOT invent Entity
DO NOT invent Business Rule
DO NOT invent Formula
DO NOT invent KPI
DO NOT invent Calculation
DO NOT invent Use Case
DO NOT invent DTO field
DO NOT invent Domain Event
DO NOT invent Aggregate
DO NOT invent screen
DO NOT use UI as business source
DO NOT use mock as domain authority
DO NOT force >=30 traceability items
DO NOT create ALGO without algorithm
DO NOT create fake CRUD ALGO
DO NOT hide missing source
DO NOT convert DOMAIN_GAP into assumption
```

---

# 33. DOMAIN DESIGN QUALITY GATE

Mỗi screen chỉ được:

```text
uk-domain = DONE
```

khi PASS tất cả:

### A. Source

* [ ] STEP-1 evidence đã được đọc
* [ ] DDD framework đã được đọc
* [ ] ACC-001 canonical đã được đọc
* [ ] source/evidence có trace

### B. Domain

* [ ] Business Purpose
* [ ] Bounded Context
* [ ] Subdomain
* [ ] Domain Concepts
* [ ] Entity/VO/Enum
* [ ] Aggregate
* [ ] Invariants
* [ ] State
* [ ] Events

### C. Business Logic

* [ ] Business Rules
* [ ] Commands
* [ ] Queries
* [ ] Domain Services
* [ ] Use Cases
* [ ] ALGO nếu thực sự cần

### D. Data Contract

* [ ] Request DTO
* [ ] Result DTO
* [ ] DTO field trace
* [ ] Data lineage

### E. Screen Contract

* [ ] Screen Item Traceability
* [ ] Domain Meaning
* [ ] DTO mapping
* [ ] ALGO mapping nếu calculated
* [ ] Use Case mapping nếu interactive
* [ ] State mapping

### F. Integrity

* [ ] Không fabrication
* [ ] Không unresolved hidden gap
* [ ] Không duplicate section
* [ ] Không duplicate artifact
* [ ] Không fake ALGO
* [ ] Không fake entity
* [ ] Không UI-driven domain

---

# 34. STEP-3 HANDOVER CONTRACT

Đây là output bắt buộc để STEP-3 có thể chạy độc lập.

STEP-2 phải bàn giao:

```text
1. Domain Context
2. Domain Concepts
3. Entities / VOs / Enums
4. Aggregate Roots
5. States
6. Business Rules
7. Domain Events
8. Commands
9. Queries
10. Use Cases
11. Request DTOs
12. Result DTOs
13. ALGO Index
14. ALGO files
15. Screen Item Traceability
16. Data Lineage
17. Source / Evidence
18. Domain Gaps
19. Conflicts
```

STEP-3 sẽ dùng:

```text
Domain
   ↓
Use Case
   ↓
DTO
   ↓
ALGO
   ↓
Screen Item Contract
   ↓
SDL
   ↓
SPEC.md
```

STEP-3 **không được quay ngược lại tự tạo Domain**.

---

# 35. STEP-3 CONSUMPTION RULE

STEP-3 có quyền consume:

```text
Domain Concept
Entity
VO
Aggregate
Rule
State
Event
Use Case
Query
DTO
ALGO
Screen Item Contract
```

STEP-3 không có quyền tự tạo:

```text
new Entity
new Business Rule
new Formula
new KPI meaning
new Domain Service
new ALGO
new Use Case
```

Nếu thiếu:

```text
BLOCKED / DOMAIN_GAP
```

---

# 36. PIPELINE THỰC THI

Cho từng screen trong MATRIX:

```text
1. Read MATRIX
2. Read STEP-1 evidence (đọc, KHÔNG research lại) — §4b
3. Read DDD framework
4. Read ACC-001 canonical
5. Read existing domain artifacts
6. Read existing SPEC only for reconciliation
7. [SKIP] Identify Business Purpose — STEP-1 L1 đã làm
8. Identify Domain Concepts (chỉ classify, KHÔNG invent)
9. Classify BC/Subdomain (dựa trên STEP-1 Candidate Domain)
10. Select Pattern
11. Select Architecture
12. Design Entity/VO/Enum
13. Design Aggregate
14. Define State
15. Define Rules/Invariants
16. Define Events/Commands/Queries
17. Define Domain Services
18. Define ALGO (dựa trên STEP-1 semantic_formula_catalog)
19. Define Use Cases
20. Define DTOs
21. Build Screen Item Contract
22. Build Data Lineage
23. Record gaps/conflicts
24. Validate quality gate
25. Write canonical domain/design.md
26. Write UC files
27. Write BR files
28. Write ALGO files
29. Update MATRIX uk-domain = DONE only if PASS
```

---

# 37. MULTI-AGENT EXECUTION RULE

Nếu chạy nhiều agent:

```text
Agent A → domain research / reconciliation
Agent B → entity/aggregate
Agent C → use case / rules
Agent D → ALGO / DTO
```

nhưng chỉ được có:

```text
ONE canonical domain/design.md
ONE canonical Screen Item Traceability
ONE canonical ALGO Index
```

Không để agent tự append vào cùng một file mà không reconcile.

Sau khi agents hoàn thành:

```text
FINAL RECONCILIATION
→ duplicate check
→ traceability check
→ source check
→ domain gap check
→ canonical rewrite
```

---

# 38. STOP CONDITION

Chỉ STOP khi:

```text
ALL MATRIX screens requiring STEP-2
        ↓
Domain Design PASS
        ↓
Use Cases PASS
        ↓
DTO Contract PASS
        ↓
ALGO PASS where required
        ↓
Screen Item Contract PASS
        ↓
Source/Evidence PASS
        ↓
No hidden DOMAIN_GAP
```

Sau đó:

```text
MATRIX.md
uk-domain = DONE
```

---

# 39. FINAL LAW

```text
STEP-1 = Evidence SoT
STEP-2 = Domain SoT
STEP-3 = Screen/UI SoT
SDL    = UI Design Language SoT
SPEC   = Screen Contract
MATRIX = Scope SoT
```

### Không được đảo chiều:

```text
UI → Domain        ❌
Mock → Domain      ❌
SPEC → Entity      ❌
Screen quota → UI  ❌
```

### Luồng đúng:

```text
Evidence
   ↓
Business Meaning
   ↓
Domain
   ↓
Use Case
   ↓
DTO
   ↓
ALGO
   ↓
Screen Item Contract
   ↓
SDL
   ↓
SPEC
```

> **Mục tiêu của STEP-2 không phải tạo thật nhiều Entity, Service, ALGO hay 30+ Screen Items.**
>
> **Mục tiêu là tạo một Domain Contract đủ chính xác để STEP-3 có thể thiết kế toàn bộ màn hình mà không phải tự suy đoán nghiệp vụ.**
