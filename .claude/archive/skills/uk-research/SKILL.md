---
name: uk-research
description: >-
  Research skill — thu thập và extract domain knowledge từ tài liệu gốc.
  Dùng khi gặp khái niệm tài chính mới: đọc source (Excel Damodaran, VAS/Thông tư,
  academic paper), extract business knowledge, output vào archive/docs/.
  KHÔNG tự phát minh công thức. Chạy TRƯỚC uk-domain (now uk-business).

  SUPERSEDED 2026-10-14: Body content merged into `step-1/SKILL.md`
  (the canonical /step-1 implementation). `uk-research` is kept as
  an entrypoint name only; its body now points to `step-1` for the
  actual workflow. See Batch 5 of the Phase I skill-restructuring
  plan for the consolidation rationale.
  Lệnh: /step-1 — chạy cho toàn bộ 68 màn hình cùng lúc.
version: 2.0
domain: SHARED
status: SUPERSEDED
superseded_by: step-1
inputs: [Excel Damodaran, VAS/Thông tư, academic papers, user research queries]
outputs: [research notes in archive/docs/]
depends_on: [step-1, uk-doc]
---

# uk-research — Research & Document Extraction

## ANTI-FABRICATION RULES (STRICT)

> **ĐÂY LÀ BƯỚC DỄ BỊA NHẤT. TUYỆT ĐỐI KHÔNG TỰ PHÁT MINH.**

```
1. MỌI công thức phải trích dẫn nguồn gốc: file Excel, sheet, cell
2. MỌI định nghĩa metric phải có citation: paper name, year, page
3. MỌI threshold (ví dụ: "drift > 5%") phải có nguồn từ tài liệu
4. KHÔNG BAO GIỜ: "theo kinh nghiệm", "thường thì", "thông thường", "có thể"
5. KHI KHÔNG CÓ NGUỒN: viết "⚠️ NEEDS_SOURCE: [concept]" — không bịa
```

---

## 1. PURPOSE

Thu thập domain knowledge từ tài liệu gốc. Mục tiêu: **mọi khái niệm tài chính đều
có nguồn, không có công thức tự phát minh.**

---

## 2. SCOPE

| Thuộc skill này | KHÔNG thuộc |
|---|---|
| Đọc Excel Damodaran (extract formula, input, output) | Thiết kế domain artifact |
| Đọc VAS/Thông tư/TT (trích dẫn điều khoản) | Định nghĩa Entity/VO |
| Tìm academic paper (CAPM, WACC, DCF, etc.) | Viết spec/screen |
| Tạo CONCEPT_CATALOG.md, DOMAIN_MAP.md | Code implementation |
| Tra cứu industry standard | UI design |

---

## 3. SOURCES HIỆN CÓ

Kiểm tra trước khi research mới:

| Nguồn | Vị trí | Trạng thái |
|---|---|---|
| Damodaran Excel | `archive/docs/damodaran/` | ✅ Có 41 files |
| EXTRACTION_MATRIX | `archive/docs/damodaran/EXTRACTION_MATRIX.md` | ✅ Có |
| CONCEPT_CATALOG | `archive/docs/damodaran/CONCEPT_CATALOG.md` | ✅ Có |
| DDD_DOMAIN_MAP | `archive/docs/damodaran/DDD_DOMAIN_MAP.md` | ✅ Có |
| VAS/Thông tư | `archive/docs/regulatory/` | ⚠️ Cần kiểm tra |
| Formula Catalog | `.claude/fn-formula.md` | ✅ Có |

---

## 4. WHEN TO RESEARCH

Research khi gặp:
- Metric mới chưa có trong CONCEPT_CATALOG
- Công thức chưa có trong fn-formula.md
- Threshold mới (ví dụ: tax bracket, VaR confidence)
- Regulatory rule mới (VAS amendment, Thông tư mới)

Research TRƯỚC KHI hỏi uk-domain về concept chưa có source.

---

## 5. OUTPUT FORMAT

Mỗi research result = 1 file markdown trong `archive/docs/`:

```markdown
# CONCEPT: <Tên metric>

## Source
- **File**: `path/to/source`
- **Sheet/Cell**: `SheetName!A1:B10`
- **Retrieved**: YYYY-MM-DD

## Definition
(Trích dẫn nguyên văn từ nguồn)

## Formula
```
=actual formula from source
```

## Inputs
| Input | Type | Source | Note |
|---|---|---|---|
| Revenue | Currency | Income Statement | |

## Outputs
| Output | Unit | Note |
|---|---|---|
| Net Income | Currency | After tax | |

## Domain Mapping
- Bounded Context: ???
- Entity: ???
- BC Code: ???

## Status
- ✅ VERIFIED: có source
- ⚠️ NEEDS_SOURCE: không tìm thấy nguồn
```

---

## 6. `/step-1` COMMAND

Gõ `/step-1` → chạy research cho **tất cả 68 màn hình**.

**Logic:**
1. Đọc MATRIX.md — lấy danh sách màn hình cần research
2. Với mỗi màn hình: đọc SPEC.md §3/§4 (layout, API endpoints)
3. Với mỗi API endpoint: xác định domain concept cần research
4. Tra cứu CONCEPT_CATALOG — concept nào chưa có → mark NEEDS_SOURCE
5. Nếu concept chưa có trong CONCEPT_CATALOG: tạo entry mới
6. Update MATRIX.md — mark uk-research = done cho màn đó

**ANTI-FABRICATION STEP-1 RULES:**
```
✅ PHẢI: đọc SPEC.md trước khi claim concept gì đó
✅ PHẢI: grep CONCEPT_CATALOG trước khi tạo entry mới
✅ PHẢI: nếu concept chưa có source → write "⚠️ NEEDS_SOURCE"
❌ KHÔNG: tự tạo công thức khi chưa đọc nguồn
❌ KHÔNG: "tương tự như..." mà không có source
❌ KHÔNG: claim metric mà không trích dẫn file/cell
```
