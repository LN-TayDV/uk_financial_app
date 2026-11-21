# Screen Design Language — FINAL (Single Source of Truth)

> **SoT duy nhất cho thiết kế UI mọi màn hình.**
> Thống nhất từ 2 file archive (`archive/docs/ui-reference/`):
> (1) *Screen Design Language — Authoritative UI Design Rules* · (2) *SCREEN_DESIGN_LANGUAGE (FINAL)*.
> Gộp thêm: Prompt hội tụ nguyên tắc · Prompt UI Philosophy/Layout · SCREEN_DESIGN_LANGUAGE corpus.
>
> **Archive originals = history. File này là canonical.**
>
> **Không research lại. Không invent layout khi đã có pattern. Không bắt đầu từ component.**
> Framework (Facelets/Knockout/Vue/React/…) chỉ là lớp implement.

```text
REQUIREMENT
    ↓
SDL RULES (file này)
    ↓
CHỌN PATTERN
    ↓
ASCII WIREFRAME
    ↓
SLOT + BINDING (Event → App → Domain)
    ↓
APPROVAL
    ↓
IMPLEMENTATION
```

SDL là **nền tảng UI** cho skill `/step-3` (thiết kế màn hình) và `/step-5` (code):
mọi wireframe SPEC §4, Vue component, store đều phải trace được về pattern + rule ở đây
trước khi approve / code.

---

# PHẦN I — AUTHORITY & CONSTRAINT

## R01 — File này là constraint

Skill/AI/Developer MUST tuân theo. Không được:

```text
Requirement → AI tự nghĩ layout → Code
```

Phải:

```text
Requirement → SDL rules → Design → Wireframe → Implementation
```

## R02 — Không research lại rule đã chốt

Nếu SDL đã định nghĩa một nguyên tắc, không được quay lại source code để tự xác định lại.
Ví dụ đã chốt `Primary trước Destructive` → không search source để đổi thứ tự button.

## R03 — Có pattern thì MUST dùng

Không đổi vì framework khác / "đẹp hơn" / quen tay / component library có layout khác /
framework support dễ hơn. Nếu requirement phù hợp với nguyên tắc đã có → MUST áp dụng.

## R04 — Exception phải ghi rõ

```text
Exception | Reason | Impact | Alternative
```

Không phá rule âm thầm.

## SDL là constraint, không phải reference

```text
SDL không phải tài liệu tham khảo.        SDL là constraint.
SDL không yêu cầu research lại.           SDL là kết quả của research.
SDL không yêu cầu AI tự suy luận lại.     SDL đã chứa pattern đã xác lập.
SDL không quyết định framework.           SDL quyết định semantic design.
Framework chỉ là implementation của SDL.
```

Flow cuối cùng (không đảo):

```text
SDL RULE → USER REQUIREMENT → UI DESIGN → WIREFRAME
→ EVENT / STATE / DDD → APPROVAL → FRAMEWORK IMPLEMENTATION
```

---

# PHẦN II — NGHIÊN CỨU ĐÃ XONG (evidence, KHÔNG chạy lại)

Corpus: **502** `index.xhtml` (uk.com). Templates: base **201** · dialog **263** · sidebar **5** · other/thin host **33**.
Đã phủ mọi prefix: cmm 98 · ccg 93 · cps 68 · cmf 53 · cdl 41 · cas 30 · elm 22 · link 15 · kcp 14 · cli 9 · …

| Pattern quan sát | Số màn |
|------------------|------:|
| `#contents-area` | 446 |
| `proceed` (Primary) | 337 |
| `ntsFormLabel` | 262 |
| `#functions-area-bottom` | 205 |
| `#functions-area` | 201 |
| ValidatorScript | 181 |
| ntsTextEditor | 171 |
| ntsGridList | 133 |
| errors.isEmpty | 132 |
| ntsComboBox | 108 |
| danger | 107 |
| ntsCheckBox | 97 |
| ntsSearchBox | 73 |
| ntsSwitchButton | 69 |
| ntsDatePicker | 68 |
| ntsRadioBoxGroup | 65 |
| fixed-flex-layout | 59 |
| FA→CA / CA→FAB | ~182 / ~188 |

Các con số trên là **research evidence**, không phải instruction để skill khác chạy lại việc research.

---

# PHẦN III — PHILOSOPHY & HIERARCHY

## R05 — Task-first

```text
USER TASK → SUBJECT/CONTEXT → WORK → ACTION → RESULT
```

UI tổ chức theo **nhiệm vụ người dùng**, không phải theo component.
Không: liệt kê Button/Input/Table/ComboBox rồi ghép workflow.

