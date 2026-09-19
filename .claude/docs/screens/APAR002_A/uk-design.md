---
screen_id: APAR002_A
status: implemented
uk_reference: view/cps/010/a/index.xhtml
uk_archetype: Analytics Inquiry + Metric + Grid
kinjiro_pattern: Inquiry
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/002/a/
fn_layout: app-page-layout + metric-strip
design_md_version: 1
author: agent
date: 2026-08-28
---

# APAR002_A — UK UI Design Specification

## 1. Purpose
**User task:** Xem AP aging / DPO / lịch thanh toán tuần / CK sớm; xuất lịch; nhảy DATA-04 / CF-02.
**Screen role:** main (analytics)
**In scope UI:** #actions, metrics, week schedule, bucket filter, aging grid, charts
**Out of scope:** payment execution

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Inquiry + analytics |
| Kinjiro mẫu | Inquiry |
| UK REF path | view/cps/010/a |
| FN layout | page + metric-strip |
| FN extension? | yes — DPO / CK sớm KPI |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area  ✅
│    [badge] [Xuất lịch] [? DPO] [DATA-04] [CF-02]
│
└─ #contents-area
     ├─ explain · metric-strip
     ├─ lịch tuần table
     ├─ bucket filter  ← TARGET: nts-tab-panel / radio (not button chips)
     ├─ aging table/grid
     └─ charts / DPO series
```

## 4. Function Bar Specification
| Order | Label | Component | VM |
|-------|-------|-----------|-----|
| C1 | Mode badge | span | asOf |
| 1 | Xuất lịch thanh toán | nts-button | exportSchedule |
| 2 | ? DPO | nts-button | toggleExplain |
| 3 | Mở DATA | nts-button-link | goToDataSource |
| 4 | Đưa vào CF-02 | nts-button-link | goToCf02 |

## 5. Gap Analysis
| # | Current | Target | Severity |
|---|---------|--------|----------|
| 1 | #actions ✅ | keep | — |
| 2 | Bucket = button chips (`.apar002-a-chips`) | `nts-tab-panel` or `nts-radio-box-group` | **P1** |
| 3 | HTML tables (lichTuan + aging) | nts-grid-list / nts-t-grid | **P1** |

## 6. Exceptions
| Exception | Reason |
|-----------|--------|
| FN DPO analytics | Documented extension |

## 7. Acceptance Checklist
- [x] #actions
- [ ] No button-tab chips
- [ ] Invoice grids SoT

## 8. Implementation Notes
- Diff: **M** · Phase 2 priority: **medium–high**
- Copy bucket pattern from APAR001 (`nts-tab-panel`)
