---
name: step-3
description: >
  Screen Design skill — kế thừa toàn bộ Domain Design từ STEP-2 và chuyển
  Domain/Application behavior thành SPEC.md cho các screen trong MATRIX.md.
  STEP-3 không thiết kế lại Domain, không audit STEP-2, không tạo Domain artifact.
  SCREEN_DESIGN_LANGUAGE.md là tài liệu chuẩn về UI/UX design.
  v7.1: strict 14-section canonical SPEC, layout-first deep design, i18n governance
  theo CAS002_19 convention, validator validate-specs.cjs, PASS/FAIL per section.
version: 7.1
---

# /step-3 — DOMAIN-DRIVEN SCREEN DESIGN (STRICT v7.1)

> **STEP-2 = DOMAIN / APPLICATION TRUTH**
> **STEP-3 = SCREEN DESIGN**
> **DOMAIN → USE CASE → DTO → SCREEN ITEM → UI → INTERACTION → STATE → SPEC**

STEP-3 chỉ làm một việc:

> **Dùng kết quả của STEP-2 + SCREEN_DESIGN_LANGUAGE.md để thiết kế SPEC.md cho từng screen.**

Không làm lại STEP-2. Không audit lại Domain. Không nghiên cứu lại nghiệp vụ đã được STEP-2 xác định. Không tạo Domain artifact mới.

---

# A. SOURCE OF TRUTH (3 tầng, không đảo)

| Tầng | Nguồn | Quyết định |
|------|-------|------------|
| 1. Domain | STEP-2 artifacts (domain/design.md, usecase/UC-*.md, entity, VO, enum, service, ALGO) | WHAT / WHY / MEANING / BEHAVIOR |
| 2. UI | `.claude/skills/uk-design/SCREEN_DESIGN_LANGUAGE.md` (SDL, R01–R47) | HOW IT IS PRESENTED (layout, pattern, zone, control, glyph) |
| 3. Scope | `.claude/step3/MATRIX.md` | Screen inventory, ID, status |

**STEP-3 KHÔNG được:** thiết kế lại Entity/VO/Aggregate; tạo Use Case / Business Rule / DTO / ALGO mới; sửa Domain để phục vụ UI; audit lại STEP-2.

Nếu STEP-2 thiếu thông tin cần thiết → `DOMAIN_GAP` / `BLOCKED` và chuyển sang screen tiếp theo. Không tự sửa Domain.

---

# B. SCREEN SCOPE & STATUS

`MATRIX.md` là nguồn duy nhất xác định screen cần xử lý. Không invent screen, không đổi Screen ID, không tạo screen phụ.

**Quy tắc status:**
- `uk-design = TODO` → thiết kế mới theo skill này.
- `uk-design = IN_PROGRESS` → tiếp tục, không bắt đầu lại.
- `uk-design = DONE` → **KHÔNG bỏ qua**: phải verify lại theo chuẩn v7.1 (strict 14 section, layout-first, i18n governance). Chỉ giữ DONE khi PASS validator + review ngữ nghĩa. Nếu FAIL → sửa (Batch rework) hoặc ghi trạng thái mới + lý do.

Không mặc định danh sách màn hình từ hội thoại là inventory đầy đủ — `MATRIX.md` là nguồn xác định phạm vi.

---

# C. EXECUTION MODEL (Hữu hạn, không lặp)

Mỗi screen chạy đúng một flow:

```text
READ MATRIX (scope)
  ↓
READ CHECKPOINT (.claude/step3_checkpoint.json) — RESUME if same screen
  ↓
READ STEP-2 INPUT (domain/design.md §6.1 Screen Item Traceability, UC, DTO, ALGO)
  ↓
READ SDL (pattern §VII, glyph §V, zone §III-R07, detail protocol §XII)
  ↓
BUILD SCREEN MODEL (LAYOUT-FIRST — §F)
  ↓
WRITE SPEC.md (EXACTLY 14 SECTIONS — §D)
  ↓
VALIDATE ONCE (node .claude/skills/step-3/validate-specs.cjs --screen=<ID>)
  ↓
FIX ONCE (nếu lỗi đơn giản trong chính SPEC)
  ↓
DONE / BLOCKED
  ↓
UPDATE MATRIX (theo bằng chứng — §J)
  ↓
WRITE CHECKPOINT (status=DONE, delete file)
  ↓
NEXT SCREEN (user invokes /step-3 again with next ID)
```

