# UK-UI-GRAMMAR

> Living executable grammar from UK reverse-engineering.  
> **Coverage proof (mandatory):** `docs/ui-grammar/UK-VIEW-COVERAGE.md` — `NOT_ANALYZED=0`.  
> Engine: `Skill(financial-ui-grammar-engine)` · Library: `docs/ui-grammar/*` · Evidence pack: `financial-ui/grammar/UK-*`  
> **Before trusting any rule:** verify against UK_REFERENCE_IMPLEMENTATION; fix wrong rules; do not inherit blindly.

**UK_REFERENCE_IMPLEMENTATION:**  
`C:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.com\com.web\nts.uk.com.web\src\main\webapp\view`

---

## Meta rules

| ID | Rule |
|----|------|
| META-01 | Observation → RULE (WHEN/THEN/BECAUSE/EXCEPTION/EVIDENCE) — never “UK has a left sidebar” |
| META-02 | Multi-screen evidence for patterns (not 1–3 random files) |
| META-03 | Relationships over isolated widgets |
| META-04 | Do not literal-copy UK markup/CSS into Financial Vue |
| META-05 | After each `/fn-ui` group: strengthen / merge / remove — fewer stronger rules |

---

## Category index (min 22)

Evidence frequencies (com.web view): `#functions-area` ~404 · `ntsGridList` ~141 · `ntsSearchBox` ~78 · `fixed-flex-layout` ~66 · `bg-green caret-right` ~57 · charts in xhtml ~rare.

| # | Category | UK examples | Core relational rule |
|---|----------|-------------|----------------------|
| 1 | MASTER LIST + DETAIL | CMM001, CPS016, CAS001 | Collection = stable selector; detail = workspace; selection < detail width |
| 2 | MASTER LIST + FORM | CMM001, CPS016 | Same as (1); form field widths = data semantics |
| 3 | LIST + DETAIL | CPS001 employee→layout | Left rail (~280px) + right work (~870px) |
| 4 | LIST + DETAIL + HISTORY | CMM011 | History/period **above** selection tree |
| 5 | TABLE + DETAIL | CAS001 grid→config | Side detail when select frequency high |
| 6 | TABLE + CHART | Rare in UK masters | Default **omit**; if used declare PRIMARY/SUPPORTING |
| 7 | TABLE + SUMMARY | Sparse | Summary only if changes decision before rows |
| 8 | SEARCH + RESULT | ntsSearchBox→grid | Search ⊏ selection unit; bound to same list |
| 9 | SEARCH + DETAIL | CMM001 | Search→select→detail chain unbroken |
| 10 | FORM | Dense label‖field tables | Aligned label column; content-sized inputs |
| 11 | FORM + HISTORY | CMM011 config dates | Temporal context before structure |
| 12 | FORM + RELATED DATA | CAS001 accordion/tables in detail | Related data inside detail, not competing page |
| 13 | DASHBOARD | Not UK master default | Do not invent as default for ops |
| 14 | CONFIGURATION | CAS* roles | MD + permission tables in detail |
| 15 | MULTI-STEP | wizard/, ELM letters | Sequential steps; not parallel competing panels |
| 16 | MODAL / DIALOG | Letter e/c dialogs | Sub-task; preserve parent selection |
| 17 | TREE + DETAIL | CMM011 tree DnD | Structure tools near tree; detail for node attrs |
| 18 | DATE-RANGE + RESULT | CMM011 history band | Date context above results it constrains |
| 19 | SELECTION + DETAIL | fixed-flex family | = Master/Detail grammar |
| 20 | REPORT / OUTPUT | Export buttons in `#functions-area` | Utility action, not primary chrome takeover |
| 21 | IMPORT / EXPORT | CMF001 hub | Large **task** buttons = mode choice, not KPI wall |
| 22 | WORKFLOW / PROCESSING | CMF* settings flows | Hub → operational screen; don’t mega-dashboard |

Full category fields (layout, sizing, empty, overflow, …) live in pattern cards below + `UK-PATTERN-LIBRARY.md` / `UK-SPATIAL-GRAMMAR.md`.

---

## Pattern cards (executable)

### PG-MD-001 — Persistent selection ↔ expanding detail

```text
WHEN: entity collection + selected entity detail, high-frequency switch
THEN: MASTER_DETAIL — selection rail stable; detail expands; clear selected state
BECAUSE: user needs context while inspecting/editing
EXCEPTION: detail is independent full workflow → navigate or modal (Case A/E)
EVIDENCE: CMM001, CAS001, CPS001, CPS016, CMM011 (fixed-flex / content-left)
```

### PG-ACT-001 — Page action strip

```text
WHEN: Main mutates or exports
THEN: actions in dedicated band above work (#functions-area ↔ Financial #actions)
BECAUSE: actions are page-level, not buried in panels
EXCEPTION: embedded read-only widget
EVIDENCE: ~404 screens with #functions-area
```

### PG-SRCH-001 — Search bound to list

```text
WHEN: searchable selectable collection
THEN: search inside selection unit, bound to same list
BECAUSE: FILTER↔RESULT is one spatial unit
EVIDENCE: ntsSearchBox~78
```

### PG-TAB-001 — Tabs = facets of current entity

```text
WHEN: one entity has many attribute groups
THEN: tabs/accordion inside detail for groups — NOT one tab per entity
BECAUSE: selection already chose the entity
EVIDENCE: CMM001 vertical ntsTabPanel
```

### PG-CHART-001 — Chart exceptional

```text
WHEN: chart answers a named question table cannot
THEN: allow as SUPPORTING (or PRIMARY only if overview decision)
ELSE: REMOVE
EVIDENCE: near-zero charts in UK com.web masters
```

### PG-FORM-001 — Semantic groups + content width

```text
WHEN: data entry / edit form
THEN: group by meaning; label column aligned; input width ∝ content
BECAUSE: scan + financial compare
EVIDENCE: CMM001 field widths (code 50 · name 360 · kana 450)
```

### PG-HUB-001 — Workflow hub

```text
WHEN: user must choose exclusive workflow branch first
THEN: large task buttons / clear mode entry — not metric wallpaper
EVIDENCE: CMF001
```

---

## Spatial constants (relational)

```text
selection_area < primary_working_area   (when coupled)
detail_expands more than navigation stays stable
section_gap > field_gap
action_band ≠ data band (vertical separation)
filter ⊏ result_list
list visible rows finite (UK rows:10 common) — inner scroll
selector width ~240–360px as starting parameter when MD applies — justify
```

---

## Interaction constants

```text
LOOK: actions → understand job → select → detail updates → edit → primary action
selection MUST update detail
destructive = danger + gated
empty detail = compact state, not KPI fill
```

---

## Change log

| Date | Change |
|------|--------|
| 2026-08-07 | Initial reverse-engineering from UK view corpus + multi-screen MD evidence |
| | After each `/fn-ui` group: append patterns / merge / remove here |
