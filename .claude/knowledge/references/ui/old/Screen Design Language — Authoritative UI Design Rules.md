# Screen Design Language

> **AUTHORITATIVE UI DESIGN RULES**
>
> Đây là bộ quy tắc thiết kế UI được **rút ra từ nghiên cứu thực tế đã hoàn thành**.
>
> Skill khác khi xây dựng UI phải sử dụng tài liệu này như **Source of Truth**.
>
> **Không nghiên cứu lại. Không tự suy luận lại các nguyên tắc đã được xác lập. Không tự phát minh layout khi đã có rule tương ứng.**

---

# 1. MỤC ĐÍCH

Skill này định nghĩa **ngôn ngữ thiết kế UI** ở mức nguyên lý, bao gồm:

```text
Task
 ↓
Information hierarchy
 ↓
Layout
 ↓
Zone
 ↓
Control
 ↓
Action
 ↓
State
 ↓
Event
 ↓
Application
 ↓
Domain
```

Nó không phụ thuộc vào:

- React
- Vue
- Angular
- JavaScript framework
- Facelets
- Knockout
- HTML/CSS
- component library cụ thể

Các framework chỉ là **implementation layer**.

---

# 2. NGUỒN GỐC CỦA RULE

Bộ rule này được rút ra từ corpus UI thực tế của hệ thống UK.

Corpus nghiên cứu:

```text
502 index.xhtml
```

Các template chính:

```text
master/base.xhtml       201
master/dialog.xhtml     263
master/sidebar.xhtml      5
Other / thin host        33
```

Nghiên cứu đã bao phủ nhiều prefix và nhiều nhóm chức năng.

Các pattern được xác nhận ở quy mô corpus:

| Pattern | Số màn đã quan sát |
|---|---:|
| `#contents-area` | 446 |
| `proceed` | 337 |
| `ntsFormLabel` | 262 |
| `#functions-area-bottom` | 205 |
| `#functions-area` | 201 |
| `ValidatorScript` | 181 |
| `ntsTextEditor` | 171 |
| `ntsGridList` | 133 |
| `$root.errors.isEmpty` | 132 |
| `ntsComboBox` | 108 |
| `danger` | 107 |
| `ntsCheckBox` | 97 |
| `ntsSearchBox` | 73 |
| `ntsSwitchButton` | 69 |
| `ntsDatePicker` | 68 |
| `ntsRadioBoxGroup` | 65 |
| `fixed-flex-layout` | 59 |

Các con số trên là **research evidence**.

Không phải instruction để skill khác chạy lại việc research.

---

# 3. AUTHORITY RULE

## R01 — SDL là Source of Truth

Khi thiết kế UI, skill xây dựng UI MUST sử dụng các nguyên tắc trong tài liệu này.

Không được:

```text
Requirement
 ↓
AI tự nghĩ layout
 ↓
Code
```

Phải:

```text
Requirement
 ↓
SDL rules
 ↓
Design
 ↓
Wireframe
 ↓
Implementation
```

---

## R02 — Không nghiên cứu lại rule đã xác lập

Nếu SDL đã định nghĩa một nguyên tắc:

> Không được quay lại source code để tự xác định lại nguyên tắc đó.

Ví dụ SDL đã xác định:

```text
Primary trước Destructive
```

thì skill xây dựng UI không cần search source để quyết định lại thứ tự button.

---

## R03 — Không phát minh layout khi đã có rule

Nếu requirement phù hợp với một nguyên tắc đã có:

> MUST áp dụng nguyên tắc đó.

Không được thay đổi chỉ vì:

- component library có layout khác;
- developer thích layout khác;
- AI thấy layout khác đẹp hơn;
- framework hỗ trợ layout khác dễ hơn.

---

# 4. DESIGN PHILOSOPHY

## R04 — Task-first

UI phải được tổ chức theo **nhiệm vụ người dùng**, không phải theo component.

Thứ tự tư duy:

```text
USER TASK
    ↓
SUBJECT / CONTEXT
    ↓
WORK
    ↓
ACTION
    ↓
RESULT
```

