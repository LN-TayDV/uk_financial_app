Đúng. Bản hiện tại vẫn quá dài và có nhiều rule tự khiến agent **đọc → kiểm tra → suy nghĩ → kiểm tra lại**, dù đã nói “validate once”. Tôi gom lại thành một prompt thực thi ngắn hơn, ưu tiên **làm ra SPEC**, không làm report/audit trung gian.

Bạn có thể dùng nguyên khối này:

````markdown
---
name: step-3
description: >-
  Domain-Driven Screen Design — tạo/cập nhật SPEC.md cho toàn bộ screen trong
  MATRIX.md. Đọc source cần thiết một lần, thiết kế trực tiếp, ghi SPEC,
  validation một lần và chuyển sang screen tiếp theo. Không audit lặp,
  không tạo report trung gian, không reread vô hạn.
version: 5.0
---

# /step-3 — DOMAIN-DRIVEN SCREEN DESIGN

## MISSION

Thực thi STEP-3 cho toàn bộ screen thuộc `MATRIX.md`.

Pipeline duy nhất:

```text
MATRIX
  ↓
READ REQUIRED SOURCE
  ↓
BUILD SCREEN MODEL
  ↓
WRITE SPEC.md
  ↓
ONE FINAL VALIDATION
  ↓
DONE / BLOCKED
  ↓
NEXT SCREEN
````

**STEP-3 là execution skill, không phải audit skill.**

Mục tiêu là tạo artifact thực tế, không phải tạo báo cáo kiểm tra.

---

# 1. SCOPE

`MATRIX.md` là nguồn duy nhất xác định screen.

Bắt buộc:

* Đọc `MATRIX.md` một lần.
* Lấy danh sách Screen ID cần xử lý.
* Không invent Screen ID.
* Không đổi Screen ID.
* Không tạo screen phụ.
* Không bỏ qua screen trong scope.
* Không scan lại MATRIX sau khi đã lấy inventory.

Nếu screen đã có `uk-design = DONE`, không xử lý lại trừ khi task hiện tại yêu cầu chạy lại.

---

# 2. SOURCE OF TRUTH

Thứ tự ưu tiên:

```text
1. Domain artifacts
2. Use Case / Application Service
3. DTO / View Model
4. ALGO
5. SCREEN_DESIGN_LANGUAGE.md
6. Existing SPEC.md
7. Existing mock
```

Quy tắc:

```text
Domain = business truth
SDL = UI grammar
SPEC = contract giữa Domain và UI
Mock = visual reference בלבד
```

Mock hoặc SPEC cũ không được override domain.

---

# 3. REQUIRED INPUT

Chỉ đọc những source cần thiết cho screen:

```text
MATRIX.md
SCREEN_DESIGN_LANGUAGE.md
domain/design.md
domain/design.md §6.1 Screen Item Traceability
domain/design.md §10 ALGO Index
Relevant Use Cases
Relevant DTO / View Model
Relevant ALGO
Existing SPEC.md nếu có
```

**Không đọc toàn repository nếu không cần.**

**Không đọc archive.**

**Không tạo planning document.**

**Không tạo audit report.**

**Không tạo validation report.**

Mỗi source chỉ đọc đủ một lần để thiết kế screen.

Không reread chỉ để xác nhận thông tin đã biết.

---

# 4. SCREEN EXECUTION

Với từng screen:

```text
1. READ
2. MODEL
3. WRITE
4. VALIDATE
5. STATUS
6. NEXT
```

Không được:

```text
READ
→ AUDIT
→ READ AGAIN
→ AUDIT AGAIN
→ REWRITE
→ AUDIT AGAIN
```

Sau khi screen PASS:

```text
DO NOT RE-AUDIT
DO NOT RE-READ
DO NOT REWRITE
MOVE TO NEXT SCREEN
```

---

# 5. DOMAIN READINESS

Trước khi viết SPEC, chỉ kiểm tra nhanh source bắt buộc:

```text
Domain
Use Case
DTO
ALGO nếu screen cần calculation/analytics
Screen Item Traceability
SDL
```

Nếu thiếu artifact bắt buộc:

```text
BLOCKED
```

Ghi trực tiếp vào SPEC:

```markdown
## DOMAIN GAP