**Cấm:** audit loop, recursive validation, reread cùng artifact nhiều lần, tạo report trung gian, tạo planning document, chờ "hoàn thiện audit" mới WRITE.

---

# D. CANONICAL SPEC STRUCTURE — EXACTLY 14 SECTIONS

**Nguồn xác minh:** cấu trúc 14 section được quy định tại SKILL v7.0 §11 và được xác nhận bởi SPEC mẫu đạt chuẩn `screens/CAS/002/a/SPEC.md` (CAS-002A). Không tự đặt lại tên, đổi thứ tự, gộp, tách hoặc thêm section.

```text
§1  Mục đích
§2  User Story
§3  Điều kiện vào / Deep-link
§4  Layout / Wireframe / Detail        (bắt buộc subsections 4.1–4.6 — xem §E)
§5  Fields & Controls
§6  Actions
§7  API / DTO
§8  Empty / Error states
§9  State Machine
§10 §36A Domain Traceability           (trích dẫn domain/design.md §6.1 — KHÔNG tạo lại)
§11 §36B Canonical Checklist
§12 Damodaran BC Mapping
§13 I18N Keys                          (CAS002_19 governance — xem §G)
§14 Links
```

Header style tương đương: `## §1. Mục đích` và `## 1. Mục đích` đều hợp lệ. **Cấm** header H2 ngoài 14 section canonical (ví dụ `## §36A — ...`, `## 7b. ...`, `## 15. ...`, duplicate `## 9.` hai lần). Legacy label §36A/§36B/§36D/§36F chỉ được dùng **trong tiêu đề** của §10/§11/§12 (ví dụ `## §10. §36A — Domain Traceability`), không được là section riêng.

**CẤM TUYỆT ĐỐI:**
```text
❌ Section thứ 15        ❌ Đổi tên / đổi thứ tự section
❌ Gộp/tách section      ❌ §4 revised / §10A / §10B / appendix
❌ Section rỗng để đối phó kiểm tra
❌ Chuyển nội dung bắt buộc sang tài liệu khác để làm SPEC ngắn giả tạo
```

Subsections được phép **chỉ trong §4** (4.1–4.6 bắt buộc; thêm 4.7+ chỉ khi cần ALGO Mapping / View Models) và trong §5/§7 (5.1 Enum, 7.1 Query DTO...) khi cấu trúc canonical cho phép.

## Per-section PASS criteria

