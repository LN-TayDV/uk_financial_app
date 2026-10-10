---
name: step-3
description: >
  Screen Design skill — kế thừa toàn bộ Domain Design từ STEP-2 và chuyển
  Domain/Application behavior thành SPEC.md cho các screen trong MATRIX.md.
  STEP-3 không thiết kế lại Domain, không audit STEP-2, không tạo Domain artifact.
  SCREEN_DESIGN_LANGUAGE.md là tài liệu chuẩn về UI/UX design.
version: 6.0
---

# /step-3 — DOMAIN-DRIVEN SCREEN DESIGN (UPGRADED)

> **STEP-2 = DOMAIN / APPLICATION TRUTH**
>
> **STEP-3 = SCREEN DESIGN**
>
> **DOMAIN → USE CASE → DTO → SCREEN ITEM → UI → INTERACTION → STATE → SPEC**

STEP-3 chỉ làm một việc:

> **Dùng kết quả của STEP-2 + SCREEN_DESIGN_LANGUAGE.md để thiết kế SPEC.md cho từng screen.**

Không làm lại STEP-2.

Không audit lại Domain.

Không nghiên cứu lại nghiệp vụ đã được STEP-2 xác định.

Không tạo Domain artifact mới.

---

# 1. SOURCE OF TRUTH

STEP-3 kế thừa kết quả đã có từ STEP-2.

## STEP-2 là nguồn nghiệp vụ

Sử dụng trực tiếp:

```text
domain/design.md
Domain Concepts
Entities
Value Objects
Enums
Aggregates
Use Cases
Application Services
DTO / View Models
Domain Events
Business Rules
ALGO
Screen Item Traceability
Service Algorithm Index
```

Các artifact này đã được STEP-2 xác định.

### STEP-3 KHÔNG được:

```text
❌ thiết kế lại Entity
❌ thiết kế lại VO
❌ thiết kế lại Aggregate
❌ tạo Use Case mới
❌ tạo Business Rule mới
❌ tạo DTO mới để hợp thức hóa UI
❌ tạo ALGO mới
❌ sửa Domain để phục vụ UI
❌ audit lại toàn bộ STEP-2
```

Nếu STEP-2 thiếu thông tin cần thiết:

```text
DOMAIN_GAP / BLOCKED
```

và chuyển sang screen tiếp theo.

Không tự sửa Domain.

---

# 2. UI SOURCE OF TRUTH

Đọc và kế thừa:

```text
C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\skills\step-3\SCREEN_DESIGN_LANGUAGE.md
```

Đây là:

```text
UI / UX / SCREEN DESIGN SOURCE OF TRUTH
```

Phải sử dụng tài liệu này để quyết định:

```text
SDL Pattern
Z-CMD
Z-SUB
Z-WORK
Z-AUX
Layout
Navigation
Tabs
Table
Form
Chart
Modal
Dialog
Drawer
Select
Picker
Filter
Chip
Button
State presentation
Detail UI
Interaction grammar
```

**Không tự phát minh UI convention khác với SDL.**

Domain quyết định:

```text
WHAT
WHY
MEANING
BEHAVIOR
```

SDL quyết định:

```text
HOW IT IS PRESENTED
```

---

# 3. SCREEN SCOPE

`MATRIX.md` là nguồn duy nhất xác định screen cần xử lý.

Thực hiện:

```text
READ MATRIX.md
↓
LẤY DANH SÁCH SCREEN
↓
XỬ LÝ TỪNG SCREEN
```

Không:

```text
❌ invent screen
❌ đổi Screen ID
❌ tạo screen phụ
❌ scan lại MATRIX liên tục
```

Nếu MATRIX đã có status:

```text
uk-design = DONE
```

thì **KHÔNG bỏ qua** — phải verify lại theo tiêu chuẩn mới (strict 14-section, layout-first, i18n governance). Chỉ bỏ qua khi đã verify PASS theo tiêu chuẩn mới.

---

# 4. STEP-3 EXECUTION MODEL (STRICT)

Mỗi screen chỉ chạy một flow:

