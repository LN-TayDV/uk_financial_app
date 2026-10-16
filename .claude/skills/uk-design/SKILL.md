---
name: uk-design
description: >
  Screen design skill — SPEC.md + HTML mock. ĐỌC domain artifacts TRƯỚC.
  KHÔNG phát minh domain meaning. Lệnh: /step-3 — chạy ONE SCREEN AT A TIME.
version: 2.1
domain: SHARED
status: ACTIVE
inputs: [Domain SoT from uk-business (sole canonical; uk-domain SUPERSEDED 2026-10-14), Bounded Context, Entity, Use Case DTOs]
outputs: [SPEC.md, HTML mock, screen design artifacts]
depends_on: [uk-business]
---

# uk-design — Screen Design SoT

## ANTI-FABRICATION RULES (STRICT)

> **ĐÂY LÀ BƯỚC DỄ BỊA NHẤT. TUYỆT ĐỐI KHÔNG TỰ TẠO UI FIELD.**

```
1. MỌI screen item phải trace được về SPEC.md §5 (field list)
2. MỌI KPI/label phải có i18n key placeholder
3. MỌI button/action phải trace được về use case
4. MỌI wireframe phải match với actual SPEC.md layout
5. KHÔNG BAO GIỜ: thêm screen item không có trong §5
6. KHÔNG BAO GIỜ: thay đổi API endpoint không có trong §7
7. KHÔNG BAO GIỜ: hardcode text — dùng i18n key placeholder
8. KHI wireframe không khớp spec → báo user, không tự sửa
```

---

## 1. PURPOSE

Thiết kế SPEC.md đầy đủ + HTML mock cho **một màn hình tại một thời điểm**.

---

## 2. SPEC.md SECTIONS (14 CANONICAL)

```
§1  Mục đích
§2  User story
§3  Điều kiện vào / Deep-link — BA LOẠI QUAN HỆ: phân cấp (parent), điều hướng (entry point), ngữ cảnh (context contract)
§4  Layout (wireframe) — ASCII, zones, glyphs, slot sheet, binding sheet, ALGO mapping
§5  Trường & control (field list)
§6  Hành động (action list)
§7  API / Dữ liệu (DTO definitions — TypeScript)
§8  Empty / Error states
§9  State Machine
§10 §36A Domain Traceability (UI → DTO → Domain) — REFERENCE step-2 §6.1
§11 §36B Canonical Checklist (HOM-001 quality)
§12 Damodaran BC Mapping
§13 I18N keys
§14 Liên kết (related screens) — phân biệt parent/hierarchy, cross-link, context contract
```

**KHÔNG tự tạo cấu trúc 14 sections mới. Phải đúng thứ tự và tên section trên.**

### §3 ĐIỀU KIỆN VÀO / DEEP-LINK — Navigation model (MANDATORY)

Mỗi SPEC phải khai báo rõ ba loại quan hệ, mô hình hóa riêng, dù có thể liên kết trong cấu hình thống nhất:

| Loại quan hệ | Nội dung khai báo trong §3 |
|--------------|---------------------------|
| **Phân cấp (Hierarchy)** | `Parent`: screen ID cha (nếu là màn con). Hỗ trợ lồng nhau nhiều cấp (A → B → C → …). Màn gốc/điểm vào cấp chính để trống. |
| **Điều hướng (Navigation)** | Từ màn hình, button, link, tab hoặc hành động nào người dùng mở màn này. Một màn có thể có nhiều entry point. Không được mặc định mọi entry point là cha–con. |
| **Ngữ cảnh (Context)** | Hợp đồng ngữ cảnh: `inherits` (context kế thừa từ màn nguồn), `requiredParams` (tham số bắt buộc), `restoreOnBack` (trạng thái khôi phục khi quay về). Không truyền toàn bộ state của màn cha một cách máy móc. |

Quy tắc: màn hình con ở bất kỳ độ sâu nào phải được truy cập thông qua button, link, tab, bảng dữ liệu hoặc thao tác nghiệp vụ trên màn hình cha — KHÔNG được xuất hiện trực tiếp trên thanh điều hướng chính chỉ vì có route/SPEC/component/router.

### §14 LIÊN KẾT (RELATED SCREENS) — MANDATORY

Phân biệt rõ ba loại liên kết, KHÔNG được hiểu nhầm liên kết chéo nghiệp vụ thành quan hệ phân cấp:

- **Parent (hierarchy)**: screen ID cha trong cây phân cấp (màn này là con của ai). Có tối đa 1 cha.
- **Cross-link (liên kết chéo)**: liên kết đến màn nghiệp vụ khác KHÔNG phải cha–con (ví dụ: màn chính A liên kết đến màn chính A2). Không tự biến đích thành con của nguồn.
- **Context contract**: dữ liệu/ngữ cảnh truyền giữa màn nguồn và màn đích (inherits, requiredParams, restoreOnBack).

Mỗi liên kết phải kèm bằng chứng: SPEC của màn nguồn đề cập hành động mở màn này, hoặc domain/luồng nghiệp vụ. Nếu không có bằng chứng → đánh dấu `Cần review` và không tự suy đoán.

### §4 SUBSECTIONS (MANDATORY — 7 subsections)

```
§4.1 Pattern Decision       — Taxonomy → SDL pattern + density
§4.2 Zone Allocation        — Z-CMD/Z-SUB/Z-WORK/Z-AUX or Z-DLG-BODY/Z-DLG-CMD
§4.3 Wireframe              — ASCII with zones + glyphs
§4.4 Slot Sheet             — Table: Slot | Zone | Glyph | Required | Width | Enable Rule
§4.5 Binding Sheet          — Table: Slot | Event | App | Domain | Next UI State | Message
§4.6 Exceptions             — Table: Exception | Reason | Impact | Alternative
§4.7 ALGO Mapping           — Table: Screen Element | ALGO ID | Description
```

---

## 3. §36A DOMAIN TRACEABILITY

Mỗi screen item phải có 1 row trong §36A table:

| Screen Item | Type | Domain Source | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|
| KPI Card: ROE | KPI | ROE = LNST/VCSH | roe: number | UC-001 | LOADED |
| Table Row: Symbol | Data | Security entity | symbol: string | UC-002 | LOADED |

**§36A table = trích dẫn từ domain/design.md §6.1 Screen Item Traceability (KHÔNG tự tạo row mới).**
**Minimum: 10 items per screen (theo step-2 §6.1 row count).**

---

## 4. §36B CANONICAL CHECKLIST

13 items:

```
[ ] §36A Domain Traceability table present (reference)
[ ] §36A table rows = step-2 §6.1 count (≥10)
[ ] §36A table has Domain Source column
[ ] §36B Checklist section present
[ ] §36B has ≥13 rows
[ ] TypeScript DTO interfaces present (§7)
[ ] State Machine section present (§9)
[ ] State Machine has ≥3 states (INITIAL/LOADING/LOADED/ERROR minimum)
[ ] Damodaran BC mapping present (§12)
[ ] I18N keys section present (§13)
[ ] I18N keys use screen prefix (CTX-NNN_KEY)
[ ] Layout wireframe present (§4)
[ ] API endpoints present with DTO references (§7)
[ ] §3 Entry declares hierarchy/navigation/context relationships + context contract
[ ] §14 Links distinguish parent/hierarchy, cross-link, context contract (no cross-link mistaken as hierarchy)
```

**§11 §36B MUST use checklist format (`- [x] item` or `- [ ] item`) for validator detection.**

---

## 5. `/step-3` COMMAND — ONE SCREEN AT A TIME

**Gõ `/step-3 <SCREEN_ID>` → chạy design cho MỘT màn hình.**

### Execution Flow (MANDATORY)

