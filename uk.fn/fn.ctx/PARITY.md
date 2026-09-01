# uk.fn/fn.ctx PARITY — Java → Python

| Module                             | Status      | Notes                                               |
|------------------------------------|-------------|-----------------------------------------------------|
| `ffr.dom.cashflow`                 | **done**    | Aggregates + series + ports                         |
| `ffr.app.cashflow`                 | **done**    | Actual/Forecast/Setting/Series services             |
| `ffr.infra.repository.cashflow`    | **done**    | Fake/InMemory repos                                 |
| `ffr.ws.cashflow`                  | **done**    | Wired to Django compat                              |
| `ffr.order`                        | missing     | Sample order                                        |
| `ffr.pub                           | pubimp      | ac`                                                 | stub | Markers only |
| `func.dom.insight`                 | **done**    | PeriodFacts + calculators                           |
| `func.app.insight`                 | **done**    | InsightAppService port                              |
| `func.ws.insight`                  | **done**    | Router facade                                       |
| `func.dom.formula`                 | **partial** | Scaffold + CorporateFinanceFormulaService + mathlib |
| `func.dom.formula.*` (ratio/tvm/…) | stub dirs   | Need class-level ports                              |
| `func.ws.formula`                  | **done**    | Wired to domain service                             |
| `func.infra`                       | stub        |                                                     |
| `func.pub                          | pubimp`     | stub                                                | |

Platform nav (fn.web Java → uk.be):

- `application.web.navigation.NavigationTreeBuilder` — **done** (FE mega-menu shape)