| § | PASS khi |
|---|----------|
| §1 | Business Purpose + Actor + Business Task + Decision/Outcome + Domain Capability, dựa trên Domain + Use Case. Không bắt đầu bằng mô tả UI. |
| §2 | As a [actor] / I want [business action] / So that [business outcome] — kế thừa Use Case STEP-2, không tạo user story mới. |
| §3 | Entry Point, Preconditions, Required Context, Route/Deep-link Parameters, Authorization, Default Context — chỉ ghi context STEP-2 yêu cầu, không invent parameter. |
| §4 | Đủ 6 subsections 4.1–4.6 (§E), wireframe ASCII dùng glyph SDL §V, zone Z-CMD/Z-SUB/Z-WORK/Z-AUX (full) hoặc Z-DLG-BODY/Z-DLG-CMD (dialog). |
| §5 | Mỗi field/control thực tế: Field ID, Label, Type, Domain Concept, DTO Field, Input/Output, Required, Format, Default, Validation, Disabled Rule, Visibility Rule, Tooltip, I18N Key. Không biến toàn bộ DTO thành UI field. |
| §6 | Mỗi action: Action ID, Label, Semantic Type (PRI/SEC/DES/NEW/NAV/RUN), Trigger, Use Case, Input, Validation, Domain/Application Effect, Success, Failure, Next State, I18N Key. Action kế thừa Use Case STEP-2. |
| §7 | Query/Result/Command DTO kế thừa STEP-2 (TypeScript interface nếu cần). Không invent API endpoint / DTO field / request / response / database field. |
| §8 | LOADING / EMPTY / LOADED / ERROR cho từng data zone + business states (WARNING/BREACH/LOCKED/DISABLED...) nếu STEP-2 có. Không tự tạo business state. |
| §9 | State machine trace từ Application behavior: INITIAL → LOADING → LOADED, kèm ERROR/EMPTY/WARNING/BREACH/LOCKED khi có. Phân biệt UI State / Application State / Domain State. ≥3 states. |
| §10 | Trích dẫn domain/design.md §6.1 (canonical). Mỗi UI item thực tế có trace. Không tạo row mới, không thêm column, không invent screen item. Item cần thiết mà §6.1 không có → DOMAIN_GAP. |
| §11 | Checklist xác nhận SPEC hoàn thành (Domain traceability, Use Case mapping, DTO mapping, ALGO mapping, §4.1–4.6, State machine, I18N, No fabricated item). Chỉ PASS/FAIL/N/A/BLOCKED + evidence. Không mở vòng audit mới. |
| §12 | BC Code, BC Name, Related Concept, Source, Confidence — chỉ dùng mapping đã có source. Không có → `N/A`. Không nghiên cứu Damodaran lại. |
| §13 | I18N governance theo §G: key numeric `{PREFIX}_{N}`, vi/en parity, không phát minh key. |
| §14 | Link artifact thực sự tồn tại: Domain Design, Use Cases, DTO, ALGO, Related Screens, Source Research, SCREEN_DESIGN_LANGUAGE.md. Không tạo link giả. |

Nội dung phải nhất quán giữa các section. Nếu thiếu thông tin domain, ghi rõ `UNKNOWN`, `UNVERIFIED` hoặc `DOMAIN_GAP` theo convention; **không tự bịa để lấp chỗ trống**.

---

# E. §4 — MANDATORY SUBSECTIONS (4.1–4.6)

```markdown
### 4.1 SDL Pattern Decision
- Pattern: SDL-X (từ SDL §VII Taxonomy → Pattern)
- Type: Tn
- Primary Task: [1 câu]
- Why this pattern: [tại sao phù hợp]

### 4.2 Zone Allocation (full-screen: đủ 4 zone / dialog: đủ 2 zone)
| Zone | ASCII Region | Content | SDL Rule |

### 4.3 ASCII Wireframe (bắt buộc dùng glyph SDL §V: [PRI] [DES] [SEC] [NEW] [NAV] [RUN] [__] [▼____] ☐ ○ [⟷] (List) «Picker» {Tabs} TABLE/GRID)

### 4.4 Slot Sheet (bắt buộc từng control/button trên wireframe)
| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |

### 4.5 Binding Sheet (bắt buộc event chain §X SDL)
| Slot | Event | App Operation | Domain Operation | Next UI State | Message |

### 4.6 Exceptions
| Exception | Reason | Impact | Alternative |
```

**KHÔNG được** tự vẽ layout không khớp pattern nào trong SDL §VII. Nếu không khớp → `DOMAIN_GAP` / `BLOCKED`. Wireframe CẤM: class CSS, tên framework, tên library, API name, DB name.

---

# F. LAYOUT-FIRST DESIGN PROTOCOL (trọng tâm)

Thiết kế bố cục TRƯỚC khi hoàn thiện chi tiết phụ. Với từng screen, theo thứ tự:

1. **Primary Task & Information Hierarchy** (SDL R05): USER TASK → SUBJECT/CONTEXT → WORK → ACTION → RESULT.
2. **SDL Pattern** từ §VII (Taxonomy → Pattern): T1→SDL-A, T2→SDL-A rút gọn, T3→SDL-B, T4→SDL-D, T5→SDL-F, T6→SDL-I-msg, T7→SDL-H (exception), T8→SDL-I-host, T9→SDL-E, T10→SDL-C.
3. **Zone Allocation** (R07): full-screen = Z-CMD (TOP) + Z-SUB (LEFT) + Z-WORK (CENTER/RIGHT, +Z-AUX); dialog = Z-DLG-BODY (UPPER) + Z-DLG-CMD (BOTTOM [PRI] [Cancel]).
4. **ASCII Wireframe** với glyph SDL §V — copy pattern §VIII, điền cụm control cụ thể.
5. **Slot Sheet** cho từng control/button trên wireframe.
6. **Binding Sheet** cho event chain (USER → CONTROL → EVENT → UI STATE → APPLICATION → DOMAIN → REPOSITORY/API → RESULT).
7. **Chi tiết hóa** Fields, Tabs, Actions, Modals/Drawers, States — chỉ sau khi layout đã chốt.
8. **Đối chiếu toàn bộ với SDL** (§XVII Review Checklist).
9. **Responsive behavior** và quy tắc co giãn (nếu SDL/có căn cứ).
10. **Kiểm tra nhất quán** giữa layout, nội dung, tương tác và business rules.

**Độ chi tiết bắt buộc (implementation-ready):** mục đích & người dùng; thứ bậc thông tin; layout tổng thể & container; header/navigation/toolbar/action placement; grid/columns/rows/spacing/alignment/responsive; KPI cards, tables, forms, charts; thứ tự đọc & ưu tiên dữ liệu; filter/sorting/pagination/search/selection; tabs & nội dung từng tab; modal/drawer/popover & trạng thái mở/đóng; loading/empty/error/success/disabled/permission states; validation/confirmation/destructive actions; tương tác giữa các vùng; quy tắc định dạng tiền tệ/phần trăm/ngày tháng/số âm; nội dung tiếng Việt hiển thị thực tế; i18n keys hợp lệ; accessibility/keyboard/focus khi SDL yêu cầu; quan hệ domain/use case/business rules; điều kiện nghiệm thu kiểm tra được.

**Cấm** mô tả chung chung: "bố cục hiện đại", "giao diện thân thiện", "có bảng dữ liệu", "modal hiển thị khi cần".

**Không áp dụng một layout template cho mọi màn hình** — mỗi thiết kế phải phản ánh tác vụ và domain cụ thể. Không tự đặt pixel values, breakpoint hoặc giới hạn dữ liệu nếu chưa có căn cứ; nếu cần quyết định thiết kế mới, nêu rõ là đề xuất và kiểm tra tương thích với SDL. Wireframe ASCII / sơ đồ vùng / bảng component-layout nằm **trong §4**, không tạo section cấp cao nhất thứ 15.

---

# G. I18N GOVERNANCE — CAS002_19 CONVENTION

## G.1 Convention đã xác minh

Nguồn xác minh: `screens/CAS/002/a/SPEC.md` §13 (keys `CAS002_1` … `CAS002_35`, vi/en parity) + 3 registry numeric đã có (`APA/001/a/i18n/vi.json`, `APA/002/a/i18n/vi.json`, `HOM/001/a/i18n/vi.json`).

**Định dạng canonical:** `{PREFIX}_{N}` — PREFIX là mã màn hình dạng `{MODULE}{NUMBER}` (bỏ dấu gạch ngang), N là số thứ tự nguyên dương, bắt đầu từ 1, liên tục, không trùng.

**Quy tắc PREFIX (xác minh từ CAS002_19 + thực tế registry):**
- **Screen đơn (không có sibling a/b/c/d):** bỏ letter suffix — `CAS-002A` → `CAS002`, `UID-002A` → `UID002`, `SYS-101A` → `SYS101`, `APA-001A` → `APA001`, `HOM-001A` → `HOM001`.
- **Screen có sibling (a/b/c/d cùng số):** GIỮ letter suffix để tránh collision giữa các màn — `ACC-002A/B/C` → `ACC002A_/ACC002B_/ACC002C_`, `PFL-002B/C/D` → `PFL002B_/PFL002C_/PFL002D_`, `TSX-001B/C` → `TSX001B_/TSX001C_`. Letter viết HOA, đúng case.

**Cấm:** phát minh key chỉ vì cần nhãn; suy đoán key từ tên component; đánh số tiếp khi chưa kiểm tra registry; tái sử dụng key có nội dung khác nghĩa; đổi mã hiện hữu khi chưa xác minh tác động + quy trình migration; tạo key giả để làm thiết kế có vẻ hoàn chỉnh.

