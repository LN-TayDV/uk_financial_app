# 12 — Spatial UI (P0)

> **Annex to** `grammar/FINANCIAL-UI-DESIGN-GRAMMAR.md`.  
> **Layout ≠ CSS stacking.** Position from user scan → decision → interaction.  
> Every major block must answer: *Why here? Why this size? Why visible now?*

## SPACE-001 — Position has a reason (P0)

**WHEN** placing any major region (context, filter, KPI, chart, table, detail, actions)  
**MUST** justify: above/below · left/right · width · height · immediate vs progressive  
**MUST NOT** place “wherever space is free” or stretch leftover area (AP-FUI-021)  
**IF** no meaningful answer → reconsider / remove / move / shrink  

## SPACE-002 — Layout chain (P0)

```text
USER TASK FLOW → COMPONENT RELATIONSHIPS (13-relational)
  → INFORMATION PRIORITY → VISUAL HIERARCHY
  → SPATIAL HIERARCHY → POSITION → SIZE → STYLE
```

**MUST NOT** choose flex/grid/position first. Style last.  
**MUST** establish REL-001/002 pairs before SPACE placement.  

## SPACE-003 — Default scan order (P1)

Prefer when workflow allows:

```text
CONTEXT → FILTER/SCOPE → PRIMARY RESULT → ANALYSIS → ACTION → DETAIL
```

**MUST** follow **actual** task flow when it differs (not a fixed template).

## SPACE-004 — Primary task owns space (P0)

Primary task gets strongest spatial weight (area + prominence + friction).  
**MUST NOT** give large areas to secondary/decorative/rare/empty/duplicate while primary is cramped.  
Aligns LAYOUT-PRIMARY-AREA-001 · SIMP.

## SPACE-005 — Size = priority signal (P0)

Large only with reason. Critical info **MUST NOT** hide in tiny unreadable regions.  
**MUST NOT** giant empty table/panel/dashboard/card-with-one-number to fill the page.

## SPACE-006 — Whitespace purposeful (P1)

Valid: separation · grouping · hierarchy · readability · focus · hit-target safety.  
Invalid: “layout naturally produced it.”  
Large unused area → investigate (move / narrow / split / shrink / simplify).  
**MUST NOT** auto-fill empty space with extra components.

## SPACE-007 — No leftover stretch (P0)

**MUST NOT:** place A,B,C then stretch C into remainder.  
**MUST** define: content width · reading column · interaction zone · result zone · secondary zone — then build.

## SPACE-008 — Intentional widths (P0)

**MUST NOT** default every block to `width: 100%` without reason.  
Decide: content / reading / form / table / detail / dashboard width.  
Short forms (4 fields) **MUST NOT** force full viewport.  
3–5 short columns **MUST NOT** become a 1700px table of empty cells without justification.  
**Conflict with `10` fill-width:** page `max-width=2400` for **grid-primary / MD list** Mains **KEEP** (anti shrink-bug). Inside page: column widths & form widths still intentional (SPACE-008/009). Form-only SET → 560–960 per R-fill-01.

## SPACE-009 — Forms (P1)

- Field order = workflow / semantic groups — **NOT** DB / API / DTO / Java order (SPACE-010).  
- Short inputs (currency, date, status, account, bank, branch) → appropriate width; no endless stretch.  
- One alignment strategy per form (label-left‖input or label-top); **MUST NOT** mix arbitrarily.  
- Group by user meaning (Account: bank/number/branch/currency).

## SPACE-010 — DB order ≠ UI order (P0)

**MUST NOT** use database/API/DTO/Java field order as primary layout rule.

## SPACE-011 — Tables spatial (P0)

Before table: decision supported · scan order · primary column · actionable rows · table-task vs summary+drill.  
Height follows content or meaningful large dataset workspace — **MUST NOT** fixed 500px body for 4 rows.  
Master-detail: meaningful LIST→SELECT→DETAIL; **MUST NOT** giant empty detail (prefer light empty: “Chọn một dòng…”).  
TABLE-FIRST-001 still applies when job is rows.