Không thiết kế theo kiểu:

```text
Button
Input
Table
ComboBox
...
```

rồi mới cố ghép thành workflow.

---

# 5. INFORMATION HIERARCHY

UI phải có hierarchy rõ ràng:

```text
COMMAND
   ↓
SUBJECT / FILTER
   ↓
WORK
   ↓
SECONDARY ACTION
```

Trong đó:

### Command

Là hành động cấp cao của task.

Ví dụ:

```text
Save
Register
Delete
Execute
New
Navigate
```

### Subject / Filter

Xác định:

```text
đối tượng đang làm việc
phạm vi dữ liệu
điều kiện tìm kiếm
```

### Work

Là vùng người dùng thực sự:

```text
nhập dữ liệu
chỉnh sửa
xem dữ liệu
tìm kiếm
chọn dữ liệu
xử lý bảng
```

---

# 6. LAYOUT PRINCIPLES

## R05 — Command và Work phải tách biệt

Không trộn command-level action với content-level control nếu chúng có semantic khác nhau.

```text
COMMAND ≠ WORK
```

---

## R06 — Full-screen command ở phía trên

Với UI dạng full-screen:

```text
┌──────────────────────────────┐
│ COMMAND                      │
├──────────────────────────────┤
│                              │
│ WORK                         │
│                              │
└──────────────────────────────┘
```

Command chính nằm ở vùng trên.

---

## R07 — Dialog command ở phía dưới

Dialog:

```text
┌──────────────────────────────┐
│ BODY                         │
│                              │
│                              │
├──────────────────────────────┤
│ PRIMARY       CANCEL         │
└──────────────────────────────┘
```

Không áp dụng layout full-screen command vào dialog một cách máy móc.

---

## R08 — Subject và Work phải có hierarchy

Khi task yêu cầu chọn một subject rồi thao tác trên subject đó:

```text
SUBJECT
   ↓
WORK
```

Ví dụ:

```text
(List) → Detail
(Picker) → Form
(Filter) → Result
```

---

# 7. FORM PRINCIPLES

## R09 — Label và Control

Default grammar:

```text
Label    Control
```

Ví dụ:

```text
Code*    [__]
Name*    [______]
Type     [▼____]
Memo     [........]
```

Label nằm bên trái, control bên phải là baseline.

---

## R10 — Field width phải phản ánh semantic

Không dùng một width chung cho mọi field.

```text
Code
 ↓
SHORT

Name
 ↓
MEDIUM

Description / Memo
 ↓
LONG
```

Baseline quan sát được:

```text
Label ≈ 95–120px
```

Đây là guideline, không phải hard-coded pixel rule.

---

# 8. CONTROL SELECTION

Control phải được chọn dựa trên **data semantic**.

## R11 — Free text

```text
Free text
→ Input
```

---

## R12 — Long text

```text
Long text
→ Multiline / Textarea
```

---

## R13 — Closed catalog

Nếu user chọn từ một tập giá trị nhỏ và tương đối ổn định:

```text
Closed catalog
→ Select
```

---

## R14 — Large searchable set

Nếu tập lựa chọn lớn:

```text
Large entity set
→ Picker / Search dialog
```

Không dùng combo hàng nghìn item.

---

## R15 — Independent boolean

Nếu các flag độc lập:

```text
☐ Checkbox
```

Ví dụ:

```text
☐ Active
☐ Notify
☐ Required
```

---

## R16 — Exclusive choices

Nếu user chỉ được chọn một trong một số ít lựa chọn:

```text
○ Radio
```

---

## R17 — Explicit ON/OFF mode

Nếu semantic là một trạng thái ON/OFF:

```text
[⟷] Switch
```

Switch được ưu tiên khi interaction mang ý nghĩa bật/tắt.

---

## R18 — Multiple records

Nếu dữ liệu có:

```text
multiple rows
+
multiple columns
```

thì dùng:

```text
Table / Grid
```

---

# 9. BUTTON SEMANTICS

## R19 — Primary

Primary đại diện cho hành động chính của task.

```text
[PRI]
```