```text
SCREEN
  ↓
READ STEP-2 INPUT
  ↓
READ SDL
  ↓
BUILD SCREEN DESIGN (LAYOUT-FIRST)
  ↓
WRITE SPEC.md (EXACTLY 14 SECTIONS)
  ↓
QUICK FINAL CHECK (14 sections + traceability + i18n)
  ↓
DONE / BLOCKED
  ↓
NEXT SCREEN
```

**Không có audit loop.**

**Không có recursive validation.**

**Không reread cùng artifact nhiều lần.**

**Không tạo report trung gian.**

---

# 5. INPUT CHO MỖI SCREEN

Chỉ đọc những gì cần cho screen hiện tại:

```text
1. MATRIX.md
2. SCREEN_DESIGN_LANGUAGE.md
3. domain/design.md
4. Screen Item Traceability của screen (domain/design.md §6.1)
5. Use Case liên quan
6. DTO / View Model liên quan
7. ALGO liên quan nếu có
8. SPEC.md hiện tại nếu đã tồn tại
```

Để trace domain meaning, STEP-3 cũng đọc STEP-1 artifact (KHÔNG research lại):

```text
9. business_concept_catalog.md — để confirm domain meaning
10. business_rule_catalog.md — để confirm business rule
11. business_event_catalog.md — để confirm domain event
12. semantic_formula_catalog.md — để confirm calculation/ALGO
13. source_registry.md — để confirm source
```

**Đọc để confirm, KHÔNG research lại.**

Không đọc toàn bộ repository.

Không đọc archive.

Không audit các screen khác.

Không đọc lại artifact đã đủ thông tin.

---

# 6. SCREEN DESIGN MODEL (LAYOUT-FIRST)

Sau khi đọc STEP-2 và SDL, lập một model duy nhất trong reasoning — **LAYOUT FIRST**:

```text
SCREEN
├── Purpose & Actor
├── Primary Task & Information Hierarchy
├── Entry / Context
├── Use Cases
├── DTO
├── ALGO
├── Screen Items (from STEP-2 §6.1)
├── SDL Pattern Decision        ← BẮT BUỘC: chọn từ §VII
├── Zone Allocation             ← BẮT BUỘC: 4 zone full / 2 zone dialog
├── ASCII Wireframe             ← BẮT BUỘC: glyph SDL §V
├── Slot Sheet                  ← BẮT BUỘC: từng control/button
├── Binding Sheet               ← BẮT BUỘC: event chain
├── Tabs & Tab Content Detail
├── Fields & Controls Detail
├── Actions Detail
├── Modals / Drawers / Dialogs Detail
├── States Detail
└── I18N Keys (vi/en parity)
```

**Quy trình Layout-First bắt buộc:**

1. Xác định **Primary Task** và **Information Hierarchy** (R05)
2. Xác định **SDL Pattern** từ §VII (Taxonomy → Pattern)
3. Xác định **Zone Allocation** (4 zone full-screen / 2 zone dialog)
4. Vẽ **ASCII Wireframe** với glyph SDL (§V)
5. Tạo **Slot Sheet** cho từng control/button trên wireframe
6. Tạo **Binding Sheet** cho event chain
7. Chỉ sau đó mới chi tiết hóa Fields, Actions, Tabs, Modals, States
8. Đối chiếu toàn bộ với SDL (§XVII Review Checklist)

Sau đó dùng model này để viết toàn bộ SPEC.

Không thiết kế §1, §4, §6, §10 một cách độc lập rồi tìm cách ghép lại.

---

# 7. SCREEN ITEM RULE

Ưu tiên tuyệt đối:

```text
domain/design.md
→ Screen Item Traceability
```

Nếu STEP-2 đã xác định:

```text
Screen Item
Domain Meaning
DTO
ALGO
Use Case
State
```

thì STEP-3 kế thừa nguyên nghĩa đó và thiết kế UI tương ứng.

Nếu không có Screen Item:

```text
DO NOT INVENT
```

Nếu UI cần một business item mà STEP-2 chưa xác định:

```text
DOMAIN_GAP
```

Không tự bổ sung Domain.

---

# 8. NO FABRICATION

Không invent:

```text
Business Concept
KPI
Chart
Filter
Column
Action
Button behavior
DTO field
API
Use Case
ALGO
Business Rule
Domain State
```

UI element chỉ được tồn tại nếu có business/data/application meaning từ STEP-2.