```
1. READ CHECKPOINT
   - Read .claude/step3_checkpoint.json (if exists)
   - If screen_id matches current task → RESUME from saved state
   - If different screen_id → START NEW screen, save checkpoint

2. LOAD CONTEXT (minimal — ONLY these files)
   - Read MATRIX.md → find screen row
   - Read domain/{CTX}/entity/design.md §6.1 (traceability source)
   - Read SPEC.md (if exists) — grep existing sections first
   - Read SCREEN_DESIGN_LANGUAGE.md pattern for screen type (SDL-A…I)
   - DO NOT READ: full SDL, other SPECs, archive docs, unrelated domain files

3. DESIGN / FIX (max 2 revision rounds per session)
   Round 1 (Core structure): §1–§7
      - §1 Purpose, §2 User Story, §3 Entry/Deep-link
        + Khai báo ba loại quan hệ: phân cấp (parent), điều hướng (entry point), ngữ cảnh (context contract).
        + Màn con phải có `Parent` và `contextContract`; màn chính cấp đầu để `isMainEntry: true`.
      - §4 Layout: §4.1–4.7 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions, ALGO Mapping)
      - §5 Fields: field list with control type, required, width semantic
      - §6 Actions: action list with glyph, enablement rule, use case ref
        + Mỗi action phải có Action Contract: actionId, label (i18n key), actionType, sourceScreen, target, visibilityCondition, enabledCondition, inputContext, expectedResult, errorState, evidence.
        + actionType ∈ {navigate, open-modal, open-dialog, open-drawer, open-picker, tab-switch, filter, search, sort, submit, cancel, confirm-delete, export, refresh, record-action}.
        + Nếu chưa có bằng chứng domain/SPEC → ghi `UNVERIFIED` hoặc `DOMAIN_GAP`, không tự suy đoán.
      - §7 API/DTO: TypeScript interfaces matching domain design
   
   Round 2 (Compliance & polish): §8–§14
      - §8 Empty/Error states
      - §9 State Machine: states + transitions + diagram (≥3 states incl. INITIAL/LOADING/LOADED/ERROR)
      - §10 §36A: reference to domain/design.md §6.1 (NO inline table)
      - §11 §36B: 13-row canonical checklist in `- [x]` format
      - §12 Damodaran BC Mapping
      - §13 I18N keys: JSON key:value format with screen prefix (CTXNNN_N), vi/en parity
      - §14 Links: related screens — phân biệt parent/hierarchy, cross-link, context contract. KHÔNG hiểu nhầm liên kết chéo thành phân cấp.
   
   STOP after Round 2 even if incomplete → save specific blockers in checkpoint → move to next screen

4. AUTOMATED VALIDATION (script-based, fast, no LLM context)
   - Run: python .claude/skills/uk-design/scripts/validate_spec_structure.py <SPEC.md>
   - Checks: 14 sections, §36A reference, §36B 13 rows, §9 ≥3 states, §13 keys prefixed, §4 zones, §7 DTOs
   - DOES NOT re-read full SDL or SPEC.md

5. SEMANTIC REVIEW (only if automated PASS)
   - Human/agent review: traceability quality, i18n convention (CAS002_19 style), wireframe SDL compliance
   - Max 1 round per screen
   - Findings → blockers in checkpoint

6. SAVE & CHECKPOINT
   - Write SPEC.md
   - Update MATRIX.md with specific evidence (not just "DONE")
   - Write .claude/step3_checkpoint.json with status, round, phase, files, validations, blockers

7. PROCEED TO NEXT SCREEN (user invokes /step-3 again with next ID)
```

---

## 6. CHECKPOINT MECHANISM

**File: `.claude/step3_checkpoint.json`**

```json
{
  "screen_id": "CAS-002A",
  "status": "IN_PROGRESS",
  "round": 1,
  "phase": "LAYOUT_FIELDS_ACTIONS_API",
  "files_modified": ["CAS/002/a/SPEC.md"],
  "validations_run": [],
  "blockers": [],
  "completed_sections": ["§1", "§2", "§3", "§4", "§5", "§6", "§7"],
  "pending_sections": ["§8", "§9", "§10", "§11", "§12", "§13", "§14"],
  "last_updated": "2026-10-10T06:00:00Z"
}
```

**Rules:**
- Checkpoint updated AFTER each phase completion (Round 1 end, Round 2 end)
- On context loss: agent reads checkpoint → resumes from `phase` and `round`
- Checkpoint deleted only when screen = DONE (or overwritten by next screen)
- Reuses existing MATRIX.md as progress tracker (no duplicate system)
- `completed_sections` and `pending_sections` track exact section progress

---

## 7. REVISION LIMIT — MAX 2 ROUNDS PER SCREEN PER SESSION

