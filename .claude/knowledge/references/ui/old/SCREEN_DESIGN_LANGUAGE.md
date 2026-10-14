# Screen Design Language — FINAL

> **SOURCE OF TRUTH duy nhất** để thiết kế mọi màn hình sau này.  
> Gộp từ: (1) Prompt hội tụ nguyên tắc · (2) Prompt UI Philosophy/Layout · (3) SCREEN_DESIGN_LANGUAGE corpus · (4) Authoritative UI Design Rules.  
>
> **Không research lại. Không invent layout khi đã có pattern. Không bắt đầu từ component.**  
> Framework (Facelets/Knockout/React/…) chỉ là lớp implement.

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

---

# PHẦN I — AUTHORITY

## R01 — File này là constraint

Skill/AI/Developer MUST tuân theo. Không được:

```text
Requirement → AI tự nghĩ layout → Code
```

## R02 — Không research lại rule đã chốt

Ví dụ đã chốt `Primary trước Destructive` → không search source để đổi thứ tự.

## R03 — Có pattern thì MUST dùng

Không đổi vì framework khác / “đẹp hơn” / quen tay.

## R04 — Exception phải ghi rõ

```text
Exception | Reason | Impact | Alternative
```

Không phá rule âm thầm.

---

# PHẦN II — NGHIÊN CỨU ĐÃ XONG (evidence, không chạy lại)

Corpus: **502** `index.xhtml` (uk.com). Templates: base **201** · dialog **263** · sidebar **5** · other **33**.  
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

---

# PHẦN III — PHILOSOPHY & HIERARCHY

## R05 — Task-first

```text
USER TASK → SUBJECT/CONTEXT → WORK → ACTION → RESULT
```

Không: liệt kê Button/Input/Table rồi ghép workflow.

## R06 — Information hierarchy

```text
COMMAND → SUBJECT/FILTER → WORK → SECONDARY
```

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

`COMMAND ≠ WORK`. Search-run **không** mặc định trên Z-CMD.

---

# PHẦN IV — CORE DNA (GP)

| ID | Rule |
|----|------|
| GP01 | Command tách Work |
| GP02 | Full-screen CMD TOP; Dialog CMD BOTTOM |
| GP03 | Label LEFT · Control RIGHT |
| GP04 | Primary trước Destructive |
| GP05 | Chọn subject rồi mới edit/act |
| GP06 | Width: code ngắn / name vừa / memo dài |
| GP07 | Catalog nhỏ→Select; free text→Input; tập lớn→Picker/Dialog |
| GP08 | Flag độc lập→☐; exclusive ít→○/[⟷] |
| GP09 | UI orchestrate; invariant/persist không ở UI |
| GP10 | Pattern có sẵn trước khi invent |
| GP11 | PRI enable khi valid; DES khi selected |
| GP12 | Search-run thuộc Work/Aux |

---

# PHẦN V — NGÔN NGỮ VẼ (GLYPH)

```text
[PRI] Primary   [DES] Destructive   [SEC] Secondary
[NEW] New/Clear [NAV] Back          [RUN] Search-run

[__] code   [______] name   [........] memo
[▼____] select   ☐ check   ○ radio   [⟷] switch
(List)   «Picker»   {Tabs}   TABLE/GRID
```

**Wireframe cấm:** class CSS, tên framework, API, DB.

### Form grammar

```text
Label*  [control]
Label*  [__] [______]          ← code+name cùng row (master)
Label ≈ 95–120px (guideline)
```

---

# PHẦN VI — CHỌN CONTROL / BUTTON

### Control (R11–R18)

```text
Free text          → [__] / [______]
Long text          → [........]
Closed catalog     → [▼____]
Large entity set   → «Picker» / Selection dialog   ← cấm combo nghìn item
Independent flags  → ☐
Exclusive few      → ○
ON/OFF mode        → [⟷] (ưu tiên hơn checkbox)
Multi row+col      → TABLE/GRID
Short code list    → (List)
Date               → date control
```

### Button (R19–R26)

```text
Z-CMD:      [NAV?] [NEW?] [PRI] [DES?] [SEC…]
Z-DLG-CMD:  [PRI] [Cancel]                 ← không Cancel trước PRI
```

Dialect CRUD phổ biến:

```text
[NEW]→[PRI]→[DES]→[SEC Export]     |  [PRI] only (settings)  |  [PRI]→[DES]
```

DES: selected + auth + **confirm** trước khi xóa.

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

---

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

---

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

---

## SDL-C — Condition Editor + Run

```text
┌─ Z-CMD: [NEW] [PRI Save] [DES] [SEC Copy] ──────────────────┐
├─ Z-SUB ──────┬─ Z-WORK ─────────────────────────────────────┤
│ (List) defs  │ Name [______]  ☐ flags                       │
│              │ ┌─ builder / columns ──────────────────────┐ │
│              │ └──────────────────────────────────────────┘ │
│              │ Z-AUX:            [RUN Search] [SEC Export]  │
└──────────────┴──────────────────────────────────────────────┘
```

**Evidence:** cps/010 · MEDIUM–HIGH

---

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

