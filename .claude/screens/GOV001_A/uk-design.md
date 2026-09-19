---
screen_id: GOV001_A
status: implemented
uk_reference: view/cps/010/a/index.xhtml
uk_archetype: Approval (9) + Wizard + Tabbed
kinjiro_pattern: Approval / settings
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/gov/001/a/
fn_layout: app-page-layout + nts-tab-panel + app-approval-layout + nts-wizard
design_md_version: 1
author: agent
date: 2026-08-28
---

# GOV001_A — UK UI Design Specification

## 1. Purpose
**User task:** Chốt số kỳ đơn (checklist + CERT) hoặc wizard bulk nhiều kỳ; mở lại có lý do; xuất PDF.
**Screen role:** main (governance)
**In scope UI:** tabs Single/Wizard, approval layout actions, wizard steps, reopen panel
**Out of scope:** legal PDF template content

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Approval (9) |
| Secondary | Wizard + Tabbed |
| Kinjiro mẫu | Approval / workflow |
| UK REF path | #functions-area save/cert pattern; wizard Prev/Next in body allowed |
| FN layout | page + tabs + `app-approval-layout` + `nts-wizard` |
| FN extension? | yes — CERT checklist / bulk matrix |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area
│    (Single tab: via app-approval-layout #actions — Teleport OK)
│    Wizard: step Prev/Next + final cert in step panel / page #actions
│
└─ #contents-area
     └─ nts-tab-panel
          ├─ single → app-approval-layout
          │    ├─ meta (kỳ combo, CERT meta)
          │    ├─ #actions: DATA-01 / PDF / Mở lại / Chốt primary
          │    ├─ checklist · KPI freeze
          │    └─ history timeline
          │    + reopen panel (reason) when open
          └─ wizard → nts-wizard steps
               ├─ chọn dải + presets
               ├─ ma trận sẵn sàng (HTML/table)
               └─ xác nhận bulk cert
```

## 4. Function Bar Specification (Single)
| Order | Label | Component | VM | Where |
|-------|-------|-----------|-----|-------|
| 1 | Mở DATA-01 | nts-button-link | goToSource | approval #actions |
| 2 | Xuất biên bản PDF | nts-button | exportSinglePdf | same |
| 3 | Mở lại — lý do* | nts-button | openReopenSingle | same |
| 4 | Chốt số kỳ | nts-button primary | certifySingle | same |

Reopen confirm/Hủy: **body panel** — allowed (wizard/confirm subflow §6.3 pipeline).

## 5. Gap Analysis
| # | Current | Target | Severity |
|---|---------|--------|----------|
| 1 | Tabs = nts-tab-panel ✅ | keep | — |
| 2 | app-approval-layout #actions ✅ | keep | — |
| 3 | Wizard matrix HTML | keep or grid | P3 |
| 4 | Page-level #actions empty | OK if approval slot teleports | — verify Teleport |

## 6. Exceptions
| Exception | Reason |
|-----------|--------|
| Reopen actions in body panel | Confirm subflow — not primary bar |
| Wizard step buttons in body | Pipeline allows Prev/Next in step |
| CERT readiness matrix HTML | Dense status matrix ADR |

## 7. Acceptance Checklist
- [x] Approval layout + tabs + wizard
- [x] Primary cert in approval #actions
- [ ] Confirm Teleport to #functions-area in smoke

## 8. Implementation Notes
- Diff: **S** / smoke only · Phase 2: **low**
- Smoke: verify Chốt số kỳ appears in shell function bar

## Phase 2 closed
- Verified against MD: no mandatory Gap remaining (priority none / Done / optional-or-ADR keep).
- Date: 2026-08-28
