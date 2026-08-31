---
screen_id: DATA002_A
status: implemented
uk_reference: Pattern I REPORT + M1 vertical tabs (AT report / cps inquiry commands)
uk_archetype: Report / Import + Tabbed (M1)
kinjiro_pattern: Pattern I + M1
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/002/a/
fn_layout: app-page-layout + criteria strip + nts-tab-panel vertical
design_md_version: 2
author: agent
date: 2026-08-29
---

# DATA002_A — UK UI Design Specification

## 1. Purpose
**User task:** Import/xem trước BCTC theo kỳ; duyệt flat / B01 / B02 / B03; publish nháp.
**Screen role:** main
**In scope UI:** criteria strip · #actions 50|50 · vertical tabs · statement tables
**Out of scope:** accounting engine

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary pattern | **I** REPORT |
| Modifier | **M1** vertical `nts-tab-panel` |
| Kinjiro / AT | Report criteria vs commands; tabs for statement groups |
| FN layout | page + criteria in `#contents-area` + halves `#actions` |
| FN extension? | yes — B01/B02/B03/flat HTML statement tables (ADR) |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area  (.fn-actions--halves)
│    LEFT:  Import · Xem trước · So kỳ trước · Tải mẫu · Publish (primary)
│    RIGHT: nts-link-button → DATA001 · DATA003
│
└─ #contents-area
     ├─ criteria strip: Kỳ báo cáo + meta (chế độ / trạng thái) — NOT in button row
     ├─ ui-notification validation
     └─ nts-tab-panel vertical
          ├─ flat / b01 / b02 / b03 → HTML statement tables (ADR)
          └─ history → nts-grid-list
```

## 4. Function Bar Specification
| Side | Label | Component | VM |
|------|-------|-----------|-----|
| L | Import JSON/Excel | nts-file-upload | importFile |
| L | Xem trước | nts-button | previewData |
| L | So với kỳ trước | nts-button toggle | toggleCompare |
| L | Tải bộ mẫu | nts-button | downloadSampleTemplate |
| L | Publish nháp BCTC | nts-button primary | publishDraft |
| R | Ma trận dữ liệu | nts-link-button | goToDataMatrix |
| R | Tiền mặt & Sao kê NH | nts-link-button | goToBankCash |

**Forbidden:** criteria/combo/badge in `#actions` flex with CRUD; orphan `.data002-a-actions` under body; colored pill badges.

## 5. Content Sections
- Criteria: Kỳ + plain-text meta (chế độ · trạng thái)
- Flat + B01/B02/B03: **HTML tables** (ADR — financial statement density + row validate/Δ%)
- History: `nts-grid-list`

## 6. Exceptions & ADR
| Exception | Reason |
|-----------|--------|
| HTML tables flat/B01/B02/B03 | Financial statement / ADR-FE-07 — not forced to t-grid |
| Criteria in contents (not #actions) | Separate search/criteria from CRUD row (Action Grammar) |

## 7. Acceptance Checklist
- [x] `#actions` 50\|50 · links only on right
- [x] Criteria strip under function bar
- [x] No bottom orphan nav buttons
- [x] Vertical `nts-tab-panel` (no chip-tab)
- [x] No custom color status pills
- [x] HTML ADR documented
- [x] Mega menu shell still present (WAVE 0)

## 8. Implementation Notes
- Diff: **M** · WAVE 3 đại tu 2026-08-29
- VM / API unchanged
