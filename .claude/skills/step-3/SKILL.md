---

name: step-3
description: >-
Domain-Driven Screen Design — tạo SPEC.md hoàn chỉnh cho các screen trong
MATRIX.md. Đọc Domain/Use Case/DTO/ALGO/SDL một lần, thiết kế trực tiếp,
ghi SPEC một lần và chỉ validation một lần ở cuối. Không audit lặp,
không tạo report trung gian, không invent UI/domain.
version: 4.0
------------

# /step-3 — DOMAIN-DRIVEN SCREEN DESIGN

> **DOMAIN → USE CASE → DTO → SCREEN → INTERACTION → STATE → SPEC**

STEP-3 là **execution skill**, không phải audit skill.

Mục tiêu duy nhất:

```text
MATRIX.md
   ↓
READ INPUT
   ↓
DESIGN SCREEN
   ↓
WRITE SPEC.md
   ↓
FINAL VALIDATION
   ↓
DONE / BLOCKED
```

Không được biến STEP-3 thành vòng lặp:

```text
check
→ reread
→ audit
→ check
→ rewrite
→ audit
→ check
```

---

# 1. PRIMARY OBJECTIVE

Tạo hoặc cập nhật:

```text
SPEC.md
```

cho từng screen thuộc scope của `MATRIX.md`.

Mỗi SPEC phải có đúng 14 sections:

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
§10 Domain Traceability
§11 Canonical Checklist
§12 Damodaran BC Mapping
§13 I18N Keys
§14 Links
```

**Không tạo thêm các section tương đương để thay thế hoặc bổ sung.**

---

# 2. EXECUTION LAW

## STEP-3 phải ưu tiên WRITE, không ưu tiên CHECK.

Sau khi đã đọc đủ source cần thiết:

```text
DESIGN
→ WRITE
→ FINAL CHECK
```

Không:

```text
DESIGN
→ AUDIT
→ AUDIT
→ RECHECK
→ WRITE
```

Không được kiểm tra cùng một điều nhiều lần.

---

# 3. SCREEN SCOPE

`MATRIX.md` là nguồn duy nhất xác định screen.

Làm đúng:

```text
READ MATRIX.md ONCE
↓
collect required screen IDs
↓
process each screen
```

Không:

```text
scan MATRIX
→ process
→ scan MATRIX again
→ process again
```

Rules:

* Không invent Screen ID.
* Không đổi Screen ID.
* Không tạo screen phụ.
* Không bỏ qua screen hợp lệ.
* Không xử lý screen ngoài MATRIX.

---

# 4. PROCESSING STRATEGY

Xử lý **từng screen độc lập**.

Với mỗi screen:

```text
1. READ INPUTS
2. BUILD SCREEN MODEL
3. WRITE SPEC.md
4. FINAL VALIDATION
5. SET DONE/BLOCKED
6. MOVE TO NEXT SCREEN
```

Sau khi screen đã PASS:

```text
DO NOT RE-AUDIT THAT SCREEN
```

Không quay lại screen đã DONE trừ khi có lỗi thực sự được phát hiện ở final validation.

---

# 5. REQUIRED INPUTS

Chỉ đọc các artifact thực sự cần thiết cho screen.

Ưu tiên:

```text
1. MATRIX.md
2. SCREEN_DESIGN_LANGUAGE.md
3. domain/design.md
4. domain/design.md §6.1
5. domain/design.md §10
6. relevant Use Case
7. relevant DTO/View Model
8. relevant ALGO
9. existing SPEC.md nếu tồn tại
```

Không đọc toàn bộ repository nếu không cần.

Không đọc archive.

Không đọc lịch sử không liên quan.

Không đọc toàn bộ domain project nếu screen chỉ cần một bounded context.

---

# 6. SOURCE PRIORITY

Khi conflict:

```text
1. Domain
2. Use Case / Application Service
3. DTO / View Model
4. ALGO
5. SCREEN_DESIGN_LANGUAGE.md
6. Existing SPEC
7. Existing mock
```

Mock không override domain.

Existing SPEC không override current domain.

---

# 7. INPUT READ RULE

Mỗi artifact chỉ cần đọc **đủ để thiết kế screen**.

Không reread cùng file chỉ để xác nhận thông tin đã biết.

Ví dụ:

```text
domain/design.md
→ đọc relevant sections

ALGO
→ đọc relevant algorithm

DTO
→ đọc relevant contract

