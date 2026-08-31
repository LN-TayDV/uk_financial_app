# TABLE-DETAIL-GRAMMAR

> Formal law: **UI-LAYOUT-001** · **UI-MD-001** · **UI-LAYOUT-002** in `docs/ui-governance/CORE-RULES.md`.

## Cases

| Case | Pattern | When |
|------|---------|------|
| A | TABLE → navigate DETAIL page | Detail is independent workflow / needs full width |
| B | LIST → DETAIL | Small identity collection |
| C | TABLE → side DETAIL | High-frequency select↔inspect (UK default MD) |
| D | TABLE → DETAIL below | Table needs full width; detail short |
| E | TABLE → modal DETAIL | Rare / confirm / picker |

## Relational rules

- Table = context source when Case C  
- Detail = consequence of selection  
- Selected row visual state mandatory  
- Detail in same spatial context (Case C) — no hunt across screen  
- Empty detail = compact state, not KPI wallpaper  
- **MUST NOT** wrap `[TABLE|LIST | DETAIL]` in a decorative outer card (UI-LAYOUT-002)

## Default Case C sketch

```text
┌───────────────┬───────────────────────────────┐
│ TABLE / LIST  │ DETAIL                        │
│ row (selected)│ selected item + fields/actions│
└───────────────┴───────────────────────────────┘
```

Not:

```text
┌─ decorative card ─────────────────────────────┐
│  TABLE | DETAIL                               │
└───────────────────────────────────────────────┘
```

## Geometry (Case C)

selection width subordinate · detail flexible · optional rail cue (UK caret/green)

## Evidence

`cmm/001/a`, `cas/001/a`, `cps/016/a`, `cmm/011/a` · `fixed-flex` 66 · LEFT_RIGHT_MD 27 · MD_LIST_FORM 31 · focus sample card≈0 (200/202)