## R06 — Information hierarchy

```text
COMMAND → SUBJECT/FILTER → WORK → SECONDARY ACTION
```

- **Command**: hành động cấp cao của task — Save / Register / Delete / Execute / New / Navigate.
- **Subject / Filter**: đối tượng đang làm việc, phạm vi dữ liệu, điều kiện tìm kiếm.
- **Work**: vùng người dùng thực sự — nhập / chỉnh sửa / xem / tìm / chọn / xử lý bảng.

## R07 — Layout tọa độ (CONFIRMED)

```text
FULL SCREEN                              DIALOG
┌──────────────────────────────┐         ┌──────────────────────────────┐
│ Z-CMD ................. TOP  │         │ Z-DLG-BODY                   │
├────────────┬─────────────────┤         │                              │
│ Z-SUB      │ Z-WORK          │         ├──────────────────────────────┤
│ LEFT       │ CENTER/RIGHT    │         │ Z-DLG-CMD [PRI] [Cancel]     │
│            │  (+ Z-AUX)      │         │                      BOTTOM  │
└────────────┴─────────────────┘         └──────────────────────────────┘
```

| Zone | Vai trò |
|------|---------|
| `Z-CMD` | Save / Delete / New / Nav (screen-level) |
| `Z-SUB` | List chọn subject / điều kiện |
| `Z-WORK` | Form / Table / Grid / Tabs |
| `Z-AUX` | Search-run, CTA phụ **trong** work |
| `Z-DLG-BODY` | Nội dung dialog |
| `Z-DLG-CMD` | Decide/Save rồi Cancel |

R05 (zone): `COMMAND ≠ WORK` — không trộn command-level action với content-level control khác semantic.
R06: full-screen command ở TOP. R07: dialog command ở BOTTOM — không áp dụng layout full-screen vào dialog máy móc.
Search-run **không** mặc định trên Z-CMD (R27).

## R08 — Subject / Work hierarchy

Khi task yêu cầu chọn subject rồi thao tác trên subject đó:

```text
SUBJECT → WORK     ví dụ: (List) → Detail · (Picker) → Form · (Filter) → Result
```

---

# PHẦN IV — CORE DNA (GP)

| ID | Rule |
|----|------|
| GP01 | Command tách Work (R05) |
| GP02 | Full-screen CMD TOP; Dialog CMD BOTTOM (R06/R07) |
| GP03 | Label LEFT · Control RIGHT (R09) |
| GP04 | Primary trước Destructive (R24) |
| GP05 | Chọn subject rồi mới edit/act (R08) |
| GP06 | Width: code ngắn / name vừa / memo dài (R10) |
| GP07 | Catalog nhỏ→Select; free text→Input; tập lớn→Picker/Dialog (R11–R14) |
| GP08 | Flag độc lập→☐; exclusive ít→○/[⟷] (R15–R17) |
| GP09 | UI orchestrate; invariant/persist không ở UI (R44) |
| GP10 | Pattern có sẵn trước khi invent (R03) |
| GP11 | PRI enable khi valid; DES khi selected (R36/R37) |
| GP12 | Search-run thuộc Work/Aux (R27) |

Các rule khác trong file này làm rõ và operationalize 12 nguyên tắc trên.

---

# PHẦN V — NGÔN NGỮ VẼ (GLYPH)

Wireframe chỉ thể hiện: layout · hierarchy · semantic control · interaction · state.

```text
[PRI] Primary   [DES] Destructive   [SEC] Secondary
[NEW] New/Clear [NAV] Back          [RUN] Search-run / Execute

[__] code   [______] name   [........] memo
[▼____] select   ☐ check   ○ radio   [⟷] switch
(List)   «Picker»   {Tabs}   TABLE/GRID
```

**Wireframe CẤM:** class CSS, tên framework, tên library, API name, DB name.

### Form grammar (R09/R10)

```text
Label*  [control]
Label*  [__] [______]          ← code+name cùng row (master)
Label ≈ 95–120px (guideline, không phải hard-coded pixel rule)
```

Label nằm bên trái, control bên phải là baseline. Field width phản ánh semantic:
Code → SHORT · Name → MEDIUM · Description/Memo → LONG.

---

# PHẦN VI — CHỌN CONTROL (R11–R18) & BUTTON (R19–R26)

### Control — chọn theo **data semantic**