- Missing Artifact: ...
- Required For: ...
- Reason: ...
- Status: BLOCKED
```

Sau đó chuyển ngay sang screen tiếp theo.

**Không tự tạo domain artifact.**

---

# 6. SCREEN MODEL

Sau khi đọc source, tạo một model nội bộ duy nhất:

```text
Screen
├── Purpose
├── Actor
├── Business Task
├── Entry / Context
├── Use Cases
├── DTO
├── ALGO
├── Screen Items
├── Zones
├── Tabs
├── Fields
├── Actions
├── States
├── Detail UI
└── I18N
```

Tất cả §1–§14 phải được viết từ model này.

Không thiết kế section riêng lẻ rồi quay lại sửa section khác.

---

# 7. ANTI-FABRICATION

Mọi UI item phải có:

```text
Domain Meaning
+
Source / DTO / ALGO
+
Use Case nếu interactive
+
State nếu stateful
```

Nếu không trace được:

```text
DO NOT ADD
```

Không invent:

```text
Domain Concept
KPI
Chart
Table
Column
Filter
Button
Action
Modal
Field
DTO field
API
Business Rule
State
```

Không tạo UI item chỉ để làm SPEC dài hoặc đạt số lượng.

---

# 8. SCREEN ITEM TRACEABILITY

Nguồn chính:

```text
domain/design.md §6.1
```

Mỗi item phải trace được:

```text
Screen Item
Type
Domain Concept
Domain Meaning
DTO
ALGO
Use Case
Event / Interaction
State
```

Canonical §10:

```markdown
| ID | Screen Item | Type | Domain Concept | Domain Meaning | DTO | ALGO | Use Case | Event | State |
|---|---|---|---|---|---|---|---|---|---|
```

Nếu domain có concept nhưng chưa có Screen Item mapping:

```text
BLOCKED / DOMAIN_GAP
```

Không tự sửa domain trong STEP-3.

### ITEM COUNT

Không có quota bắt buộc.

`30 items` chỉ là coverage reference.

```text
17 items → PASS nếu coverage đầy đủ
42 items → phải trace đủ 42
```

Không invent item để đạt 30.

---

# 9. SDL

Đọc `SCREEN_DESIGN_LANGUAGE.md` và chọn pattern phù hợp.

Mỗi screen phải xác định:

```text
Pattern
Primary Task
Z-CMD
Z-SUB
Z-WORK
Z-AUX
```

Domain quyết định meaning.

SDL quyết định UI grammar.

Không chọn pattern chỉ vì mock đẹp.

---

# 10. DETAIL UI

SPEC phải đi đến mức detail thực tế:

```text
PAGE
→ ZONE
→ SECTION
→ TAB nếu cần
→ TABLE / FORM / CHART
→ ROW / FIELD
→ ACTION
→ MODAL / DIALOG / DRAWER nếu có
→ CONTROL
→ STATE
```

Chỉ tạo Tab/Modal/Dialog/Select/Picker/Filter/Button khi có business/application meaning.

Không tạo để hoàn thành checklist.

---

# 11. SPEC — 14 SECTIONS

Mỗi screen phải có **đúng 14 sections canonical**:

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

Không tạo:

```text
§4 bổ sung
§10 extended
§13 revised
Appendix thay thế section
SPEC v2
SPEC final-final
```

Mỗi section chỉ có **một canonical version**.

---

# 12. §1–§3

### §1 Mục đích

Phải nêu:

```text
Business Purpose
Actor
Business Task
Decision / Outcome
Domain Capability
```

Không mô tả UI thay cho business purpose.

### §2 User Story

```text
As a [actor]
I want to [business action]
So that [business outcome]
```

Phải phản ánh Use Case.

### §3 Entry / Deep-link

Chỉ ghi context có source:

```text
Entry Point
Preconditions
Required Context
Route Parameters
Authorization
Default Context
```

---

# 13. §4 — LAYOUT + DETAIL

Phải có:

```text
Pattern
Primary Task
Z-CMD
Z-SUB
Z-WORK
Z-AUX
```

Sau đó mô tả:

```text
Page
→ Zone
→ Section
→ Item
→ Detail
```

Mọi item phải có trace reference.

Không chứa implementation detail:

```text
Vue
React
Tailwind
CSS
SQL
Database table
API URL
```

---

# 14. §5 — FIELDS & CONTROLS

Mỗi field/control thực tế:

```text
ID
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

Không biến toàn bộ DTO/database thành UI.

---

