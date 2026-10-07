---

name: step-3
description: >-
Domain-Driven Screen Design — thiết kế SPEC.md đầy đủ 14 sections cho toàn bộ
screens được xác định trong MATRIX.md. Screen phải được suy ra từ Domain,
Use Case, DTO, ALGO, State và Screen Item Traceability. UI không được invent
ngoài domain meaning. DETAIL UI phải đi đến Tab/Modal/Dialog/Select/Chip/
Button/State/Validation và interaction trace đầy đủ.
version: 3.0
------------

# /step-3 — DOMAIN-DRIVEN SCREEN DESIGN

> **DOMAIN → USE CASE → DTO → SCREEN ITEM → INTERACTION → STATE → SPEC**
>
> Screen không phải nơi định nghĩa nghiệp vụ.
> Screen là projection của Domain/Application behavior thành UI.

---

# 1. OBJECTIVE

Tạo/cập nhật `SPEC.md` cho **toàn bộ screen được xác định bởi `MATRIX.md`**.

Mỗi SPEC phải:

```text
Domain
  ↓
Use Case
  ↓
Application Service
  ↓
DTO / View Model
  ↓
Screen Item
  ↓
Interaction
  ↓
State
  ↓
Wireframe
  ↓
Detail UI
  ↓
Traceability
```

Không được thiết kế UI trước rồi tìm domain để hợp thức hóa.

---

# 2. SCREEN SCOPE

`MATRIX.md` là **nguồn duy nhất xác định screen scope**.

## STRICT

* Đọc `MATRIX.md` trước.
* Chỉ xử lý screen có trong `MATRIX.md`.
* Không invent screen.
* Không đổi Screen ID.
* Không tự thêm screen phụ.
* Không bỏ qua screen vì screen đơn giản.
* `uk-design = DONE` chỉ được ghi sau khi SPEC đạt toàn bộ validation.

Pipeline:

```text
MATRIX.md
    ↓
Screen Inventory
    ↓
Domain Readiness Check
    ↓
STEP-3
    ↓
SPEC.md
    ↓
Validation
    ↓
uk-design = DONE
```

---

# 3. PREREQUISITES

Mỗi screen phải có:

```text
[ ] step-2 DOMAIN DONE
[ ] domain/design.md
[ ] Domain Concept / Entity definitions
[ ] Use Cases
[ ] DTO / View Model
[ ] domain/service/ALGO-*.md nếu screen có calculation/analytics
[ ] Screen Item Traceability trong domain/design.md §6.1
[ ] Service Algorithm Index trong domain/design.md §10
[ ] SCREEN_DESIGN_LANGUAGE.md
```

Nếu prerequisite thiếu:

```text
STATUS = BLOCKED
```

Không được tự tạo domain artifact để tiếp tục.

---

# 4. SOURCE PRIORITY

Khi có conflict, sử dụng thứ tự:

```text
1. Domain artifacts — nghiệp vụ
2. Use Case / Application Service — hành vi
3. DTO / View Model — data contract
4. ALGO — calculation / analytical output
5. SCREEN_DESIGN_LANGUAGE.md — UI grammar
6. Existing SPEC.md — historical context
7. Existing mock — visual reference
```

Mock/UI cũ **không được override domain truth**.

---

# 5. DOMAIN → SCREEN CONTRACT

Trước khi viết SPEC, phải tạo mental mapping:

```text
DOMAIN CONCEPT
      ↓
USE CASE
      ↓
INPUT / OUTPUT
      ↓
DTO
      ↓
SCREEN ZONE
      ↓
SCREEN ITEM
      ↓
INTERACTION
      ↓
STATE
```

Mỗi Screen Item phải trả lời được:

```text
1. Nó đại diện cho domain concept nào?
2. Nó hiển thị dữ liệu nào?
3. Dữ liệu đến từ DTO field nào?
4. Nếu calculated thì ALGO nào?
5. User action nào tác động?
6. Use Case nào xử lý?
7. State nào thay đổi?
8. Next state là gì?
```

Nếu không trả lời được:

```text
DO NOT ADD THE ITEM
```

---

# 6. ANTI-FABRICATION LAW

## MUST

