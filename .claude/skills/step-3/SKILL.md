---
name: step-3
description: >-
  Screen design skill — SPEC.md đầy đủ 14 sections cho toàn bộ 68 màn hình.
  ĐỌC domain artifacts TRƯỚC. KHÔNG phát minh domain meaning.
version: 1.0
---

# /step-3 — Design All 68 Screens

## ANTI-FABRICATION RULES (STRICT)

```
✅ PHẢI: đọc domain/{CTX}/entity/design.md trước khi viết §36A
✅ PHẢI: đọc SPEC.md §5 trước khi viết §36A
✅ PHẢI: mỗi screen item phải trace được về §5
✅ PHẢI: mỗi KPI label phải có i18n key placeholder
❌ KHÔNG: thêm field không có trong §5
❌ KHÔNG: hardcode text — dùng i18n placeholder
❌ KHÔNG: tạo state machine không có trong spec
```

## PREREQUISITE

```
✅ step-2 DONE (uk-domain = DONE)
✅ domain/{CTX}/entity/design.md tồn tại cho mỗi màn
```

## SPEC.MD 14 SECTIONS

```
§1  Mục đích
§2  User story
§3  Điều kiện vào / Deep-link
§4  Layout (wireframe ASCII)
§5  Trường & control
§6  Hành động
§7  API / Dữ liệu (DTO — TypeScript)
§8  Empty / Error states
§9  State Machine
§10 §36A Domain Traceability
§11 §36B Canonical Checklist
§12 Damodaran BC Mapping
§13 I18N keys
§14 Liên kết
```

## §36A TEMPLATE

| Screen Item | Type | Domain Source | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|
| KPI: ROE | KPI | ROE = LNST/VCSH | roe: number | UC-001 | LOADED |

## §36B CHECKLIST

```
[ ] §36A table present
[ ] §36A table has ≥10 items
[ ] TypeScript DTO interfaces present
[ ] State Machine section present
[ ] State Machine has ≥3 states
[ ] Damodaran BC mapping present
[ ] I18N keys section present
[ ] Layout wireframe present
[ ] API endpoints present
```

## PIPELINE

```
1. Đọc MATRIX.md — màn chưa done uk-design
2. Với mỗi màn:
   a. Đọc SPEC.md hiện tại
   b. Check 14 sections — thiếu gì viết thêm
   c. §36A: mỗi item trace được về §5 + domain design
   d. §36B: 13-row checklist
   e. §36D (I18N): key placeholder cho mọi text
   f. §9 (State Machine): INIT → LOADING → LOADED → ERROR
3. Update MATRIX.md uk-design = DONE
```

## OUTPUT

- `SPEC.md` — đầy đủ 14 sections
- `MATRIX.md` — uk-design column updated

## STOP CONDITION

```
✅ Tất cả 68 SPEC.md có đủ 14 sections
✅ §36A table present với ≥10 items mỗi màn
✅ §36B checklist present
✅ State Machine present với ≥3 states
✅ I18N key section present
```
