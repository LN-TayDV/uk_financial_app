---
name: step-1
description: >-
  Research skill — thu thập và verify domain knowledge từ tài liệu gốc cho toàn bộ
  68 màn hình. Kiểm tra fn-formula.md, EXTRACTION_MATRIX.md, formula_catalog.py.
  Tạo step1_output.md, update MATRIX.md.
version: 1.0
---

# /step-1 — Research All 68 Screens

## ANTI-FABRICATION RULES (STRICT)

```
✅ PHẢI: grep nguồn trước khi claim concept
✅ PHẢI: đọc fn-formula.md trước khi claim formula
✅ PHẢI: đọc EXTRACTION_MATRIX.md trước khi claim Damodaran
✅ PHẢI: ghi NEEDS_SOURCE khi không tìm thấy nguồn
❌ KHÔNG: tự tạo công thức
❌ KHÔNG: "theo kinh nghiệm", "thông thường"
❌ KHÔNG: claim metric mà không trích dẫn source
```

## SOURCES ĐỂ VERIFY

| Nguồn | Vị trí | Verify bằng |
|---|---|---|
| Canonical formulas | `.claude/fn-formula.md` | grep "XIRR", "WACC", "ROE" |
| Damodaran extraction | `.claude/archive/docs/excel/EXTRACTION_MATRIX.md` | grep cell reference |
| Concept relationships | `.claude/archive/docs/excel/CONCEPT_RELATIONSHIP_GRAPH.md` | grep chain |
| System domain map | `.claude/skills/investment-architecture/ARCHITECTURE.md` | grep BC code |
| Formula catalog | `uk.fn/fn.ctx/.../dom/formula/formula_catalog.py` | ⚠️ chưa đọc |

## PIPELINE

```
1. List all 68 SPEC.md files in .claude/screens/
2. Với mỗi SPEC: extract §1 purpose, §4 wireframe context
3. Với mỗi concept: grep nguồn → VERIFIED hoặc NEEDS_SOURCE
4. Tạo .claude/step1_output.md
5. Update MATRIX.md uk-research = DONE
```

## OUTPUT

- `.claude/step1_output.md` — concept→source mapping + gaps
- `MATRIX.md` — uk-research column updated

## STOP CONDITION

```
✅ Tất cả 68 screens đã mapped
✅ step1_output.md tạo xong
✅ MATRIX.md updated
```