| Data semantic | Control | Rule |
|---------------|---------|------|
| Free text | `[__] / [______]` Input | R11 |
| Long text | `[........]` Multiline/Textarea | R12 |
| Closed catalog (tập nhỏ, ổn định) | `[▼____]` Select | R13 |
| Large entity set | «Picker» / Selection dialog — **cấm combo hàng nghìn item** | R14 |
| Independent flags | ☐ Checkbox (Active / Notify / Required) | R15 |
| Exclusive few choices | ○ Radio | R16 |
| Explicit ON/OFF mode | [⟷] Switch (ưu tiên hơn checkbox khi semantic bật/tắt) | R17 |
| Multiple rows + columns | TABLE / GRID | R18 |
| Short code list | (List) | — |
| Date | date control | — |

### Button semantics

| Glyph | Ý nghĩa | Ví dụ |
|-------|---------|-------|
| `[PRI]` R19 | Hành động chính của task | Save / Register / Update / Execute / Decide |
| `[DES]` R20 | Hành động phá hủy | Delete / Remove / Discard |
| `[SEC]` R21 | Hành động phụ | Export / Copy / optional operation |
| `[NEW]` R22 | Chuyển create mode / bắt đầu record mới | — |
| `[NAV]` R23 | Navigation thật — không dùng tab giả lập navigation giữa các context khác task | — |

### Button priority

- **R24:** Cùng nhóm command: `[PRI] → [DES]`. Không `[DES] → [PRI]`.
- **R25:** Dialog: `[PRI] [Cancel]`. Không `[Cancel] [PRI]`.
- **R26:** Destructive MUST được gate — chỉ active khi `target selected + permission valid`.
  Operation nguy hiểm: `select → confirm → delete`.

```text
Z-CMD:      [NAV?] [NEW?] [PRI] [DES?] [SEC…]
Z-DLG-CMD:  [PRI] [Cancel]                 ← không Cancel trước PRI

Dialect CRUD phổ biến:
[NEW]→[PRI]→[DES]→[SEC Export]   |   [PRI] only (settings)   |   [PRI]→[DES]
```

---

# PHẦN VII — TAXONOMY → PATTERN

| Type | Khi nào | Pattern |
|------|---------|---------|
| T1 Master-detail CRUD | Sửa 1 bản ghi từ list | **SDL-A** |
| T2 Settings register | Form/tabs, ít delete | **SDL-A** rút gọn / form + [PRI] |
| T3 Operation list | Filter + multi + execute | **SDL-B** |
| T4 Subject + rich form | Picker rồi form phức tạp | **SDL-D** |
| T5 Selection dialog | Trả lựa chọn về parent | **SDL-F** |
| T6 Message/confirm | Thông báo / xác nhận | **SDL-I-msg** |
| T7 Sidebar | Đa đơn vị (hiếm) | **SDL-H** exception |
| T8 Thin host | Embed widget | **SDL-I-host** |
| T9 Batch grid | Ma trận nhiều ô | **SDL-E** |
| T10 Condition editor | Định nghĩa điều kiện + run | **SDL-C** |

---

# PHẦN VIII — PATTERN LIBRARY (ASCII BẮT BUỘC)

## SDL-A — Master List + Detail

**Dùng:** CRUD master. **Không:** batch nhiều dòng; chỉ trả selection.

```text
┌─────────────────────────────────────────────────────────────┐
│ Z-CMD:  [NEW]  [PRI Save]  [DES Delete]  [SEC Export?]      │
├────────────────┬────────────────────────────────────────────┤
│ Z-SUB (List)   │ Z-WORK (Form)                              │
│ ○ item         │ Code* [__]   Name* [______]                │
│ ● item         │ Type  [▼____]                              │
│ ○ item         │ Note  [........]                           │
│ [Filter?]      │                                            │
└────────────────┴────────────────────────────────────────────┘
```

**Flow / State / Binding**

```text
select → Find → bind form
[NEW]  → createMode (unlock code)
[PRI]  → validate → Save command → Domain → Repo → msg → refresh
[DES]  → confirm → Delete → refresh
PRI iff valid | DES iff selected | code lock khi edit existing
```

| Slot | Event | App | Domain |
|------|-------|-----|--------|
| List | select | FindById | Aggregate load |
| Fields | change | UI state | — |
| NEW | click | create mode | — |
| PRI | click | Register/Update | Aggregate save |
| DES | confirm | Delete | Aggregate remove |

**Evidence:** cmm/008, cas/004, cdb/001, oem/002, kal/003… · HIGH

## SDL-B — Filter + Multi Result + Action