## SPACE-012 — Dashboard spatial (P0)

Priority: primary decision → primary signal → supporting → analysis → detail.  
**MUST NOT** KPI wall / cards-to-fill / charts-to-fill (SIMP · AP-001/003).

## SPACE-013 — Context zone (P0)

Period · currency · org · account/entity (when relevant) → **coherent CONTEXT ZONE** before result.  
**MUST NOT** scatter scope controls without interaction model.  
**MUST NOT** mix title + filters + KPI + table + actions into one undifferentiated row.  
Hierarchy: SCREEN CONTEXT → SCOPE → CONTENT.

## SPACE-014 — Filters & actions (P1)

Filters **before** results they control (unless strong exception).  
Primary filters few (≈3–5); secondary/advanced progressive.  
One clear primary action when task needs it — predictable zone (`#actions` / bar / contextual).  
Secondary **MUST NOT** equal-compete with primary.  
**MUST NOT** 10–15 equal buttons in one row — group primary/secondary/destructive/overflow.  
Tabs only for closely related views of same task (NAV rules). Distinguish NAV vs TAB vs RADIO vs segmented vs FILTER vs ACTION — not all “green pills.”

## SPACE-015 — Rhythm & alignment (P1)

Deliberate vertical rhythm (consistent section gaps).  
Major blocks share a grid/edge (title · filters · primary · secondary align).  
**MUST NOT** chaotic 4/30/8/50/6px gaps without hierarchy reason.

### CRITERIA-GAP-001 (P0) — hàng criteria luôn canh gap

**WHEN** hàng criteria / bộ lọc (`.cf-group-control` · `.cf-group-control__fields` · tương đương) trên **mọi** màn uk.fn: combo · date · đơn vị · nút criteria…

**THEN**

1. **Gap đều giữa mọi cặp field:** `gap` hàng = `var(--uk-app-action-gap, 12px)` trên cha — áp **mọi** con `.uk-app-field` / nút (combo · date-range · button), không chỉ combo↔combo  
2. Field `margin: 0`; control không tràn sang khe (`max-width: 100%`) — đo mép box field, không chỉ khoảng giữa 2 combo  
3. **Một baseline control:** `align-items: flex-end` (label-top) — đáy combo = đáy date = đáy nút  
4. **Cùng cao control:** input/combo/date/button = `var(--uk-app-action-height, 30px)` — BTN-HEIGHT-001  
5. **Cùng khung field:** mỗi ô = label (hoặc spacer cùng cao label) + control — cấm nút “trôi” lệch vì thiếu label  

**MUST NOT**

- Chỉ thêm margin giữa các `nts-combo-box`  
- Nút criteria thấp hơn / lệch baseline so với combo  
- Override height 32/36/40 per-view  
- `align-items: center` trên hàng label-top (trừ khi mọi field không có label)  
- Date-range `margin-left` âm kéo đè field trước  

**SoT CSS:** `buttons-shim.scss` (`.cf-group-control` / `__fields`) · BTN-HEIGHT-001  
**View guard (bắt buộc đến khi bundle chắc):** màn vẫn giữ row flex trên hàng criteria — `flex-direction: row` + `align-items: flex-end` + `gap: var(--uk-app-action-gap, 12px)` (mirror `#actions` guard). **MUST NOT** xóa row CSS chỉ vì “đã ghi SoT”.  
CF-002: hàng = `__fields`; CF-001 (không `__fields`): hàng = `.cf-group-control` — không copy `flex-direction: column` từ outer CF-002.  
**VALIDATE:** khe ngang đều; một đường ngang qua đáy control — thẳng. Spot CF-001 · CF-002 · HOME.

## SPACE-TEST (P0 gate)

Before PASS layout:

1. Can I justify every major position/size?  
2. Does primary task own the space?  
3. Any leftover-stretch or vanity 100% width?  
4. Empty detail/panel giant?  
5. Form/table widths intentional?  
6. Context zone coherent?  
7. Filter before result?  
8. Primary action obvious without competing chrome?  