# 15. §6 — ACTIONS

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
I18N Key
```

Semantic type:

```text
PRI
SEC
DES
NEW
NAV
RUN
```

Interactive action không có Use Case:

```text
BLOCKED / DOMAIN_GAP
```

---

# 16. §7 — API / DTO

Chỉ sử dụng contract từ STEP-2.

Có thể mô tả:

```typescript
interface ScreenViewModel {
  ...
}

interface ScreenQuery {
  ...
}

interface ActionRequest {
  ...
}
```

Chỉ tạo interface nếu screen thực sự cần.

Không invent:

```text
API endpoint
DTO field
Request field
Response field
```

Thiếu contract:

```text
DOMAIN_GAP / BLOCKED
```

---

# 17. §8–§9 — STATE

Mỗi data zone cần:

```text
LOADING
EMPTY
LOADED
ERROR
```

Chỉ thêm:

```text
WARNING
BREACH
LOCKED
DISABLED
```

khi domain/application có source.

§9 phải mô tả:

```text
INITIAL
→ LOADING
→ LOADED

LOADING
→ ERROR

LOADED
→ EMPTY
```

và business state nếu có.

Phân biệt:

```text
UI State
Application State
Domain State
```

---

# 18. INTERACTION TRACE

Mọi interaction quan trọng phải trace:

```text
UI Event
→ Application Use Case
→ Domain/Application Operation
→ Result
→ Next State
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

# 19. §10 — DOMAIN TRACEABILITY

§10 là traceability SoT của SPEC.

Mỗi row phải trả lời:

```text
Item đại diện cho điều gì?
Dữ liệu từ đâu?
ALGO nào nếu calculated?
Use Case nào nếu interactive?
State nào?
```

Không viết meaning chung chung:

```text
Hiển thị dữ liệu
KPI
Cho user xem
```

Phải ghi semantic business meaning.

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

Chỉ ghi những gì thực sự tồn tại.

---

# 20. §11 — CHECKLIST

Checklist ngắn và nằm ngay trong SPEC:

```markdown
| Check | Status | Evidence |
|---|---|---|
| Domain traceability | PASS | §10 |
| DTO mapping | PASS | §7 / §10 |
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

N/A phải có reason.

---

# 21. §12 — DAMODARAN

Chỉ mapping nếu có source:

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

Không suy luận mapping chỉ vì label tương tự.

---

# 22. §13 — I18N

Mọi user-facing string phải có key:

```text
{SCREEN_ID}_{N}
```

Ví dụ:

```text
PFL001_1
PFL001_2
PFL001_3
```

Áp dụng cho:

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

Không hardcode business labels.

Không dùng random key.

---

# 23. §14 — LINKS

Chỉ link artifact thực sự tồn tại:

```text
Domain Design
Use Cases
DTO
ALGO
Related Screens
Source Research
SDL Pattern
```

Không tạo link giả.

---

# 24. TABLE / CHART / KPI / FILTER / FORM

## Table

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
Empty Behavior
Tooltip
I18N
```

## Chart

Chỉ tạo khi có business question.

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

Không trả lời được business question → không tạo chart.

## KPI

Chỉ tạo nếu có domain meaning:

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

Calculated KPI bắt buộc có ALGO.

## Filter

Chỉ tạo nếu domain/use case cần:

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

## Form

Phân biệt:

```text
Create
Update
View
Delete Confirmation
```

Field phải trace Domain/VO/Entity + DTO + validation.

---

# 25. EXISTING SPEC

Nếu `SPEC.md` đã tồn tại:

```text
READ ONCE
→ KEEP valid domain-backed content
→ REMOVE/FIX stale or fabricated content
→ WRITE ONE canonical SPEC
```

Không append.

Không giữ duplicate sections.

Kết quả cuối cùng chỉ có một:

```text
SPEC.md
```

---

# 26. MOCK DATA

Nếu cần mock/example data:

```text
Mock follows domain relationships.
```

Không dùng random independent values.

Mock không phải source of truth.

---

# 27. FINAL VALIDATION — ONE PASS

Sau khi viết SPEC, thực hiện **một validation pass duy nhất**:

```text
[ ] 14 sections
[ ] Domain source exists
[ ] Use Case mapped
[ ] DTO mapped
[ ] ALGO mapped where required
[ ] Screen Items traceable
[ ] Actions traceable
[ ] Calculated values traceable
[ ] Detail UI complete
[ ] State machine exists
[ ] Interaction trace exists
[ ] SDL pattern exists
[ ] I18N complete
[ ] No fabricated item
[ ] No unresolved blocking gap
```