```text
✅ Đọc domain/design.md trước.
✅ Đọc §6.1 Screen Item Traceability.
✅ Đọc §10 ALGO Index.
✅ Đọc ALGO files liên quan.
✅ Đọc Use Case.
✅ Đọc DTO/View Model.
✅ Đọc SCREEN_DESIGN_LANGUAGE.md.
✅ Mọi screen item phải có domain meaning.
✅ Mọi calculated output phải trace về ALGO.
✅ Mọi action phải trace về Use Case.
✅ Mọi data field phải trace về DTO.
✅ Mọi state phải trace về business/application behavior.
```

## MUST NOT

```text
❌ Không invent business concept.
❌ Không invent KPI.
❌ Không invent chart.
❌ Không invent filter.
❌ Không invent table column.
❌ Không invent action.
❌ Không invent modal.
❌ Không invent API.
❌ Không invent DTO field.
❌ Không hardcode business logic vào UI.
❌ Không dùng mock làm source of truth.
❌ Không thêm item chỉ để đạt số lượng.
```

---

# 7. SCREEN ITEM TRACEABILITY IS THE CORE

`domain/design.md §6.1` là nguồn chính để xác định Screen Items.

Mỗi item phải có:

```text
Screen Item
Type
Domain Meaning
Domain Concept
DTO Field
ALGO
Use Case
State
Interaction
```

Canonical table:

```markdown
| Screen Item | Type | Domain Concept | Domain Meaning | DTO Field | ALGO | Use Case | State |
|---|---|---|---|---|---|---|---|
| KPI: ROE | KPI | ROE | Hiệu quả sử dụng vốn CSH | roe | ALGO-001 | UC-001 | LOADED |
```

Nếu domain artifact chưa có item:

```text
STATUS = DOMAIN_GAP
```

Không tự invent.

---

# 8. §1 — MỤC ĐÍCH

Phải mô tả:

* Business purpose.
* User/business actor.
* Decision hoặc task được hỗ trợ.
* Domain capability liên quan.

Không mô tả:

```text
"Hiển thị bảng..."
```

mà phải mô tả:

```text
"Cho phép người dùng theo dõi..."
```

---

# 9. §2 — USER STORY

Format:

```text
As a [actor]
I want to [business action]
So that [business outcome]
```

User story phải phản ánh Use Case.

Không viết user story chỉ dựa trên UI.

---

# 10. §3 — ĐIỀU KIỆN VÀO / DEEP-LINK

Phải xác định:

```text
Entry point
Preconditions
Required context
Route/deep-link parameters
Authorization nếu domain có rule
Default context
```

Nếu screen phụ thuộc:

```text
Portfolio ID
Security ID
Account ID
Analysis ID
```

phải trace về domain/use case.

---

# 11. §4 — LAYOUT / WIREFRAME

## 11.1 Wireframe bắt buộc

Wireframe phải thể hiện:

```text
Page
 ├── Z-CMD
 ├── Z-SUB
 ├── Z-WORK
 └── Z-AUX
```

Sau đó:

```text
KPI
Filter
Table
Chart
Form
Tabs
Detail
Actions
States
```

Mỗi element phải có:

```text
[Domain Item ID]
```

hoặc traceable reference.

---

# 12. DETAIL-FIRST REQUIREMENT

Không được dừng ở page-level wireframe.

Phải đi đến:

```text
PAGE
 ↓
ZONE
 ↓
TAB
 ↓
SECTION
 ↓
TABLE / FORM / CHART
 ↓
ROW / FIELD
 ↓
ACTION
 ↓
MODAL / DIALOG / DRAWER
 ↓
CONTROL
 ↓
STATE
```

---

# 13. TAB DESIGN

Nếu screen có nhiều logical content:

```text
Tabs
 ├── Tab A
 ├── Tab B
 ├── Tab C
```

Phải ghi:

```text
Default Tab
Tab Label
Business Purpose
Content
Domain Source
State
```

Ví dụ:

```text
Tab: Performance

Purpose:
Phân tích hiệu suất đầu tư.

Content:
- Return
- Benchmark comparison
- Period performance

Domain:
Performance Analytics
```

Không tạo tab chỉ vì UI đẹp.

Nếu screen thực tế chỉ có một logical content:

```text
TAB MODEL = NOT APPLICABLE
Reason = ...
```

Không được invent tab.

---

# 14. MODAL / DIALOG / DRAWER

Mọi action có interaction overlay phải mô tả:

```text
Trigger
 ↓
Modal/Dialog/Drawer
 ↓
Purpose
 ↓
Fields / Content
 ↓
Validation
 ↓
Primary Action
 ↓
Cancel
 ↓
Success
 ↓
Error
 ↓
Next State
```

Button order:

```text
[PRI] → [Cancel]
```

Nếu action không cần modal:

```text
Interaction:
Inline / Navigation / Direct Action

Reason:
...
```

Không được tạo modal chỉ để hoàn thành checklist.

---

# 15. DROPDOWN / SELECT / PICKER

Phải phân biệt:

```text
Closed Catalog
Dynamic Selection
Picker
Searchable Picker
Multi-select
```

Mỗi control phải có:

```text
Purpose
Domain Concept
Options source
Default
Selection rule
Empty state
Validation
```

Không hardcode option nếu option thuộc domain reference data.

---

# 16. CHIP / FILTER

Nếu screen có filter:

```text
Filter Concept
 ↓
Available Values
 ↓
Default
 ↓
Query/Input
 ↓
Result
```

Ví dụ:

```text
Status:
[Tất cả] [Open] [Closed]
```

Không tạo bucket filter nếu domain không định nghĩa bucket.

---

# 17. BUTTON SEMANTICS

Button phải thuộc semantic type:

```text
[PRI] Primary
[DES] Destructive
[SEC] Secondary
[NEW] Create
[NAV] Navigation
[RUN] Execute / Calculate
```

Mỗi button phải có:

```text
Label
Type
Trigger
Use Case
Enable Rule
Disabled Reason
Success State
Error State
```

Order:

```text
PRI → DES
```

---

# 18. SEARCH / RUN

Không mặc định đặt Search/Run vào Z-CMD.

Phải xác định:

```text
Search
→ Z-AUX / Z-WORK

Run Calculation
→ Z-WORK

Navigation
→ Z-CMD / Z-SUB
```

tùy business meaning.

---

# 19. §5 — FIELDS & CONTROLS

Mỗi field:

```text
Field ID
Label
Type
Domain Concept
DTO Field
Input/Output
Required
Format
Default
Validation
Disabled Rule
Visibility Rule
Tooltip
I18N Key
```

Không tạo field không có domain/data meaning.

---

# 20. §6 — ACTIONS

Mỗi action:

```text
Action ID
Label
Semantic Type
Actor
Trigger
Use Case
Input
Validation
Domain Effect
Success
Failure
Next State
```

Canonical:

```text
UI Event
   ↓
Application Use Case
   ↓
Domain
   ↓
Result
   ↓
UI State
```

---

# 21. §7 — API / DATA

DTO phải lấy từ STEP-2.

Phải có TypeScript interface:

```typescript
interface ScreenViewModel {
  ...
}
```

Nếu screen có request:

```typescript
interface ScreenQuery {
  ...
}
```

Nếu có mutation:

```typescript
interface ActionRequest {
  ...
}
```

Mỗi field phải trace:

```text
DTO
 ↓
Domain source
```

Không invent endpoint.

Endpoint chưa có trong domain/application artifacts:

```text
STATUS = DOMAIN_GAP
```

---

# 22. §8 — EMPTY / ERROR / LOADING

Mỗi zone dữ liệu phải xác định:

```text
LOADING
EMPTY
LOADED
ERROR
```

Nếu business condition có:

```text
BREACH
WARNING
LOCKED
DISABLED
```

thì phải mô tả.

Không dùng một Empty/Error chung cho toàn trang nếu các zone có behavior khác nhau.

---

# 23. §9 — STATE MACHINE

Tối thiểu:

```text
INITIAL
   ↓
LOADING
   ↓
LOADED
```

Failure:

```text
LOADING
   ↓
ERROR
```

No data:

```text
LOADED
   ↓
EMPTY
```

Nếu domain/application có business state:

```text
LOADED
   ↓
BREACH / WARNING / LOCKED / ...
```

Phải phân biệt:

```text
UI State
Application State
Domain State
```

Không đồng nhất chúng.

---

# 24. STATE TRANSITION CONTRACT

Mọi interaction quan trọng phải có:

```text
Current State
 ↓
Event
 ↓
Application Action
 ↓
Domain Effect
 ↓
Next State
```

Ví dụ:

```text
LOADED
 ↓
Click "Run"
 ↓
UC-ANL-001
 ↓
PerformanceCalculation
 ↓
LOADING
 ↓
LOADED
```

