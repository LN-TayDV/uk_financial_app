---
screen_id: DATA004_A
status: implemented
uk_reference: view/cps/010/a/index.xhtml
uk_archetype: Inquiry / Import + Tabbed (AR|AP)
kinjiro_pattern: Inquiry
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/004/a/
fn_layout: app-page-layout + nts-tab-panel
design_md_version: 1
author: agent
date: 2026-08-28
---

# DATA004_A — UK UI Design Specification

## 1. Purpose
**User task:** Import/xem trước công nợ AR/AP theo asOf; publish; mở APAR insight / DATA-01.
**Screen role:** main
**In scope UI:** criteria + import in #actions, AR/AP tabs, invoice table, deep-links
**Out of scope:** aging engine (APAR)

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Inquiry / Import |
| Secondary | Tabbed AR|AP |
| Kinjiro mẫu | Inquiry |
| UK REF path | view/cps/010/a |
| FN layout | page + horizontal tabs |
| FN extension? | partial — invoice HTML table density |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area  (TARGET: include deep-links too)
│    [asOf] [badge] [Import] [Xem trước] [Xuất lỗi] [Publish]
│    [Mở APAR] [Mở DATA-01]   ← move from body
│
└─ #contents-area
     └─ nts-tab-panel
          ├─ summary
          ├─ ui-notification
          └─ invoice HTML table (or nts-t-grid Phase 2)
```

## 4. UK Source Evidence
| # | UK | FN |
|---|-----|-----|
| 1 | #functions-area | partial — deep-links still in body |
| 2 | ntsGridList | HTML table current |

## 5. Function Bar Specification
| Order | Label | Component | VM | Gap |
|-------|-------|-----------|-----|-----|
| C1 | asOf | nts-date-picker | asOf | in #actions ✅ |
| 1 | Import | nts-file-upload | importFile | ✅ |
| 2 | Xem trước | nts-button | previewData | ✅ |
| 3 | Xuất lỗi dòng | nts-button | exportErrorRows | ✅ |
| 4 | Publish nháp AR/AP | nts-button-link | publishDraft | ✅ |
| 5 | Mở APAR insight | nts-button / link | goToAparInsight | **body → #actions** |
| 6 | Mở DATA-01 | nts-button | goToDataMatrix | **body → #actions** |

## 6. Content Sections
- Invoice rows: HTML table
- Target: `nts-t-grid` or `nts-grid-list` for catalog of invoices (P1)

## 7. Component Inventory
| Tag | Notes |
|-----|-------|
| nts-tab-panel | ✅ |
| HTML table | → grid Phase 2 |
| nts-date-picker | criteria |

## 8. Gap Analysis
| # | Current | Target | Severity |
|---|---------|--------|----------|
| 1 | Deep-links in body `.data004-a-actions` | #actions | **P0** |
| 2 | HTML invoice table | nts-t-grid / grid-list | **P1** |
| 3 | Primary commands in #actions ✅ | keep | — |

## 9. CSS & Density
- max-width: 1200

## 10. Validation & Feedback
- soLoiValidate · ui-notification

## 11. Navigation
- APAR001/002 · DATA001

## 12. Exceptions
None for deep-links — must be in #actions or nts-link-button in bar

## 13. Acceptance Checklist
- [ ] All commands in #actions
- [ ] Invoice grid SoT
- [x] Tabs

## 14. Implementation Notes
- Diff: **M** · Phase 2 priority: **high**
- Pattern: APAR001 #actions + nts-grid-list/t-grid
