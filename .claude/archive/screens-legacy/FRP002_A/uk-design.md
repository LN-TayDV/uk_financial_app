---
screen_id: FRP002_A
status: implemented
uk_reference: view/cps/010/a/index.xhtml
uk_archetype: Tabbed Inquiry / Analytics
kinjiro_pattern: Tabbed (10)
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/frp/002/a/
fn_layout: app-page-layout + nts-tab-panel
design_md_version: 1
author: agent
date: 2026-08-28
scan_signals: #actions, tabs, nts-grid-list
---

# FRP002_A — UK UI Design Specification

## 1. Purpose
**User task:** Operate `FRP002_A` in UK shell (verbs in VM).
**Screen role:** main
**In scope UI:** layout regions, function bar, nts-* components
**Out of scope:** VM/API/@Bean business rules

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Tabbed Inquiry / Analytics |
| Kinjiro mẫu | Tabbed (10) |
| UK REF path | view/cps/010/a/index.xhtml |
| FN content layout | app-page-layout + nts-tab-panel |
| FN extension? | no |

## 3. Region Architecture (ASCII)

```text
ScreenLayout [inherited]
│
├─ #functions-area  ← #actions ✅ detected
│
└─ #contents-area
     └─ app-page-layout + nts-tab-panel
          └─ signals: #actions, tabs, nts-grid-list
```

## 4. UK Source Evidence
| # | UK region | UK file | FN region | FN component |
|---|-----------|---------|-----------|--------------|
| 1 | #functions-area | view/cps/010/a/index.xhtml | #actions | nts-button / nts-button-link |
| 2 | #contents-area | same | body | app-*-layout + nts-* |

## 5. Function Bar Specification
- Detected: **yes**
- Phase 2: keep Save/Delete/Export in `#actions` (or dialog footer for `_B`/`_C`).

## 6. Content Sections
- Layout: `app-page-layout + nts-tab-panel`
- Grid: nts-grid-list — prefer nts-t-grid for catalogs
- Tabs: nts-tab-panel ✅

## 7. Component Inventory
Static scan: `#actions, tabs, nts-grid-list` — expand at Phase 2 from index.vue.

## 8. Gap Analysis — Current vs Target
| # | Current | Target / Gap | Severity |
|---|---------|--------------|----------|
| 1 | (scan) | Structure review — no major gap from static scan | — |

## 9. CSS & Density
- Classes: `.frp002-a-*` spacing only — no chrome overrides

## 10. Validation & Feedback
- ui-notification / dialog service — no alert()

## 11. Navigation
- path: `frp/002/a` · screenId: `FRP002_A`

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
