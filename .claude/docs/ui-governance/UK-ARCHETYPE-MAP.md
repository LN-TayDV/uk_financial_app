# UK ARCHETYPE MAP (A–M)

> Maps user archetypes → UK inventory patterns → layout grammar.  
> Corpus: **561** `.xhtml` · `UK-VIEW-COVERAGE.md` · `NOT_ANALYZED=0`.  
> Frequency alone ≠ rule; deep exemplars validate STRONG cards in `CORE-RULES.md`.

UK root: `C:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.com\com.web\nts.uk.com.web\src\main\webapp\view`

---

## Corpus → Archetype bridge

| User archetype | UK Pattern (inventory) | Count | Layout family | Confidence for grammar |
|----------------|------------------------|------:|---------------|------------------------|
| A List | SEARCH_LIST · parts of TABLE_PRIMARY | 12+ | SEARCH_LIST / TABLE | MEDIUM |
| B List + Detail | MD_LIST_FORM · LEFT_RIGHT_MD | 31+27 | MASTER_DETAIL / SPLIT | **HIGH** |
| C Table + Detail | LEFT_RIGHT_MD · MD_SELECTION_DETAIL · SEARCH_LIST_DETAIL | 27+5+24 | SPLIT / SEARCH_DETAIL | **HIGH** |
| D Master maintenance | MD_LIST_FORM · FORM+list | 31+ | MASTER_DETAIL | **HIGH** |
| E Search + List | SEARCH_LIST | 12 | SEARCH_LIST | MEDIUM |
| F Search + Detail | SEARCH_LIST_DETAIL | 24 | SEARCH_DETAIL | MEDIUM |
| G Form | FORM | 63 | FORM | **HIGH** |
| H Dashboard | *(almost absent)*; HUB_TASK ≠ KPI dash | 2 hub | WORKFLOW_HUB | **STRONG negative** for KPI walls |
| I Wizard | WIZARD | 34 | MULTI_STEP | MEDIUM |
| J Dialog/Modal | DIALOG · DIALOG_FORM | 89+100 | DIALOG / FORM_DIALOG | **HIGH** |
| K Tabbed content | TAB_PANEL *(inside detail)* | 5+usage | TABBED | MEDIUM (facet rule STRONG) |
| L Hierarchical/tree | TREE | 1 | TREE | WEAK — Observation |
| M Other | UNCLASSIFIED | 111 | OTHER | Needs deep on use |

**Signal anchors (fleet):** `#functions-area` 404 · `#contents-area` 465 · `ntsFormLabel` 282 · `dialogSize` 269 · `ntsGridList` 141 · `ntsSearchBox` 78 · `fixed-flex` 66 · chart ~16 · tree 3.

---

## Per-archetype grammar (structural · layout · component · interaction · button · spacing · hierarchy)

### A — List

| Dimension | Grammar |
|-----------|---------|
| Structural | Identity collection as PRIMARY |
| Layout | Full-width list/table; optional top filter |
| Component | Grid/list + search |
| Interaction | Select / open / export |
| Button | GLOBAL: add/export; SELECTION: delete/open |
| Spacing | Content-sized rows; no leftover stretch |
| Hierarchy | Code/Name first; attributes in detail or columns few |
| Exemplars | `cli/001/a`, `cdl/017/a` |

### B — List + Detail

| Dimension | Grammar |
|-----------|---------|
| Structural | List selects; detail edits **same** entity |
| Layout | Direct L\|R split — **no outer card** |
| Component | Search⊏List · Form/fields in detail · optional tabs |
| Interaction | Auto-select first; detail tracks selection |
| Button | GLOBAL register/save; DETAIL local helpers; NAV goback |
| Spacing | Master fixed-ish; detail flex |
| Hierarchy | Selection identity → detail header → fields → facets |
| Exemplars | `cmm/001/a`, `cps/016/a` |

### C — Table + Detail

| Dimension | Grammar |
|-----------|---------|
| Structural | Same as B with denser grid columns for compare |
| Layout | TABLE\|DETAIL direct (UI-LAYOUT-001) |
| Component | ntsGridList/igGrid + detail form/panels |
| Interaction | Row highlight mandatory |
| Button | As B; print often utility in functions-area |
| Spacing | Gutter continuity (caret/green rail OK) |
| Hierarchy | Compare columns in table; edit attrs in detail |
| Exemplars | `cas/001/a`, SEARCH_LIST_DETAIL `ccg/013/b` |

### D — Master maintenance

