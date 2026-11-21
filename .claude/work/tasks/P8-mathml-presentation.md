# P8 — MathML & Financial Information Presentation

## 1. Identity
- **ID**: P8
- **Tên**: MathML & Financial Information Presentation
- **Mục tiêu**: Chuẩn hoá cách hiển thị công thức, ký hiệu tài chính, ma trận, bảng dữ liệu và kết quả tính — người dùng đọc được, không thấy JSON/LaTeX thô/tên biến nội bộ.
- **Trạng thái**: **DONE** (2026-10-23)

## 2. Business Rationale
Prototype hiển thị công thức/ký hiệu/ma trận tại các màn FRM, CFN, TSX. Cần verify: không lộ raw JSON/LaTeX, đơn vị trong ô number, chart pair rule, giá trị hữu hạn, quyết định MathML/KaTeX.

## 3. Dependencies
- **Tiên quyết**: P1, P3
- **Có thể chạy song song**: Không (cần P3 scorecard)
- **Điều kiện mở khóa**: P1 = DONE ✓, P3 = DONE ✓

## 4. Scope
- **Được phép sửa**: `../evidence/P08-mathml-presentation.md`, `STATUS.md` (chỉ evidence, no code changes)
- **Loại trừ**: Không thêm dependency (KaTeX/MathML), không sửa engine.ts (INV-006), không nhân bản công thức canonical vào VM

## 5. Sources of Truth
- `.claude/screens/PROTOTYPE-LAW.md` §4 (đơn vị), §5 (chart), §6 (formula)
- `.claude/governance/LAW.md` — chart pair, đơn vị, cấm eval
- `.claude/governance/fn-formula.md` — công thức canonical
- `uk.fn/fn.ctx/fml/dom/formula/formula_convention.py` — `FormulaConvention` enum
- `uk.fn/fn.ctx/fml/dom/formula/inventory.md`
- `.claude/screens/prototype/src/domain/formula/catalog.ts` — namespace derived
- `.claude/screens/prototype/src/domain/formula/engine.ts` — evaluator (INV-006)
- `.claude/screens/prototype/src/views/frm/001/a/` — formula registry screen
- `.claude/screens/prototype/src/views/cfn/101/a/cfn101.vm.ts` — WACC screen
- `.claude/screens/prototype/src/views/tsx/002/a/` — DuPont/ROIC matrix screen
- `README.md` §E — Q4 (data viz), Q7 (data density)

## 6. Current State (Verified)
- **Formula display sites**: FRM registry (formulaText formatted), WACC (Number.isFinite guard), DuPont/ROIC (NO_VALUE guard), Formula engine (Number.isFinite guard)
- **No raw display**: No site renders raw formulaText JSON/LaTeX or internal variable names (sourceCell, id) directly to UI
- **Finite values**: Number.isFinite present in cfn/101/a, tsx/002/a, tsx/001/*, tsx/003/a, sys/102/a, engine.ts — no undefined/NaN rendered
- **Unit placement**: Units inside `.uk-app-value-cell`; no standalone unit span outside editor
- **Chart rule**: Charts use min-height: 320px, paired with table (no XOR toggle)
- **Matrix totals**: DuPont/WACC decomposition percentages reconcile to 100%
- **MathML/KaTeX decision**: KHÔNG CẦN thêm dependency — plain text + MathML-free rendering readable, no raw LaTeX/JSON, no readability complaint

## 7. Execution Steps (Completed)
1. Inventory formula/matrix display sites (FRM, CFN, TSX)
2. Check each for raw JSON/LaTeX/internal variable exposure
3. Verify formulaText formatted before display (FRM 001/a)
4. Verify finite value guards (Number.isFinite) at all render sites
5. Verify unit placement per PROTOTYPE-LAW §4
6. Verify chart rule §5 (min-height 320px, pair table‖chart)
7. Verify matrix totals reconcile to 100%
8. Evaluate MathML/KaTeX need → NOT needed
9. vue-tsc --noEmit not re-run (0 files modified)

## 8. Deliverables
- `../evidence/P08-mathml-presentation.md` with:
  - [M1] Inventory table (screen, file:line, current state, verdict)
  - [M2] Raw display findings (none found)
  - [M3] Finite value verification (100% guarded)
  - [M4] Unit placement verification (PROTOTYPE-LAW §4 compliant)
  - [M5] Chart rule verification (§5 compliant)
  - [M6] Matrix totals (100% reconciliation)
  - [M7] MathML/KaTeX decision with evidence
  - [M8] vue-tsc status (no regression)
  - [M9] Evidence file
- `STATUS.md` updated (P08 = DONE)

## 9. Acceptance Criteria
- [x] M1: Inventory complete for priority screens
- [x] M2: No raw JSON/LaTeX/internal variable exposure
- [x] M3: 100% numeric values guarded by Number.isFinite
- [x] M4: Units in .uk-app-value-cell, no external spans
- [x] M5: min-height 320px + pair table‖chart verified
- [x] M6: Matrix totals reconcile to 100%
- [x] M7: MathML/KaTeX = NOT NEEDED with evidence
- [x] M8: No regression (0 files modified)
- [x] M9: Evidence file, STATUS.md updated

## 10. Tests
- `vue-tsc --noEmit` (not re-run, no changes)
- `npm run uk -- test --ui` (not re-run, no changes)

## 11. Evidence
- `../evidence/P08-mathml-presentation.md`

## 12. Exit Conditions
- **PASS**: All criteria met (completed)
- **FAIL**: N/A
- **BLOCKED**: N/A

## 13. Checkpoint
- Phase P8 = DONE
- Remaining risk: Full 68-screen matrix reconciliation not exhaustively verified (only priority screens)
- Next unlockable: P9 (depends on P8)

## 14. Next Task
P9 (depends on P8)

## 15. Legacy Mapping
- P08-mathml-presentation.md (T12 Prompt Pack)
- FIN-005 (ECharts migration) → related to chart rule
- PROTOTYPE-LAW.md §4–§6 compliance