SDL
→ đọc pattern/rules cần thiết
```

Không:

```text
đọc domain
→ thiết kế
→ đọc domain lại
→ kiểm tra
→ đọc domain lần nữa
```

---

# 8. DOMAIN READINESS

Trước khi thiết kế, kiểm tra nhanh:

```text
Domain
Use Case
DTO
ALGO nếu cần
Screen Item Traceability
SDL
```

Nếu thiếu artifact bắt buộc:

```text
BLOCKED
```

Ghi ngắn:

```markdown
### DOMAIN GAP

- Missing: <artifact>
- Required for: <screen item/use case>
- Status: BLOCKED
```

Sau đó:

```text
MOVE TO NEXT SCREEN
```

Không cố tạo domain artifact.

Không tiếp tục audit screen bị BLOCKED.

---

# 9. BUILD SCREEN MODEL ONCE

Sau khi đọc source, xây một screen model duy nhất:

```text
SCREEN
├── Purpose
├── Actor
├── Primary Task
├── Entry
├── Use Cases
├── DTO
├── ALGO
├── Screen Items
├── Zones
├── Tabs
├── Actions
├── States
└── I18N
```

Tất cả §1–§14 phải lấy từ model này.

Không thiết kế từng section độc lập.

Không để §4 tự invent item rồi §10 mới tìm trace.

---

# 10. DOMAIN → SCREEN RULE

Mỗi UI item phải có:

```text
Domain Concept
↓
Meaning
↓
DTO / ALGO
↓
UI representation
```

Interactive item:

```text
UI Event
↓
Use Case
↓
Domain/Application Effect
↓
State
```

Nếu không có source:

```text
DO NOT ADD
```

---

# 11. SCREEN ITEM RULE

Screen Item Traceability trong:

```text
domain/design.md §6.1
```

là nguồn chính.

Nếu item đã có:

```text
reuse it
```

Nếu item chưa có:

```text
DO NOT INVENT
```

Trường hợp domain có concept/use case/DTO nhưng chưa có screen item mapping:

```text
BLOCKED / DOMAIN_GAP
```

Không tự bổ sung vào domain trong STEP-3.

---

# 12. NO QUOTA

Không có quota bắt buộc.

Không cố đạt:

```text
30 items
```

30 chỉ là tham khảo coverage.

Nếu screen chỉ có 17 semantic items:

```text
Actual Count: 17
Coverage: COMPLETE
```

Nếu có 42:

```text
ghi đủ 42
```

Không:

```text
17
→ invent 13
→ đạt 30
```

---

# 13. SDL

Đọc:

```text
SCREEN_DESIGN_LANGUAGE.md
```

và chọn **một pattern phù hợp**.

Xác định:

```text
Pattern
Primary Task
Z-CMD
Z-SUB
Z-WORK
Z-AUX
```

Không chọn pattern chỉ vì giống mock.

SDL quyết định UI grammar.

Domain quyết định meaning.

---

# 14. DETAIL-FIRST

SPEC không được dừng ở page-level.

Nếu screen có detail:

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

Chỉ mô tả những gì domain/use case thực sự yêu cầu.

Không tạo detail để làm SPEC dài hơn.

---

# 15. §1 — MỤC ĐÍCH

Ghi:

```text
Business purpose
Actor
Business task
Decision/outcome
Domain capability
```

Không mô tả UI trước.

Sai:

```text
Hiển thị bảng danh mục.
```

Đúng:

```text
Cho phép người dùng quản lý các Security thuộc portfolio
và thực hiện các nghiệp vụ được domain cho phép.
```

---

# 16. §2 — USER STORY

Dùng:

```text
As a [actor]
I want to [business action]
So that [business outcome]
```

Phải lấy từ Use Case.

Không viết từ visual UI.

---

# 17. §3 — ENTRY / DEEP-LINK

Chỉ ghi context có source:

```text
Entry point
Preconditions
Required context
Route parameters
Authorization
Default context
```

Ví dụ:

```text
Portfolio ID
Security ID
Account ID
Analysis ID
```

Chỉ tồn tại nếu domain/application yêu cầu.

---

# 18. §4 — LAYOUT + DETAIL

Bắt buộc có:

```text
Pattern
Primary Task

