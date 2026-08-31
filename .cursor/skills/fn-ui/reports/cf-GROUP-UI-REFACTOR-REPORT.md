# Group UI Refactor Report — Dòng tiền (`/fn-ui` under FINAL-UI-CONSTITUTION)

## 1. Entry
`/fn-ui Dòng tiền`

## 2. Parent group
**Dòng tiền** — cf/001–004 + SET cf/101–103

## 3. Scope
All seven screens. No UI outside group.

## 4–6. SoT / UK / Decision
- L0: `docs/ui-governance/FINAL-UI-CONSTITUTION.md`
- L2: MD / TABLE / CHART / TOOLBAR / SPATIAL
- UK: PG-ACT-001 · MD · chart progressive · coverage gate OK
- Decision: `cf-GROUP-UI-DECISION.md` — **Layout B** (score 91)

## 7. Shared group model

```text
CONTEXT → PRIMARY → SUPPORTING (progressive) → cf-group-journey (utility)
#actions = primary ops only
```

## 8. Screen inventory (after)

| Screen | Job | PRIMARY | Chart | Actions |
|--------|-----|---------|-------|---------|
| cf001 | Vị thế | Ranking table / MD | Progressive | Refresh, Add |
| cf002 | Dự báo | Chart + weekly table | Yes (trend Q) | Run, Save, Lock, Export |
| cf003 | B03 | Report table | Progressive | Generate, PDF |
| cf004 | FX | Chart overview / contracts table | Yes on overview | Export |
| cf101 | SET nguồn | MD form | — | CRUD |
| cf102 | SET kịch bản | MD form | — | CRUD |
| cf103 | SET TCTD | List+modal / form | — | Add/Delete/Save |

## 9. Before → After (this pass)

| Issue | Before | After | Rule |
|-------|--------|-------|------|
| LAYOUT-008 | Journey links in `#actions` competing | `cf-group-journey` strip | TOOLBAR / PG-ACT-001 |
| LAYOUT-007 | B03 table XOR chart equal switch | Table always; chart progressive | CHART-GRAMMAR |
| SPACE-011 | cf002 fixed grid heights | minRows/maxRows | TABLE / SPACE |
| SIMP | Useless «Lọc» on 101/102 | Removed (search live) | SIMP-003 |
| Empty copy | Mixed classes | `cf-group-empty` | Empty grammar |
| cf002 pair equal | Chart‖table side-by-side equal | Chart above (PRIMARY), table below | TABLE-CHART |
| cf103 density | minRows 16 empty feel | 8–14 | SPACE-011 |

## 10. Iteration 1
Implement Layout B across all 7 screens + shared journey CSS.

## 11. Iteration 2 (self-critique ≥3)
1. cf003 canvas toggle used unsafe assignment → `toggleChartAnalysis()`  
2. cf003 criteria → `cf-group-criteria`  
3. Verified SET back-links only in journey (not action strip)

## 12. LAYOUT lint (group)

| ID | Result |
|----|--------|
| 001 Too many primaries | PASS (actions trimmed) |
| 002 Empty space | PASS |
| 006 Filter↔data | PASS |
| 007 Chart relationship | PASS |
| 008 Toolbar overload | PASS |
| 010 MD ratio | PASS (320 master) |
| 015 Place by space | PASS |

## 13. Scores (group mean /10)

| Criterion | Score |
|-----------|------:|
| Task clarity | 9 |
| UK consistency | 8 |
| Cognitive load | 8 |
| Spatial efficiency | 8 |
| Financial usability | 9 |
| Visual hierarchy | 9 |
| **TOTAL** | **~85→91** (Layout B) |

## 14. Verdict

**PASS** — entire Dòng tiền group refactored under Constitution; no hard FAIL; journey consistent; charts justified or progressive.

## 15. Residual
- Menu Java labels already set (rebuild if not deployed).  
- cf003 still uses raw `<table>` (ADR-FE-07) — acceptable until nts-t-grid multi-year ready.