## G.2 Quy trình xử lý từng text (bắt buộc)

1. Xác định text tiếng Việt cần hiển thị (nội dung thực tế, không phải mô tả).
2. Tìm key hiện hữu trong nguồn i18n có thẩm quyền: §13 SPEC + `i18n/vi.json` + `i18n/en.json` của screen (nếu có).
3. Kiểm tra key, screen scope, thứ tự, nội dung đã đăng ký.
4. Tìm thấy key phù hợp → sử dụng đúng key đó.
5. Key hiện hữu nhưng text sai/chưa chuẩn → đề xuất hoặc sửa theo quy trình repository cho phép (uk-code-i18n).
6. Chưa có key → ghi nhận `MISSING_I18N_KEY` trong SPEC; **không tự phát minh mã**.
7. Chỉ đăng ký key mới khi đã xác minh quy tắc cấp mã (G.1) và có quyền sửa registry theo quy trình dự án.
8. Sau khi sửa, kiểm tra lại mọi nơi tham chiếu (§4.5 Message column, §5, §6).

## G.3 Registry legacy (dot-namespace) — I18N_MIGRATION_PENDING

59 registry `i18n/vi.json` đang dùng định dạng legacy dot-namespace (`screenId`, `screenName`, `fields.*`, `messages.*`). Đây là key REAL (có thật trong registry), nhưng **không phải định dạng CAS002_19**.

**Xử lý:** không silently migrate 59 registry trong STEP-3 (đó là registry migration có tác động runtime, thuộc uk-code-i18n). Thay vào đó:
- SPEC §13 **liệt kê key thật từ registry** để traceability (vi/en từ registry), kèm governance note:
  `**I18N status:** LEGACY dot-namespace registry (./i18n/vi.json + en.json, N keys). Numeric {PREFIX}_{N} migration PENDING per CAS002_19 — do not issue new keys in legacy format; new texts must be registered as {PREFIX}_{N} per G.1.`
- Validator phân loại: numeric = PASS; legacy dot-namespace có governance note = `I18N_MIGRATION_PENDING` (ghi nhận, không chặn design); SPEC §13 dùng key semantic/snake_case **không khớp registry nào** = I18N defect (phải sửa).

## G.4 Chuẩn hóa tiếng Việt (bắt buộc)

Kiểm tra và sửa: nhãn tiếng Việt không tự nhiên hoặc sai ngữ cảnh nghiệp vụ; thuật ngữ tài chính không nhất quán (DSO, DPO, CCC, VaR, Sharpe, CAGR, XIRR, Z-Score, WACC, CAPM… tuân thủ glossary, không dịch máy móc); text tiếng Anh còn sót khi không được yêu cầu (chỉ giữ thuật ngữ chuyên môn đã xác nhận); dịch sát chữ gây khó hiểu; viết hoa, dấu câu, số ít/số nhiều, cách gọi hành động nhất quán; nội dung button, tooltip, placeholder, helper text, validation, empty state, modal title, confirmation.

Ví dụ: không dùng "Giải thích DPO" nếu ngữ cảnh yêu cầu nhãn tiếng Việt tự nhiên hơn — phải xác minh mục đích thực tế của thành phần trước khi sửa. **Text tiếng Việt trong SPEC phải là nội dung dự kiến hiển thị thật, không phải mô tả thay thế.**

## G.5 Thứ tự và phạm vi mã

Mọi mã màn hình, i18n key và số thứ tự phải tuân thủ quy tắc canonical đã xác minh (G.1). Không nhầm lẫn giữa screen ID và i18n key. Nếu convention chưa rõ → **dừng việc cấp mã mới, ghi rõ BLOCKER, tiếp tục các phần thiết kế không bị chặn**.

## G.6 Vi/En Parity

Mọi key phải có cả tiếng Việt và tiếng Anh, nội dung tương đương ngữ cảnh. §13 table phải có đủ 3 cột (Key | Vietnamese | English) hoặc subsections vi.json + en.json.

---

# H. VALIDATOR