---

## SDL-E — Batch Grid

```text
┌─ Z-CMD: [PRI Register] [SEC Check] [SEC Export] ────────────┐
├─────────────────────────────────────────────────────────────┤
│ «Picker»  Date[__]  Category[▼__]  Mode[⟷]/○               │
│ ┌─ BATCH GRID ────────────────────────────────────────────┐ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

**Evidence:** cps/003 · HIGH

---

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

---

## SDL-G — Setting Dialog

```text
┌─ Z-DLG-BODY ────────────────────────────────────────────────┐
│ Label  text / [▼] / ☐ ☐ ☐                                   │
├─ Z-DLG-CMD ─────────────────────────────────────────────────┤
│ [PRI Save]  [Cancel]                                        │
└─────────────────────────────────────────────────────────────┘
```

**Evidence:** cdl/011, cpg/004… · HIGH

---

## SDL-H — Sidebar (EXCEPTION — 5 màn)

```text
┌─ tabs ─┬─ header [PRI] … ───────────────────────────────────┐
│ Unit   │ left list + actions │ right detail                 │
└────────┴────────────────────────────────────────────────────┘
```

**Cấm mặc định.** Chỉ khi BA bắt buộc đa đơn vị.

---

## SDL-I — Thin host / Message

```text
HOST:    ┌─ Z-WORK only ─┐
MSG:     ┌─ message ─┐ ┌─ [PRI]/[DES]|[Close] ─┐
CONFIRM: ┌─ message ─┐ ┌─ [PRI] [DES Discard] ─┐   (wizard confirm)
```

Toast **không** thay message cần quyết định.

---

# PHẦN IX — SEARCH · TABLE · DETAIL · DIALOG

### Search (3 biến thể hợp lệ)

```text
S1  [RUN/Filter] → TABLE                 (SDL-B)
S2  editor → [RUN] đáy panel             (SDL-C)
S3  «Picker» → FORM/GRID                 (SDL-D/E)
```

### Table

| Select | Hành vi |
|--------|---------|
| Single | Load / inspect / edit (SDL-A) |
| Multi ☐ | Batch [PRI] khi ≥1 |
| Double-click edit | **Không chuẩn** — chỉ khi BA nói rõ |
| Action column | Không default; ưu tiên Z-CMD |

### Detail / Edit

```text
Thường CÙNG màn list (SDL-A), không tách “detail page” trừ khi BA yêu cầu.
Create: [NEW] unlock keys | Update: lock keys | Sub: SDL-F/G | Batch: SDL-E
```

### Dialog vs Screen vs Tab

| Nhu cầu | Chọn |
|---------|------|
| Selection / setting / confirm nhỏ | Dialog |
| CRUD sâu / nhiều section | Full screen |
| Nhiều ngữ cảnh **cùng** subject | {Tabs} |
| Sang chương trình khác | [NAV] — không giả tab |

---

# PHẦN X — STATE · VALIDATION · EVENT · DDD

### State machine

```text
initial → loading → loaded|empty → selected → editing → saving → success
                                                         ↘ error
```

| Control | Enable |
|---------|--------|
| [PRI] | required+constraints valid (+ selection nếu cần) |
| [DES] | selected + authorized |
| Batch [PRI] | count ≥ 1 |
| Identity code | create editable / edit locked |

### Validation layers

```text
UI (required/format/feedback)
  → Application (use-case)
    → Domain (invariant / business key)
```

Field error gần field · Business error → message dialog.

### Event chain (mọi tương tác quan trọng)

```text
USER → CONTROL → EVENT → UI STATE
                         → APPLICATION
                         → DOMAIN
                         → REPOSITORY/API
                         → RESULT (refresh / message)
```

### Layer responsibility

| Layer | Được | Không |
|-------|------|-------|
| UI | layout, state, gọi API, msg, basic validate | invariant, persist, aggregate lifecycle |
| App | command/query/orchestration | — |
| Domain | business rule | UI layout |
| Repo | persistence / retrieve | — |

**Write:** UI→App→Domain→Repo. **Read:** UI→Query/Finder→Repo (có thể mỏng) — UI vẫn không đụng DB trực tiếp.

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

# PHẦN XII — DESIGN DETAIL (tối thiểu từng thành phần)

Với **mỗi** control/button trên wireframe trả lời:

```text
1. Phục vụ task nào?
2. Thuộc zone nào?
3. Loại control?
4. Vì sao chọn?
5. Required?
6. Width semantic?
7. Enabled/disabled khi nào?
8. Event gì?
9. App operation nào?
10. Business rule ở đâu?
11. State sau operation?
12. Message?
13. Phụ thuộc selection?
14. Phụ thuộc destructive/confirm?
15. Exception?
```

### Reasoning order

```text
WHAT → WHO/SUBJECT → CONTEXT → WORK → ACTION
 → CONTROL → STATE → EVENT → DOMAIN → RESULT
```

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
│ ● E002         │ Dept [▼____]  (hoặc «Picker» nếu lớn)       │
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

Chỉ khi code trên UK:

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

**UK MUST follow SDL — không ngược lại.**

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
