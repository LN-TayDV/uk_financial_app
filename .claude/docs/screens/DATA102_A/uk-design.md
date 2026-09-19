---
screen_id: DATA102_A
status: implemented
uk_reference: view/cas/001/a/index.xhtml
uk_archetype: Master-Detail (5) + Tabbed (10)
kinjiro_pattern: Mẫu 2 + Tabbed
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/102/a/
fn_layout: app-page-layout + nts-tab-panel + app-master-detail-layout
design_md_version: 1
author: agent
date: 2026-08-28
---

# DATA102_A — UK UI Design Specification

## 1. Purpose
**User task:** Map cột file ↔ mã nội bộ (tab Map); xem pack rules (tab Pack); Import map / Lưu / Hủy; cấu hình WC checkbox.
**Screen role:** main
**In scope UI:** tabs, MD on Map tab, function bar criteria + commands
**Out of scope:** import parser implementation

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Master-Detail (5) |
| Secondary | Tabbed Detail (10) |
| Kinjiro mẫu | **Mẫu 2** |
| UK REF path | view/cas/001/a (MD); tab pattern COM ntsTabPanel |
| FN layout | page → horizontal `nts-tab-panel` → MD on map tab |
| FN extension? | no |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area  ← app-page-layout #actions
│    [badge chế độ KT] [checkbox WC] | if map: [Import map] [Lưu] [Hủy]
│
└─ #contents-area
     └─ nts-tab-panel horizontal
          ├─ tab map → app-master-detail-layout
          │    ├─ #master: mapping grid
          │    └─ #detail: mapping form
          └─ tab pack → readonly pack rules grid
```

## 4. UK Source Evidence
| # | UK | FN |
|---|-----|-----|
| 1 | #functions-area + criteria | #actions badge + checkbox + commands |
| 2 | #content-left ntsGridList | #master grid |
| 3 | #content-right form | #detail form |
| 4 | ntsTabPanel | nts-tab-panel ✅ |

## 5. Function Bar Specification
| Order | Label | Component | VM | When |
|-------|-------|-----------|-----|------|
| 1 | Chế độ kế toán | span badge | cheDoKeToan | always (criteria) |
| 2 | Cho phép tính WC từ CA−CL | nts-checkbox | choPhepTinhWCTuCA_CL | always |
| 3 | Import map | nts-button | importMap() | activeTab=map |
| 4 | Lưu | nts-button-link | saveMapping() | map + form open |
| 5 | Hủy | nts-button | cancelEdit() | map + form open |

## 6. Content Sections
### 6.1 Tab map — Master
- Current: nts-grid-list
- **Target:** nts-t-grid (CHECKLIST) — Phase 2
### 6.2 Tab map — Detail
- maNoiBo, nhan, cotFile, maDongTT, batBuocPack checkboxes
### 6.3 Tab pack
- Readonly nts-grid-list (or nts-t-grid readonly) — pack rules OK as simple list; prefer nts-grid-list allowed for non-catalog OR use nts-t-grid consistently

## 7. Component Inventory
| Tag | Current | Target |
|-----|---------|--------|
| nts-tab-panel | 1 | keep |
| nts-grid-list | 2 | master → nts-t-grid; pack OK or t-grid |
| nts-form-label / editors | form | uk-app-form-row |

## 8. Gap Analysis
| # | Current | Target | Severity |
|---|---------|--------|----------|
| 1 | #actions + tabs ✅ | keep | — |
| 2 | nts-grid-list master | nts-t-grid | **P1** |
| 3 | field classes | uk-app-form-row | P3 |

## 9. CSS & Density
- max-width: 1100 · master-width: 420

## 10. Validation & Feedback
- duplicateColumnWarning · errorMessage in detail

## 11. Navigation
- programId: DATA102A · path data/102/a

## 12. Exceptions
None — master catalog must use nts-t-grid

## 13. Acceptance Checklist
- [x] Tabs = nts-tab-panel
- [x] Commands in #actions
- [ ] Master nts-t-grid

## 14. Implementation Notes
- Pattern: CF103_A (tab + MD + #actions)
- Diff: **M** · Phase 2 priority: **medium**
- DO NOT touch: data102.a.vm.ts (except if grid sync needed)
