# Migration — Financial Layout Systems Library (file 13)

**SoT:** [13-financial-layout-systems-library.md](../13-financial-layout-systems-library.md)  
**Skill:** `Skill(fn-financial-layout)` · rule `fn-financial-layout.mdc`  
**Code guide:** `financial-layout-guide.ts` (`FINANCIAL_ARCHETYPE_TREE`)  
**Ngày:** 2026-08-01 · Wave **G2-LAYOUT**

## Gate

Đọc 13 §2 + §5.4 · ghi `R-fin-L-*` · criteria+board → `app-inquiry-layout` · dialog ngoài inquiry.

## Wave

| Wave | Phạm vi | Trạng thái |
|------|---------|------------|
| **G2-LAYOUT-docs** | Seal 13 + skill/rule + README | **DONE** |
| **G2-LAYOUT-annotate** | Comment R-fin-L-* fleet | **DONE** |
| **G2-LAYOUT-guide** | Sync `financial-layout-guide.ts` | **DONE** |
| **G2-LAYOUT-refactor** | `app-inquiry-layout` lot filters+board | **DONE** (bảng dưới) |
| **G2-LAYOUT-audit** | HTML `<table>` fleet FN | **DONE** — 0 raw table |

## Inquiry organism map

| Màn | criteria-title | Ghi chú |
|-----|----------------|---------|
| DATA-001 | Kỳ phân tích | metrics + MD tabs |
| DATA-002 | Bộ lọc kỳ / chứng nhận | vertical tabs |
| DATA-003 | Kỳ / import | metrics + tabs |
| DATA-004 | Snapshot / import | metrics + tabs |
| DATA-006 | Điều kiện upload / lọc kỳ | matrix board |
| DATA-102 | Tùy chọn map | MD tabs |
| CF-001 | Bộ lọc tiền tệ / ngày | tabs portfolio |
| CF-002 | Kỳ / kịch bản | forecast tabs · dialog ngoài |
| CF-003 | Bộ lọc báo cáo | statement board |
| APAR-001 | Snapshot | aging/DSO · dialog ngoài |
| APAR-002 | Snapshot | DPO board · dialog ngoài |

**Skip (đúng):** DATA-005 (không filter trang) · DATA-103 form · HOME Pulse · FUNC hub · CFO tabs không filter trang thuần.

## Map fleet (primary)

| Màn | R-fin-L-* | Organism |
|-----|-----------|----------|
| HOME-001 | L-01 | page + dashboard tiles |
| CF-002 | L-01 (+L-04/05) | **inquiry** + tabs |
| CF-004 | L-01 | page strip+chart |
| CF-003 | L-06 (+L-04) | **inquiry** |
| CF-001 | L-05 (+L-04/10) | **inquiry** |
| DATA-001…004 | L-03/05 (+L-04) | **inquiry** |
| DATA-006 | L-06 (+L-04) | **inquiry** |
| DATA-101 | L-03 | master-detail |
| DATA-102 | L-03 (+L-04) | **inquiry** |
| DATA-103 | L-10 | form |
| DATA-005 | L-05 | tabs only |
| APAR-001/002 | L-05/06 (+L-04) | **inquiry** |
| CFO-* | L-05/06/03/10 | page (chưa filter lot) |
| GOV-001 | L-05 | approval nội khối |
| FUNC-001 | L-11 | page + catalog |

## Nợ còn

| Item | Hành động |
|------|-----------|
| ADR-FE-09 Saved View | FRONTIER P2 |
| CFO-* inquiry nếu thêm filter trang | Ticket |
| `app-compare` / `app-report` | Khi BA reconcile/print |
| form/001–002 catalog filter | Optional lot sau |

## Verify

- Dialog luôn sibling ngoài inquiry (CF-002 · APAR-001/002).  
- Tab-level filter (DATA-003 txn account) **không** nhét vào `#criteria`.