```
Round 1: Core structure (§1–§7)
  - §1 Purpose, §2 User Story, §3 Entry/Deep-link
  - §4 Layout: §4.1–4.7 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions, ALGO Mapping)
  - §5 Fields: field list with control type, required, width semantic
  - §6 Actions: action list with glyph, enablement rule, use case ref
  - §7 API/DTO: TypeScript interfaces matching domain design

Round 2: Compliance & polish (§8–§14)
  - §8 Empty/Error states
  - §9 State Machine: states + transitions + diagram (≥3 states incl. INITIAL/LOADING/LOADED/ERROR)
  - §10 §36A: reference to domain/design.md §6.1 (NO inline table)
  - §11 §36B: 13-row canonical checklist in `- [x]` format
  - §12 Damodaran BC Mapping
  - §13 I18N keys: JSON key:value format with screen prefix (CTXNNN_N), vi/en parity
  - §14 Links: related screens with relative paths

IF Round 2 incomplete → save specific blockers in checkpoint → move to next screen
DO NOT continue revising same screen in same session
```

---

## 8. AUTOMATED VALIDATION vs SEMANTIC REVIEW

### Automated Validation (script-based, fast, no LLM context)
```bash
# python .claude/skills/uk-design/scripts/validate_spec_structure.py <SPEC.md>
# Returns: PASS/FAIL with specific line numbers
Checks:
  - 14 sections present (§1–§14 headers in order)
  - §36A header exists + "reference to domain/design.md §6.1" text (no inline table)
  - §36B 13 checklist rows with PASS/FAIL (`- [x]` or `- [ ]` format)
  - §9 State Machine ≥3 states (INITIAL/LOADING/LOADED/ERROR)
  - §13 I18N keys all prefixed CTXNNN_ (JSON key:value format)
  - §4 wireframe has zones (Z-CMD/Z-WORK for full-screen OR Z-DLG-BODY/Z-DLG-CMD for dialog)
  - §4 has slot sheet, binding sheet, ALGO mapping
  - §7 DTO interfaces have type annotations (interface/type with field: type)
```

### Semantic Review (LLM-based, requires context)
- Only runs AFTER automated PASS
- Checks: traceability quality, i18n convention (CAS002_19 style), wireframe SDL compliance, ALGO mapping correctness
- **Interaction audit: every button/action in §6 must have an Action Contract with handler wired to runtime; no empty handler, no `console.log`/`alert` MOCK without real behavior, no navigate to non-existent route, no missing required context params.**
- Max 1 round per screen
- Findings → blockers in checkpoint

---

## 9. I18N KEY CONVENTION (CAS002_19 STYLE)

```
Screen prefix: <CTX><NNN>_  (e.g., CAS002_, CFN001_, SYS101_)

Key categories:
  - screenName: "Trung tâm Ra quyết định Tài chính"
  - sections: "section.layout", "section.fields", "section.actions"
  - fields: "fields.<fieldId>.label", "fields.<fieldId>.placeholder", "fields.<fieldId>.help"
  - actions: "actions.<actionId>.label", "actions.<actionId>.confirm"
  - messages: "messages.<messageId>"
  - enums: "enums.<EnumType>.<value>"
  - states: "states.<StateName>"
  - tabs: "tabs.<tabId>"

Example (CAS-002A):
  CAS002_screenName: "Dự báo Dòng tiền"
  CAS002_fields_periodSelect_label: "Chọn kỳ"
  CAS002_actions_lockBtn_label: "Khóa phiên bản"
  CAS002_messages.lockConfirm: "Xác nhận khóa phiên bản {0}?"
  CAS002_enums.LockStatus.LOCKED: "Đã khóa"
  CAS002_tabs.forecast: "Dự báo"

§13 FORMAT: JSON object with key:value pairs (not markdown table)
{
  "ANL002_1": "Cân bằng lại danh mục",
  "ANL002_2": "Danh mục",
  ...
}
```

**KHÔNG tự phát minh key hoặc screen ID. Theo registry thực tế.**
**§13 MUST be JSON format for validator — not markdown table.**

---

## 10. ANTI-FABRICATION STEP-3 RULES (UPDATED)

