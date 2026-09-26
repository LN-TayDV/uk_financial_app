---
name: uk-design
description: >-
  UI/UX + Screen Design SoT cho toàn bộ màn hình: screen architecture, layout, grid/density,
  component & interaction, visual/spatial system, responsive/viewport, UI implementation và
  UI QA/audit. Dùng cho «sửa màn», /fn-fix, /fn-set, /fn-main, /fn-ui, /fn-audit, /screen.
  KHÔNG dùng để quyết định business entity, data model, công thức hay analytics — những việc
  đó thuộc `investment-architecture`.
version: 2.0
---

# uk-design — UI/UX & Screen Design SoT

## 1. SCOPE

| Thuộc skill này | Không thuộc skill này |
|---|---|
| Screen architecture (S1–S12) | Domain · Entity · Business rule |
| Layout · grid · density · spacing | Data model · persistence |
| Component · interaction | Calculation · Công thức tài chính |
| Visual + spatial system · accessibility | Analytics · API contract |
| Responsive · viewport | Domain→screen mapping (thuộc `investment-architecture`) |
| UI implementation (Vue/TS) | |
| UI QA · audit · review | |

`uk-design` **không** tự định nghĩa business meaning và **không** tự sinh Entity.
Cần business meaning → handoff `investment-architecture`.

## 2. PRECEDENCE

```text
USER MESSAGE
    ↓
.claude/LAW.md                    living UI SoT — thắng mọi thứ dưới đây
    ↓
uk-design/RULES.md                canonical rule (ID: AUTH/SIMP/SCR/…)
    ↓
uk-design/<group>/<file>.md       diễn giải + lý do của rule đó
    ↓
path-scoped FE rules              fn-uk-constitution.md
    ↓
archive/                          REFERENCE ONLY — never overrides
```

> **Luật trùng ý ở nhiều nơi → chỉ giữ bản ở `RULES.md` (hoặc section), section trỏ về đây.**
> Rule mới chỉ thêm sau **Abstraction Test** (`RULES.md` §1 AUTH-04).
> `docs/ui-governance/*` và `fn-screen/*` = tra cứu rationale, **không** phải SoT.

## 3. ROUTING — câu hỏi → file

| Task | Đọc |
|---|---|
| «sửa màn», /fn, /fn-fix, bug UI 1 dòng | `LAW.md` → `workflow/implementation.md` |
| Form / SET / input chrome | `screen/form.md` |
| Dashboard · KPI · chart · MAIN | `screen/dashboard.md` |
| Bảng / grid / matrix | `screen/table.md` |
| Loại màn · vai trò · mapping S1–S12 | `screen/architecture.md` |
| Menu / đăng ký màn (ProgramsManager) | `screen/navigation.md` |
| Layout · grid · density | `design/layout-grid-density.md` |
| Màu · token · visual system | `design/visual-system.md` |
| Quan hệ không gian · density budget | `design/spatial-relational.md` |
| Simplicity · hierarchy | `design/principles.md` |
| A11y | `design/accessibility.md` |
| Chọn component có sẵn / layout archetype | `implementation/patterns.md` · `implementation/ui-stack.md` |
| Interaction behavior | `implementation/interaction.md` |
| UK viewport · «giống UK» | `responsive/viewport.md` · `responsive/responsive-rules.md` |
| /fn-audit · audit UI | `qa/audit.md` |
| Review trước khi báo cáo | `qa/review.md` |
| Test UI | `qa/testing.md` |
| /fn-ui · làm lại cả group | `workflow/design.md` |
| Màn mới / bootstrap | `workflow/discovery.md` |

> `/firde` **đã ngừng** (Lane B). Corpus đã archive.

## 4. READ POLICY

```text
READ FIRST
  .claude/LAW.md                      (PRECEDENCE + MUST/MUST NOT)
  .claude/fn-uk-constitution.md        (chỉ khi path khớp uk.fn/**/view/**)

READ IF NEEDED
  RULES.md                            theo đúng § trong bảng §3
  <group>/<file>.md                   1 file cho 1 task
  .claude/screens/{CTX}/{NNN}/{sec}/SPEC.md   (spec của đúng màn đang làm)
  .claude/fn-be-python-ddd.md         (chỉ khi chạm uk.core / fn.ctx)

DO NOT READ
  investment-architecture/**          trừ khi cần business meaning (xem HANDOFF)
  .claude/archive/**                  trừ khi skill trỏ đúng 1 file tên
  toàn bộ 21 file section của skill   (một task = 1 section)
  toàn bộ .claude/screens/**           (chỉ đúng màn đang làm)
  docs/ui-governance/* · fn-screen/*  (đã archive — chỉ rationale, khi RULES.md im lặng)

HAND OFF TO
  investment-architecture   khi UI cần business meaning / entity / metric chưa rõ
  .claude/fn-formula.md     khi cần implement công thức vào FormulaCatalog
```

**Cascade-read guard:** trước khi đọc file thứ 2, hỏi *"file này có materially ảnh hưởng task
hiện tại không?"* — không thì **STOP**, không đọc.

## 5. WORKFLOW (có stop condition)

```text
START
  ↓ CLASSIFY   sửa 1 màn / reconstruct group / audit / bootstrap?
  ↓ READ       LAW.md → đúng 1 section theo §3
  ↓ DECIDE     đủ DoD của section chưa?
  ↓ ACT        sửa surgical — hỏng ở đâu sửa ở đó, KHÔNG refactor màn chưa có bug
  ↓ VERIFY     checklist trong section + lint của RULES.md
  ↓ STOP       báo cáo.  Chỉ USER kết luận "giao hàng".
```

**STOP — không audit thêm, không cải thiện thêm, không refactor thêm.**
`qa/audit.md` mặc định **chỉ báo cáo**, không sửa file, trừ khi user nói rõ "fix".

## 6. AUDIT SCOPE (không full-scan)

Audit/review/check phải **chốt target trước**:

```text
audit PFL-002            → chỉ PFL-002
audit PFL-002            → KHÔNG tự kéo PFL-001, SEC, ORD, TAX, archive, backend, DB
audit toàn hệ thống      → chỉ khi user nói rõ "full system audit"
```

Chỉ mở rộng sang màn khác khi có **dependency trực tiếp** được nêu.

## 7. HANDOFF CONTRACT

```text
investment-architecture ──(Domain/Entity/Data/Calculation/Analytics/API/Screen Mapping)──▶ uk-design
uk-design               ──(UI cần business meaning chưa rõ)────────────────────────────▶ investment-architecture
```

- `uk-design` **không** tự thiết kế Entity / data model / công thức.
- skill này **không** tự định nghĩa business meaning để "cho UI chạy được".