```text
┌─────────────────────────────────────────────────────────────┐
│ Z-CMD:  [PRI Execute]  [SEC Add?]                           │
├─────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                     │
│   [RUN Filter........................]                      │
│   ┌────┬──────────┬──────────────────┐                      │
│   │ □  │ Col1     │ Col2             │                      │
│   │ ☑  │ …        │ …                │                      │
│   └────┴──────────┴──────────────────┘                      │
└─────────────────────────────────────────────────────────────┘
```

```text
Filter → Result → ☐≥1 → [PRI] batch command
```

**Evidence:** cli/001, cli/002, cps/006… · HIGH

## SDL-C — Condition Editor + Run

```text
┌─ Z-CMD: [NEW] [PRI Save] [DES] [SEC Copy] ──────────────────┐
├─ Z-SUB ──────┬─ Z-WORK ─────────────────────────────────────┤
│ (List) defs  │ Name [______]  ☐ flags                        │
│              │ ┌─ builder / columns ──────────────────────┐   │
│              │ └──────────────────────────────────────────┘   │
│              │ Z-AUX:            [RUN Search] [SEC Export]    │
└──────────────┴────────────────────────────────────────────────┘
```

**Evidence:** cps/010 · MEDIUM–HIGH

## SDL-D — Subject Picker + Rich Form

```text
┌─ Z-CMD: [NAV?] [PRI Save] [DES?] [SEC…] ────────────────────┐
├─────────────────────────────────────────────────────────────┤
│ Z-SUB: «Picker»                                             │
├───────────┬─────────────────────────────────────────────────┤
│ {Tabs}?   │ Z-WORK: sections / fields                       │
└───────────┴─────────────────────────────────────────────────┘
```

**Evidence:** cps/001, cas/001, cmf/006 · HIGH

## SDL-E — Batch Grid

```text
┌─ Z-CMD: [PRI Register] [SEC Check] [SEC Export] ────────────┐
├─────────────────────────────────────────────────────────────┤
│ «Picker»  Date[__]  Category[▼__]  Mode[⟷]/○                 │
│ ┌─ BATCH GRID ────────────────────────────────────────────┐  │
│ │                                                         │  │
│ └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

**Evidence:** cps/003 · HIGH

## SDL-F — Selection Dialog

```text
┌─ Z-DLG-BODY ────────────────────────────────────────────────┐
│ filters / (List|Tree|Table)                [RUN Search?]    │
├─ Z-DLG-CMD ─────────────────────────────────────────────────┤
│ [PRI Decide]  [Cancel]                                      │
└─────────────────────────────────────────────────────────────┘
```

Trả giá trị về parent. FAB proceed→cancel ≈144 dialog · HIGH
**Evidence:** cdl/002|003|008, qdl/007, cdb/001/b…

## SDL-G — Setting Dialog

```text
┌─ Z-DLG-BODY ────────────────────────────────────────────────┐
│ Label  text / [▼] / ☐ ☐ ☐                                   │
├─ Z-DLG-CMD ─────────────────────────────────────────────────┤
│ [PRI Save]  [Cancel]                                        │
└─────────────────────────────────────────────────────────────┘
```

**Evidence:** cdl/011, cpg/004… · HIGH

## SDL-H — Sidebar (EXCEPTION — 5 màn)

```text
┌─ tabs ─┬─ header [PRI] … ───────────────────────────────────┐
│ Unit   │ left list + actions │ right detail                  │
└────────┴────────────────────────────────────────────────────┘
```

**Cấm mặc định.** Chỉ khi BA bắt buộc đa đơn vị.

## SDL-I — Thin host / Message

```text
HOST:    ┌─ Z-WORK only ─┐
MSG:     ┌─ message ─┐ ┌─ [PRI]/[DES]|[Close] ─┐
CONFIRM: ┌─ message ─┐ ┌─ [PRI] [DES Discard] ─┐   (wizard confirm)
```

Toast **không** thay message cần quyết định.

---

# PHẦN IX — SEARCH · TABLE · DETAIL · DIALOG

### Search (R27/R28 — 3 biến thể hợp lệ)

Search không phải lúc nào cũng là screen-level command. Search thuộc Work khi nó phục vụ Work:

```text
S1  [RUN/Filter] → TABLE                 (SDL-B)
S2  editor → [RUN] đáy panel             (SDL-C)
S3  «Picker» → FORM/GRID                 (SDL-D/E)
```

Canonical flow: `Filter → Run → Result`. Không thiết kế search mà không thể hiện rõ result context.
Không mặc định `Z-CMD → [RUN Search]`.

### Table (R29–R32)

| Select | Hành vi |
|--------|---------|
| Single | `Select → Load / Inspect / Edit` (SDL-A) |
| Multi ☐ | Batch action; `[PRI]` batch chỉ enabled khi `selected rows ≥ 1` |
| Double-click edit | **Không chuẩn** (R31) — chỉ khi requirement/BA xác định rõ |
| Action column | Không default (R32); action screen-level → ưu tiên Z-CMD |

### Detail / Edit

```text
Thường CÙNG màn list (SDL-A), không tách "detail page" trừ khi BA yêu cầu.
Create: [NEW] unlock keys | Update: lock keys | Sub: SDL-F/G | Batch: SDL-E
```

R39: field có semantic identity (code) có thể `create mode → editable / edit mode → locked` nếu business semantics yêu cầu identity bất biến.

### Dialog (R33–R35)

Dialog phù hợp: small focused task · selection · setting · confirmation · message.
Không dùng dialog cho workflow quá lớn chỉ vì muốn tránh tạo screen.

| Loại | Canonical |
|------|-----------|
| R33 Selection | `BODY → Selection → [PRI Decide] [Cancel]` |
| R34 Setting | `BODY → Fields → [PRI Save] [Cancel]` |
| R35 Message | Phải thể hiện rõ `message + required decision/action` — **không dùng toast cho tình huống yêu cầu user quyết định** |

### Dialog vs Screen vs Tab

| Nhu cầu | Chọn |
|---------|------|
| Selection / setting / confirm nhỏ | Dialog |
| CRUD sâu / nhiều section | Full screen |
| Nhiều ngữ cảnh **cùng** subject | {Tabs} |
| Sang chương trình khác | [NAV] — không giả tab |

---

# PHẦN X — STATE · ENABLEMENT · VALIDATION · EVENT · DDD

### State machine

```text
initial → loading → loaded|empty → selected → editing → saving → success
                                                              ↘ error