| Dimension | Grammar |
|-----------|---------|
| Structural | CRUD on master entities |
| Layout | MD_LIST_FORM default |
| Component | List + detail form + optional dialog create |
| Interaction | Insert mode may unlock code fields |
| Button | Proceed register primary; delete danger |
| Spacing | Label column ~150px common in exemplars (intent, not law) |
| Hierarchy | Required fields first |
| Exemplars | `cmm/001/a`, `cas/004/a` |

### E — Search + List

| Dimension | Grammar |
|-----------|---------|
| Structural | Search owns list |
| Layout | Search above/with list unit |
| Component | ntsSearchBox + grid |
| Interaction | Highlight / filter in place |
| Button | Minimal GLOBAL |
| Exemplars | `ccg/013/l`, `cli/001/a` |

### F — Search + Detail

| Dimension | Grammar |
|-----------|---------|
| Structural | Search→list→detail chain |
| Layout | Often left stack search+list · right detail |
| Component | Same MD toolkit |
| Exemplars | `ccg/015/b`, `ccg/013/c` |

### G — Form

| Dimension | Grammar |
|-----------|---------|
| Structural | Single policy/object edit |
| Layout | Full contents form; optional `panel-frame` **groups** |
| Component | ntsFormLabel + editors |
| Interaction | Enable cascades from checkboxes |
| Button | Proceed + optional export + goback |
| Hierarchy | Section groups by meaning |
| Exemplars | `cas/003/a` |

### H — Dashboard

| Dimension | Grammar |
|-----------|---------|
| Structural | **Not** UK’s default product UI |
| Layout | Prefer HUB task buttons **or** single analysis PRIMARY |
| MUST NOT | Metric card collage as default “home” |
| Exemplars | Anti: inventing KPI walls; Hub: `cmf/001/a` |

### I — Wizard

| Dimension | Grammar |
|-----------|---------|
| Structural | Ordered steps |
| Layout | Step rail + step body |
| Button | Next/Back; commit at end |
| Exemplars | `cmf/002/o`, wizard family (34) |

### J — Dialog / Modal

| Dimension | Grammar |
|-----------|---------|
| Structural | Sub-task over parent |
| Layout | `dialog.xhtml` · sized · bottom or top functions |
| Button | Proceed + close/cancel in dialog action area |
| Exemplars | `cas/001/d`, `assy/addhist` |

### K — Tabbed content

| Dimension | Grammar |
|-----------|---------|
| Structural | Facets of **current** entity |
| Layout | Tabs **inside** detail/form |
| MUST NOT | Tab = entity instance |
| Exemplars | `cmm/001/a` vertical ntsTabPanel |

### L — Tree

| Dimension | Grammar |
|-----------|---------|
| Structural | Hierarchy navigation |
| Layout | Tree + detail (rare) |
| Confidence | WEAK (1–3 hits) — case-by-case |
| Exemplars | `kcp/004` |

### M — Other

Deep-analyze before promoting patterns. Do not invent rules from UNCLASSIFIED alone.

---

## Pattern frequency → CORE promotion

| Pattern family | → CORE rule |
|----------------|-------------|
| functions/contents | UI-SHELL-001 |
| MD / fixed-flex / list-detail | UI-LAYOUT-001 · UI-MD-001 |
| Absence of card around MD | UI-LAYOUT-002 |
| proceed/danger/functions | UI-ACT-001 · UI-ACT-002 |
| search+grid | UI-SRCH-001 |
| form labels | UI-FORM-001 |
| dialogSize | UI-MOD-001 |
| near-zero charts | UI-CHART-001 |
| hub large buttons | UI-HUB-001 |
| tabs in detail | UI-TAB-001 |

---

## Deep ANALYZED this review (upgrade set)

| File | Archetype | Grammar extracted |
|------|-----------|-------------------|
| `cmm/001/a` | B/D/K | MD fixed-flex, search⊏grid, tabs in detail, functions proceed, **no card** |
| `cas/001/a` | C/B | L\|R content, search⊏grid, detail-local button, goback/goout, **no card** |
| `cas/001/d` | J | Dialog + bottom functions + search list |
| `cas/003/a` | G | Form + panel-frame groups + proceed/export |
| `cmf/001/a` | H→Hub | x-large task buttons; danger+compact warning |
| `cps/016/a` | B | fixed-flex MD + search + danger |
| `cli/001/a` | E/A | search + grid primary |
| `cmm/011/a` | C | MD selection detail |
| Prior deep 9 | — | See UK-VIEW-COVERAGE |

Signal scan remains on remaining PARTIAL rows; STRONG rules require multi-exemplar agreement (satisfied for CORE cards above).