Validator cấu trúc + i18n: `.claude/skills/step-3/validate-specs.cjs`.

```text
node .claude/skills/step-3/validate-specs.cjs                 # all screens
node .claude/skills/step-3/validate-specs.cjs --screen=ACC-002A
node .claude/skills/step-3/validate-specs.cjs --json          # machine output
```

**Kiểm tra:** Screen ID tồn tại trong MATRIX; đúng 14 section canonical theo thứ tự; không thiếu/thừa/trùng/ngoài thứ tự; không section rỗng; §4 có 4.1–4.6 + wireframe fence + SDL zones; §13 key format {PREFIX}_{N} + vi/en parity; §10 reference domain/design.md + ≥10 items; §9 state machine ≥3 states; §7 API/DTO; §11 checklist PASS/FAIL; §14 links.

Validator tự động **không thay thế** review ngữ nghĩa và visual-layout review. Phải kết hợp kiểm tra cấu trúc (validator) với đánh giá nội dung (semantic review) trước khi chốt PASS.

---

# I. DEEP AUDIT & REWORK PER SCREEN (MAX 2 ROUNDS)

Thực hiện lần lượt từng màn hình chưa đạt theo MATRIX.md. Với mỗi màn:

**Round 1 — Core Structure (§1–§7):**
1. Đọc SPEC hiện có + dependency (domain/design.md §6.1, UC, DTO, ALGO, i18n registry).
2. Chạy validator → inventory lỗi cấu trúc.
3. Kiểm tra đủ 14 sections (§D) + §4 subsections (§E).
4. Sửa §1–§7: Purpose, UserStory, Entry, Layout (4.1–4.6), Fields, Actions, API/DTO.
5. Chạy lại validator cho screen đó.
6. Nếu PASS structural → Round 2. Nếu FAIL → FIX ONCE → PASS or BLOCKED.

**Round 2 — Compliance & Polish (§8–§14):**
1. Sửa §8 Empty/Error, §9 State Machine, §10 §36A reference, §11 §36B checklist, §12 Damodaran BC, §13 I18N, §14 Links.
2. Chạy lại validator.
3. Semantic review (max 1 round): traceability quality, i18n convention, wireframe SDL compliance.
4. Nếu PASS → DONE. Nếu vẫn FAIL → ghi blocker cụ thể, status=BLOCKED, chuyển màn tiếp theo.

**Không:** chỉ lập checklist rồi để người khác thực hiện; chỉ thêm vài đoạn văn vào SPEC hiện hữu rồi tuyên bố hoàn thành; audit lại màn đã PASS nếu không có lý do cụ thể; vượt quá 2 rounds per screen per session.

---

# J. MATRIX UPDATE (theo bằng chứng thực tế)

Chỉ sau khi SPEC hoàn tất + validator PASS + semantic review:

```text
PASS → uk-design = DONE (ghi evidence vào cột Notes: pattern, §4 subsections, §10 items, §9 states, §13 keys, validator result)
BLOCKED → uk-design = BLOCKED (ghi missing artifact / blocker cụ thể)
FAIL → uk-design = IN_PROGRESS (ghi defect còn lại + lý do)
```

Không sửa STEP-2 trong STEP-3. Không cập nhật MATRIX khi chưa có bằng chứng.

---

# K. CHECKPOINT MECHANISM

**File: `.claude/step3_checkpoint.json`**

```json
{
  "screen_id": "CFN-002A",
  "status": "IN_PROGRESS",
  "round": 1,
  "phase": "LAYOUT_FIELDS_ACTIONS_API",
  "files_modified": ["CFN/002/a/SPEC.md"],
  "validations_run": [],
  "blockers": [],
  "completed_sections": ["§1", "§2", "§3", "§4", "§5", "§6", "§7"],
  "pending_sections": ["§8", "§9", "§10", "§11", "§12", "§13", "§14"],
  "last_updated": "2026-10-10T06:00:00Z"
}
```

**Rules:**
- Checkpoint updated AFTER each phase completion (Round 1 done, Round 2 done)
- On context loss: agent reads checkpoint → resumes from `phase` and `round`
- Checkpoint deleted only when screen = DONE (status=DONE written, then file removed)
- Reuses existing MATRIX.md as progress tracker (no duplicate system)