```

Không phải UI nào cũng cần toàn bộ state. UI phải được thiết kế theo state, không chỉ static layout.

### Enablement (R36–R39)

| Control | Enable rule |
|---------|-------------|
| `[PRI]` R36 | `required input valid + UI constraints valid + required selection exists` — baseline: `errors.isEmpty` |
| `[DES]` R37 | `selected target + authorized` |
| Batch `[PRI]` R38 | `selected count ≥ 1` |
| Identity code R39 | create → editable / edit → locked (nếu identity bất biến) |

### Validation layers (R40–R43)

```text
UI validation (required / format / basic range / field-level / immediate feedback)
   → Application validation (use-case)
     → Domain validation (invariant / business key)
```

- R41: Business rule không được chỉ tồn tại trong UI. UI: "field bắt buộc" — Domain: "record không được trùng business key".
- R42: Field error SHOULD thể hiện **gần field**.
- R43: Business error có thể trả về từ Application/Domain → hiển thị thành message phù hợp (message dialog).

### Event chain (mọi tương tác quan trọng)

```text
USER → CONTROL → EVENT → UI STATE
                          → APPLICATION
                          → DOMAIN
                          → REPOSITORY/API
                          → RESULT (refresh / message)
```

Ví dụ:

```text
User click Save → [PRI] → saving → Save command → Domain.save()
→ Repository → success / error → UI refresh
```

### Layer responsibility (R44–R47)

| Layer | Được | Không |
|-------|------|-------|
| UI R44 | layout, presentation, interaction, UI state, basic validation, API invocation, message display | business invariant, persistence, aggregate lifecycle, business transaction |
| Application R45 | use case, command, query, orchestration | — |
| Domain R46 | business rule, invariant, aggregate behavior, domain decision | UI layout |
| Repository R47 | persistence, data retrieval, external data access | — |

**Write:** `UI → Application → Domain → Repository` — UI không được trực tiếp persist business data.
**Read:** `UI → Query/Finder → Repository/API` (có thể mỏng) — UI vẫn không được tự truy cập persistence layer.

Mỗi logic phải có một nơi chịu trách nhiệm rõ ràng. Không duplicate business rule ở nhiều layer chỉ để UI tiện xử lý.

---

# PHẦN XI — DECISION TREE (một chỗ)

```text
1) Task là gì?
2) CRUD 1 master?              → SDL-A
   Filter + batch?             → SDL-B
   Condition defs + run?       → SDL-C
   Pick subject + rich form?   → SDL-D
   Batch matrix?               → SDL-E
   Return selection?           → SDL-F
   Small settings?             → SDL-G
   Sidebar đa đơn vị?          → SDL-H (exception)
   Host / message?             → SDL-I