Nhưng:

> **STEP-3 được phép quyết định cách trình bày một item đã có trong STEP-2.**

Ví dụ:

```text
STEP-2:
PerformanceResult
        ↓
STEP-3:
KPI / Table / Chart / Summary
```

miễn là cách trình bày phù hợp với:

```text
Domain meaning
DTO
ALGO
SDL
```

---

# 9. SDL DESIGN — MANDATORY APPLICATION

## 9.1 BẮT BUỘC: Xác định SDL Pattern trước khi vẽ wireframe

Đọc `SCREEN_DESIGN_LANGUAGE.md` §VII (Taxonomy → Pattern) và §VIII (Pattern Library ASCII). Chọn **DUY NHẤT 1 pattern** phù hợp với task:

| Type | Khi nào | Pattern |
|------|---------|---------|
| T1 Master-detail CRUD | Sửa 1 bản ghi từ list | **SDL-A** |
| T2 Settings register | Form/tabs, ít delete | **SDL-A** rút gọn |
| T3 Operation list | Filter + multi + execute | **SDL-B** |
| T4 Subject + rich form | Picker rồi form phức tạp | **SDL-D** |
| T5 Selection dialog | Trả lựa chọn về parent | **SDL-F** |
| T6 Message/confirm | Thông báo / xác nhận | **SDL-I-msg** |
| T7 Sidebar | Đa đơn vị (hiếm) | **SDL-H** (exception) |
| T8 Thin host | Embed widget | **SDL-I-host** |
| T9 Batch grid | Ma trận nhiều ô | **SDL-E** |
| T10 Condition editor | Định nghĩa điều kiện + run | **SDL-C** |

**KHÔNG được:** tự vẽ layout không khớp pattern nào. Nếu không khớp → `DOMAIN_GAP` / `BLOCKED`.

## 9.2 SPEC §4 PHẢI CÓ CẤU TRÚC BẮT BUỘC (6 SUBSECTIONS)