**Resume after context loss:**
1. Read `.claude/step3_checkpoint.json`
2. Read MATRIX.md for screen status
3. If checkpoint.screen_id exists and status != DONE:
   - Resume from `phase` and `round`
   - Load only required files (SPEC.md, domain/design.md §6.1, SDL pattern)
4. If checkpoint.screen_id DONE or no checkpoint:
   - Read MATRIX.md → find next TODO/IN_PROGRESS screen
   - Start new screen

---

# L. BLOCKED & STOP CONDITIONS

**BLOCKED khi thật sự không thể thiết kế vì thiếu:** Domain artifact, Use Case, DTO/View Model, Required ALGO, Screen Item Traceability, Required application behavior, Unresolved source conflict, i18n convention chưa rõ (G.5).

Khi BLOCKED, ghi ngắn trong SPEC:

```markdown
### DOMAIN GAP / BLOCKED
- Missing: <artifact>
- Required for: <screen item>
- Status: BLOCKED
```

Sau đó **MOVE TO NEXT SCREEN**. Không dành session còn lại để audit screen bị blocked. Điều kiện dừng: thiếu dữ liệu hoặc mâu thuẫn giữa các nguồn → dừng, ghi blocker, không bịa.

---

# M. FINAL CHECK — MỘT LẦN

Sau khi ghi SPEC, kiểm tra nhanh một lần:

```text
[ ] 14 sections tồn tại theo đúng thứ tự (validator §D)
[ ] Không section thừa, thiếu, trùng tên, rỗng
[ ] §4 có đủ 4.1 SDL Pattern Decision + 4.2 Zone Allocation + 4.3 ASCII Wireframe + 4.4 Slot Sheet + 4.5 Binding Sheet + 4.6 Exceptions
[ ] Domain/Use Case/DTO được kế thừa (không invent)
[ ] Screen Items có trace về domain/design.md §6.1 (§10)
[ ] Actions có Use Case từ STEP-2 (§6)
[ ] State Machine tồn tại ≥3 states (§9)
[ ] I18N keys theo format {PREFIX}_{N}, vi/en parity (§13, §G)
[ ] Không invented item (Business Concept, KPI, Chart, Filter, Column, Action, Button, DTO, API, Use Case, ALGO, Business Rule, Domain State)
[ ] Layout-first: wireframe phản ánh Primary Task & Information Hierarchy
[ ] Mọi text tiếng Việt là nội dung hiển thị thật, tự nhiên, đúng ngữ cảnh
[ ] Validator PASS
```

Nếu PASS → DONE. Nếu lỗi đơn giản trong chính SPEC → FIX ONCE → PASS. Không chạy audit vòng 2. Nếu lỗi cần thay đổi Domain / Use Case / DTO / ALGO → BLOCKED.

---

# FINAL LAW

> **STEP-2 đã làm Domain Design. STEP-3 không làm lại Domain Design.**
> **STEP-3 chỉ chuyển kết quả STEP-2 thành Screen Design.**
> **SCREEN_DESIGN_LANGUAGE.md là UI Design Source of Truth.**
> **Domain quyết định meaning. SDL quyết định presentation.**
> **Không invent business meaning. Không invent UI item. Không invent DTO/API/Use Case/ALGO.**
> **Không tạo quota item. Không audit STEP-2. Không audit lặp. Không tạo report trung gian.**
> **LAYOUT-FIRST. EXACT 14 SECTIONS. I18N GOVERNANCE (CAS002_19). VALIDATE ONCE. MOVE ON.**

> ## EXECUTE
> ```text
> READ MATRIX → READ CHECKPOINT → READ STEP-2 OUTPUT → READ SDL → DESIGN SCREEN (LAYOUT-FIRST)
> → WRITE SPEC.md (14 SECTIONS) → VALIDATE ONCE → FIX ONCE
> → DONE/BLOCKED → UPDATE MATRIX (evidence) → WRITE CHECKPOINT → NEXT SCREEN → STOP
> ```