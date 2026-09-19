---
screen_id: SYS105_A
status: implemented
uk_reference: view/cmm/001/a/index.xhtml
uk_archetype: Form Entry (8)
kinjiro_pattern: Mẫu 3 / Form (8)
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/105/a/
fn_layout: app-page-layout + app-form-layout
design_md_version: 1
author: agent
date: 2026-08-28
---

# SYS105_A — UK UI Design Specification

## 1. Purpose
**User task:** Chọn kỳ đang xem, xem trạng thái dữ liệu kỳ, (tuỳ chọn) hạn nộp BCTC năm, rồi Lưu.
**Screen role:** main (settings)
**In scope UI:** period combo, status badge, date picker, Lưu/Hủy
**Out of scope:** period spine generation rules

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Form Entry (8) |
| Kinjiro mẫu | Mẫu 3 |
| UK REF path | view/cmm/001/a/index.xhtml |
| FN layout | app-page-layout + app-form-layout |
| FN extension? | no |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area  ← app-form-layout #actions
│    [Lưu] [Hủy]
│
└─ #contents-area
     └─ app-page-layout (max-width 640)
          └─ app-form-layout
               ├─ Kỳ đang xem (combo)
               ├─ Trạng thái (badge readonly)
               └─ Hạn nộp BCTC (date-picker)
```

## 4. UK Source Evidence
| # | UK | FN |
|---|-----|-----|
| 1 | #functions-area .proceed | #actions nts-button-link |
| 2 | ntsFormLabel + control | nts-form-label + combo/date |

## 5. Function Bar Specification
| Order | Label | Component | VM method |
|-------|-------|-----------|-----------|
| 1 | Lưu | nts-button-link | saveCurrentPeriod() |
| 2 | Hủy | nts-button | cancelEdit() |

## 6. Content Sections
- Fields: kyHienTai (combo), trangThaiHienTai (badge), hanNopBCTCNam (date-picker)
- Badge tone classes: ok / warn / muted

## 7. Component Inventory
| Tag | Count |
|-----|-------|
| nts-form-label | 3 |
| nts-combo-box | 1 |
| nts-date-picker | 1 |
| nts-button-link / nts-button | 2 |

## 8. Gap Analysis
| # | Current | Target | Severity |
|---|---------|--------|----------|
| 1 | Compliant ✅ | keep | — |
| 2 | Field class → uk-app-form-row | P3 | optional |

## 9. CSS & Density
- max-width: 640 · align start

## 10. Validation & Feedback
- errorMessage · badge reflects DAY_DU / THIEU / other

## 11. Navigation
- programId: SYS105A · path sys/105/a

## 12. Exceptions
None

## 13. Acceptance Checklist
- [x] Form + #actions

## 14. Implementation Notes
- Diff: S · Phase 2 priority: low

## Phase 2 closed
- Verified against MD: no mandatory Gap remaining (priority none / Done / optional-or-ADR keep).
- Date: 2026-08-28
