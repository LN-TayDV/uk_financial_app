---
screen_id: CF102_A
status: implemented
uk_reference: view/cas/001/a/index.xhtml
uk_archetype: Master-Detail (5) + Form (8)
kinjiro_pattern: Mẫu 2
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/102/a/
fn_layout: app-page-layout + app-master-detail-layout
design_md_version: 1
author: agent
date: 2026-08-28
---

# CF102_A — UK UI Design Specification

## 1. Purpose
**User task:** CRUD kịch bản stress dòng tiền (list → form số); đặt mặc định; nhảy sang CF-02 dự báo.
**Screen role:** main (gold MD twin of CF101)
**In scope UI:** MD + nts-t-grid + number form + #actions
**Out of scope:** Miller-Orr / Baumol engine math (readonly display)

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Master-Detail (5) |
| Secondary | Form (8) |
| Kinjiro mẫu | **Mẫu 2** |
| UK REF path | view/cas/001/a/index.xhtml |
| FN layout | page 1400 + MD master 360 |
| FN extension? | no — gold pattern |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area
│    [Thêm] [Lưu primary] [Xóa danger] [Hủy]
│    | nts-link-button → CF002 (Dự báo dòng tiền)
│
└─ #contents-area
     └─ app-master-detail-layout
          ├─ #master: nts-t-grid (code / tên / mặc định)
          └─ #detail: uk-app-form-row + help buttons
```

## 4. UK Source Evidence
| # | UK | FN |
|---|-----|-----|
| 1 | #functions-area | #actions fn-actions halves |
| 2 | ntsGridList | nts-t-grid 10-row |
| 3 | form labels | uk-app-form-row |

## 5. Function Bar Specification
| Order | Label | Component | variant | VM | enabled |
|-------|-------|-----------|---------|-----|---------|
| 1 | Thêm | nts-button | default | addScenario() | always |
| 2 | Lưu | nts-button | primary | saveScenario() | formOpen |
| 3 | Xóa | nts-button | danger | deleteScenario | canDelete |
| 4 | Hủy | nts-button | default | cancelEdit() | formOpen |
| 5 | Dự báo dòng tiền | nts-link-button | back | goToForecast() | always |

## 6. Content Sections
### 6.1 Master — nts-t-grid ✅
### 6.2 Detail — code, tên, % doanh thu, trễ thu, lãi vay, ngưỡng TM, Miller-Orr/Baumol readonly + nts-help-button, checkbox mặc định

## 7. Component Inventory
| Tag | Count |
|-----|-------|
| nts-t-grid | 1 |
| nts-number-editor | 6 |
| nts-help-button | 2 |
| nts-checkbox | 1 |
| ui-notification | 1 |

## 8. Gap Analysis
| # | Current | Target | Severity |
|---|---------|--------|----------|
| 1 | Gold compliant ✅ | keep | — |

## 9. CSS & Density
- max-width 1400 · desk 10-row · cf102-a-*

## 10. Validation & Feedback
- ui-notification

## 11. Navigation
- programId: CF102A · link CF002_A

## 12. Exceptions
None

## 13. Acceptance Checklist
- [x] MD + nts-t-grid + #actions + uk-app-form-row

## 14. Implementation Notes
- Diff: **S** / none · Phase 2 priority: **none** (Done)
- Reference twin: CF101_A

## Phase 2 closed
- Verified against MD: no mandatory Gap remaining (priority none / Done / optional-or-ADR keep).
- Date: 2026-08-28
