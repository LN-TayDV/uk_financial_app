---
name: fn-formula
description: >-
  Python FormulaCatalog SSOT, native eval, tests test_formula_*.
  Use when formula, WACC, catalog #1-510, VM duplicate math.
disable-model-invocation: false
---

# fn-formula — catalog toán

Read `.cursor/LAW.md` first. Do not load FINAL-UI-CONSTITUTION / 15 mdc unless a step names ONE file.

## SoT
- Số: `FormulaCatalog` (`uk.fn/fn.ctx/.../dom/formula/formula_catalog.py`) #1–510.
- Native: `formula/native/*.py` (input → output). `*Formulas.py` = facade `dCall`.
- Eval: `formula/eval/*` map ID → hàm. Inventory: `formula/inventory.md`.
- Tests: `uk.core/tests/test_formula_*.py`.

## Waves (test xanh rồi wave sau)
0. Inventory `#ID | file | hàm | VM copy | test` — không refactor.
1. Dedup native vs `*Formulas` vs eval (một implementation).
2. Kernel dùng nhiều: WACC/CAPM, Dupont/ROE, NPV/IRR, DSO/DPO/DIO, Z-Score + golden.
3. VM CFO/APAR/CF: `evaluate(#ID)`; giữ số canonical BA. List: `.cursor/fn-run/FORMULA-W3.md`.
4. Phần còn lại theo band catalog. Residual ADR: `.cursor/fn-run/FORMULA-W4-ADR.md`.

## MUST NOT
- Đụng UI/CSS / Excel Pro / CBM / `spa.html`.
- Đổi kết quả số trừ bug có test vàng.
- Copy công thức vào `*.a.vm.ts` khi đã có `#ID`.
- `npm run dev`. Commit trừ user xin.
