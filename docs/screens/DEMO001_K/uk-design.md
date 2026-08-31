---
screen_id: DEMO001_K
status: implemented
uk_reference: view/cps/010/a/index.xhtml
uk_archetype: Component Catalog / Demo (FN)
kinjiro_pattern: N/A — catalog
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/demo/001/k/
fn_layout: catalog shell / app-page-layout
design_md_version: 1
author: agent
date: 2026-08-28
scan_signals: minimal
---

# DEMO001_K — UK UI Design Specification

## 1. Purpose
**User task:** Operate `DEMO001_K` in UK shell (verbs in VM).
**Screen role:** catalog/stub
**In scope UI:** layout regions, function bar, nts-* components
**Out of scope:** VM/API/@Bean business rules

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Component Catalog / Demo (FN) |
| Kinjiro mẫu | N/A — catalog |
| UK REF path | view/cps/010/a/index.xhtml |
| FN content layout | catalog shell / app-page-layout |
| FN extension? | yes — component catalog |

## 3. Region Architecture (ASCII)

```text
ScreenLayout [inherited]
│
├─ #functions-area  ← #actions ⚠ MISSING / dialog footer
│
└─ #contents-area
     └─ catalog shell / app-page-layout
          └─ signals: minimal
```

## 4. UK Source Evidence
| # | UK region | UK file | FN region | FN component |
|---|-----------|---------|-----------|--------------|
| 1 | #functions-area | view/cps/010/a/index.xhtml | #actions | nts-button / nts-button-link |
| 2 | #contents-area | same | body | app-*-layout + nts-* |

## 5. Function Bar Specification
- Detected: **no / N/A**
- Phase 2: keep Save/Delete/Export in `#actions` (or dialog footer for `_B`/`_C`).

## 6. Content Sections
- Layout: `catalog shell / app-page-layout`
- Grid: n/a or custom
- Tabs: n/a

## 7. Component Inventory
Static scan: `minimal` — expand at Phase 2 from index.vue.

## 8. Gap Analysis — Current vs Target
| # | Current | Target / Gap | Severity |
|---|---------|--------------|----------|
| 1 | (scan) | Catalog-only — out of product Phase 2 scope | — |

## 9. CSS & Density
- Classes: `.demo001-k-*` spacing only — no chrome overrides

## 10. Validation & Feedback
- ui-notification / dialog service — no alert()

## 11. Navigation
- path: `demo/001/k` · screenId: `DEMO001_K`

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
- Phase 2 priority: **none**
- Gold refs: CF101_A · SYS101_A · APAR003_A

## Phase 2 closed
- Verified against MD: no mandatory Gap remaining (priority none / Done / optional-or-ADR keep).
- Date: 2026-08-28