Ví dụ:

```text
Save
Register
Update
Execute
Decide
```

---

## R20 — Destructive

Destructive đại diện cho hành động có tác động phá hủy.

```text
[DES]
```

Ví dụ:

```text
Delete
Remove
Discard
```

---

## R21 — Secondary

Các hành động phụ:

```text
[SEC]
```

Ví dụ:

```text
Export
Copy
Optional operation
```

---

## R22 — New / Create

```text
[NEW]
```

Dùng khi user chuyển sang create mode hoặc bắt đầu một record mới.

---

## R23 — Navigation

```text
[NAV]
```

Chỉ dùng khi action thực sự là navigation.

Không dùng tab để giả lập navigation giữa những context không thuộc cùng một task.

---

# 10. BUTTON PRIORITY

## R24 — Primary trước Destructive

Khi cùng một nhóm command:

```text
[PRI] → [DES]
```

Không:

```text
[DES] → [PRI]
```

---

## R25 — Dialog Primary trước Cancel

```text
[PRI] [Cancel]
```

Không:

```text
[Cancel] [PRI]
```

---

## R26 — Destructive phải được gate

Delete/remove SHOULD chỉ active khi:

```text
target selected
+
permission valid
```

Nếu operation nguy hiểm:

```text
select
 ↓
confirm
 ↓
delete
```

---

# 11. SEARCH PRINCIPLES

Search không phải lúc nào cũng là screen-level command.

## R27 — Search thuộc Work khi search phục vụ Work

Default:

```text
Z-WORK
 ├─ Filter
 ├─ [RUN]
 └─ Result
```

Không mặc định:

```text
Z-CMD
 └─ [RUN Search]
```

---

## R28 — Search phải gắn với result

Canonical flow:

```text
Filter
 ↓
Run
 ↓
Result
```

Không thiết kế search mà không thể hiện rõ result context.

---

# 12. TABLE PRINCIPLES

## R29 — Single selection

Nếu user chọn một record:

```text
Select
 ↓
Load / Inspect / Edit
```

---

## R30 — Multi-selection

Nếu user chọn nhiều record:

```text
☐ rows
 ↓
Batch action
```

Primary batch action SHOULD chỉ enabled khi:

```text
selected rows >= 1
```

---

## R31 — Double-click không phải standard

Không được tự động coi:

```text
double-click row
```

là chuẩn để edit.

Chỉ dùng khi requirement hoặc design context xác định rõ.

---

## R32 — Action column không phải default

Nếu action có tính screen-level:

```text
Z-CMD
```

được ưu tiên hơn việc nhét action vào từng row.

---

# 13. DIALOG PRINCIPLES

Dialog phù hợp với:

```text
small focused task
selection
setting
confirmation
message
```

Không nên dùng dialog cho workflow quá lớn chỉ vì muốn tránh tạo screen.

---

## R33 — Selection dialog

Canonical:

```text
BODY
 ↓
Selection
 ↓
[PRI Decide] [Cancel]
```

---

## R34 — Setting dialog

Canonical:

```text
BODY
 ↓
Fields
 ↓
[PRI Save] [Cancel]
```

---

## R35 — Message dialog

Message dialog phải thể hiện rõ:

```text
message
+
required decision/action
```

Không dùng toast cho tình huống yêu cầu user phải quyết định.

---

# 14. STATE PRINCIPLES

UI phải được thiết kế theo state, không chỉ theo static layout.

Baseline:

```text
initial
 ↓
loading
 ↓
loaded / empty
 ↓
selected
 ↓
editing
 ↓
saving
 ↓
success
  ↘
   error
```

Không phải UI nào cũng cần toàn bộ state.

---

# 15. ENABLEMENT RULES

## R36 — Primary

Primary SHOULD enabled khi:

```text
required input valid
+
UI constraints valid
+
required selection exists
```

Baseline:

```text
errors.isEmpty
```

---

## R37 — Delete

Delete SHOULD enabled khi:

```text
selected target
+
authorized
```

---

## R38 — Batch

Batch action SHOULD enabled khi:

```text
selected count >= 1
```