3) Control? → §VI
4) Buttons? → §VI
5) Search? → S1/S2/S3
6) Vẽ ASCII → Slot → Binding → Review → Code
```

---

# PHẦN XII — DESIGN DETAIL PROTOCOL (tối thiểu từng thành phần)

Với **mỗi** control/button trên wireframe trả lời:

```text
1.  Phục vụ task nào?
2.  Thuộc zone nào?
3.  Loại control?
4.  Vì sao chọn control này?
5.  Required không?
6.  Width semantic?
7.  Enabled/disabled khi nào?
8.  Event gì khi user thao tác?
9.  Event gọi Application operation nào?
10. Business rule nằm ở đâu?
11. Sau operation UI chuyển state nào?
12. Có message không?
13. Có selection dependency không?
14. Có destructive dependency không?
15. Có exception không?
```

### Reasoning order

```text
WHAT → WHO/SUBJECT → CONTEXT → WORK → ACTION
  → CONTROL → STATE → EVENT → DOMAIN → RESULT
```

Không đảo thành `Component → Layout → Business`.

---

# PHẦN XIII — OUTPUT BẮT BUỘC KHI THIẾT KẾ MÀN MỚI

```text
## Design Output
### 1. Task (1 câu)
### 2. Pattern: SDL-_  (Type T_)
### 3. Wireframe (ASCII + zones + glyphs)
### 4. Why (vì sao zone/control)
### 5. Slot sheet
| Slot | Zone | Glyph | Required | Width | Enable rule |
### 6. Binding sheet
| Slot | Event | App | Domain | Next UI state | Message |
### 7. Exceptions
### 8. Review checklist PASS/WARN/NG
```

---

# PHẦN XIV — FAQ (trả lời trước khi code)

| Câu hỏi | Trả lời SDL |
|---------|-------------|
| Input hay Combo? | Free text→Input; catalog đóng→Combo; tập lớn→Picker/SDL-F |
| Checkbox hay Radio? | Độc lập→☐; exclusive→○; ON/OFF→[⟷] |
| Search button đâu? | Z-AUX/Work (S1–S3), không mặc định Z-CMD |
| Add/New đâu? | Z-CMD `[NEW]` (master) hoặc mở SDL-F/G |
| Delete đâu? | Z-CMD sau `[PRI]`, gated + confirm |
| Save đâu? | Full: Z-CMD TOP; Dialog: Z-DLG-CMD trước Cancel |
| Click row? | Single→load detail; Multi→selection cho batch |
| Double-click edit? | Không chuẩn |
| Dialog hay screen? | §IX |
| Tab khi nào? | Đa ngữ cảnh cùng subject |
| Button disabled? | §X enablement |
| Inline edit? | Form phải SDL-A / grid SDL-E — không mặc định cell-edit web |
| Business logic đâu? | Domain (+ App orchestration) |
| Tuyệt đối không? | §XV anti-patterns |

---

# PHẦN XV — ANTI-PATTERNS

```text
✗ Thiết kế từ component trước task
✗ Invent layout khi đã có SDL-*
✗ Research lại rule đã chốt
✗ DES trước PRI | Cancel trước PRI
✗ Combo nghìn entity
✗ Sidebar mặc định
✗ Double-click mặc định
✗ Business rule / persist trong UI
✗ Toast thay mọi message quyết định
✗ Framework class trong wireframe
✗ Code trước wireframe + binding
✗ Zone mới không lý do
✗ Search-run là primary duy nhất trên Z-CMD, Save bị chôn
✗ Thin host (link) copy làm CRUD chrome
```

### Exceptions đã biết (không nâng thành rule)

| Case | Ghi chú |
|------|---------|
| Dialog FA top bất thường | ccg/005/b |
| FAB proceed+danger confirm | wizard/confirm |
| Close-only FAB | một số message dialog |
| Sidebar | đúng 5 màn |
| Không Z-CMD | link/*, kcp demo |
| CRUD New-first vs Proceed-first | cả hai hợp lệ |

---

# PHẦN XVI — WORKED EXAMPLE ĐẦY ĐỦ

## Task: Quản lý Nhân viên (master)

**Pattern:** SDL-A / T1

### Wireframe

```text
Employee Master
┌─────────────────────────────────────────────────────────────┐
│ Z-CMD: [NEW] [PRI Save] [DES Delete] [SEC Export]           │
├────────────────┬────────────────────────────────────────────┤
│ Z-SUB          │ Z-WORK                                     │
│ (List)         │ EmpCode* [__]   Name* [______]             │
│ ○ E001         │ Status ○ Active ○ Leave                    │
│ ● E002         │ Dept [▼____]  (hoặc «Picker» nếu lớn)      │
│ ○ E003         │ Note [........]                            │
│ [Filter___]    │                                            │
└────────────────┴────────────────────────────────────────────┘
```

### Slot + Binding

| Slot | Glyph | Req | Enable | Event | App | Domain | Next |
|------|-------|-----|--------|-------|-----|--------|------|
| List | (List) | — | — | select | GetEmployee | Employee | load form; DES on |
| EmpCode | [__] | Y | create only | change | UI | EmpCode VO | — |
| Name | [______] | Y | always | change | UI | Name | — |
| Status | ○ | Y | always | change | UI | Status | — |
| Dept | [▼]/«Picker» | Y | always | change | UI | DeptId | — |
| Note | [........] | N | always | change | UI | Memo | — |
| NEW | [NEW] | — | — | click | — | — | createMode |
| PRI | [PRI] | — | valid | click | SaveEmployee | Employee.save | msg+refresh |
| DES | [DES] | — | selected | confirm | DeleteEmployee | remove | msg+refresh |
| Export | [SEC] | — | — | click | ExportEmployees | — | file |

### Event diagram

```text
(List) select ──► GetEmployee ──► form
[PRI] click ──► valid? ──► SaveEmployee ──► Domain ──► Repo ──► Msg ──► refresh
```

---

# PHẦN XVII — REVIEW CHECKLIST

Kiểm tra theo thứ tự:

```text
[ ] Task rõ
[ ] Pattern SDL đúng taxonomy
[ ] Hierarchy Command/Subject/Work đúng
[ ] ASCII wireframe đủ zone
[ ] Control đúng semantic
[ ] Width đúng semantic
[ ] PRI trước DES; Dialog PRI trước Cancel
[ ] Search đúng S1/S2/S3
[ ] State + enable rõ
[ ] Validation đúng layer
[ ] Binding Event→App→Domain đủ
[ ] Không persist từ UI
[ ] Không framework trong wireframe
[ ] Exception có ghi (nếu có)
[ ] FAQ §XIV trả lời được
```

Kết quả: `PASS` | `WARN` | `NG` | `UNKNOWN`

---

# PHẦN XVIII — UK IMPLEMENTATION MAP (không phải design rule)

Chỉ dùng khi implementation target là UK. UK MUST follow SDL semantics — không ngược lại.

| SDL | UK |
|-----|-----|
| Z-CMD | `#functions-area` |
| Z-WORK/SUB | `#contents-area` (+ `fixed-flex-layout-left/right`) |
| Z-DLG-CMD | `#functions-area-bottom` |
| [PRI]/[DES] | `.proceed` / `.danger` |
| Label\|Input | `ntsFormLabel` + `ntsTextEditor` / Combo / … |
| Table | `ntsGridList` (+ Ignite) |
| (List) | KCP `ntsListComponent` / share |
| «Picker» | CCG `view/ccg/share` / `#ccgcomponent` |
| Shell | `master/base.xhtml` \| `dialog.xhtml` |
| FE | Facelets + Knockout |
| BE | WS → CommandHandler/Finder → Domain → Jpa |