```markdown
## §4 — Layout / Wireframe / Detail

### 4.1 SDL Pattern Decision
- **Pattern**: SDL-X (từ §VII)
- **Type**: Tn
- **Primary Task**: [1 câu mô tả task chính]
- **Why this pattern**: [tại sao pattern này phù hợp với task]

### 4.2 Zone Allocation (bắt buộc đầy đủ 4 zone full-screen / 2 zone dialog)

**Full-screen:**
| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top bar | [PRI] [DES] [SEC] [NEW] [NAV] | R06, R19-R24 |
| Z-SUB | Left panel | Subject list / Filter / Picker | R08 |
| Z-WORK | Center/Right | Form / Table / Chart / Tabs | R07 |
| Z-AUX | Inside Z-WORK | Search-run / CTA phụ | R12, R27 |

**Dialog:**
| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-DLG-BODY | Upper | Fields / Selection / Message | R33-R35 |
| Z-DLG-CMD | Bottom | [PRI] [Cancel] | R25 |

### 4.3 ASCII Wireframe (bắt buộc dùng glyph SDL §V)

```text
[COPY ASCII TỪ SDL-§VIII PATTERN ĐÃ CHỌN, ĐIỀN CỤM CONTROL CỤ THỂ]
```

### 4.4 Slot Sheet (bắt buộc từng control/button trên wireframe)

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|

### 4.5 Binding Sheet (bắt buộc event chain §X)

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|

### 4.6 Exceptions (nếu có)
| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|

---

# 10. DETAIL-FIRST — IMPLEMENTATION-READY

Không dừng ở page-level.

Nếu screen có detail, phải mô tả đến mức:

```text
PAGE
→ ZONE
→ TAB
→ SECTION
→ TABLE / FORM / CHART
→ FIELD / COLUMN / ROW
→ ACTION
→ MODAL / DIALOG / DRAWER
→ CONTROL
→ VALIDATION
→ STATE
```

Chỉ mô tả những thành phần thực sự có nguồn từ STEP-2.

Không thêm UI chỉ để làm SPEC dài.

---

# 11. SPEC CANONICAL STRUCTURE — EXACTLY 14 SECTIONS

Mỗi screen phải có **đúng 14 sections cấp cao nhất** theo thứ tự sau:

```text
§1  Mục đích
§2  User Story
§3  Entry / Deep-link
§4  Layout + Wireframe + Detail (with 4.1-4.6)
§5  Fields & Controls
§6  Actions
§7  API / DTO
§8  Empty / Error / Loading
§9  State Machine
§10 Domain Traceability (reference to domain/design.md §6.1)
§11 Canonical Checklist
§12 Damodaran BC Mapping
§13 I18N Keys
§14 Links
```

**CẤM TUYỆT ĐỐI:**

```text
❌ Tạo section thứ 15
❌ Đổi tên section
❌ Đổi thứ tự section
❌ Gộp/tách section
❌ §4 bổ sung / §4 revised / §10A / §10B / appendix
❌ Section rỗng để đối phó kiểm tra
❌ Chuyển nội dung bắt buộc sang tài liệu khác
```

Subsections được phép **chỉ trong §4** (4.1-4.6) và khi cấu trúc canonical cho phép.

Nội dung phải nhất quán giữa các section.

Nếu thiếu thông tin domain, ghi rõ `UNKNOWN`, `UNVERIFIED` hoặc `DOMAIN_GAP` theo convention; **không tự bịa để lấp chỗ trống**.

---

# 12. §1 — MỤC ĐÍCH

Dựa trên Domain + Use Case.

Ghi:

```text
Business Purpose
Actor
Business Task
Decision / Outcome
Domain Capability
```

Không bắt đầu bằng mô tả UI.

---

# 13. §2 — USER STORY

Dựa trên Use Case của STEP-2:

```text
As a [actor]
I want to [business action]
So that [business outcome]
```

Không tạo user story mới ngoài Use Case.

---

# 14. §3 — ENTRY / DEEP-LINK

Chỉ ghi context được STEP-2 yêu cầu:

```text
Entry Point
Preconditions
Required Context
Route / Deep-link Parameters
Authorization
Default Context
```

Không invent parameter.

---

# 15. §4 — LAYOUT / WIREFRAME / DETAIL (LAYOUT-FIRST)

**BẮT BUỘC tuân theo §9.2 cấu trúc bắt buộc (6 subsections):**

```text
4.1 SDL Pattern Decision
4.2 Zone Allocation
4.3 ASCII Wireframe (glyph SDL §V)
4.4 Slot Sheet
4.5 Binding Sheet
4.6 Exceptions
```

Mỗi UI element phải trace được về Screen Item / Domain meaning.

Không dùng SDL như checklist để tạo thêm UI.

SDL chỉ hướng dẫn **cách thiết kế** những gì screen thực sự cần.

---

# 16. §5 — FIELDS & CONTROLS

Mỗi field/control thực tế:

```text
Field ID
Label
Type
Domain Concept
DTO Field
Input / Output
Required
Format
Default
Validation
Disabled Rule
Visibility Rule
Tooltip
I18N Key
```

Không biến toàn bộ DTO thành UI field.

---

# 17. §6 — ACTIONS

Mỗi action:

```text
Action ID
Label
Semantic Type (PRI/SEC/DES/NEW/NAV/RUN)
Trigger
Use Case
Input
Validation
Domain/Application Effect
Success
Failure
Next State
I18N Key
```

Action phải kế thừa Use Case của STEP-2.

---

# 18. §7 — API / DTO

Kế thừa DTO / View Model từ STEP-2.

Nếu cần thể hiện TypeScript contract:

```typescript
interface ScreenViewModel {
  ...
}
```

Query:

```typescript
interface ScreenQuery {
  ...
}
```

Mutation:

```typescript
interface ActionRequest {
  ...
}
```

Không invent:

```text
API endpoint
DTO field
request
response
database field
```

---

# 19. §8 — DATA STATES

Thiết kế presentation state cho từng data zone:

```text
LOADING
EMPTY
LOADED
ERROR
```

Nếu STEP-2 có business/application state:

```text
WARNING
BREACH
LOCKED
DISABLED
...
```

thì thể hiện trong UI.

Không tự tạo business state.

---

# 20. §9 — STATE MACHINE

Trace từ Application behavior:

```text
INITIAL
↓
LOADING
↓
LOADED
```

và khi có:

```text
ERROR
EMPTY
WARNING
BREACH
LOCKED
```

phải thể hiện.

Phân biệt:

```text
UI State
Application State
Domain State
```

---

# 21. §10 — DOMAIN TRACEABILITY (CRITICAL)

**QUAN TRỌNG: STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**

STEP-2 đã tạo `domain/design.md §6.1 Screen Item Traceability` — bảng canonical.

STEP-3 §10 chỉ **trích dẫn** bảng đó:

```text
STEP-3 §10 = reference đến domain/design.md §6.1
```

Format trong SPEC:

```markdown
## §10 — Domain Traceability

