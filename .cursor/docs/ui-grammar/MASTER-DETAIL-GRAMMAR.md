# MASTER-DETAIL-GRAMMAR

```text
RULE ID: UI-LAYOUT-MD-001
NAME: Master Detail Width / Role
CATEGORY: Layout
LEVEL: STRONG
```

## STATEMENT

When detail contains the primary working context, master panel remains visually subordinate; detail expands; selection stays persistent and explicit.

## RATIONALE

User switches entities frequently while editing/inspecting; losing selection context is costly.

## WHEN

Entity collection + selected entity detail; high-frequency switch.

## WHEN NOT

Detail is exclusive multi-step workflow → navigate (Case A) or modal (Case E).

## STRUCTURE

```text
┌──────────────┬──────────────────────────────┐
│ MASTER       │ DETAIL                       │
│ Search       │ Selected entity              │
│ List/Tree    │ Summary / Form / Facets      │
│              │ Actions (local)              │
└──────────────┴──────────────────────────────┘
```

Page-level Save/Delete/Export usually in `#functions-area` above (UK).

## UK EVIDENCE

| Screen | Master | Detail |
|--------|--------|--------|
| CAS001 | ~310px left | ~850px right |
| CPS001 | ~280px left | ~870px right |
| CMM001 | fixed-flex left + search/grid | form + vertical tabs |
| CPS016 | 300px search/grid | `with: selectedItem` |
| CMM011 | history + tree | node form |

Occurrences: fixed-flex 66 + LEFT_RIGHT_MD 27 + MD_LIST_FORM 31 → **HIGH**.

## BAD

Whitespace column between list and detail · giant empty detail · tab-per-entity · 50/50 vanity split.

## GOOD

Stable rail · clear selected · detail updates on select · tabs = attribute groups of current entity.

## ACTIONS

Add near master/list · Save on page strip or detail completion · Delete danger gated · Export utility.
