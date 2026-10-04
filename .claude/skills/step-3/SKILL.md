---
name: step-3
description: >-
  Screen design skill — SPEC.md đầy đủ 14 sections cho toàn bộ 68 màn hình.
  DOMAIN DESIGN PHẢI DONE trước. Đọc domain/design.md §10 ALGO Index + §6.1
  Screen Item Traceability để thiết kế wireframe.
version: 2.0
---

# /step-3 — Screen Design (Domain → Screen)

> **Domain là nền tảng. Screen design chỉ biến domain thành UI spec.**

## MỤC TIÊU

Thiết kế wireframe + SPEC.md đầy đủ 14 sections cho mỗi screen, dựa trên domain artifacts đã hoàn thành ở step-2.

**Chuỗi bắt buộc:**
```
domain/design.md (Step 2)
  → ALGO files (Step 2)
  → DTOs (Step 2)
  → SPEC.md §4 wireframe
  → SPEC.md §10 §36A (Screen Item Traceability)
  → SPEC.md §9 (State Machine)
```

## ANTI-FABRICATION RULES (STRICT)

```
✅ PHẢI: đọc domain/design.md §10 ALGO Index trước khi viết §4 wireframe
✅ PHẢI: đọc domain/design.md §6.1 Screen Item Traceability trước khi viết §10
✅ PHẢI: đọc domain/service/ALGO-*.md để map KPI/chart/table ra analytical source
✅ PHẢI: đọc SPEC.md §5 trước khi viết §36A
✅ PHẢI: mỗi screen item trace được về §5 + domain artifact
✅ PHẢI: KPI label có domain meaning (trả lời được "cho biết gì?")
❌ KHÔNG: thêm screen item không trace được về domain
❌ KHÔNG: hardcode text — dùng i18n placeholder
❌ KHÔNG: wireframe KPI/chart/table mà không map ra ALGO
```

## PREREQUISITE

```
✅ step-2 DONE (domain/design.md + ALGO files + DTOs)
✅ domain/design.md tồn tại cho mỗi screen
✅ domain/service/ALGO-*.md tồn tại (1 per service method)
```

## SPEC.MD 14 SECTIONS

```
§1  Mục đích
§2  User story
§3  Điều kiện vào / Deep-link
§4  Layout (wireframe ASCII)           ← từ §6.1 domain
§5  Trường & control
§6  Hành động
§7  API / Dữ liệu (DTO — TypeScript)  ← từ step-2
§8  Empty / Error states
§9  State Machine
§10 §36A Domain Traceability           ← từ §6.1 domain
§11 §36B Canonical Checklist
§12 Damodaran BC Mapping
§13 I18N keys
§14 Liên kết
```

## §36A TEMPLATE (từ domain/design.md §6.1)

| Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|
| KPI: ROE | KPI | ROE = LNST/VCSH cho biet hieu qua VCSH | roe: number | ALGO-001 | UC-001 | LOADED |

**Nguồn**: §6.1 Screen Item Traceability trong domain/design.md

## §4 WIREFRAME (từ §6.1 domain + ALGO)

```
Wireframe phải thể hiện:
- KPI strip ← ALGO outputs (metric values)
- Table ← ALGO outputs (statements[])
- Chart ← ALGO outputs (trend points)
- Filter ← ALGO inputs (query params)
- Mỗi element phải trace được về §6.1 Domain Meaning
```

## §9 STATE MACHINE

```
INITIAL → LOADING → LOADED → ERROR
  + EMPTY (loaded but no data)
  + BREACH (loaded with breach condition)
```

## §36B CHECKLIST

```
[ ] §10 §36A table present (>= 30 items)
[ ] §36A: mỗi item có Domain Meaning (tra được câu "cho biết gì?")
[ ] §36A: mỗi item map ra §5 field
[ ] §36A: KPI trace được về ALGO output
[ ] §36A: chart trace được về ALGO output
[ ] §36A: table trace được về ALGO output
[ ] TypeScript DTO interfaces present (from §7)
[ ] State Machine section present (INITIAL/LOADING/LOADED/ERROR)
[ ] §4 wireframe: mỗi KPI/chart/table có ALGO source
[ ] I18N keys section present
[ ] Layout wireframe present
[ ] API endpoints present (from §7)
```

## PIPELINE

```
1. Đọc MATRIX.md — màn chưa done uk-design
2. Với mỗi màn:
   a. Đọc domain/design.md — lấy §6.1 Screen Item Traceability
   b. Đọc domain/design.md §10 — lấy Service Algorithm Index
   c. Đọc domain/service/ALGO-*.md — lấy outputs cho KPI/chart/table
   d. Đọc SPEC.md hiện tại
   e. §4 wireframe: mỗi element → ALGO output trace
   f. §10 §36A: cập nhật table với đầy đủ domain meaning + ALGO
   g. §9 State Machine: INIT → LOADING → LOADED → ERROR
   h. §13 I18N: key placeholder cho mọi text
   i. §11 §36B checklist: PASS/FAIL per row
3. Update MATRIX.md uk-design = DONE
```

## OUTPUT

- `SPEC.md` — đầy đủ 14 sections
- `MATRIX.md` — uk-design column updated

## STOP CONDITION

```
✅ Tất cả 68 SPEC.md có đủ 14 sections
✅ §10 §36A table present với >= 30 items mỗi màn
✅ §36A: mỗi item trace được về Domain Meaning + ALGO
✅ §36B checklist present
✅ State Machine present với >= 3 states
✅ §13 I18N key section present
```
