# TASK: EXECUTE STEP-3 — DETAIL SCREEN

Chạy lại `/step-3` cho **toàn bộ screen có `uk-design != DONE` trong `MATRIX.md`**.

`MATRIX.md` là **nguồn duy nhất xác định screen**. Không invent screen.

## 1. EXECUTION RULE

Đây là task **THỰC THI**, không phải task audit/planning.

**Không được chỉ phân tích, lập kế hoạch hoặc báo cáo. Phải trực tiếp sửa file.**

Với từng screen:

```text
MATRIX
→ đọc SDL
→ đọc Domain
→ đọc ALGO liên quan
→ đọc SPEC hiện tại
→ sửa SPEC.md
→ READ-BACK
→ VERIFY
→ PASS/FAIL
→ nếu FAIL thì sửa tiếp
→ chỉ PASS toàn bộ mới đổi MATRIX = DONE
→ READ-BACK MATRIX
→ screen tiếp theo
```

Không được dừng giữa chừng để hỏi lại nếu source đã đủ thông tin.

---

# 2. FILE EDITING — NON-NEGOTIABLE

Trước khi sửa file:

1. Xác định **mechanism edit file thực sự khả dụng**.
2. **TUYỆT ĐỐI KHÔNG dùng `write`.**
3. Không retry `write`.
4. Không giả vờ đã sửa.
5. Sau **mỗi lần modify file phải READ-BACK file đó**.
6. Nếu không có mechanism ghi file:

   * STOP ngay.
   * Báo mechanism còn thiếu.
   * Không đánh dấu DONE.

---

# 3. SOURCE OF TRUTH

Trước mỗi screen đọc theo thứ tự:

```text
MATRIX.md
.claude/skills/step-3/SCREEN_DESIGN_LANGUAGE.md
domain/design.md
domain/service/ALGO-*.md liên quan
SPEC.md hiện tại
```

Trong `domain/design.md` bắt buộc kiểm tra:

```text
§6.1 Screen Item Traceability
§10 ALGO Index
```

SDL là UI SoT duy nhất.

Domain là Domain SoT duy nhất.

ALGO chỉ được lấy từ source thực tế.

**Không được invent** business rule, entity, ALGO, API, DB, catalog, validation, tooltip, UI meaning.

---

# 4. DOMAIN-FIRST

Thiết kế theo đúng thứ tự:

```text
Task
→ Hierarchy
→ Domain Meaning
→ SDL Pattern
→ Wireframe
→ Binding
→ State
→ Validation
→ I18N
→ Verification
```

Không thiết kế UI trước rồi mới tìm domain.

---

# 5. SPEC — 14 SECTIONS

Mỗi SPEC phải có đủ **14 sections của STEP-3**.

Tối thiểu phải đạt:

```text
§1 Screen / Purpose / Context
§2 Task / User Goal
§3 Hierarchy / SDL Pattern
§4 Wireframe
§5 Interaction / Behavior
§6 Domain / Binding
§7 Validation / Rules
§8 Enablement / Action Rules
§9 State Machine
§10 Screen Item Traceability
§11 SDL Detail Checklist
§12 Exception / Risk / Constraint
§13 I18N
§14 Verification / Acceptance
```

Không được coi "section tồn tại" là PASS.

Mỗi section phải:

* đầy đủ;
* DETAIL;
* traceable;
* không placeholder;
* không TODO/TBD;
* không `N/A` mơ hồ;
* không `similar`;
* không `same as`;
* không `follow previous`;
* không `etc.`.

---

# 6. §4 WIREFRAME — DETAIL REQUIRED

Không chấp nhận:

```text
Header
Content
Footer
```

hoặc:

```text
Tab 1
Tab 2
Tab 3
```

mà không mô tả nội dung.

Phải detail thực tế:

* hierarchy;
* zone;
* section;
* tab;
* nested tab;
* table;
* column;
* KPI;
* chart;
* filter;
* chip;
* search;
* select;
* dropdown;
* picker;
* checkbox;
* radio;
* toggle;
* button;
* modal;
* dialog;
* drawer;
* validation;
* state;
* interaction.

Không đưa API/DB/framework implementation vào wireframe.

---

# 7. TAB / NESTED TAB

**MỖI TAB = MỘT SUB-SCREEN.**

Không được dùng:

```text
similar
same as
same as previous
follow previous
etc.
```

Mỗi tab/nested tab phải có đầy đủ:

```text
ID
Label + I18N
Purpose
Domain Meaning
Hierarchy
Default/Active/Inactive
Content
Table/Column
KPI/Chart
Filter/Chip
Search
Select/Dropdown/Picker
Controls
Buttons
Modal/Dialog/Drawer phát sinh
Loading
Empty
Error
Breach nếu applicable
Validation
Binding
Event
App Operation
Domain
Next UI State
Traceability
I18N
```

Tab switching phải có:

```text
Event
→ App Operation
→ Domain
→ Next UI State
```

Phải xác định preservation/reset của filter, search và selection.

---

# 8. MODAL / DIALOG / DRAWER

**Mỗi modal/dialog/drawer = một UI surface độc lập.**

Phải detail:

```text
Trigger
Condition
Domain Purpose

Z-DLG-BODY
→ sections
→ fields
→ controls
→ validation

Z-DLG-CMD
→ [PRI]
→ [DES] nếu applicable
→ [Cancel]

Enablement
Success
Error
Close
Cancel

Event
→ App Operation
→ Domain
→ Next UI State
```

Nếu modal có tab → detail từng tab.

---

# 9. ALL INTERACTIVE SURFACES

Không được bỏ sót:

```text
button
tab
nested tab
search
filter
chip
dropdown
select
picker
checkbox
radio
toggle
table row
chart interaction
modal
dialog
drawer
form
```

Mỗi interactive surface bắt buộc có:

```text
Event
→ App Operation
→ Domain
→ Next UI State
```

---

# 10. DOMAIN TRACEABILITY

Mỗi UI item phải trace được:

```text
UI Item
→ Domain Meaning
→ Entity / VO / Transaction / Event / Projection / Calculation / Use Case
→ Source
→ ALGO nếu calculation-related
→ App Operation
```

Không trace được → **không đưa item vào UI**.

Multi-entity operation phải trace về DomainService/ApplicationService nếu Domain đã định nghĩa.

---

# 11. §10 — MINIMUM 30 MEANINGFUL ITEMS

Mỗi screen phải có:

```text
>= 30 meaningful screen items
```

Không được tạo filler để đủ 30.

Bao gồm khi có thật:

* KPI;
* table;
* column;
* chart;
* filter;
* chip;
* controls;
* buttons;
* important interaction.

Traceability table tối thiểu:

| Item | Domain Meaning | Source / Entity | ALGO Trace | Zone | Event | App Operation | Next State |
| ---- | -------------- | --------------- | ---------- | ---- | ----- | ------------- | ---------- |

---

# 12. STATE

Mỗi screen tối thiểu phải cover:

```text
INITIAL
→ LOADING
→ LOADED
```

và:

```text
LOADING
→ ERROR
```

Nếu có empty:

```text
LOADING
→ EMPTY
```

Nếu domain có threshold:

```text
LOADED
→ BREACH
```

Các interaction quan trọng phải có state transition cụ thể.

---

# 13. VALIDATION / ENABLEMENT

Không invent rule.

Mỗi field/control phải ghi rule nếu Domain/SDL có định nghĩa:

```text
required/optional
format
min/max
validation timing
invalid state
validation I18N
next state
```

Button phải classify:

```text
[PRI]
[DES]
[SEC]
[NEW]
[NAV]
[RUN]
```

và có:

```text
trigger
operation
domain meaning
enablement
next state
```

Tuân thủ SDL R24/R25/R36–R39.

---

# 14. I18N

**Mọi visible text phải là I18N key.**

Cover toàn bộ:

```text
title
tab
section
label
button
filter
chip
placeholder
tooltip
validation
loading
empty
error
modal
confirmation
table header
KPI
chart
```

Không hardcode visible text.

---

# 15. SURFACE COVERAGE — BLOCKING

Cuối mỗi SPEC tạo bảng:

| Surface                   | Detailed | Traceable | State  | I18N   | Status    |
| ------------------------- | -------- | --------- | ------ | ------ | --------- |
| Main Screen               | YES/NO   | YES/NO    | YES/NO | YES/NO | PASS/FAIL |
| Every Tab                 | YES/NO   | YES/NO    | YES/NO | YES/NO | PASS/FAIL |
| Every Nested Tab          | YES/NO   | YES/NO    | YES/NO | YES/NO | PASS/FAIL |
| Every Modal               | YES/NO   | YES/NO    | YES/NO | YES/NO | PASS/FAIL |
| Every Dialog              | YES/NO   | YES/NO    | YES/NO | YES/NO | PASS/FAIL |
| Every Drawer              | YES/NO   | YES/NO    | YES/NO | YES/NO | PASS/FAIL |
| Every Picker              | YES/NO   | YES/NO    | YES/NO | YES/NO | PASS/FAIL |
| Every Dropdown            | YES/NO   | YES/NO    | YES/NO | YES/NO | PASS/FAIL |
| Every Filter/Chip         | YES/NO   | YES/NO    | YES/NO | YES/NO | PASS/FAIL |
| Every Interactive Surface | YES/NO   | YES/NO    | YES/NO | YES/NO | PASS/FAIL |

Chỉ cần một surface FAIL → screen FAIL.

---

# 16. SDL CHECKLIST

§11 phải có checklist thực tế và mỗi row chỉ được:

```text
PASS
FAIL
```

Phải cover tối thiểu:

```text
SDL Pattern
Hierarchy
Zones
Tabs
Nested Tabs
Default Tab
Tab Content
Tab State
Tab Binding
Modal
Dialog
Drawer
Modal Trigger
Z-DLG-BODY
Z-DLG-CMD
Button Order
Enablement
Dropdown
Picker
Filter
Chip
Default [Tất cả]
Search/Run
Loading
Empty
Error
Breach
Tooltip
Validation
>=30 Traceable Items
ALGO
Event
App Operation
Domain
Next UI State
I18N
No Framework Class
No API Name
No DB Name
```

---

# 17. FINAL PASS GATE

Chỉ được đổi:

```text
uk-design = DONE
```

khi **TẤT CẢ** đạt:

```text
14/14 sections = PASS
§4 DETAIL = PASS
All Tabs = PASS
All Nested Tabs = PASS
All Modal/Dialog/Drawer = PASS
All Interactive Surfaces = PASS
Surface Coverage = PASS
Traceability >=30 = PASS
ALGO Trace = PASS
State = PASS
Binding = PASS
Validation = PASS
Enablement = PASS
I18N = PASS
SDL Checklist = PASS
File Read-back = PASS
```

Nếu bất kỳ mục nào FAIL:

```text
FIX SPEC
→ READ-BACK
→ VERIFY
→ PASS
```

Không được đánh dấu DONE.

---

# 18. EXECUTION LOOP

Lặp tuần tự:

```text
1. Read MATRIX
2. Chọn screen đầu tiên có uk-design != DONE
3. Read SDL
4. Read Domain
5. Read ALGO liên quan
6. Read SPEC hiện tại
7. Modify SPEC
8. READ-BACK SPEC
9. Verify 14 sections
10. Verify all surfaces
11. Verify >=30 traceable items
12. Verify SDL checklist
13. Verify I18N / State / Binding
14. Nếu FAIL → sửa và READ-BACK lại
15. Khi ALL PASS → sửa MATRIX thành DONE
16. READ-BACK MATRIX
17. Chuyển screen tiếp theo
```

**Không audit vòng ngoài trước khi thực thi. Không tạo report riêng thay cho việc sửa SPEC.**

---

# 19. STOP CONDITION

Chỉ kết thúc khi:

```text
MATRIX không còn screen nào có uk-design != DONE
```

Nếu còn screen chưa DONE thì tiếp tục xử lý.

---

# FINAL RULE

> **EXECUTE, DON'T PLAN.**

> **MATRIX quyết định screen. SDL quyết định UI. Domain quyết định meaning.**

> **Mỗi TAB = SUB-SCREEN.**

> **Mỗi MODAL/DIALOG/DRAWER = UI SURFACE.**

> **Mỗi interactive surface = Event → App Operation → Domain → Next UI State.**

> **Mỗi screen >=30 meaningful traceable items.**

> **Mỗi screen đủ 14 sections.**

> **Không `write`. Không fake success.**

> **Modify thật → READ-BACK → VERIFY → PASS → MATRIX DONE.**

**BẮT ĐẦU NGAY TỪ `MATRIX.md`.**
