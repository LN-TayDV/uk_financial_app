---
screen_id: DATA003_A
status: implemented
uk_reference: view/cps/010/a/index.xhtml
uk_archetype: Inquiry (4) + Tabbed (10)
kinjiro_pattern: Inquiry + grid
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/003/a/
fn_layout: app-page-layout + nts-tab-panel
design_md_version: 1
author: agent
date: 2026-08-28
---

# DATA003_A — UK UI Design Specification

## 1. Purpose
**User task:** Import/feed số dư & giao dịch NH; xem accounts / transactions / import history; publish nháp.
**Screen role:** main
**In scope UI:** #actions import/feed/publish, tabs, grids
**Out of scope:** bank feed protocol

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Inquiry (4) |
| Secondary | Tabbed (10) |
| Kinjiro mẫu | Inquiry |
| UK REF path | view/cps/010/a |
| FN layout | page + horizontal tabs |
| FN extension? | no |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area
│    [cert badge] [asOf] [Import] [Feed NH] [Publish]
│
└─ #contents-area
     ├─ summary totals
     ├─ stale ui-notifications
     └─ nts-tab-panel
          ├─ accounts grid
          ├─ transactions (+ account filter in body OK)
          └─ import history grid
```

## 4. UK Source Evidence
| # | UK | FN |
|---|-----|-----|
| 1 | #functions-area | #actions ✅ |
| 2 | ntsGridList | nts-grid-list (inquiry readonly) |
| 3 | #left-area filter | filter in transactions tab body |

## 5. Function Bar Specification
| Order | Label | Component | VM |
|-------|-------|-----------|-----|
| C1 | cert badge / asOf | span | — |
| 1 | Import CSV/JSON | nts-file-upload | importFile |
| 2 | Feed NH | nts-button | feedSync |
| 3 | Publish nháp | nts-button-link | publishDraft |

## 6. Content Sections
- Accounts / Txn / History: nts-grid-list
- **Target Phase 2:** prefer `nts-t-grid` for denser desks OR keep grid-list for pure inquiry (CHECKLIST: catalog → t-grid; inquiry list OK grid-list with note)

## 7. Component Inventory
| Tag | Count |
|-----|-------|
| nts-tab-panel | 1 |
| nts-grid-list | 3 |
| nts-combo-box | 1 filter |

## 8. Gap Analysis
| # | Current | Target | Severity |
|---|---------|--------|----------|
| 1 | #actions ✅ | keep | — |
| 2 | nts-grid-list ×3 | optional nts-t-grid | P2 |
| 3 | Wrapper div.data003-a-tabs | can flatten | P3 |

## 9. CSS & Density
- max-width: 1200

## 10. Validation & Feedback
- stale account notifications · lech BCTC–NH warn

## 11. Navigation
- path data/003/a · CF101 link via feed context

## 12. Exceptions
| Exception | Reason |
|-----------|--------|
| nts-grid-list for inquiry | Acceptable until unified t-grid wave |

## 13. Acceptance Checklist
- [x] #actions
- [x] Tabs
- [ ] Grid SoT optional

## 14. Implementation Notes
- Diff: **S** · Phase 2 priority: **low–medium** (grid unify)

## Phase 2 closed
- Verified against MD: no mandatory Gap remaining (priority none / Done / optional-or-ADR keep).
- Date: 2026-08-28
