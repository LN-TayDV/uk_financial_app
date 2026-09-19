---
screen_id: CF103_A
status: implemented
uk_reference: view/cas/001/a/index.xhtml
uk_archetype: Master-Detail (5) + Tabbed (10) + Form (8)
kinjiro_pattern: Mẫu 2 + Tabbed
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/103/a/
fn_layout: app-page-layout + nts-tab-panel + app-master-detail-layout
design_md_version: 1
author: agent
date: 2026-08-28
---

# CF103_A — UK UI Design Specification

## 1. Purpose
**User task:** Tab TCTD — CRUD đối tác phái sinh FX; Tab Biên độ — chỉnh biên độ giao dịch; nhảy sang màn phòng ngừa tỷ giá.
**Screen role:** main (gold MD + tabs)
**In scope UI:** horizontal tabs, MD on TCTD, form on Biên độ, contextual #actions
**Out of scope:** FX pricing engine

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Master-Detail (5) |
| Secondary | Tabbed (10) + Form (8) |
| Kinjiro mẫu | **Mẫu 2** + tabs |
| UK REF path | view/cas/001/a (MD); COM ntsTabPanel |
| FN layout | page 1400 → nts-tab-panel → MD or form |
| FN extension? | no — gold |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area  (contextual by tab)
│    tab tctd: [Thêm] [Lưu] [Xóa] [Hủy] | link FX hedge
│    tab biendo: [Lưu] [Hủy] | link FX hedge
│
└─ #contents-area
     └─ nts-tab-panel horizontal
          ├─ tctd → app-master-detail-layout
          │    ├─ #master nts-t-grid (Mã / TCTD)
          │    └─ #detail form (code, tên, multi-checkbox loại hình, ghi chú)
          └─ biendo → form rows (nguồn TG readonly, biên độ %)
```

## 4. UK Source Evidence
| # | UK | FN |
|---|-----|-----|
| 1 | #functions-area contextual | #actions v-if tab |
| 2 | ntsGridList | nts-t-grid |
| 3 | ntsTabPanel | nts-tab-panel ✅ |
| 4 | ntsFormLabel | uk-app-form-row |

## 5. Function Bar Specification
### Tab TCTD
| Order | Label | Component | variant | VM | enabled |
|-------|-------|-----------|---------|-----|---------|
| 1 | Thêm | nts-button | default | addCounterparty() | always |
| 2 | Lưu | nts-button | primary | saveCounterparty() | formOpen |
| 3 | Xóa | nts-button | danger | deleteCounterparty | canDelete |
| 4 | Hủy | nts-button | default | cancelEdit() | formOpen |
| 5 | Phòng ngừa rủi ro tỷ giá | nts-link-button | back | goToFxHedge() | always |

### Tab Biên độ
| Order | Label | Component | VM |
|-------|-------|-----------|-----|
| 1 | Lưu | nts-button primary | saveBienDo() |
| 2 | Hủy | nts-button | cancelBienDo() |
| 3 | link FX | nts-link-button | goToFxHedge() |

## 6. Content Sections
### 6.1 Tab TCTD — Master nts-t-grid ✅
### 6.2 Detail — multi-checkbox loaiHinh (SoT enum multi)
### 6.3 Tab Biên độ — readonly nguồn TG + number biên độ

## 7. Component Inventory
| Tag | Count |
|-----|-------|
| nts-tab-panel | 1 |
| nts-t-grid | 1 |
| nts-multi-checkbox | 1 |
| nts-multiline-editor | 1 |
| nts-number-editor | 1 |

## 8. Gap Analysis
| # | Current | Target | Severity |
|---|---------|--------|----------|
| 1 | Gold compliant ✅ | keep | — |

## 9. CSS & Density
- max-width 1400 · master 360 · cf103-a-*

## 10. Validation & Feedback
- ui-notification on TCTD tab

## 11. Navigation
- programId: CF103A · FX hedge deep-link

## 12. Exceptions
None

## 13. Acceptance Checklist
- [x] Tabs + MD + nts-t-grid + contextual #actions

## 14. Implementation Notes
- Diff: none · Phase 2 priority: **none**
- Pattern source for DATA102 (tab + MD)

## Phase 2 closed
- Verified against MD: no mandatory Gap remaining (priority none / Done / optional-or-ADR keep).
- Date: 2026-08-28