---

# 25. §10 — DOMAIN TRACEABILITY / §36A

§10 là **source-of-truth traceability table của screen**.

Canonical format:

```markdown
| ID | Screen Item | Type | Domain Concept | Domain Meaning | DTO | ALGO | Use Case | Event | State |
|---|---|---|---|---|---|---|---|---|---|
```

### Required

Mỗi item phải trả lời:

> **"Item này cho biết / làm gì trong nghiệp vụ?"**

Không chấp nhận:

```text
"Hiển thị dữ liệu."
"Cho user xem."
"KPI."
```

Phải là semantic meaning.

---

# 26. §10 ITEM COVERAGE

Phải cover:

```text
KPI
Table
Column
Chart
Axis
Legend
Filter
Search
Select
Picker
Button
Tab
Form Field
Modal
Dialog
Tooltip
Pagination
Summary
State
Validation
Navigation
```

**Nhưng chỉ ghi những item thực sự tồn tại trong screen.**

Không tạo item giả để đạt quota.

---

# 27. ITEM COUNT RULE

Mục tiêu chuẩn:

```text
>= 30 traceable items
```

nhưng:

> **30 là coverage target, không phải fabrication target.**

Nếu screen thực sự có ít hơn 30 semantic items:

```text
Actual Count: XX
Coverage: COMPLETE
Reason: ...
```

Không được bịa thêm item.

Nếu screen có hơn 30:

```text
ALL items must be included.
```

---

# 28. §11 — CANONICAL CHECKLIST / §36B

Checklist phải đánh dấu:

```text
PASS
FAIL
N/A
BLOCKED
```

Không chỉ viết `[x]`.

Format:

```markdown
| Check | Status | Evidence |
|---|---|---|
| Domain traceability | PASS | §10 rows |
| DTO mapping | PASS | §7 |
| ALGO mapping | PASS | ALGO-001 |
| State machine | PASS | §9 |
| SDL pattern | PASS | SDL-B |
```

`N/A` phải có reason.

---

# 29. §12 — DAMODARAN BC MAPPING

Nếu screen có Damodaran mapping:

```text
Screen
 ↓
Business Concept
 ↓
Damodaran BC
```

Phải ghi:

```text
BC Code
BC Name
Related Concept
Source
Confidence
```

Không map chỉ vì label giống nhau.

Nếu không có mapping:

```text
N/A
```

hoặc:

```text
NEEDS_SOURCE
```

---

# 30. §13 — I18N

Không hardcode user-facing text.

Format:

```markdown
| Key | Label | Context |
|---|---|---|
| PFL001_1 | ... | Page title |
| PFL001_2 | ... | Primary action |
```

Quy tắc:

```text
Key = {SCREEN_ID}_{N}
```

Ví dụ:

```text
PFL001_1
PFL001_2
PFL001_3
```

Không:

```text
pfl001-title
portfolio_title
random.key
```

Mọi:

```text
Title
Label
Button
Tooltip
Empty message
Error message
Tab
Column
Filter
Modal title
Validation message
```

đều phải có I18N key.

---

# 31. §14 — LIÊN KẾT

Phải ghi:

```text
Domain Design
Use Cases
DTO
ALGO
Related Screens
Source Research
SDL Pattern
```

Không tạo link tới file không tồn tại.

---

# 32. SDL PATTERN

Mỗi screen phải xác định một pattern:

```text
SDL-A
SDL-B
SDL-C
SDL-D
SDL-E
SDL-F
SDL-G
SDL-H
SDL-I
```

Kèm:

```text
Pattern
Reason
Primary task
Primary zone
```

Không chọn pattern chỉ theo visual similarity.

---

# 33. SDL ZONE CONTRACT

Wireframe phải xác định:

```text
Z-CMD
Z-SUB
Z-WORK
Z-AUX
```

Mỗi zone phải có:

```text
Purpose
Content
Domain Meaning
Primary Interaction
```

---

# 34. SCREEN DESIGN LANGUAGE

Phải đọc toàn bộ:

```text
SCREEN_DESIGN_LANGUAGE.md
```

trước khi thiết kế.

Không override SDL bằng preference cá nhân.

SDL là UI design SoT.

---

# 35. TOOLTIP

Tooltip bắt buộc cho:

```text
KPI khó hiểu
Financial metric
Technical term
Risk metric
Calculation-dependent value
Ambiguous abbreviation
```

Tooltip phải giải thích:

```text
Meaning
```

không chỉ lặp label.

Ví dụ:

```text
ROIC
→ Tỷ suất sinh lời trên vốn đầu tư.
```

---

# 36. VALIDATION

## Field-level

```text
Required
Format
Range
Dependency
Cross-field
Business rule
```

Nếu validation đến từ domain:

```text
Domain Rule → UI Validation
```

Không tự tạo business validation trong UI.

---

# 37. DATA DISPLAY RULE

Mọi displayed value phải xác định:

```text
Source
Unit
Currency
Precision
Date/Period
Null behavior
Unavailable behavior
```

Ví dụ:

```text
Market Value
Source: Position Valuation DTO
Currency: Portfolio base currency
Precision: 2
Null: —
```

---

# 38. TABLE DESIGN

Mỗi column:

```text
Column ID
Label
Domain Meaning
DTO Field
Format
Sort
Filter
Alignment
Empty behavior
Tooltip
```

Không tạo column chỉ vì database có field.

---

# 39. CHART DESIGN

Mỗi chart:

```text
Chart ID
Business Question
Domain Meaning
ALGO
Input
Output
X-axis
Y-axis
Series
Unit
Period
Empty State
Tooltip
```

Phải trả lời:

> **Chart giúp user hiểu điều gì?**

Nếu không trả lời được → không có chart.

---

# 40. KPI DESIGN

Mỗi KPI:

```text
KPI ID
Metric
Business Meaning
Formula / ALGO
DTO
Unit
Period
Comparison
Threshold
Tooltip
```

Không có KPI nếu không có domain meaning.

---

# 41. FILTER DESIGN

Mỗi filter:

```text
Filter ID
Business Concept
Input Type
Options
Default
DTO Query Field
Effect
Reset behavior
```

Không tạo filter chỉ vì table có nhiều rows.

---

# 42. FORM DESIGN

Form phải phân biệt:

```text
Create
Update
View
Delete confirmation
```

Form field:

```text
Domain Concept
VO / Entity attribute
Input
Validation
Default
Dependency
```

Nếu form có Save:

```text
UI
 ↓
Application Command
 ↓
Domain
 ↓
Result
```

---

# 43. MODAL DETAIL STANDARD

Modal phải mô tả:

```text
Z-DLG-BODY
Z-DLG-CMD
```

Body:

```text
Context
Fields
Summary
Warnings
Validation
```

Command:

```text
[PRI]
[Cancel]
```

Nếu destructive:

```text
[DES]
[Cancel]
```

Không đặt destructive action cạnh primary mà không có distinction.

---

# 44. INTERACTION TRACEABILITY

Mỗi interactive item phải trace:

```text
UI Event
 ↓
Application Use Case
 ↓
Domain Operation
 ↓
Result
 ↓
State
```

Canonical:

```markdown
| Event | App Action | Domain Operation | Result | Next State |
|---|---|---|---|---|
| Click Run | UC-001 | CalculatePerformance | PerformanceResult | LOADED |
```

---

# 45. MOCK DATA RULE

Nếu SPEC cần mock/example data:

```text
Mock data MUST obey domain relationships.
```

Ví dụ:

```text
Transaction
 ↓
Position
 ↓
Holding
 ↓
Market Value
 ↓
Allocation
 ↓
Performance
 ↓
Risk
```

Không dùng random independent values.

Mock data không được trở thành domain source of truth.

---

# 46. NO FRAMEWORK LEAKAGE

Wireframe không được chứa:

```text
React class
Vue class
Tailwind class
CSS class
API URL
Database table
SQL
Implementation detail
```

SPEC là semantic UI contract.

---

# 47. EXISTING SPEC HANDLING

Nếu SPEC.md đã tồn tại:

```text
1. Read existing SPEC.
2. Preserve valid domain-backed content.
3. Reconcile against latest domain artifacts.
4. Fix stale / invented content.
5. Do not blindly append.
6. Do not duplicate sections.
7. Produce one canonical SPEC.
```

Không:

```text
SPEC v1
+
SPEC v2
+
new appendix
```

---

# 48. WRITE RULE

Mỗi section chỉ có **một canonical version**.

Không được:

```text
§4 Layout
...
§4 Layout bổ sung
...
§4 Layout final
...
```

