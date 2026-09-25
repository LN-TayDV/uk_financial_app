# dom.formula — Python-native financial stack

## Intent
Catalog **#1–510** + `evaluate(formulaNumber, params)` stays the product contract.
Implementations use **numpy / pandas / scipy / numpy-financial** inside
`uk.fn/fn.ctx/.../dom/formula` only. Java git is a numeric oracle, not syntax SoT.

## Layers
```
native/          float kernels (cashflow, distributions, stats, statements, optimize)
eval/mathlib     float façade for helpers / smoke
finance_math     Decimal façade for *Formulas (parity / rounding)
*Formulas        CT groups by domain
FormulaEvaluateEngine → CorporateFinanceFormulaService
```

## Library choices
| Lib | Role |
|-----|------|
| numpy | Vector CF, LA, MC |
| pandas | Period / BCTC tables (`period_frame`, `native.statements`) |
| scipy | `stats.norm`, OLS, `optimize` frontier |
| **numpy-financial** | NPV / IRR / MIRR (thin audited; period-0 NPV) |

## Phase map
| Phase | # | Stack focus | *Formulas → native |
|------:|---|-------------|--------------------|
| 1 | 1–70 | pandas/numpy statements + TVM + npf | `statements`, `ratios`, `tvm`, `budgeting` |
| 2 | 71–205 | scipy.stats + numpy | `capital`, `working_capital`, VaR PDF, CAPM |
| 3 | 206–405 | numpy-financial + BS (scipy.norm) | **`native.options`** BSM/greeks; **`native.risk_return`**; **`native.banking`/`structured`/`tax`/`leverage`/`lease`/`international`/`stock`/`esg`/`cashflow_mgmt`/`valuation`/`additional`**; bond/portfolio/credit/MC |
| 4 | 406–455 | matrix + scipy.optimize | **`native.academic`** (#406–430); **`native.frontier`**; **`native.factor`/`apv`/`trinomial`** |
| 5 | 456–510 | scenario vectors | **`native.scenario`** + **`cs_scenario`** / **`portfolio_scenario`** / **`apv_scenario`** (#486–510); `FinanceScenarioEngine` orchestration |

Golden: `test_formula_*_native*.py`, `test_formula_*float_path*.py`, `test_formula_phase_golden.py`.

## Status — Done
- Phases 1–5 kernels + Decimal façades for all `*_formulas.py`
- Scenario float engines: CS (#486–490), Portfolio (#496–505), APV (#491–495), FinanceScenario (#506–510)
- `LinearAlgebra` → `native.linalg` façade; TVM leftovers + MIRR horizon → `native.tvm` / `native.budgeting`
- `FinanceMath` / `eval.mathlib` thinned → `native.transcendental`, `cashflow`, `risk_return`, `capital`, `stock`, `cashflow_mgmt`
- Evaluate path keeps Decimal param defaults (acceptable); kernels are float

## `native/` inventory (39 kernels + bridge)
| Module | Role |
|--------|------|
| `bridge` | Decimal ↔ float (`dCall` / `d` / `fSeq`) |
| `cashflow` | NPV / IRR / MIRR (numpy-financial) |
| `distributions` | norm CDF/PDF/PPF |
| `transcendental` | pow / sqrt / cbrt / ln / exp / sum |
| `stats_tools` | cov, linregress |
| `linalg` | invert / multiply / dot / ones |
| `statements`, `ratios` | BCTC / ratio kernels |
| `tvm`, `budgeting` | #31–70 (+ MIRR horizon) |
| `capital`, `working_capital` | WACC / WC |
| `bond`, `portfolio`, `credit`, `monte_carlo` | FI / PM / credit / MC |
| `options`, `risk_return`, `banking`, `structured` | derivatives / CAPM / bank / structured |
| `tax`, `leverage`, `lease`, `international`, `stock` | corp / FX / equity |
| `esg`, `cashflow_mgmt`, `valuation`, `additional`, `academic` | specialty / #406–430 |
| `factor`, `apv`, `trinomial`, `frontier`, `optimize_frontier` | factor / APV / tree / MVO |
| `scenario`, `cs_scenario`, `portfolio_scenario`, `apv_scenario` | #456–510 vectors |

## Constraints
- CẤM import numpy/pandas/scipy into `uk.core` common source
- Method names camelCase; modules `snake_case.py`
- CẤM xóa Pro Excel CBM / `docs/excel-analysis/**`