Xem domain/design.md §6.1 Screen Item Traceability (canonical).

| ID | Screen Item | Type | Domain Concept | Domain Meaning | DTO | ALGO | Use Case | Event | State |
|---|---|---|---|---|---|---|---|---|---|
| [trích dẫn từ step-2 §6.1 — KHÔNG invent row mới] |
```

**STEP-3 KHÔNG được:**

```text
❌ tạo lại bảng traceability với row mới
❌ thêm column không có trong step-2 §6.1
❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
❌ invent screen item chưa có trong step-2 Screen Item Traceability
```

Nếu UI cần một item mà step-2 §6.1 chưa có:

```text
DOMAIN_GAP
```

Mỗi UI item thực tế phải có trace.

Ví dụ:

```text
Domain Concept
↓
DTO
↓
Screen Item
↓
UI representation
```

Action:

```text
UI Event
↓
Use Case
↓
Application / Domain Operation
↓
Result
↓
State
```

Không tạo item để đạt số lượng.

**Không có quota 30 item.**

Coverage quan trọng hơn số lượng.

---

# 22. §11 — CANONICAL CHECKLIST

Checklist chỉ để xác nhận SPEC đã hoàn thành.

Không dùng checklist để mở ra một vòng audit mới.

```markdown
| Check | Status | Evidence |
|---|---|---|
| Domain traceability | PASS | §10 |
| Use Case mapping | PASS | §6 / §10 |
| DTO mapping | PASS | §7 |
| ALGO mapping | PASS / N/A | §10 |
| §4 SDL Pattern Decision | PASS | §4.1 |
| §4 Zone Allocation | PASS | §4.2 |
| §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| §4 Slot Sheet | PASS | §4.4 |
| §4 Binding Sheet | PASS | §4.5 |
| State machine | PASS | §9 |
| I18N | PASS | §13 |
| No fabricated item | PASS | §10 |
```

Chỉ:

```text
PASS
FAIL
N/A
BLOCKED
```

---

# 23. §12 — DAMODARAN BC MAPPING

Chỉ sử dụng mapping đã có source.

Nếu có:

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

Không nghiên cứu Damodaran lại trong STEP-3.

---

# 24. §13 — I18N GOVERNANCE (FOLLOW CAS002_19 CONVENTION)

## 24.1 Key Format

Tất cả user-facing text phải có key theo format:

```text
{SCREEN_ID}_{N}
```

Ví dụ (theo CAS002_19 convention):

```text
CAS002_1
CAS002_2
...
CAS002_19
CAS002_20
```

Screen ID format: `{MODULE}{NUMBER}{SUFFIX}` — ví dụ: `ACC001`, `APA002`, `CAS002`, `PFL002`, `SEC001`, `SYS101`, `TSX001`, `UID001`.

## 24.2 Quy trình xử lý từng text (BẮT BUỘC)

Với mọi text xuất hiện trong giao diện:

1. **Xác định** text tiếng Việt cần hiển thị (nội dung thực tế, không phải mô tả)
2. **Tìm** key hiện hữu trong nguồn i18n có thẩm quyền (`i18n/vi.json`, `i18n/en.json` của screen/module)
3. **Kiểm tra** key, screen scope, thứ tự và nội dung đã đăng ký
4. **Nếu tìm thấy key phù hợp** → sử dụng đúng key đó
5. **Nếu key hiện hữu nhưng text sai/chưa chuẩn** → đề xuất sửa theo quy trình repository cho phép
6. **Nếu chưa có key** → ghi nhận là `MISSING_I18N_KEY` trong SPEC; **không tự phát minh mã**
7. **Chỉ đăng ký key mới** khi đã xác minh quy tắc cấp mã và có quyền sửa registry theo quy trình dự án
8. **Sau khi sửa**, kiểm tra lại mọi nơi tham chiếu

## 24.3 Chuẩn hóa tiếng Việt (BẮT BUỘC)

Kiểm tra và sửa các nội dung:

* Nhãn tiếng Việt không tự nhiên hoặc sai ngữ cảnh nghiệp vụ
* Thuật ngữ tài chính không nhất quán (DSO, DPO, CCC, VaR, Sharpe, CAGR, XIRR, Z-Score, WACC, CAPM...)
* Text tiếng Anh còn sót khi không được yêu cầu (chỉ giữ thuật ngữ chuyên môn đã xác nhận)
* Dịch sát chữ gây khó hiểu
* Viết hoa, dấu câu, số ít/số nhiều và cách gọi hành động nhất quán
* Nội dung button, tooltip, placeholder, helper text, validation, empty state, modal title, confirmation

Ví dụ: không dùng "Giải thích DPO" nếu ngữ cảnh yêu cầu nhãn tiếng Việt tự nhiên hơn. Phải xác minh mục đích thực tế của thành phần trước khi sửa.

**Text tiếng Việt trong SPEC phải là nội dung dự kiến hiển thị thật, không phải mô tả thay thế.**

## 24.4 Thứ tự và phạm vi mã

Mọi mã màn hình, i18n key và số thứ tự phải tuân thủ quy tắc canonical đã xác minh.

Không nhầm lẫn giữa screen ID và i18n key. Không tự ý chuyển đổi định dạng `CAS002_19` hoặc suy diễn rằng mọi màn hình phải dùng cùng một prefix nếu chưa có quy định.

Nếu convention chưa rõ, dừng việc cấp mã mới, ghi rõ blocker và tiếp tục các phần thiết kế không bị chặn.

## 24.5 Vi/En Parity

Mọi key phải có cả tiếng Việt và tiếng Anh, nội dung tương đương ngữ cảnh.

---

# 25. §14 — LINKS

Chỉ link artifact thực sự tồn tại:

```text
Domain Design
Use Cases
DTO
ALGO
Related Screens
Source Research
SCREEN_DESIGN_LANGUAGE.md
```

Không tạo link giả.

---

# 26. EXISTING SPEC

Nếu SPEC.md đã tồn tại:

```text
READ
↓
KEEP valid content
↓
REPLACE stale/invented content
↓
RESTRUCTURE to exact 14 sections
↓
WRITE ONE canonical SPEC
```

Không append.

Không tạo version phụ.

---

# 27. WRITE POLICY

**WRITE là hành động chính của STEP-3.**

Sau khi đã có đủ input:

```text
DESIGN
↓
WRITE SPEC.md
```

Không cần:

```text
planning document
audit report
research report
validation report
progress report
```

Không tạo artifact trung gian.

---

# 28. FINAL CHECK — MỘT LẦN

Sau khi ghi SPEC:

Kiểm tra nhanh:

```text
[ ] 14 sections tồn tại theo đúng thứ tự
[ ] Không section thừa, thiếu, trùng tên
[ ] Domain/Use Case/DTO được kế thừa (không invent)
[ ] ALGO được trace nếu cần
[ ] Screen Items có trace về domain/design.md §6.1
[ ] Actions có Use Case từ STEP-2
[ ] §4 có đủ 4.1 SDL Pattern Decision + 4.2 Zone Allocation + 4.3 ASCII Wireframe + 4.4 Slot Sheet + 4.5 Binding Sheet + 4.6 Exceptions
[ ] State Machine tồn tại
[ ] I18N keys theo format {SCREEN_ID}_{N}, vi/en parity
[ ] Không invented item (Business Concept, KPI, Chart, Filter, Column, Action, Button, DTO, API, Use Case, ALGO, Business Rule, Domain State)
[ ] Layout-first: wireframe phản ánh Primary Task & Information Hierarchy
[ ] Mọi text tiếng Việt là nội dung hiển thị thật, tự nhiên, đúng ngữ cảnh
```

Nếu PASS:

```text
DONE
```

Nếu phát hiện lỗi đơn giản trong chính SPEC:

```text
FIX ONCE
→ PASS
```

Không chạy audit vòng 2.

Nếu lỗi cần thay đổi Domain / Use Case / DTO / ALGO:

```text
BLOCKED
```

---

# 29. MATRIX UPDATE

Chỉ sau khi SPEC hoàn tất:

```text
PASS
→ uk-design = DONE
```

Nếu thiếu artifact từ STEP-2:

```text
uk-design = BLOCKED
```

Không sửa STEP-2 trong STEP-3.

---

# 30. SCREEN EXECUTION LOOP

Đây là loop duy nhất:

```text
FOR EACH SCREEN IN MATRIX:

    READ REQUIRED STEP-2 INPUT
    READ RELEVANT SDL
    BUILD SCREEN MODEL (LAYOUT-FIRST)
    WRITE SPEC.md (EXACT 14 SECTIONS)

    QUICK FINAL CHECK

    IF PASS:
        uk-design = DONE
    ELSE:
        uk-design = BLOCKED

    MOVE TO NEXT SCREEN