Nếu PASS:

```text
DONE
```

Nếu FAIL do thiếu source:

```text
BLOCKED
```

Nếu lỗi nhỏ có thể sửa trực tiếp trong SPEC mà **không cần đọc thêm source**:

```text
FIX ONCE
→ CHECK ONLY THE AFFECTED CONDITION
→ DONE
```

Không re-audit toàn bộ screen.

Không chạy validation vòng 2.

---

# 28. MATRIX UPDATE

Chỉ sau khi SPEC PASS:

```text
uk-design = DONE
```

Nếu blocked:

```text
uk-design = BLOCKED
```

Không cập nhật DONE trước khi SPEC hoàn thành.

---

# 29. BLOCKED RULE

Screen chỉ BLOCKED khi thực sự có:

```text
Missing Domain
Missing Use Case
Missing DTO
Missing Required ALGO
Missing Required Source
Missing Domain Meaning
Unresolved Domain Conflict
```

Khi BLOCKED:

```text
WRITE BLOCKED REASON
→ MOVE TO NEXT SCREEN
```

Không tiếp tục audit screen đó.

---

# 30. PARALLEL EXECUTION

Có thể parallel theo screen.

Tất cả agent phải dùng cùng:

```text
Domain SSOT
SDL
SPEC schema
I18N convention
Traceability rules
```

Cross-screen concepts phải giữ cùng semantic meaning.

Không để agent tự định nghĩa khác nhau:

```text
Portfolio
Security
Position
Performance
Risk
Account
```

---

# 31. TOKEN / SESSION EFFICIENCY

TUYỆT ĐỐI KHÔNG:

```text
Audit toàn project
Reread MATRIX
Reread SDL vô hạn
Reread domain vô hạn
Tạo planning report
Tạo audit report
Tạo research report
Tạo validation report
Tạo progress report
Tạo SPEC draft rồi append nhiều lần
```

PHẢI:

```text
READ ONCE
→ MODEL ONCE
→ WRITE ONCE
→ VALIDATE ONCE
→ NEXT
```

Không dừng ở:

```text
Analyzing...
Checking...
Reviewing...
Planning...
```

mà không tạo artifact.

---

# 32. EXECUTION LOOP — CHỈ ĐƯỢC DÙNG LOOP NÀY

```text
READ MATRIX ONCE

FOR EACH REQUIRED SCREEN:

    READ REQUIRED SOURCE ONCE

    IF SOURCE MISSING:
        WRITE BLOCKED
        CONTINUE

    BUILD SCREEN MODEL

    WRITE SPEC.md

    FINAL VALIDATION ONCE

    IF PASS:
        MATRIX = DONE
    ELSE:
        MATRIX = BLOCKED

    MOVE TO NEXT SCREEN

STOP
```

**Không nested audit loop.**

**Không recursive validation.**

**Không quay lại screen đã DONE.**

---

# 33. FINAL STOP CONDITION

STEP-3 hoàn thành khi:

```text
ALL SCREENS IN MATRIX
        ↓
PROCESSED
        ↓
EACH HAS SPEC.md OR BLOCKED
        ↓
DONE / BLOCKED STATUS SET
        ↓
STOP
```

Không chạy thêm audit sau đó.

---

# FINAL LAW

> **WRITE FIRST. VALIDATE ONCE. MOVE ON.**

> Domain là Source of Truth.

> SDL là UI grammar.

> SPEC là contract giữa Domain và UI.

> Không invent domain.

> Không invent UI.

> Không invent KPI.

> Không invent chart.

> Không invent action.

> Không invent DTO.

> Không invent API.

> Không tạo item để đạt quota.

> Không tạo report trung gian.

> Không audit lặp.

> Không reread vô hạn.

> **Mỗi screen phải tạo ra SPEC.md hoặc BLOCKED status.**

## FINAL COMMAND

```text
READ MATRIX
→ PROCESS SCREEN 1
→ WRITE SPEC
→ VALIDATE ONCE
→ DONE/BLOCKED
→ SCREEN 2
→ WRITE SPEC
→ VALIDATE ONCE
→ DONE/BLOCKED
→ ...
→ STOP
```
