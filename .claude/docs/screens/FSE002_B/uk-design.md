---
screen_id: FSE002_B
status: implemented
uk_reference: master/dialog.xhtml
uk_archetype: Dialog / Sub-screen (modal or settings variant)
kinjiro_pattern: Dialog shell
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/fse/002/b/
fn_layout: ScreenDialog / app-page-layout
design_md_version: 1
author: agent
date: 2026-08-28
scan_signals: #actions, form, nts-grid-list
---

# FSE002_B — UK UI Design Specification

## 1. Purpose
**User task:** Operate `FSE002_B` in UK shell (verbs in VM).
**Screen role:** dialog/sub
**In scope UI:** layout regions, function bar, nts-* components
**Out of scope:** VM/API/@Bean business rules

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Dialog / Sub-screen (modal or settings variant) |
| Kinjiro mẫu | Dialog shell |
| UK REF path | master/dialog.xhtml |
| FN content layout | ScreenDialog / app-page-layout |
| FN extension? | no |

## 3. Region Architecture (ASCII)

```text
ScreenLayout [inherited]
│
├─ #functions-area  ← #actions ✅ detected
│
└─ #contents-area
     └─ ScreenDialog / app-page-layout
          └─ signals: #actions, form, nts-grid-list
```

## 4. UK Source Evidence
| # | UK region | UK file | FN region | FN component |
|---|-----------|---------|-----------|--------------|
| 1 | #functions-area | master/dialog.xhtml | #actions | nts-button / nts-button-link |
| 2 | #contents-area | same | body | app-*-layout + nts-* |

## 5. Function Bar Specification
- Detected: **yes**
- Phase 2: keep Save/Delete/Export in `#actions` (or dialog footer for `_B`/`_C`).

## 6. Content Sections
- Layout: `ScreenDialog / app-page-layout`
- Grid: nts-grid-list — prefer nts-t-grid for catalogs
- Tabs: n/a

## 7. Component Inventory
Static scan: `#actions, form, nts-grid-list` — expand at Phase 2 from index.vue.

## 8. Gap Analysis — Current vs Target
| # | Current | Target / Gap | Severity |
|---|---------|--------------|----------|
| 1 | (scan) | Dialog footer — screen-dialog-footer / #actions pattern | — |

## 9. CSS & Density
- Classes: `.fse002-b-*` spacing only — no chrome overrides

## 10. Validation & Feedback
- ui-notification / dialog service — no alert()

## 11. Navigation
- path: `fse/002/b` · screenId: `FSE002_B`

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
