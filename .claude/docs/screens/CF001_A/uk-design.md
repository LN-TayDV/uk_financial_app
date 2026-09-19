---
screen_id: CF001_A
status: implemented
uk_reference: view/cps/018/a/index.xhtml
uk_archetype: Dashboard / Hub
kinjiro_pattern: Mẫu 1
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/001/a/
fn_layout: app-page-layout + app-dashboard-layout
design_md_version: 1
author: agent
date: 2026-08-28
scan_signals: #actions, form, tabs, nts-grid-list, pair, dashboard
---

# CF001_A — UK UI Design Specification

## 1. Purpose
**User task:** Operate `CF001_A` in UK shell (verbs in VM).
**Screen role:** main
**In scope UI:** layout regions, function bar, nts-* components
**Out of scope:** VM/API/@Bean business rules

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Dashboard / Hub |
| Kinjiro mẫu | Mẫu 1 |
| UK REF path | view/cps/018/a/index.xhtml |
| FN content layout | app-page-layout + app-dashboard-layout |
| FN extension? | yes |

## 3. Region Architecture (ASCII)

```text
ScreenLayout [inherited]
│
├─ #functions-area  ← #actions ✅ detected
│
└─ #contents-area
     └─ app-page-layout + app-dashboard-layout
          └─ signals: #actions, form, tabs, nts-grid-list, pair, dashboard
```

## 4. UK Source Evidence
| # | UK region | UK file | FN region | FN component |
|---|-----------|---------|-----------|--------------|
| 1 | #functions-area | view/cps/018/a/index.xhtml | #actions | nts-button / nts-button-link |
| 2 | #contents-area | same | body | app-*-layout + nts-* |

## 5. Function Bar Specification
- Detected: **yes**
- Phase 2: keep Save/Delete/Export in `#actions` (or dialog footer for `_B`/`_C`).

## 6. Content Sections
- Layout: `app-page-layout + app-dashboard-layout`
- Grid: nts-grid-list — prefer nts-t-grid for catalogs
- Tabs: nts-tab-panel ✅

## 7. Component Inventory
Static scan: `#actions, form, tabs, nts-grid-list, pair, dashboard` — expand at Phase 2 from index.vue.

## 8. Gap Analysis — Current vs Target
| # | Current | Target / Gap | Severity |
|---|---------|--------------|----------|
| 1 | (scan) | Structure review — no major gap from static scan | — |

## 9. CSS & Density
- Classes: `.cf001-a-*` spacing only — no chrome overrides

## 10. Validation & Feedback
- ui-notification / dialog service — no alert()

## 11. Navigation
- path: `cf/001/a` · screenId: `CF001_A`

## 12. Exceptions & ADR
| Exception | Reason |
|-----------|--------|
| Auto-draft from static scan | Refine at Phase 2 if domain ADR needed |

## 13. Acceptance Checklist
- [ ] Archetype matches task
- [ ] Single function bar (#actions or dialog footer)
- [ ] app-*-layout
- [ ] Grid SoT where catalog
- [ ] Tabs = nts-tab-panel (not chips)

## 14. Implementation Notes
- Touch: `index.vue` (+ style) only
- DO NOT touch: `*.vm.ts` rules, routing-graph
- Phase 2 priority: **low**
- Gold refs: CF101_A · SYS101_A · APAR003_A

## Phase 2 closed
- Verified against MD: no mandatory Gap remaining (priority none / Done / optional-or-ADR keep).
- Date: 2026-08-28