```
✅ PHẢI: đọc domain/{CTX}/entity/design.md §6.1 trước khi viết §10
✅ PHẢI: grep existing SPEC.md trước khi rewrite
✅ PHẢI: verify §5 field list trước khi viết §10
✅ PHẢI: nếu DTO chưa có trong §7 → dừng, không tự tạo
✅ PHẢI: chạy automated validation script trước semantic review
✅ PHẢI: cập nhật checkpoint sau mỗi phase (Round 1 end, Round 2 end)
✅ PHẢI: max 2 rounds per screen per session
✅ PHẢI: §4 có 7 subsections (§4.1–4.7) — Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions, ALGO Mapping
✅ PHẢI: §11 §36B dùng format checklist `- [x]` / `- [ ]`
✅ PHẢI: §13 I18N dùng format JSON key:value
✅ PHẢI: §10 §36A chỉ reference, KHÔNG inline table
❌ KHÔNG: thêm field không có trong §5
❌ KHÔNG: thay đổi API endpoint mà không có source
❌ KHÔNG: tạo state machine không có trong spec
❌ KHÔNG: hardcode text — dùng i18n placeholder
✅ PHẢI: §3 khai báo ba loại quan hệ (phân cấp, điều hướng, ngữ cảnh) + context contract
✅ PHẢI: §14 phân biệt parent/hierarchy, cross-link, context contract
❌ KHÔNG: hiểu nhầm liên kết chéo nghiệp vụ thành quan hệ phân cấp cha–con
❌ KHÔNG: đưa màn con lên menu chính chỉ vì có route/SPEC/component/router
❌ KHÔNG: chạy tất cả 68 màn hình trong một lượt
❌ KHÔNG: đọc lại toàn bộ SDL sau mỗi thay đổi nhỏ
❌ KHÔNG: đọc lại toàn bộ SPEC.md sau mỗi thay đổi nhỏ
❌ KHÔNG: đánh dấu DONE chỉ vì SPEC đã được tạo — phải validate nội dung
❌ KHÔNG: tự tạo §36A table — phải reference domain/design.md §6.1
❌ KHÔNG: §4 chỉ có wireframe — phải có 7 subsections
❌ KHÔNG: để nút có giao diện nhưng click không có phản ứng / handler rỗng / chỉ `console.log`/`alert` MOCK
❌ KHÔNG: điều hướng đến route không tồn tại hoặc thiếu tham số bắt buộc theo context contract
❌ KHÔNG: đánh dấu DONE chỉ vì SPEC đã tạo — phải validate action contract có handler thực tế
```

---

## 11. MATRIX.md UPDATE RULES

After each screen completion, update MATRIX.md row with **evidence**:

| Column | Value |
|---|---|
| uk-design | DONE / IN_PROGRESS / BLOCKED |
| Notes | "SDL wireframe (PATTERN) + §4.1-4.7 + §36A ref (N items) + §36B 13/13 + §9 N states + I18N N keys + validated" |

**Evidence must be specific** — not just "DONE". Include: pattern, §4 subsections, §36A item count, §36B checklist count, §9 state count, I18N key count, validator status.

---

## 12. RESUME AFTER CONTEXT LOSS

When session restarts:
1. Read `.claude/step3_checkpoint.json`
2. Read MATRIX.md for screen status
3. If checkpoint.screen_id exists and status != DONE:
   - Resume from `phase` and `round`
   - Load only required files (SPEC.md, domain/design.md §6.1, SDL pattern)
4. If checkpoint.screen_id DONE or no checkpoint:
   - Read MATRIX.md → find next TODO/IN_PROGRESS screen
   - Start new screen

---

## 13. STOP CONDITION

```
/step-3 <SCREEN_ID> completes when:
✅ SPEC.md has all 14 sections with correct headers and order
✅ §4 has 7 subsections (§4.1–4.7)
✅ Automated validation PASS (python validate_spec_structure.py)
✅ Semantic review PASS (or blockers saved in checkpoint)
✅ MATRIX.md updated with specific evidence
✅ Checkpoint written with status=DONE
✅ Checkpoint deleted (or next screen started)
```

---

## 14. USAGE EXAMPLES

```bash
# Start/resume specific screen
/step-3 CAS-002A

# Check status of all screens
/step-3 --status

# Resume from checkpoint (auto-detects)
/step-3 --resume

# Validate single SPEC.md without design
/step-3 --validate CAS/002/a/SPEC.md
```

---

## 15. FILES TO READ BEFORE DESIGN (MINIMAL SET)

For screen `CTX-NNNv`:
1. `domain/{ctx}/entity/design.md` → §6.1 Screen Item Traceability (source for §10)
2. `domain/{ctx}/entity/design.md` → §7 DTOs, §8 Services, §9 ALGO refs
3. `SPEC.md` (if exists) → grep sections
4. `SCREEN_DESIGN_LANGUAGE.md` → Pattern for screen type (SDL-A…I)
5. `MATRIX.md` → screen row for status

**DO NOT READ:** full SDL, full SPEC of other screens, archive docs, unrelated domain files.