Z-CMD
Z-SUB
Z-WORK
Z-AUX
```

Sau đó mô tả hierarchy thực tế:

```text
Page
→ Zone
→ Section
→ Item
→ Detail
```

Mỗi item có reference về domain item hoặc traceability.

Không tạo wireframe implementation detail.

Không dùng:

```text
Vue class
React class
Tailwind
CSS class
API URL
SQL
Database table
```

---

# 19. TAB

Chỉ tạo Tab khi có logical content khác nhau.

Mỗi tab:

```text
Tab
Purpose
Domain Source
Content
State
```

Nếu không cần:

```text
TAB MODEL = N/A
Reason = Single logical content
```

Không tạo tab cho đẹp.

---

# 20. MODAL / DIALOG / DRAWER

Chỉ tạo nếu interaction thực tế cần overlay.

Mô tả:

```text
Trigger
Purpose
Content
Fields
Validation
Primary Action
Cancel
Success
Error
Next State
```

Nếu không cần:

```text
Inline / Navigation / Direct Action
```

Không tạo modal để đạt coverage.

---

# 21. SELECT / PICKER / FILTER

Chỉ tạo khi domain/use case cần.

Mỗi control:

```text
Purpose
Domain Concept
Source
Default
Selection Rule
Empty
Validation
```

Không hardcode domain reference values nếu source chưa định nghĩa.

---

# 22. §5 — FIELDS & CONTROLS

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

Không thêm field chỉ vì DTO có field.

DTO field không đồng nghĩa UI field.

---

# 23. §6 — ACTIONS

Mỗi action:

```text
Action ID
Label
Semantic Type
Trigger
Use Case
Input
Validation
Domain Effect
Success
Failure
Next State
```

Semantic types:

```text
PRI
SEC
DES
NEW
NAV
RUN
```

Action không có Use Case:

```text
BLOCKED / DOMAIN_GAP
```

---

# 24. §7 — API / DTO

DTO phải lấy từ STEP-2.

Nếu cần View Model:

```typescript
interface ScreenViewModel {
  ...
}
```

Nếu có query:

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

Không invent endpoint.

Không invent DTO field.

Không invent API URL.

Nếu contract chưa tồn tại:

```text
DOMAIN_GAP
```

---

# 25. §8 — DATA STATES

Mỗi data zone chỉ cần xác định state thực tế:

```text
LOADING
EMPTY
LOADED
ERROR
```

Nếu domain/application có:

```text
WARNING
BREACH
LOCKED
DISABLED
```

thì ghi thêm.

Không tạo state chỉ để đủ checklist.

---

# 26. §9 — STATE MACHINE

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
LOADING → ERROR
```

No data:

```text
LOADED → EMPTY
```

Business state chỉ thêm nếu source yêu cầu.

Phân biệt:

```text
UI State
Application State
Domain State
```

---

# 27. INTERACTION TRACE

Mọi interaction quan trọng:

```text
Event
↓
Use Case
↓
Domain/Application Operation
↓
Result
↓
Next State
```

Ví dụ:

```text
Click Run
→ UC-001
→ CalculatePerformance
→ PerformanceResult
→ LOADED
```

Không có Use Case:

```text
BLOCKED
```

---

# 28. §10 — DOMAIN TRACEABILITY

Đây là bảng traceability chính.

Format:

```markdown
| ID | Screen Item | Type | Domain Concept | Domain Meaning | DTO | ALGO | Use Case | Event | State |
|---|---|---|---|---|---|---|---|---|---|
```

Mỗi row phải trả lời:

```text
Item này đại diện cho điều gì?
Dữ liệu từ đâu?
Nếu calculated thì tính bằng gì?
Action xử lý bằng gì?
State thay đổi thế nào?
```

Không dùng meaning chung chung:

```text
Hiển thị dữ liệu
KPI
Cho user xem
```

---

# 29. §10 COVERAGE

