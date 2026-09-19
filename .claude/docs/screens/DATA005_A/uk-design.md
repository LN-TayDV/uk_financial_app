---
screen_id: DATA005_A
status: implemented
uk_reference: view/cps/010/a/index.xhtml
uk_archetype: Inquiry / Driver import + Tabbed + Chart
kinjiro_pattern: Inquiry + tabs
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/005/a/
fn_layout: app-page-layout + nts-tab-panel + metric strip + chart
design_md_version: 1
author: agent
date: 2026-08-28
---

# DATA005_A — UK UI Design Specification

## 1. Purpose
**User task:** Import/sửa lịch vay & chi định kỳ; publish; xem preview 13 tuần; mở CF-02.
**Screen role:** main
**In scope UI:** toolbar #actions, tabs grids, metrics, chart, CF-02 link
**Out of scope:** CF forecast engine

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Inquiry / Import |
| Secondary | Tabbed + analytics strip |
| Kinjiro mẫu | Inquiry |
| UK REF path | view/cps/010/a |
| FN layout | page + tabs + metric-strip + nts-chart |
| FN extension? | yes — 13w preview chart (FN analytics) |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area
│    [Tải mẫu] [Import] [Thêm dòng] [Publish] [badge]
│    [Xem trên CF-02]  ← move from body
│
└─ #contents-area
     ├─ errors / notifications
     ├─ nts-tab-panel (loans | recurring) → grids
     └─ section Preview 13w: metric-strip + nts-chart
```

## 4. UK Source Evidence
| # | UK | FN |
|---|-----|-----|
| 1 | #functions-area | partial |
| 2 | ntsGridList | nts-grid-list |
| 3 | — | nts-chart FN |

## 5. Function Bar Specification
| Order | Label | Component | VM | Gap |
|-------|-------|-----------|-----|-----|
| 1 | Tải mẫu | nts-button | downloadSample | ✅ |
| 2 | Import | nts-button | importLoans/Recurring | ✅ |
| 3 | Thêm dòng | nts-button | addLoanRow/addRecurringRow | ✅ |
| 4 | Publish nháp drivers | nts-button-link | publishDraft | ✅ |
| 5 | Xem trên CF-02 | nts-button / link | goToCf02 | **body → #actions** |

## 6. Content Sections
### 6.1 Tabs — loans / recurring grids
- Current nts-grid-list → target nts-t-grid if editable desk (P2)
### 6.2 Preview 13w
- app-metric-strip-layout + nts-chart — keep FN extension

## 7. Component Inventory
| Tag | Notes |
|-----|-------|
| nts-tab-panel | ✅ |
| nts-grid-list | 2 |
| app-metric-card | 3 |
| nts-chart | 1 |

## 8. Gap Analysis
| # | Current | Target | Severity |
|---|---------|--------|----------|
| 1 | CF-02 button in body | #actions | **P0** |
| 2 | nts-grid-list | nts-t-grid optional | P2 |
| 3 | Toolbar #actions ✅ | keep | — |

## 9. CSS & Density
- max-width: 1080

## 10. Validation & Feedback
- importErrorCount · pastDueWarn · ui-notification

## 11. Navigation
- CF002_A

## 12. Exceptions
| Exception | Reason |
|-----------|--------|
| Preview chart section | FN cash-flow preview — OK in body |

## 13. Acceptance Checklist
- [ ] CF-02 in #actions
- [x] Tabs + chart

## 14. Implementation Notes
- Diff: **S** · Phase 2 priority: **high** (move link)
