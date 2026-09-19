---
screen_id: DATA006_A
status: implemented
uk_reference: view/cps/010/a/index.xhtml
uk_archetype: Inquiry / Bulk import + criteria bar
kinjiro_pattern: Inquiry criteria in function bar
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/006/a/
fn_layout: app-page-layout
design_md_version: 1
author: agent
date: 2026-08-28
---

# DATA006_A — UK UI Design Specification

## 1. Purpose
**User task:** Bulk upload lịch sử đa kỳ (criteria nguồn/grain/range); preview matrix; publish partial/all; flag gaps.
**Screen role:** main
**In scope UI:** criteria + upload in #actions; preview grid; publish commands
**Out of scope:** bulk parser internals

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Inquiry / Bulk import |
| Kinjiro mẫu | Inquiry with rich #functions-area criteria |
| UK REF path | view/cps/010/a (#functions-area commands) |
| FN layout | app-page-layout |
| FN extension? | yes — period×field preview matrix |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area  (TARGET: criteria + upload + publish all here)
│    [Nguồn] [Grain radio] [Từ kỳ] [Đến kỳ] [Ghi đè] [Tải mẫu] [Chọn tệp]
│    [Publish nháp từng kỳ] [Publish tất cả OK] [Tạo lỗ kỳ trống]
│
└─ #contents-area
     ├─ range / action messages + gap notification
     └─ Preview ma trận kỳ × field (nts-grid-list)
```

## 4. UK Source Evidence
| # | UK | FN |
|---|-----|-----|
| 1 | #functions-area criteria | #actions criteria ✅ |
| 2 | .proceed publish | publish currently in **body** |

## 5. Function Bar Specification
| Order | Label | Component | VM | Gap |
|-------|-------|-----------|-----|-----|
| C1–C5 | Nguồn / Grain / Từ / Đến / Ghi đè | combo/radio/text/checkbox | vm.* | ✅ in #actions |
| 1 | Tải mẫu đa kỳ | nts-button | downloadTemplate | ✅ |
| 2 | Chọn tệp | nts-file-upload | uploadFile | ✅ |
| 3 | Publish nháp từng kỳ đạt | nts-button | publishPartial | **body → #actions** |
| 4 | Publish tất cả OK | nts-button-link | publishAll | **body → #actions** |
| 5 | Tạo lỗ kỳ trống | nts-button | flagGapPeriods | **body → #actions** |

## 6. Content Sections
- Preview matrix: nts-grid-list 10 rows — OK inquiry; optional nts-t-grid

## 7. Component Inventory
| Tag | Notes |
|-----|-------|
| nts-radio-box-group | grain ✅ |
| nts-file-upload | ✅ |
| nts-grid-list | preview |

## 8. Gap Analysis
| # | Current | Target | Severity |
|---|---------|--------|----------|
| 1 | Publish/gap buttons in `.data006-a-actions` body | #actions | **P0** |
| 2 | Criteria already in #actions ✅ | keep | — |
| 3 | Preview grid-list | optional t-grid | P3 |

## 9. CSS & Density
- max-width: 1200

## 10. Validation & Feedback
- rangeExceedsMax · hasGapPeriod · lastActionMessage

## 11. Navigation
- DATA001 history spine

## 12. Exceptions
None for command placement

## 13. Acceptance Checklist
- [ ] All mutation commands in #actions
- [x] Criteria in #actions
- [x] Radio grain (not chips)

## 14. Implementation Notes
- Diff: **S** · Phase 2 priority: **high**
- Move three body buttons into `#actions` template
