# FN BE — uk.core + fn.ctx

> Ported from Cursor's `.cursor/rules/fn-be-python-ddd.mdc` (`globs: **/uk.core/**/*,
> **/uk.fn/fn.ctx/**/*, **/docs/architecture/*python*, **/docs/architecture/uk-be*,
> **/docs/architecture/be-java*`, `alwaysApply: false`). Read explicitly when touching those
> paths — root `.claude/governance/AGENTS.md` already states the top-line "Forbidden" constraints; this file has
> the full detail (naming, formula SSOT, tests).

## SoT
- Lib + host: `uk.core/` (`nts.arc`, `application`, `manage.py`).
- Feature: `uk.fn/fn.ctx/**/src/main/python`. FE: `uk.fn/fn.web` + `uk.vue`.

## MUST NOT
- `backend/` · `uk.be/` · thin feature Django apps in `uk.core` · JVM.
- Domain SoT ngoài uk.core / fn.ctx. Business logic trong `config/api.py`.
- **Nhân bản công thức** trong `*.a.vm.ts` (WACC/NPV/ROE/DSO…) khi đã có `#ID` catalog.

## Formula
- SSOT số: `FormulaCatalog` (#1–521). Native = toán; `*Formulas` = dCall; eval = map ID.
- Tests: `uk.core/tests/test_formula_*.py`. Tài liệu: `.claude/governance/fn-formula.md`.
- CẤM numpy/pandas/scipy trong `uk.core` common source.

## Naming
Class `PascalCase`. Module `snake_case.py`. Public methods **camelCase**. Không alias `foo_bar = fooBar`.