---

## R39 — Create/Edit

Các field có semantic identity như code có thể:

```text
create mode → editable
edit mode   → locked
```

nếu business semantics yêu cầu identity bất biến.

---

# 16. VALIDATION PRINCIPLES

Validation có nhiều tầng.

```text
UI validation
      ↓
Application validation
      ↓
Domain validation
```

---

## R40 — UI validation

UI chịu trách nhiệm:

```text
required
format
basic range
field-level constraints
immediate feedback
```

---

## R41 — Business validation

Business rule không được chỉ tồn tại trong UI.

Ví dụ:

```text
UI:
"field bắt buộc"

Domain:
"record không được trùng business key"
```

---

## R42 — Field error

Lỗi thuộc field SHOULD được thể hiện gần field.

---

## R43 — Business error

Lỗi business có thể được trả về từ Application/Domain và hiển thị thành message phù hợp.

---

# 17. EVENT PRINCIPLES

Mọi interaction quan trọng phải xác định được:

```text
USER
 ↓
CONTROL
 ↓
EVENT
 ↓
STATE
 ↓
APPLICATION
 ↓
DOMAIN
 ↓
DATA
 ↓
RESULT
```

Ví dụ:

```text
User click Save
 ↓
[PRI]
 ↓
saving
 ↓
Save command
 ↓
Domain.save()
 ↓
Repository
 ↓
success / error
 ↓
UI refresh
```

---

# 18. DDD PRINCIPLES

## R44 — UI

UI chịu trách nhiệm:

```text
layout
presentation
interaction
UI state
basic validation
API invocation
message display
```

UI không chịu trách nhiệm:

```text
business invariant
persistence
aggregate lifecycle
business transaction
```

---

## R45 — Application

Application chịu trách nhiệm:

```text
use case
command
query
orchestration
```

---

## R46 — Domain

Domain chịu trách nhiệm:

```text
business rule
invariant
aggregate behavior
domain decision
```

---

## R47 — Repository

Repository chịu trách nhiệm:

```text
persistence
data retrieval
external data access
```

---

# 19. WRITE / READ PRINCIPLE

## Write

```text
UI
 ↓
Application
 ↓
Domain
 ↓
Repository
```

UI không được trực tiếp persist business data.

---

## Read

Read có thể mỏng hơn:

```text
UI
 ↓
Query / Finder
 ↓
Repository / API
```

Nhưng UI vẫn không được tự truy cập persistence layer.

---

# 20. RESPONSIBILITY RULE

Mỗi logic phải có một nơi chịu trách nhiệm rõ ràng.

```text
UI
→ presentation

Application
→ use case

Domain
→ business rule

Repository
→ persistence
```

Không duplicate business rule ở nhiều layer chỉ để UI tiện xử lý.

---

# 21. LAYOUT ABSTRACTION

Layout phải được mô tả bằng semantic zone:

```text
Z-CMD
Z-SUB
Z-WORK
Z-AUX
Z-DLG-BODY
Z-DLG-CMD
```

Không mô tả design bằng framework class.

Correct:

```text
Z-CMD
Z-WORK
```

Incorrect:

```text
#functions-area
.some-css-class
<button class="...">
```

---

# 22. FRAMEWORK INDEPENDENCE

Design language MUST độc lập implementation.

Không được để framework quyết định semantic UI.

Đúng:

```text
Semantic requirement
 ↓
SDL rule
 ↓
Control
 ↓
Framework component
```

Không:

```text
Framework component
 ↓
ép requirement vào component
```

---

# 23. EXCEPTION RULE

Nếu không thể áp dụng rule:

> Không được phá rule âm thầm.

Phải ghi:

```text
Exception
Reason
Impact
Alternative
```

Ví dụ:

```text
Exception:
Command placement khác baseline.

Reason:
Task-specific interaction yêu cầu.

Impact:
Dialog không dùng command placement mặc định.

Alternative:
Giữ hierarchy Primary → Secondary.
```

---

# 24. ANTI-PATTERN

Không được:

```text
✗ Thiết kế từ component trước rồi mới nghĩ task

✗ Tự phát minh layout khi đã có rule

✗ Search lại source chỉ để xác nhận rule đã có

✗ Đặt Destructive trước Primary

✗ Đặt Cancel trước Primary trong decision dialog

✗ Dùng combo cho tập entity quá lớn

✗ Dùng sidebar chỉ vì đẹp

✗ Dùng double-click như interaction mặc định

✗ Nhét business rule vào UI

✗ Persist trực tiếp từ UI

✗ Dùng toast làm cơ chế duy nhất cho mọi message

✗ Đưa framework class vào wireframe

✗ Code trước khi xác định layout và interaction

✗ Tạo zone mới mà không có lý do
```

---

# 25. WIREFRAME LANGUAGE

Wireframe chỉ thể hiện:

```text
layout
hierarchy
semantic control
interaction
state
```

Glyph:

```text
[PRI]      Primary
[DES]      Destructive
[SEC]      Secondary
[NEW]      New
[NAV]      Navigation
[RUN]      Search / Execute

[__]       Short input
[______]   Medium input
[........] Multiline

[▼____]    Select
☐          Checkbox
○          Radio
[⟷]        Switch

(List)
«Picker»
{Tabs}
TABLE
GRID
```

Không đưa:

```text
class
framework
library
API name
database name
```

vào wireframe.

---

# 26. DESIGN DETAIL RULE

Khi áp dụng SDL ở mức chi tiết, phải trả lời được cho **từng thành phần**:

```text
1. Thành phần này phục vụ task nào?

2. Nó thuộc zone nào?

3. Nó là loại control gì?

4. Tại sao chọn control này?

5. Nó có required không?

6. Width semantic là gì?

7. State nào làm nó enabled/disabled?

8. Event nào xảy ra khi user thao tác?

9. Event gọi Application operation nào?

10. Business rule nằm ở đâu?

11. Sau operation UI chuyển state nào?

12. Có message không?

13. Có selection dependency không?

14. Có destructive dependency không?

15. Có exception không?
```

Đây là mức detail tối thiểu khi một UI được thiết kế theo SDL.

---

# 27. DESIGN REASONING ORDER

Khi phải quyết định UI:

```text
1. WHAT
   User cần làm gì?

2. WHO / SUBJECT
   User đang thao tác trên đối tượng nào?

3. CONTEXT
   Phạm vi / filter / subject là gì?

4. WORK
   User nhập / xem / chọn / xử lý gì?

5. ACTION
   Primary / destructive / secondary là gì?

6. CONTROL
   Control semantic nào phù hợp?

7. STATE
   Khi nào enabled / disabled / loading / error?

8. EVENT
   User action dẫn đến operation nào?

9. DOMAIN
   Business rule nằm ở đâu?

10. RESULT
   UI phản hồi thế nào?
```

Không đảo thứ tự thành:

```text
Component
 ↓
Layout
 ↓
Business
```

---

# 28. RESEARCH-DERIVED DESIGN PRINCIPLES

Các nguyên tắc dưới đây là kết quả đã được xác nhận từ nghiên cứu và được xem là **core design DNA**:

| ID | Rule |
|---|---|
| GP01 | Command zone tách khỏi Work zone |
| GP02 | Full-screen command ở TOP; dialog command ở BOTTOM |
| GP03 | Form Label LEFT, Control RIGHT |
| GP04 | Primary trước Destructive |
| GP05 | Select subject trước khi edit/act |
| GP06 | Width theo semantic: code ngắn / name vừa / memo dài |
| GP07 | Catalog nhỏ → Select; free text → Input; tập lớn → Picker/Dialog |
| GP08 | Flag độc lập → Checkbox; exclusive ít → Radio/Switch |
| GP09 | UI orchestrate; business persistence/invariant không nằm ở UI |
| GP10 | Ưu tiên pattern đã xác lập trước khi invent layout |
| GP11 | Primary enable khi valid; Delete khi selected |
| GP12 | Search-run thuộc Work/Aux khi nó phục vụ work operation |

Đây là **core rules**.

