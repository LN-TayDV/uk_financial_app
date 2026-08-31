---
screen_id: CF003_A
status: implemented
uk_pattern: I
uk_reference: Pattern I REPORT (FN)
uk_archetype: REPORT
kinjiro_pattern: Pattern I
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/003/a/
fn_layout: app-page-layout + report matrix
design_md_version: 2
author: agent
date: 2026-08-29
phase: P1-canonical-ref
---

# CF003_A — UK UI Design Specification (Pattern I gold)

## 1. Purpose
Báo cáo lưu chuyển tiền (B03): chọn kỳ / phương pháp / view → tạo báo cáo / xuất PDF; đối chiếu CF-01.

## 2. Classification
| Field | Value |
|-------|-------|
| **UK Pattern** | **I REPORT** |
| FN layout | page 1400 · criteria in `#actions` · statement table |
| Modifiers | — |

## 3. Region ASCII
```text
#functions-area
  .fn-actions--halves
    __main: criteria (kỳ|PP|hiển thị) + Tạo(primary) + Xuất PDF
    __support: nts-link Đối chiếu CF-01
#contents
  warning (optional)
  HTML app-fin-table (year columns)
  report charts (Pattern I exception — under statement)
```

## 4. ADR
| Exception | Reason |
|-----------|--------|
| HTML `app-fin-table` | Dynamic-year financial matrix — same as DATA002 BCTC; not a catalog list |
| Charts under table | **Pattern I report viz** — not A/B chart→modal rule |

## 5. Gaps closed (P1)
| Was | Now |
|-----|-----|
| Flat toolbar mix | halves: criteria+CRUD left · nav right |
| Nav as gray button | `nts-link-button` |

## 6. DoD
- [x] Pattern I · criteria in `#actions`
- [x] Action 50\|50
- [x] Matrix ADR + report chart ADR
- [x] No VM change