> Với /step-5 (Vue-TS target): zone semantics map sang Vue component tree —
> Z-CMD → FunctionBar/PageHeader action zone; Z-WORK → view body; Z-DLG-* → dialog component footer.
> Ngữ nghĩa SDL là constraint; Vue component chỉ là implementation.

---

# PHẦN XIX — GRAMMAR + FINAL

```text
FULL   ::= Z-CMD + (Z-SUB)? + Z-WORK(+Z-AUX)?
DIALOG ::= Z-DLG-BODY + Z-DLG-CMD
FORM   ::= (Label + Control+)+
TABLE  ::= Header + Rows + (multi)?
```

```text
TASK → HIERARCHY → LAYOUT → CONTROL → ACTION
    → STATE → EVENT → APPLICATION → DOMAIN → RESULT
```

> **Không bắt đầu từ component. Bắt đầu từ task → hierarchy → pattern → wireframe → binding → rồi mới framework.**

```text
[✓] Authority rules
[✓] Corpus evidence (đã chốt)
[✓] Philosophy + GP DNA
[✓] Zones + glyphs
[✓] Control/Button/Search/Table/Dialog
[✓] Full SDL-A…I ASCII patterns
[✓] State/Event/Validation/DDD
[✓] Decision tree + FAQ
[✓] Detail protocol 15 câu
[✓] Output contract + checklist
[✓] Worked example đầy đủ
[✓] UK map phụ lục
[✓] MỘT FILE DUY NHẤT — đủ tạo mọi màn sau này
```

---