```

Không:

```text
audit → reread → audit → rewrite → audit
```

Không quay lại screen đã DONE (trừ khi verify lại theo tiêu chuẩn mới).

---

# 31. BLOCKED RULE

Chỉ BLOCKED khi thật sự không thể thiết kế vì thiếu:

```text
Domain artifact
Use Case
DTO / View Model
Required ALGO
Screen Item Traceability
Required application behavior
Unresolved source conflict
```

Khi BLOCKED, ghi ngắn:

```markdown
### DOMAIN GAP

- Missing: <artifact>
- Required for: <screen item>
- Status: BLOCKED
```

Sau đó **MOVE TO NEXT SCREEN**.

Không dành session còn lại để audit screen bị blocked.

---

# 32. NO LOOP / NO WASTE

STEP-3 TUYỆT ĐỐI KHÔNG:

```text
❌ Audit toàn repository
❌ Audit lại STEP-2
❌ Reread MATRIX nhiều lần
❌ Reread SDL nhiều lần
❌ Reread domain nhiều lần
❌ Tạo report trung gian
❌ Tạo planning document
❌ Tạo checklist riêng bên ngoài SPEC
❌ Kiểm tra cùng một rule nhiều lần
❌ Re-open screen đã DONE (trừ khi verify tiêu chuẩn mới)
❌ Chạy recursive validation
❌ Đợi "hoàn thiện audit" mới WRITE
```

STEP-3 PHẢI:

```text
READ
→ DESIGN (LAYOUT-FIRST)
→ WRITE
→ CHECK ONCE
→ DONE/BLOCKED
→ NEXT
```

---

# 33. FINAL OUTPUT

Sau khi chạy xong, kết quả phải là:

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

Không cần tạo:

```text
STEP-3-AUDIT.md
STEP-3-REPORT.md
STEP-3-VALIDATION.md
STEP-3-PLAN.md
STEP-3-SUMMARY.md
```

---

# FINAL LAW

> **STEP-2 đã làm Domain Design. STEP-3 không làm lại Domain Design.**
>
> **STEP-3 chỉ chuyển kết quả STEP-2 thành Screen Design.**
>
> **SCREEN_DESIGN_LANGUAGE.md là UI Design Source of Truth.**
>
> **Domain quyết định meaning. SDL quyết định presentation.**
>
> **Không invent business meaning.**
>
> **Không invent UI item.**
>
> **Không invent DTO/API/Use Case/ALGO.**
>
> **Không tạo quota item.**
>
> **Không audit STEP-2.**
>
> **Không audit lặp.**
>
> **Không tạo report trung gian.**
>
> **WRITE FIRST. VALIDATE ONCE. MOVE ON.**
>
> **LAYOUT-FIRST. EXACT 14 SECTIONS. I18N GOVERNANCE.**
>
> ## EXECUTE
>
> ```text
> READ MATRIX
> → READ STEP-2 OUTPUT
> → READ SCREEN_DESIGN_LANGUAGE.md
> → DESIGN SCREEN (LAYOUT-FIRST)
> → WRITE SPEC.md (14 SECTIONS)
> → CHECK ONCE
> → DONE/BLOCKED
> → NEXT SCREEN
> → STOP
> ```