---
name: step-1
description: >-
  Research skill — thu thập và verify domain knowledge từ tài liệu gốc cho toàn bộ
  68 màn hình. Output: concept→source mapping + gaps. Nền tảng cho step-2 Domain Design.
  Kiểm tra fn-formula.md, EXTRACTION_MATRIX.md, formula_catalog.py.
version: 2.0
---

# /step-1 — Research All 68 Screens

> **Research là nền tảng cho Domain Design. Không có source = không có domain.**

## MỤC TIÊU

Thu thập domain knowledge từ tài liệu gốc:
- Financial metric definitions
- Formulas (đã extract từ Damodaran)
- Business rules
- Regulatory context (VAS/Thông tư)

Output: `step1_rebuild/` canonical artifacts + gap list cho step-2.
> ⚠️ **HISTORICAL**: step-1 research phase complete (2026-10-05). Canonical artifacts: `step1_rebuild/S01_ALL_FORMULAS.md`, `step1_rebuild/S02_DOMAIN_DISCOVERY.md`, `step1_rebuild/S03_ARCHITECTURAL_GATE.md`.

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
| DDD reference | `.claude/archive/docs/ddd/DOMAIN-DESIGN-FRAMEWORK.md` | subdomain type |
| Formula catalog | `uk.fn/fn.ctx/.../dom/formula/formula_catalog.py` | grep formula |

## PIPELINE

```
1. List all 68 SPEC.md files in .claude/screens/
2. Với mỗi SPEC: extract §1 purpose, §4 wireframe context
3. Với mỗi concept: grep nguồn → VERIFIED hoặc NEEDS_SOURCE
4. Verify gaps: .claude/verification/step1/S03_ARCHITECTURAL_GATE.md §3
5. Update MATRIX.md Step-1 status = DONE
```

## OUTPUT

- Canonical artifacts: `step1_rebuild/` (S01/S02/S03)
- `MATRIX.md` — Step-1 column updated

## RESEARCH MATRIX (cho mỗi screen)

```
| Concept | Source | Definition | Formula | Data Source | Status |
|---|---|---|---|---|---|
| ROE | fn-formula.md | NEEDS_SOURCE | ✓ | Income Statement | NEEDS_SOURCE |
```

## STOP CONDITION

```
✅ Tất cả 68 screens đã mapped
✅ Canonical artifacts verified
✅ MATRIX.md updated
```

## HANDOVER TO STEP-2

```
step-1 output = NGUỒN DATA → step-2 dùng để thiết kế domain
```

step-1 output phải cung cấp cho step-2:
- Danh sách concepts cần design
- Nguồn đã verify (Damodaran = primary)
- Gap list (NEEDS_SOURCE)
- BC mapping từ investment-architecture
- Financial metric definitions từ Damodaran Excel
- Formula chain from `step1_rebuild/S01_ALL_FORMULAS.md`