Không append cùng nội dung nhiều lần.

---

# 49. RESEARCH GAP HANDLING

Nếu phát hiện:

```text
Missing DTO
Missing ALGO
Missing Use Case
Missing Domain Meaning
Missing Rule
```

ghi:

```text
BLOCKED / DOMAIN_GAP
```

Không sửa bằng cách invent.

Format:

```markdown
### DOMAIN GAP

- Screen:
- Missing Artifact:
- Required Item:
- Why Required:
- Blocking:
- Suggested Step:
```

---

# 50. SCREEN COMPLETENESS MATRIX

Trước khi DONE phải kiểm:

```text
Domain
  ✓

Use Case
  ✓

DTO
  ✓

ALGO
  ✓ / N/A

Wireframe
  ✓

Detail
  ✓

Fields
  ✓

Actions
  ✓

States
  ✓

Traceability
  ✓

I18N
  ✓

Checklist
  ✓
```

---

# 51. PIPELINE

## PHASE 1 — DISCOVER

```text
1. Read MATRIX.md.
2. Select screens requiring STEP-3.
3. Read SCREEN_DESIGN_LANGUAGE.md.
```

## PHASE 2 — DOMAIN INPUT

```text
4. Read domain/design.md.
5. Read §6.1 Screen Item Traceability.
6. Read §10 ALGO Index.
7. Read relevant ALGO files.
8. Read Use Cases.
9. Read DTO/View Models.
```

## PHASE 3 — EXISTING SCREEN

```text
10. Read existing SPEC.md.
11. Identify missing/stale sections.
12. Reconcile against domain.
```

## PHASE 4 — SCREEN MODEL

```text
13. Determine SDL pattern.
14. Determine zones.
15. Determine primary task.
16. Determine screen items.
17. Determine interactions.
18. Determine states.
19. Determine detail structure.
```

## PHASE 5 — SPEC

```text
20. Write §1–§14.
21. Build §4 wireframe.
22. Build §9 State Machine.
23. Build §10 traceability.
24. Build §11 checklist.
25. Build §13 I18N.
```

## PHASE 6 — VALIDATION

```text
26. Domain trace validation.
27. DTO validation.
28. ALGO validation.
29. SDL validation.
30. Detail UI validation.
31. Interaction validation.
32. I18N validation.
33. Duplication validation.
34. Final SPEC validation.
```

## PHASE 7 — MATRIX

Chỉ khi PASS:

```text
MATRIX.md
uk-design = DONE
```

---

# 52. PARALLEL EXECUTION

Có thể parallelize theo screen.

Nhưng mỗi agent phải dùng:

```text
same DOMAIN SSOT
same SDL
same traceability rules
same SPEC schema
same I18N convention
```

Không được để mỗi agent tự định nghĩa:

```text
Portfolio
Position
Performance
Risk
```

khác nhau.

Cross-screen concepts phải giữ cùng semantic meaning.

---

# 53. FINAL QUALITY GATE

Một SPEC chỉ PASS khi:

## DOMAIN

```text
[ ] Domain artifact exists
[ ] Use Case exists
[ ] DTO exists
[ ] ALGO exists nếu required
[ ] No invented domain meaning
```

## STRUCTURE

```text
[ ] §1 exists
[ ] §2 exists
[ ] §3 exists
[ ] §4 exists
[ ] §5 exists
[ ] §6 exists
[ ] §7 exists
[ ] §8 exists
[ ] §9 exists
[ ] §10 exists
[ ] §11 exists
[ ] §12 exists
[ ] §13 exists
[ ] §14 exists
```

## TRACEABILITY

```text
[ ] Every KPI traced
[ ] Every chart traced
[ ] Every table traced
[ ] Every column traced
[ ] Every filter traced
[ ] Every action traced
[ ] Every form field traced
[ ] Every tab traced
[ ] Every modal traced
[ ] Every significant interaction traced
```

## DETAIL

```text
[ ] SDL pattern identified
[ ] Zones identified
[ ] Tab structure resolved
[ ] Modal/Dialog behavior resolved
[ ] Select/Picker semantics resolved
[ ] Chip/filter semantics resolved
[ ] Button semantics resolved
[ ] Validation resolved
[ ] Empty state resolved
[ ] Error state resolved
[ ] Loading state resolved
[ ] Tooltip resolved where required
```

## DATA

