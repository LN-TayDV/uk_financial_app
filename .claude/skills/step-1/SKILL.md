---
name: step-1
description: >-
  Research skill — thu thập và verify domain knowledge từ tài liệu gốc cho toàn bộ
  68 màn hình. Output: semantic formula catalog + domain knowledge mapping.
  Trọng tâm: LABEL-AWARE extraction. KHÔNG đếm công thức — PHẢI trace ý nghĩa.
version: 3.0
---

# /step-1 — Research All 68 Screens

> **Research là nền tảng cho Domain Design. Không có source = không có domain.**

## METHODOLOGY: LABEL-AWARE FORMULA EXTRACTION

### Nguyên tắc cốt lõi

```
❌ SAI: Đếm công thức
   =IF(B37>0, B37/B38, 0)  → "1 formula"

✅ ĐÚNG: Trace đến label
   B37 = "Revenue"
   B38 = "CostOfGoodsSold"
   → =IF(Revenue>0, Revenue/COGS, 0) → Gross Margin Ratio
   → Domain: D-20 Revenue & AR / D-21 COGS & Inventory
```

**Mỗi formula phải được trace đến label của các cell nó tham chiếu.**
Số lượng formula count chỉ là artifact phụ — semantic understanding mới là mục tiêu.

### Extraction Pipeline

```
1. Đọc sheet → build ROW LABEL MAP (col A = row name)
2. Đọc sheet → build COLUMN LABEL MAP (row 1 = column name)
3. Với mỗi formula cell:
   a. Đọc formula text: =B37/B38
   b. Resolve B37 → row label (row 37, col B)
   c. Resolve B38 → row label (row 38, col B)
   d. Resolve column headers
   e. Output: =IF(GrossMargin>0, GrossMargin/TotalRevenue, 0) → Gross Margin %
```

### Tool: openpyxl on .xlsx (converted/)

- **Input:** 37 file `.xlsx` trong `damodaran/converted/`
- **Library:** openpyxl (đọc formula text + cell labels)
- **Output:** JSON per sheet: label_map + formula_traces

## MỤC TIÊU

Thu thập domain knowledge từ tài liệu gốc:
- Financial metric definitions
- **Semantic formulas** (label-traced, không phải raw formula text)
- Business rules
- Regulatory context (VAS/Thông tư)

## ANTI-FABRICATION RULES (STRICT)

```
✅ PHẢI: trace B37 → label trước khi claim semantic meaning
✅ PHẢI: đọc fn-formula.md trước khi claim formula
✅ PHẢI: đọc label map trước khi trace formula
✅ PHÔI: ghi NEEDS_SOURCE khi không tìm thấy nguồn
❌ KHÔNG: đếm formula mà không trace label
❌ KHÔNG: tự tạo công thức
❌ KHÔNG: "theo kinh nghiệm", "thông thường"
❌ KHÔNG: claim metric mà không trích dẫn source
```

## SOURCES ĐỂ VERIFY

| Nguồn | Vị trí | Verify bằng |
|---|---|---|
| Canonical formulas | `.claude/fn-formula.md` | grep "XIRR", "WACC", "ROE" |
| Damodaran extraction v2 | `.claude/archive/docs/excel/extracted_v2/` | label-traced JSON |
| Semantic formula catalog | `.claude/step1/semantic_formula_catalog.md` | domain grouping |
| System domain map | `.claude/skills/investment-architecture/ARCHITECTURE.md` | grep BC code |
| DDD reference | `.claude/archive/docs/ddd/DOMAIN-DESIGN-FRAMEWORK.md` | subdomain type |

## PIPELINE

```
1. Run label-aware extraction (Task 2) → extracted_v2/
2. Build semantic formula catalog (Task 3) → semantic_formula_catalog.md
3. Update S01/S02/S03 artifacts với semantic findings
4. Verify gaps: NEEDS_SOURCE labels
5. Update MATRIX.md Step-1 status
```

## OUTPUT ARTIFACTS

| Artifact | Nội dung | Trạng thái |
|----------|---------|-------------|
| `step1/semantic_formula_catalog.md` | Tất cả semantic formulas (label-traced) | CẦN TẠO |
| `step1/S02_DOMAIN_DISCOVERY_v2.md` | Domain breakdown by label usage | CẦN CẬP NHẬT |
| `step1/S03_ARCHITECTURAL_GATE_v2.md` | Semantic coverage gate | CẦN CẬP NHẬT |
| `archive/docs/excel/extracted_v2/` | Per-file label maps + formula traces (JSON) | CẦN TẠO |

## RESEARCH MATRIX (cho mỗi domain)

```
| Semantic Formula | Cell Refs | Row Labels | Domain | Verified |
|---|---|---|---|---|
| Gross Margin = COGS/Revenue | B37, B38 | COGS, Revenue | D-21 | NEEDS_SOURCE |
```

## STOP CONDITION

```
✅ Semantic formula catalog complete (all 37 files label-traced)
✅ Domain breakdown by label usage
✅ All unlabeled references → NEEDS_SOURCE tagged
✅ S02/S03 updated
```

## HANDOVER TO STEP-2

```
step-1 v2 output = SEMANTIC FORMULA CATALOG → step-2 dùng để thiết kế domain
```

step-1 v2 output phải cung cấp cho step-2:
- Danh sách semantic formulas (label-traced)
- Domain grouping by label usage
- Nguồn đã verify (Damodaran = primary)
- Gap list (NEEDS_SOURCE)
- BC mapping từ investment-architecture
