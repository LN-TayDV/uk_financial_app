---
name: fn-formula
description: >-
  Python FormulaCatalog SSOT, native eval, tests test_formula_*.
  Use when formula, WACC, catalog #1-510, VM duplicate math.
disable-model-invocation: false
---

# fn-formula — catalog toán

Đọc `.claude/LAW.md` trước (precedence chung). File này **không** thuộc UI skill — đừng nạp
`uk-design/**` trừ khi task có phần UI. `.claude/archive/` = reference only, không override.

## SoT
- Số: `FormulaCatalog` (`uk.fn/fn.ctx/.../dom/formula/formula_catalog.py`) #1–510.
- Native: `formula/native/*.py` (input → output). `*Formulas.py` = facade `dCall`.
- Eval: `formula/eval/*` map ID → hàm. Inventory: `formula/inventory.md`.
- Tests: `uk.core/tests/test_formula_*.py`.

## Waves (test xanh rồi wave sau)
0. Inventory `#ID | file | hàm | VM copy | test` — không refactor.
1. Dedup native vs `*Formulas` vs eval (một implementation).
2. Kernel dùng nhiều: WACC/CAPM, Dupont/ROE, NPV/IRR, DSO/DPO/DIO, Z-Score + golden.
3. VM CFO/APAR/CF: `evaluate(#ID)`; giữ số canonical BA — duyệt theo `formula/inventory.md`.
4. Phần còn lại theo band catalog. Residual phải ghi ADR ngay trong `uk.fn/fn.ctx/…/dom/formula/`
   (không tạo file kế hoạch rải ở `.claude/`).

## MUST NOT
- Đụng UI/CSS / Excel Pro / CBM / `spa.html`.
- Đổi kết quả số trừ bug có test vàng.
- Copy công thức vào `*.a.vm.ts` khi đã có `#ID`.
- `npm run dev`. Commit trừ user xin.