Trace tất cả item thực sự tồn tại:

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
Field
Modal
Dialog
Tooltip
Pagination
Summary
State
Validation
Navigation
```

Chỉ ghi item tồn tại.

Không tạo item giả.

---

# 30. §11 — CANONICAL CHECKLIST

Checklist ngắn:

```markdown
| Check | Status | Evidence |
|---|---|---|
| Domain traceability | PASS | §10 |
| DTO mapping | PASS | §7 |
| ALGO mapping | PASS / N/A | §10 |
| Use Case mapping | PASS | §6 / §10 |
| State machine | PASS | §9 |
| Detail UI | PASS | §4 |
| SDL | PASS | §4 |
| I18N | PASS | §13 |
| No fabricated item | PASS | §10 |
```

Chỉ dùng:

```text
PASS
FAIL
N/A
BLOCKED
```

N/A phải có lý do.

---

# 31. §12 — DAMODARAN

Nếu có source:

```text
BC Code
BC Name
Related Concept
Source
Confidence
```

Nếu không có:

```text
N/A
```

Không tự map chỉ vì tên giống nhau.

---

# 32. §13 — I18N

Mọi user-facing text phải có key:

```text
{SCREEN_ID}_{N}
```

Ví dụ:

```text
PFL001_1
PFL001_2
PFL001_3
```

Bao gồm:

```text
Title
Label
Button
Tooltip
Tab
Column
Filter
Empty
Error
Validation
Modal
```

Không dùng random key.

---

# 33. §14 — LINKS

Chỉ link artifact tồn tại:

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

# 34. TABLE

Mỗi column thực tế:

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
I18N
```

Không đưa toàn bộ database fields lên UI.

---

# 35. CHART

Chỉ tạo chart nếu business question tồn tại.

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
Empty
Tooltip
```

Nếu không trả lời được:

```text
DO NOT CREATE CHART
```

---

# 36. KPI

Chỉ tạo KPI khi có domain meaning.

Mỗi KPI:

```text
KPI ID
Metric
Business Meaning
ALGO
DTO
Unit
Period
Comparison
Threshold
Tooltip
```

KPI calculated bắt buộc trace ALGO.

---

# 37. FILTER

Mỗi filter:

```text
Filter ID
Business Concept
Input Type
Options
Default
DTO Query Field
Effect
Reset
I18N
```

Không tạo filter chỉ vì table nhiều rows.

---

# 38. FORM

Phân biệt:

```text
Create
Update
View
Delete Confirmation
```

Field phải trace:

```text
Domain Concept
Entity / VO attribute
DTO
Validation
Default
Dependency
```

Save:

```text
UI
→ Application Command
→ Domain
→ Result
→ State
```

---

# 39. TOOLTIP

Tooltip cần cho:

```text
Financial metric
Risk metric
Technical term
Ambiguous abbreviation
Calculation-dependent value
```

Tooltip giải thích meaning, không lặp label.

---

# 40. DATA DISPLAY

Mọi displayed value phải biết:

```text
Source
Unit
Currency
Precision
Date/Period
Null behavior
Unavailable behavior
```

Không invent formatting rule nếu domain chưa xác định.

---

# 41. MOCK DATA

Nếu cần mock:

```text
Mock data follows domain relationships.
```

Ví dụ:

```text
Transaction
→ Position
→ Holding
→ Market Value
→ Allocation
→ Performance
→ Risk
```

Không dùng random independent numbers.

Mock không phải source of truth.

---

# 42. EXISTING SPEC

Nếu SPEC đã tồn tại:

```text
READ ONCE
↓
KEEP valid content
↓
REPLACE stale/invented content
↓
WRITE ONE canonical SPEC
```

Không append.

Không tạo:

```text
SPEC v2
SPEC final
SPEC final-final
appendix
```

Kết quả cuối cùng chỉ có:

```text
SPEC.md
```

---

# 43. WRITE RULE

SPEC phải được viết **một lần theo cấu trúc canonical**.

Không viết section tạm rồi append section mới.

Không:

```text
§4 Layout
...
§4 Layout revised
...
§4 Layout final
```

Chỉ:

```text
§4 Layout
```

---

# 44. FINAL VALIDATION — ONE PASS ONLY

Sau khi SPEC đã viết xong, chạy **một validation pass**.

Kiểm tra:

```text
[ ] 14 sections
[ ] Domain exists
[ ] Use Case exists
[ ] DTO exists
[ ] ALGO mapped when required
[ ] Every screen item traceable
[ ] Every action traceable
[ ] Every calculated value traceable
[ ] Detail UI complete
[ ] State machine exists
[ ] Interaction trace exists
[ ] SDL pattern exists
[ ] I18N complete
[ ] No invented item
[ ] No unresolved blocking gap
```

Nếu PASS:

```text
DONE
```

Nếu FAIL:

```text
BLOCKED
```

**Không chạy audit vòng 2.**

Nếu phát hiện lỗi có thể sửa ngay trong SPEC mà không cần thêm source:

```text
FIX ONCE
→ re-check affected condition only
```

Không re-audit toàn bộ screen.

---

# 45. STATUS

Chỉ có:

```text
DONE
BLOCKED
```

### DONE

Khi final validation PASS.

### BLOCKED

Khi thiếu:

```text
Domain
Use Case
DTO
Required ALGO
Required Source
Domain Meaning
```

hoặc có conflict không giải quyết được.

---

# 46. MATRIX UPDATE

Chỉ cập nhật:

```text
uk-design = DONE
```

sau final validation PASS.

Nếu blocked:

```text
uk-design = BLOCKED
```

Không đổi status trước khi SPEC hoàn tất.

---

# 47. PARALLEL EXECUTION

Có thể parallel theo screen.

Mỗi agent phải dùng chung:

```text
DOMAIN SSOT
SDL
SPEC schema
I18N convention
traceability rules
```

Không để agent tự định nghĩa lại:

```text
Portfolio
Security
Position
Performance
Risk
Account
```

Cross-screen semantic meaning phải giống nhau.

---

# 48. SESSION EFFICIENCY RULE

Để tránh hết session mà không có kết quả:

## Không được

```text
Audit toàn project
Audit từng folder
Audit từng rule
Reread MATRIX nhiều lần
Reread SDL nhiều lần
Reread domain nhiều lần
Tạo report audit
Tạo planning document
Tạo checklist riêng
Tạo validation report riêng
```

## Phải

```text
READ
→ MODEL
→ WRITE
→ FINAL CHECK
→ NEXT
```

---

# 49. NO PROGRESS WITHOUT ARTIFACT

Mỗi screen được xử lý phải tạo ra một trong hai kết quả:

```text
SPEC.md
```

hoặc:

```text
BLOCKED
```

Không chấp nhận trạng thái:

```text
Analyzing...
Checking...
Reviewing...
Planning...
Need more audit...
```

mà không tạo artifact.

---

# 50. NO UNNECESSARY EXPLANATION

Không tạo prose dài về việc agent đã làm gì.

Không tạo:

```text
Audit summary
Research summary
Planning summary
Validation report
Token report
Progress report
```

Nếu cần ghi lý do blocked, ghi trực tiếp trong SPEC hoặc status artifact.

---

# 51. SCREEN EXECUTION LOOP

Đây là loop duy nhất được phép:

```text
FOR EACH SCREEN IN MATRIX:

    READ REQUIRED INPUTS ONCE

    IF REQUIRED INPUT MISSING:
        WRITE BLOCKED
        CONTINUE

    BUILD SCREEN MODEL

    WRITE SPEC.md

    RUN FINAL VALIDATION ONCE

    IF PASS:
        MATRIX = DONE
    ELSE:
        MATRIX = BLOCKED

