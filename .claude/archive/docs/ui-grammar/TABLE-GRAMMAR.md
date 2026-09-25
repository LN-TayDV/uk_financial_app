# TABLE-GRAMMAR

Table = **data interaction workspace**, not `<table>+CSS`.

Formal cards: **UI-TBL-001** · **UI-TBL-002** · **UI-TBL-003** (`docs/ui-governance/CORE-RULES.md`).

## Passport (required)

purpose · row meaning · primary column · numeric columns · action columns · selection model · sort/filter/page · horizontal overflow · empty state

---

## Column width (MANDATORY — GLOBAL)

**MUST NOT** equal-distribute columns (`25%/25%/…`, flex equal, auto-stretch all) unless data truly requires it.

**Financial Vue (`nts-t-grid`):** `createTGridOptions` defaults to `stretch: 'fill'` — **override** with `stretch: 'content'` + explicit `width` per column. Amounts: `dataType: 'number'` (right align).

Order of decision:

1. Semantic content width  
2. Header width  
3. Typical value width  
4. Importance priority  
5. Remaining space → **only** to columns that need room (usually descriptive / primary compare)

| Data shape | Column |
|------------|--------|
| Short (code, month, status) | **Narrow** |
| Medium (amount, %) | **Medium** |
| Long descriptive | **Wide** |

If table has 3 short/medium columns → **do not** stretch them across full viewport vanity.

Width ∝ importance × content — not leftover space.

---

## Alignment (by data type)

| Type | Align |
|------|-------|
| TEXT / NAME | left |
| CODE | compact / left |
| DATE | date grammar (usually left or center-tight) |
| NUMBER / AMOUNT | **right / numeric** |
| STATUS | compact semantic |

Do not leave all columns left-aligned just because the grid default does.

---

## Density / height

Dense enough for financial scan; not luxury padding.  
Height from row need / capped viewport (UK often `rows:10`) — not fixed 500–700px fill.  
Do not inflate row height to fill a box.

## With other components

See TABLE-DETAIL-GRAMMAR · TABLE-CHART-GRAMMAR · SEMANTIC-REGION-GRAMMAR.

## UK evidence

`ntsGridList` 141 · `igGrid` 83 · columns sized per field · often bound to `ntsSearchBox` · drives detail.