# PHỤ LỤC A — FULL RULE REGISTER (R01–R47, traceability)

| ID | Rule |
|----|------|
| R01 | SDL là Source of Truth — Requirement → SDL → Design → Wireframe → Implementation |
| R02 | Không research lại rule đã xác lập |
| R03 | Có rule phù hợp thì MUST dùng — không đổi vì framework/ preference |
| R04 | Exception phải ghi: Exception / Reason / Impact / Alternative |
| R05 | Command ≠ Work — không trộn command-level với content-level control khác semantic |
| R06 | Full-screen: command ở vùng trên, work ở dưới |
| R07 | Dialog: body trên, `[PRI] [Cancel]` dưới — không áp dụng full-screen layout vào dialog |
| R08 | Subject → Work hierarchy khi task cần chọn subject rồi thao tác |
| R09 | Form grammar: Label LEFT, Control RIGHT (baseline) |
| R10 | Field width theo semantic (code SHORT / name MEDIUM / memo LONG); Label ≈ 95–120px guideline |
| R11 | Free text → Input |
| R12 | Long text → Multiline/Textarea |
| R13 | Closed catalog → Select |
| R14 | Large entity set → Picker/Search dialog — cấm combo hàng nghìn item |
| R15 | Independent flags → Checkbox |
| R16 | Exclusive few choices → Radio |
| R17 | Explicit ON/OFF mode → Switch (ưu tiên) |
| R18 | Multiple rows + columns → Table/Grid |
| R19 | Primary = hành động chính task (Save/Register/Update/Execute/Decide) |
| R20 | Destructive = hành động phá hủy (Delete/Remove/Discard) |
| R21 | Secondary = hành động phụ (Export/Copy/optional) |
| R22 | New = chuyển create mode / bắt đầu record mới |
| R23 | Navigation = chỉ khi action thật sự là navigation; không giả lập bằng tab |
| R24 | Primary trước Destructive trong cùng nhóm command |
| R25 | Dialog: Primary trước Cancel |
| R26 | Destructive phải gate: selected + authorized; nguy hiểm → select → confirm → delete |
| R27 | Search thuộc Work khi phục vụ Work — không mặc định Z-CMD |
| R28 | Search phải gắn result: Filter → Run → Result |
| R29 | Single selection → Load/Inspect/Edit |
| R30 | Multi-selection → batch action; batch PRI enabled khi count ≥ 1 |
| R31 | Double-click không phải standard edit — chỉ khi requirement rõ |
| R32 | Action column không phải default — ưu tiên Z-CMD cho action screen-level |
| R33 | Selection dialog: BODY → Selection → [PRI Decide] [Cancel] |
| R34 | Setting dialog: BODY → Fields → [PRI Save] [Cancel] |
| R35 | Message dialog: message + required decision/action; không dùng toast khi cần quyết định |
| R36 | Primary enabled khi required valid + constraints valid + selection exists (`errors.isEmpty`) |
| R37 | Delete enabled khi selected target + authorized |
| R38 | Batch enabled khi selected count ≥ 1 |
| R39 | Identity field: create editable / edit locked (nếu identity bất biến) |
| R40 | UI validation: required / format / basic range / field-level / immediate feedback |
| R41 | Business validation không chỉ ở UI (business key, invariant → Domain) |
| R42 | Field error thể hiện gần field |
| R43 | Business error từ Application/Domain → message phù hợp |
| R44 | UI: layout, presentation, interaction, UI state, basic validation, API invocation, message — KHÔNG invariant/persist/aggregate lifecycle/transaction |
| R45 | Application: use case, command, query, orchestration |
| R46 | Domain: business rule, invariant, aggregate behavior, domain decision |
| R47 | Repository: persistence, data retrieval, external data access |

# PHỤ LỤC B — FRAMEWORK INDEPENDENCE (§22)

Design language MUST độc lập implementation. Không để framework quyết định semantic UI.

```text
Đúng:  Semantic requirement → SDL rule → Control → Framework component
Sai:   Framework component → ép requirement vào component
```

# PHỤ LỤC C — COMPLETION

```text
[✓] Research result đã được chuyển thành rule
[✓] Không yêu cầu research lại
[✓] Portable, không phụ thuộc framework
[✓] Layout / Control / Button / Form / Table / Search / Dialog rule
[✓] State / Validation / Event / DDD rule
[✓] Exception / Review rule
[✓] UK chỉ là implementation mapping
```

> **Screen Design Language = Source of Truth cho UI Design.**
> **Mọi UI-building skill (kể cả /step-5) phải áp dụng rule này trước khi thiết kế và code.**
