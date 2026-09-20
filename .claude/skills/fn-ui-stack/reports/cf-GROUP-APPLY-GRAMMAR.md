# `/fn-ui Dòng tiền` — APPLY Grammar (no UK re-research)

SoT: `FINAL-UI-CONSTITUTION` v2 · `CORE-RULES.md`  
Screens: cf/001–004 · 101–103

## Cycle

```text
AUDIT → PASS1 restructure → PASS2 consistency → PASS3 lint review → DONE
```

## Violations fixed (structure)

| Screen | Action | Rule |
|--------|--------|------|
| cf001 | REMOVE duplicate Thêm in master; demote ratios from equal KPI; Export = detail action; hide Thêm when on add | UI-ACT-001 · UI-IA-001 |
| cf002 | REMOVE feed/HOME badge row; REMOVE redundant h3; scenario settings → criteria (not journey); workspace classes | UI-IA · UI-NAV-001 · UI-MSG |
| cf003 | Dual primary buttons → switch; journey + FX | UI-ACT-002 · UI-NAV |
| cf004 | REMOVE decorative work wrappers; journey + B03 | UI-LAYOUT-002 · UI-NAV |
| cf101 | Kiểm tra kết nối → FIELD near status; trim `#actions` | UI-ACT-001 |
| cf102 | Miller/Baumol → supporting hint (not equal fields) | UI-IA-001 |
| cf103 | REMOVE panel/section chrome | UI-LAYOUT-002 |

## Group axes (unified)

```text
Criteria / purpose → Primary workspace → Analysis progressive → Journey (utility) → #actions (mutations)
```

Main journey siblings: Vị thế · Dự báo · B03 · FX (+ SET when owned).

## LAYOUT lint (group)

001–015: **PASS** (no decorative MD wrap; actions owned; chart progressive where used; no leftover stretch introduced).

## DoD checklist

- [x] Layout / table-detail / actions / IA / journey / empty / no decorative card wrap
- [x] Iterated ≥2 passes with concrete defects fixed each time
- [x] No new Grammar invented

## GRAMMAR GAP

None blocking. (Optional later: shared journey component — pattern only.)