CONTINUE
```

Không có nested audit loop.

Không có recursive validation.

---

# 52. FINAL STOP CONDITION

STEP-3 hoàn thành khi:

```text
ALL MATRIX SCREENS PROCESSED
```

và mỗi screen có:

```text
DONE
```

hoặc:

```text
BLOCKED
```

Không cần chạy thêm audit sau đó.

---

# 53. FINAL QUALITY LAW

> **WRITE FIRST. VALIDATE ONCE. MOVE ON.**

> Domain là Source of Truth.

> SDL là UI grammar.

> SPEC là contract giữa Domain và UI.

> Không invent domain.

> Không invent UI item.

> Không invent KPI.

> Không invent chart.

> Không invent action.

> Không invent DTO.

> Không invent API.

> Không tạo item để đạt quota.

> Không audit lặp.

> Không reread vô hạn.

> Không tạo report trung gian.

> **Mỗi screen phải tạo ra artifact hoặc BLOCKED status.**

---

# 54. FINAL OUTPUT

Kết quả STEP-3 chỉ gồm:

```text
MATRIX.md
    ↓
SCREEN-001/SPEC.md
SCREEN-002/SPEC.md
SCREEN-003/SPEC.md
...
    ↓
DONE / BLOCKED
```

Mỗi `SPEC.md` có:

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
§10 Domain Traceability
§11 Canonical Checklist
§12 Damodaran BC Mapping
§13 I18N Keys
§14 Links
```

## FINAL COMMAND

```text
READ MATRIX
→ PROCESS EACH SCREEN
→ READ REQUIRED DOMAIN INPUTS ONCE
→ WRITE SPEC
→ VALIDATE ONCE
→ SET DONE/BLOCKED
→ MOVE TO NEXT SCREEN
→ STOP
```

**Không làm audit vòng lặp. Không tạo tài liệu trung gian. Không quay lại screen đã hoàn thành.**
