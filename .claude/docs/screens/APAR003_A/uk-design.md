---
screen_id: APAR003_A
status: implemented
uk_reference: view/cas/001/a/index.xhtml
uk_archetype: Metric + Table‖Chart (Pair) 
kinjiro_pattern: Pair / analytics
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/003/a/
fn_layout: app-page-layout + app-pair-layout + nts-t-grid
design_md_version: 1
author: agent
date: 2026-08-28
---

# APAR003_A — UK UI Design Specification

## 1. Purpose
**User task:** Xem DIO / vòng quay tồn kho 8 quý (bảng ‖ biểu đồ); giải thích DIO; deep-link APAR-01.
**Screen role:** main (gold pair)
**In scope UI:** #actions, metrics, nts-t-grid trend, pair charts, explain dialog
**Out of scope:** inventory valuation engine

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Pair Table‖Chart |
| Kinjiro mẫu | Analytics desk |
| UK REF path | cas/001 grid density; pair = FN law |
| FN layout | page + pair + t-grid |
| FN extension? | yes — DIO KPI |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area
│    [explain] [links…]
│
└─ #contents-area
     ├─ metric strip
     ├─ app-pair-layout
     │    ├─ #primary: nts-t-grid trend (SoT)
     │    └─ #secondary: charts
     └─ app-shell-dialog explain
```

## 4. Function Bar & Content
- Commands in page `#actions` ✅
- Master desk: `createTGridOptions` + `nts-t-grid` ✅
- Explain: dialog (not inline body toolbar) ✅

## 5. Gap Analysis
| # | Current | Target | Severity |
|---|---------|--------|----------|
| 1 | Gold compliant ✅ | keep | — |

## 6. Acceptance Checklist
- [x] nts-t-grid · app-pair-layout · #actions · dialog explain

## 7. Implementation Notes
- Diff: none · Phase 2: **none**
- Reference for APAR002 grid migration

## Phase 2 closed
- Verified against MD: no mandatory Gap remaining (priority none / Done / optional-or-ADR keep).
- Date: 2026-08-28
