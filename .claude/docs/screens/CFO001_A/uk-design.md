---
screen_id: CFO001_A
status: implemented
uk_reference: view/cps/010/a/index.xhtml
uk_archetype: Pair Table‖Chart
kinjiro_pattern: Analytics pair
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/001/a/
fn_layout: app-page-layout + app-pair-layout
design_md_version: 1
author: agent
date: 2026-08-28
scan_signals: #actions, tabs, pair
---

# CFO001_A — UK UI Design Specification

## 1. Purpose
**User task:** Operate `CFO001_A` in UK shell (verbs in VM).
**Screen role:** main
**In scope UI:** layout regions, function bar, nts-* components
**Out of scope:** VM/API/@Bean business rules

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Pair Table‖Chart |
| Kinjiro mẫu | Analytics pair |
| UK REF path | view/cps/010/a/index.xhtml |
| FN content layout | app-page-layout + app-pair-layout |
| FN extension? | yes |

## 3. Region Architecture (ASCII)

```text
ScreenLayout [inherited]
│
├─ #functions-area  ← #actions ✅ detected
│
└─ #contents-area
     └─ app-page-layout + app-pair-layout
          └─ signals: #actions, tabs, pair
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
- Layout: `app-page-layout + app-pair-layout`
- Grid: n/a or custom
- Tabs: nts-tab-panel ✅

## 7. Component Inventory
Static scan: `#actions, tabs, pair` — expand at Phase 2 from index.vue.

## 8. Gap Analysis — Current vs Target
| # | Current | Target / Gap | Severity |
|---|---------|--------------|----------|
| 1 | (scan) | HTML table — migrate to grid unless ADR report/matrix | — |

## 9. CSS & Density
- Classes: `.cfo001-a-*` spacing only — no chrome overrides

## 10. Validation & Feedback
- ui-notification / dialog service — no alert()

## 11. Navigation
- path: `cfo/001/a` · screenId: `CFO001_A`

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
- ADR keep: Dupont tree + ROIC period matrices (dynamic quarter columns) — HTML retained.
- Converted: none (no readonly fixed-column row list).
- Date: 2026-08-28
