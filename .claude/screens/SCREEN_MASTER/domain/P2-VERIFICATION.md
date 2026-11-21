# P2 — Verification pass over P2 claims (2026-11-05)

> Every material factual claim in `DOMAIN_REVALIDATION.md` + register edits re-checked
> against live disk **after** the report was written. Forensic only — no `uk.fn`/`views`
> edits; the P2 deliverables themselves were corrected where a claim was wrong.

## Verified TRUE (re-run commands, 2026-11-05)

| Claim | Re-verification |
|---|---|
| `func`→`fml` rename commit `d810d960` | `git ls-tree` before/after: `fn.ctx/{ffr,func}` → `fn.ctx/{ffr,fml}`; rename-detection: 205 `R100/R09x`; commit dated 2026-10-25 |
| 6 `AggregateRoot` subclasses on disk | `CashFlowActual`, `CashFlowForecast`, `CashFlowSetting`, `CashFlowForecastSeries`, `FinancialOrder`, `PeriodFact` — exact grep, 6 hits |
| `PeriodFact` / `Customer` / `Invoice` **pre-date** §8A.1 | `func/dom/insight/period.py` added in `76faf9d2` (2026-08-31); `customer.py` `ae03ef01` + `invoice.py` `6a3c1225` (2026-09-17); §8A.1/§8A.3 verified 2026-10-04 → all three pre-existed the audit |
| `/api/v1/{sys,cf,…,customer}` + `/auth` mounted | `uk.core/config/api.py:73–101` (incl. `/nts.uk.fn.web/webapi/ctx/…` compat mounts — P2 now states lines 73–101, not 74–91) |
| AUTH surface | `uk.core/accounts/api.py:31/50/69/75`: POST /login, GET /me, POST /logout, POST /token |
| M-02: no feature-flag runtime anywhere | grep `feature.flag|featureFlag|feature_flag` over `uk.fn`/`uk.core` (excl. .venv) = 0 hits |
| M-10: 0 `Holding/Position/Portfolio-aggregate/Security/TradeOrder/TaxLot/Benchmark` classes | strict-name grep = 0 (only `PortfolioScenario*` formula/engine + `RebalanceTrade*` calc dataclasses) |
| `FinancialOrder` minimal (id/title/status, DRAFT→SUBMITTED only, read-only GET) | `ffr/dom/order/financial_order.py` + `order_web_service.py` re-read |
| `fml.ws.formula` exposes `/catalog` | `_mount(router)` routes incl. `/catalog`, `/evaluate`, `/evaluate/phases`, `/evaluate/specs` — TSX's `tsxApi.ts` "formulas/catalog" consumer path holds |
| REGISTRY = 17 contexts, no AUTH | `REGISTRY.md` context-name census = ACC ANL APA CAS CFN DAT FRM GOV HOM ORD PFL SEC SET SYS TAX TSX UID |
| P1 census figures P2 inherits | re-counted: 87 `index.vue` · 63 raw `<table>` · 49 raw `<select>` · 20 checkbox · 1 FinoraTable · 83 ScreenTemplate · **5 matrix screens (dat/001, dat/006, sys/104, tsx/001, tsx/002) = 0 ARIA grid/listbox/combobox** (the 5 `role="grid"` hits in views are in acc/005, apa/001×2, hom/001, pfl/001 — plain tables) |

## Found INACCURATE → corrected in the P2 deliverables

| # | Original (wrong) claim | Correction |
|---|---|---|
| 1 | P2-02 table: "`PeriodFact` (NEW)" / "was 4 at §8A.1 — `PeriodFact` is new" / roadmap "5th aggregate … **post-date §8A.1**" | `PeriodFact` existed since 2026-08-31, **before** the 2026-10-04 audit. The error is a **census-scope gap** in §8A.1 (`ffr/dom/**` only) + §8A.3 ("func = 0 entity" never enumerated `func/dom/insight`), **not** runtime growth. Corrected in report header, P2-02 note, M-09 revision, register M-09 row, roadmap P2 status |
| 2 | Rename-commit diffstat cited as "220 `.py` files" | 220 = current `fml` file count; the commit itself = 309 files / 205 renames (the rest is unrelated vue-ui churn in that `addd` commit). Corrected P2-01 |
| 3 | SYS row + register: "8 GET/PUT pairs" | `syssettings_web_service.py` = 6 resources × GET/PUT = 12 routes. Corrected in both files |
| 4 | TAX row: "`fml/dom/formula/esg_carbon` tax inputs" | `esg_carbon_formulas.py` contains **no** tax content; tax calc lives in `fml/dom/formula/tax/corporate_tax_formulas.py`. Corrected |
| 5 | Disk-state line: "@ `71a0f9a2`" | P2 was written at `90fe27b0` (P1 commit). Corrected |
| 6 | Exit criteria: "M-01 … user sign-off still pending" | Sign-off received 2026-11-05 (Option A) — report + register + roadmap all say CLOSED now |

## Conclusion
P2 per-context tags stand unchanged (the corrections are to *provenance/census*
descriptions, not to any tag). Gates M-06, M-02, M-03, D-01/D-04 remain open;
M-01 is CLOSED (Option A). No functional code was touched by P2 — nothing to
test/build; verification = claim re-verification only.
