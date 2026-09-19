---
screen_id: APAR001_A
status: implemented
uk_reference: view/cps/010/a/index.xhtml
uk_archetype: Analytics Inquiry + Metric + Grid + Chart
kinjiro_pattern: Inquiry + FN analytics extension
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/001/a/
fn_layout: app-page-layout + metric-strip + nts-tab-panel + grids + app-pair-layout
design_md_version: 1
author: agent
date: 2026-08-28
---

# APAR001_A — UK UI Design Specification

## 1. Purpose
**User task:** Xem aging AR + DSO 24M, lọc bucket/quá hạn, xuất Excel, nhảy DATA-04 / CF-02.
**Screen role:** main (analytics)
**In scope UI:** function bar, metrics, bucket tabs, aging/DSO grids, charts
**Out of scope:** aging calculation engine

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Inquiry (4) + analytics |
| Secondary | Tabbed filter + Pair chart |
| Kinjiro mẫu | Inquiry |
| UK REF path | view/cps/010/a (#functions-area) |
| FN layout | page + metric-strip + tabs + pair |
| FN extension? | yes — DSO/CCC KPI wall |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area  ✅
│    [badge asOf] [Xuất Excel] [? DSO] [DATA-04] [CF-02] [Lọc quá hạn]
│
└─ #contents-area
     ├─ explain panel (toggle)
     ├─ app-metric-strip (4)
     ├─ nts-tab-panel bucket filter
     ├─ aging nts-grid-list
     ├─ DSO table + delta metrics
     └─ app-pair-layout (aging chart ‖ DSO chart)
```

## 4. UK Source Evidence
| # | UK | FN |
|---|-----|-----|
| 1 | #functions-area | #actions ✅ |
| 2 | ntsGridList | nts-grid-list |
| 3 | — | nts-chart FN |

## 5. Function Bar Specification
| Order | Label | Component | VM |
|-------|-------|-----------|-----|
| C1 | Mode badge | span | asOf |
| 1 | Xuất Excel | nts-button | exportExcel |
| 2 | ? DSO | nts-button | toggleExplain |
| 3 | Mở DATA-04 | nts-button-link | goToDataSource |
| 4 | → CF-02 thu | nts-button-link | goToCf02 |
| 5 | Lọc quá hạn | nts-button | filterOverdue |

## 6. Content Sections
- Bucket filter: nts-tab-panel ✅ (not chips)
- Aging + DSO: nts-grid-list — Phase 2 optional nts-t-grid
- Charts: app-pair-layout ✅

## 7. Gap Analysis
| # | Current | Target | Severity |
|---|---------|--------|----------|
| 1 | #actions ✅ | keep | — |
| 2 | nts-grid-list | optional t-grid | P2 |
| 3 | Card section titles | OK | — |

## 8. Exceptions
| Exception | Reason |
|-----------|--------|
| FN KPI + charts | Analytics extension — documented |

## 9. Acceptance Checklist
- [x] #actions · tabs · pair layout
- [ ] optional t-grid

## 10. Implementation Notes
- Diff: **S** · Phase 2: **low**

## Phase 2 closed
- Verified against MD: no mandatory Gap remaining (priority none / Done / optional-or-ADR keep).
- Date: 2026-08-28