```text
[ ] DTO fields traceable
[ ] API contract traceable
[ ] Calculated data traceable to ALGO
[ ] No random mock data
```

## I18N

```text
[ ] All user-facing strings have I18N keys
[ ] Keys follow {SCREEN_ID}_{N}
[ ] No hardcoded business labels
```

---

# 54. §36A PASS CRITERIA

`§10 Domain Traceability` phải:

```text
[ ] Present
[ ] Complete
[ ] Every item has Domain Meaning
[ ] Every item maps to §5 where applicable
[ ] Every KPI maps to ALGO
[ ] Every chart maps to ALGO
[ ] Every table output maps to DTO/ALGO
[ ] Every action maps to Use Case
[ ] Every state maps to State Machine
```

Coverage target:

```text
>= 30 semantic items
```

nhưng:

> **Không được tạo item giả để đạt 30.**

Nếu actual semantic item count < 30:

```text
PASS
```

chỉ khi:

```text
Coverage = COMPLETE
Reason documented
No meaningful item omitted
```

---

# 55. §36B PASS CRITERIA

```text
[ ] 14 sections present
[ ] §4 wireframe present
[ ] SDL pattern identified
[ ] Zones identified
[ ] Detail structure complete
[ ] §9 state machine present
[ ] §10 traceability complete
[ ] §11 checklist complete
[ ] §13 I18N complete
[ ] DTO present
[ ] API contract present
[ ] ALGO mapping complete
[ ] No fabricated item
[ ] No unresolved blocking domain gap
```

---

# 56. FINAL SCREEN STATUS

Chỉ có:

```text
DONE
BLOCKED
```

### DONE

Tất cả mandatory gates PASS.

### BLOCKED

Có:

```text
Missing Domain
Missing Use Case
Missing DTO
Missing ALGO
Missing Source
Unresolved Domain Gap
Unresolved Conflict
```

Không dùng:

```text
PARTIAL → DONE
```

---

# 57. MATRIX UPDATE

Chỉ update:

```text
uk-design = DONE
```

sau khi:

```text
SPEC validation = PASS
```

Nếu blocked:

```text
uk-design = BLOCKED
```

và ghi reason tương ứng trong artifact/status nếu MATRIX có cột phù hợp.

---

# 58. STOP CONDITION

STEP-3 hoàn thành khi:

```text
MATRIX
   ↓
ALL REQUIRED SCREENS
   ↓
SPEC.md
   ↓
14 SECTIONS
   ↓
DOMAIN TRACEABILITY
   ↓
DETAIL UI
   ↓
STATE / INTERACTION
   ↓
SDL VALIDATION
   ↓
I18N VALIDATION
   ↓
FINAL PASS
```

### Không được coi là DONE nếu:

```text
❌ Chỉ có page wireframe
❌ Thiếu detail
❌ Thiếu tab structure khi cần
❌ Thiếu modal/dialog behavior khi có action
❌ Thiếu DTO
❌ KPI không có ALGO
❌ Chart không có ALGO
❌ Action không có Use Case
❌ Item không có Domain Meaning
❌ Có hardcoded UI text
❌ Có invented domain item
❌ Chưa trace interaction
❌ Checklist chưa PASS
```

---

# 59. FINAL OUTPUT

Mỗi screen phải có:

```text
SPEC.md
```

với:

```text
§1  Mục đích
§2  User Story
§3  Entry / Deep-link
§4  Layout + Wireframe + Detail
§5  Fields & Controls
§6  Actions
§7  API / DTO
§8  Empty / Error / Loading
§9  State Machine
§10 Domain Traceability / §36A
§11 Canonical Checklist / §36B
§12 Damodaran BC Mapping
§13 I18N Keys
§14 Links
```

và toàn bộ screen phải có:

```text
Domain
 ↓
Use Case
 ↓
DTO
 ↓
ALGO
 ↓
Screen Item
 ↓
Interaction
 ↓
State
 ↓
SPEC
```

> **FINAL LAW**
>
> **Không thiết kế UI để lấp đầy SPEC.**
>
> **Không tạo domain meaning từ UI.**
>
> **Không tạo item để đạt quota.**
>
> **Mỗi UI element phải có business meaning, data source và interaction/state behavior phù hợp.**
>
> **Domain là SoT. SDL là UI SoT. SPEC là hợp đồng giữa hai bên.**
