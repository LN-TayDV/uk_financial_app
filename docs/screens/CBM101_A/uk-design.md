---
screen_id: CBM101_A
status: implemented
uk_reference: view/cmm/001/a/index.xhtml
uk_archetype: Page / Form
kinjiro_pattern: Form (8)
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cbm/101/a/
fn_layout: app-page-layout
design_md_version: 1
author: agent
date: 2026-08-28
scan_signals: #actions
---

# CBM101_A — UK UI Design Specification

## 1. Purpose
**User task:** Operate `CBM101_A` in UK shell (verbs in VM).
**Screen role:** main
**In scope UI:** layout regions, function bar, nts-* components
**Out of scope:** VM/API/@Bean business rules

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Page / Form |
| Kinjiro mẫu | Form (8) |
| UK REF path | view/cmm/001/a/index.xhtml |
| FN content layout | app-page-layout |
| FN extension? | no |

## 3. Region Architecture (ASCII)

```text
ScreenLayout [inherited]
│
├─ #functions-area  ← #actions ✅ detected
│
└─ #contents-area
     └─ app-page-layout
          └─ signals: #actions
```

## 4. UK Source Evidence
| # | UK region | UK file | FN region | FN component |
|---|-----------|---------|-----------|--------------|
| 1 | #functions-area | view/cmm/001/a/index.xhtml | #actions | nts-button / nts-button-link |
| 2 | #contents-area | same | body | app-*-layout + nts-* |

## 5. Function Bar Specification
- Detected: **yes**
- Phase 2: keep Save/Delete/Export in `#actions` (or dialog footer for `_B`/`_C`).

## 6. Content Sections
- Layout: `app-page-layout`
- Grid: assumption groups — HTML with inline `nts-number-editor` (ADR keep)
- Tabs: n/a

## 7. Component Inventory
Static scan: `#actions` — filter combo + grouped assumption editor tables.

## 8. Gap Analysis — Current vs Target
| # | Current | Target / Gap | Severity |
|---|---------|--------------|----------|
| 1 | Inline number-editor in `<td>` | Keep HTML — do not break edit UX | ADR |

## 9. CSS & Density
- Classes: `.cbm101-a-*` / `.cbm-desk-*` spacing only — no chrome overrides

## 10. Validation & Feedback
- ui-notification / dialog service — no alert()

## 11. Navigation
- path: `cbm/101/a` · screenId: `CBM101_A`

## 12. Exceptions & ADR
| Exception | Reason |
|-----------|--------|
| Inline `nts-number-editor` in table cells | Edit UX requires HTML table — not `nts-t-grid` |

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
- ADR-kept: assumption editor tables keep HTML because each value cell hosts an inline `nts-number-editor` (edit UX).
- Date: 2026-08-28
