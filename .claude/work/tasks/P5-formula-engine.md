# P5 — Financial Formula Engine & Provenance

## 1. Identity
- **ID**: P5
- **Tên**: Financial Formula Engine & Provenance
- **Mục tiêu**: Truy vết mọi công thức tài chính trong prototype về nguồn authority, đảm bảo không có công thức nhân bản sai, và viết test chứng minh correctness.
- **Trạng thái**: **TODO**

## 2. Business Rationale
FormulaCatalog (`uk.fn/fn.ctx/fml/dom/formula/`) là SSOT duy nhất cho công thức tài chính (#1–521). Prototype dùng 3 namespace riêng biệt (`#N`, `FM-*`, `DERIVED-*`) không được trộn. FIN-016 (WACC live recompute) blocked trên việc này.

## 3. Dependencies
- **Tiên quyết**: P1 (Repository Discovery)
- **Có thể chạy song song**: P2, P3, P4, P6, P7 (sau P1)
- **Điều kiện mở khóa**: P1 = DONE ✓

## 4. Scope
- **Được phép sửa**: `../evidence/P05-formula-engine.md`, `STATUS.md`, **1 test file** (uk.core/tests/test_formula_*.py)
- **Loại trừ**: Không sửa formula catalog, không sửa prototype engine.ts (INV-006), không thêm dependency

## 5. Sources of Truth
- `uk.fn/fn.ctx/fml/dom/formula/formula_catalog.py` — **SSOT #1** (MIN=1, MAX=521, `validateNumber`, `moduleOf`)
- `uk.fn/fn.ctx/fml/dom/formula/formula_module.py` — 27-member `FormulaModule` enum
- `uk.fn/fn.ctx/fml/dom/formula/formula_errors.py`
- `uk.fn/fn.ctx/fml/dom/formula/formula_golden_benchmarks.py`
- `uk.fn/fn.ctx/fml/dom/formula/native/*.py` — native math, 1 function/file
- `uk.fn/fn.ctx/fml/dom/formula/eval/formula_evaluate_engine.py` + `phase1..7`
- `uk.fn/fn.ctx/fml/dom/formula/inventory.md` — formula inventory contract
- `uk.fn/fn.ctx/fml/app/formula/corporate_finance_formula_service.py` — **cảnh báo**: `CATALOG_MAX=450` (hẹp hơn MAX=521)
- `.claude/governance/fn-formula.md` — FormulaCatalog SSOT law
- `.claude/screens/prototype/src/domain/formula/catalog.ts` — frontend catalog (KHÔNG phải copy của #N)
- `.claude/screens/prototype/src/assets/data/phase6_4_formula_registry.json` — FKB registry (`FM-*-001`)
- `.claude/screens/prototype/src/services/KnowledgeProvider.ts` — `getFormula(id)`
- `.claude/screens/PROTOTYPE-LAW.md` §6 — formula rules (A-2/A-3)
- `uk.core/tests/test_formula_*.py` — 30 test files hiện có

## 6. Current State (from task spec)
- **3 namespace**: `#N` (Python FormulaCatalog), `FM-*-001` (FKB registry), `DERIVED-*`/`ts-*` (frontend derived)
- **catalog.ts** must NOT re-implement math (WACC/NPV/ROE/DSO) — forbidden per fn-formula.md
- **Doc drift**: docstring "#1–510" vs MAX=521; `CATALOG_MAX=450` vs 521; catalog.ts header says all `SEED_FORMULAS` are `DERIVED-*` not `#N`
- **FIN-016**: WACC live recompute on CFN-101 — TODO, need to evaluate block status

## 7. Execution Steps
1. Verify 3 namespaces are separate (grep for cross-contamination)
2. Check catalog.ts for math re-implementation (grep WACC/NPV/ROE/DSO)
3. Build provenance table: every formula used in prototype → file:line → namespace → authority source → verified status
4. Verify all `DERIVED-*`/`ts-*` have `provenance` pointing to verified source
5. Run `cd uk.core && python -m pytest tests/test_formula_*.py -q` → exit 0
6. Write ≥5 reference tests for formulas prototype uses (WACC, ROIC, NPV, DSO, Z-Score)
7. Document 3 doc drift points
8. Evaluate FIN-016: blocked or feasible with reasoning

## 8. Deliverables
- `../evidence/P05-formula-engine.md` with:
  - [F1] Provenance table for all prototype-used formulas (file:line, namespace, id, authority, status)
  - [F2] Grep confirmation: no TS file re-implements math
  - [F3] All `DERIVED-*`/`ts-*` have `provenance` (or findings if missing)
  - [F4] pytest output for test_formula_*.py (exit 0)
  - [F5] ≥5 new reference tests PASS
  - [F6] 3 doc drift points documented
  - [F7] FIN-016 evaluation with specific reasoning
  - [F8] Evidence file
- `STATUS.md` updated (P05 = DONE)
- 1 test file modified (uk.core/tests/test_formula_*.py)

## 9. Acceptance Criteria
- [ ] F1: Complete provenance table
- [ ] F2: Grep output proves no math re-implementation in TS
- [ ] F3: All derived formulas have provenance or findings documented
- [ ] F4: `pytest tests/test_formula_*.py -q` → exit 0, output pasted
- [ ] F5: ≥5 reference tests written and PASS
- [ ] F6: 3 doc drift points (docstring 510 vs 521, CATALOG_MAX 450 vs 521, catalog.ts header)
- [ ] F7: FIN-016 evaluation with go/no-go + reasoning
- [ ] F8: Evidence file, STATUS.md updated

## 10. Tests
- `cd uk.core && python -m pytest tests/test_formula_*.py -q`
- New reference tests in test_formula_*.py

## 11. Evidence
- `../evidence/P05-formula-engine.md`

## 12. Exit Conditions
- **PASS**: All F1–F8 met
- **FAIL**: Any criterion not met
- **BLOCKED**: If formula in prototype unverifiable → mark UNVERIFIED + finding; if phase6_4_formula_registry.json missing → STOP

## 13. Checkpoint
- Phase P5 = READY (depends only on P1)
- Can run in parallel with P4, P6, P7
- Required for P9

## 14. Next Task
P9 (depends on P5), P4, P6, P7 (independent)

## 15. Legacy Mapping
- P05-formula-engine.md (T12 Prompt Pack)
- FIN-016 (WACC live recompute) → merged into P5 evaluation