Các rule khác trong tài liệu này được xây dựng để làm rõ và operationalize 12 nguyên tắc trên.

---

# 29. UK MAPPING — IMPLEMENTATION ONLY

Phần này không phải design rule.

Chỉ dùng khi implementation target là UK.

| SDL | UK implementation |
|---|---|
| Command | `#functions-area` |
| Work | `#contents-area` |
| Dialog command | `#functions-area-bottom` |
| Primary | `.proceed` |
| Destructive | `.danger` |
| Form label | `ntsFormLabel` |
| Text input | `ntsTextEditor` |
| Combo | `ntsComboBox` |
| Table/Grid | `ntsGridList` |
| Master list | `ntsListComponent` / shared list |
| Picker | CCG shared component |
| Shell | `master/base.xhtml` / `dialog.xhtml` |
| Frontend | Facelets + Knockout |
| Backend | WS → CommandHandler/Finder → Domain → Jpa |

UK implementation MUST follow SDL semantics.

Không được ngược lại.

---

# 30. REVIEW RULE

Khi review một UI, kiểm tra theo thứ tự:

```text
[ ] Task rõ?
[ ] Information hierarchy rõ?
[ ] Command / Work tách biệt?
[ ] Layout đúng hierarchy?
[ ] Subject / Filter đúng vị trí?
[ ] Control đúng semantic?
[ ] Width đúng semantic?
[ ] Primary trước Destructive?
[ ] Selection dependency rõ?
[ ] Search đúng context?
[ ] State rõ?
[ ] Validation đúng layer?
[ ] Event mapping rõ?
[ ] Application boundary đúng?
[ ] Domain responsibility đúng?
[ ] Không persist từ UI?
[ ] Không có unexplained exception?
[ ] Wireframe không chứa framework implementation?
```

Kết quả:

```text
PASS
WARN
NG
UNKNOWN
```

---

# 31. FINAL RULE

Toàn bộ SDL có thể rút thành:

```text
TASK
 ↓
HIERARCHY
 ↓
LAYOUT
 ↓
CONTROL
 ↓
ACTION
 ↓
STATE
 ↓
EVENT
 ↓
APPLICATION
 ↓
DOMAIN
 ↓
RESULT
```

Và nguyên tắc quan trọng nhất:

> **Không bắt đầu UI từ component.**
>
> **Bắt đầu từ task của người dùng, xác định hierarchy, áp dụng layout rule, chọn control theo semantic, xác định action/state/event, sau đó mới chuyển sang framework implementation.**

---

# 32. RULE CHO SKILL XÂY DỰNG UI

Skill xây dựng UI khi đọc tài liệu này MUST hiểu:

```text
SDL không phải tài liệu tham khảo.
SDL là constraint.

SDL không yêu cầu research lại.
SDL là kết quả của research.

SDL không yêu cầu AI tự suy luận lại pattern.
SDL đã chứa pattern và nguyên tắc đã được xác lập.

SDL không quyết định framework.
SDL quyết định semantic design.

Framework chỉ là implementation của SDL.
```

Flow cuối cùng:

```text
SDL RULE
   ↓
USER REQUIREMENT
   ↓
UI DESIGN
   ↓
WIREFRAME
   ↓
EVENT / STATE / DDD
   ↓
APPROVAL
   ↓
FRAMEWORK IMPLEMENTATION
```

**Không được đảo ngược flow này.**

---

# 33. COMPLETION

```text
[✓] Research result đã được chuyển thành rule
[✓] Không yêu cầu research lại
[✓] Portable, không phụ thuộc framework
[✓] Layout rule
[✓] Control rule
[✓] Button rule
[✓] Form rule
[✓] Table rule
[✓] Search rule
[✓] Dialog rule
[✓] State rule
[✓] Validation rule
[✓] Event rule
[✓] DDD rule
[✓] Exception rule
[✓] Review rule
[✓] UK chỉ là implementation mapping
```

> **Screen Design Language = Source of Truth cho UI Design.**
>
> **Mọi UI-building skill phải áp dụng rule này trước khi thiết kế và code.**