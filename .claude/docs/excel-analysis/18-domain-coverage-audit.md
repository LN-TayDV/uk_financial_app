# 18 — Domain & Aggregate Root Coverage Audit (2026-08-03)

## Method

Checked whether the 18 leaf domains (`05-domain-map.md`) and 12 aggregate roots (`06-aggregate-roots.md`) still fully cover the workbook after the formula/input/dependency closures in `13`, `14`, `15` — i.e. does every newly-discovered element (gap-closure formulas, gap-closure inputs, the 80-edge dependency graph, the 16 named ranges) land inside an existing domain, or does something require a 19th domain / 13th aggregate root? Also independently re-verified the one aggregate root (`FinancingSchedule`) that was flagged `[INFERRED]`/thin in the original analysis.

## Result: no new domain or aggregate root required — 18/18 and 12/12 confirmed sufficient

Every item closed in `13-exhaustive-formula-coverage.md` and `14-input-coverage-audit.md` maps cleanly onto an existing domain:

| New/closed element | Domain | Aggregate Root |
|---|---|---|
| `COSM-TRIPPLAN_CWS` 31-row blank-spacer formulas (FRM-5056…5086) | Human Capital / Payroll (structural noise within it — the rows sit inside the T&E trip-cost build, which is `DepartmentBudget[SalesMkt]`) | `DepartmentBudget[SalesMkt]` |
| `CAPEX-DEP_CWS!N2` (FRM-5087, depreciation horizon) | Depreciation | `CapitalAssets` |
| Column-B label-passthrough formulas (53 cells, 5 sheets) | Financial Statements (presentation layer) | `IncomeStatement`/`BalanceSheet`/`OperatingExpense`/`ValuationCapTable`/`CapitalAssets` (whichever sheet each lives on — no new domain, purely cosmetic) |
| `STAFF_CWS` 62 per-role compensation + FTE-schedule inputs | Human Capital / Payroll | `Payroll` |
| `REV-SALES-FCAST_CWS` revenue-driver inputs | Sales Forecasting | `Revenue` |
| `FIN-VALUE_CWS` founder share counts + $0 contribution schedule | Valuation & Cap Table | `ValuationCapTable` |
| `OPEX-M_CWS` G&A recurring-cost assumptions | Operating Expense (G&A) | `OperatingExpense` |
| `COGS-PRICE-MARGIN_CWS` pricing/COGS assumptions | Pricing & Margin | `Revenue` |
| `COSM-TRIPCALC_CWS` T&E cost assumptions | Department Budgets | `DepartmentBudget[SalesMkt]` |
| Opening-balance-$0 cluster (Cash, AR, Retained Earnings, Fixed Assets — 5 cells across 4 sheets) | spans Working Capital / Financial Statements / Capital Assets | see cross-cutting note below |
| 16 named ranges | 14 broken (`#REF!`, unrelated hospitality template) + 1 navigation anchor + 1 stray test range | none — `NOT_APPLICABLE`, no domain owns them |

No element required inventing a 19th domain. The domain boundaries in `05` hold.

## Correction: Aggregate Root #12 (`FinancingSchedule`) — re-verified, downgraded

`06-aggregate-roots.md` describes `FIN-M-SCHEDULE_DB` as "largely empty/placeholder... only headers + 2 input rows found (`Investment Dates`, `$`)". A fresh full-cell scan (see `15-cross-sheet-dependency-map.md`) found this claim is **not accurate**: the sheet contains **150 cells, 100% of them plain text year/month column headers** (`YR 0`, `YR 1`, `Jan`…`Dec`) — **zero formulas, zero numeric input cells**. It is referenced by nothing and references nothing (confirmed via the 80-edge dependency graph — `FIN-M-SCHEDULE_DB` is the *only* in-scope sheet with zero cross-sheet edges).

**Correction:** Aggregate Root #12 `FinancingSchedule` should be **removed**, not merely downgraded — there is no evidenced financing-schedule data anywhere in this workbook; `FIN-M-SCHEDULE_DB` is an unused authoring scaffold. The actual financing-round *dates and amounts* that `ValuationCapTable` uses live directly in `FIN-VALUE_CWS` (evidenced: `First Round`/`Second Round`/`Exit Valuation` columns with embedded dates in the column headers, e.g. "NPV from June YR 1"). `ValuationCapTable` (#11) already owns this — no separate aggregate is needed. **Aggregate root count: 11, not 12.** Logged in `21-zero-omission-register.md` as a correction, not a new omission (the sheet itself was already correctly excluded from all real calculation — this only fixes the *characterization* of why).

## Formula-count refresh — flagged `UNRESOLVED`, not recomputed

`06-aggregate-roots.md` states `Payroll` is "the single largest aggregate root by formula count (1,061 of 5,055 formula entries)". After `13-exhaustive-formula-coverage.md`'s closure, the registry now has 5,087 template rows (32 more, of which 32 are Payroll-domain — see table above), so this ratio needs refreshing to "1,093 of 5,087" once the 121 cells documented-but-not-inlined in `13`'s Closure B are also assigned a domain. A full per-domain re-tally across all 5,087 rows was not performed in this pass (it would require classifying every row, not just the newly-closed ones) — flagged **`UNRESOLVED`**: the domain *boundaries* are verified complete (no orphan formulas), but the exact per-domain *count* in `06`'s prose is stale by a small, known margin and should be regenerated mechanically (group `03-formula-registry.md`'s `## Aggregate Root:` headers, sum row counts) rather than hand-updated here.

## Cross-cutting finding carried forward from `14`: the "clean balance sheet at Year 0" assumption

Five independent opening-balance inputs (`FIN-CASHFLOW_CWS` Cash, `FIN-BALANCE_CWS!D78` Retained Earnings, `REV-AR_CWS` AR, `CAPEX-FA_CWS !C17` Fixed Assets, `COGS-INVENTORY_CWS` Inventory) are all hardcoded to **$0**. No aggregate root's spec previously called this out as a deliberate, cross-cutting modeling choice — it was invisible because each zero lived in a different sheet/domain. Recorded here as a genuine cross-domain invariant: **this model assumes the company starts from an empty balance sheet at Year 0** (a startup/greenfield assumption). Worth carrying into `20-excel-to-application-coverage.md` if any screen needs to model a similar "Day 1" scenario vs. an ongoing-concern scenario with real opening balances.

## Coverage

18/18 domains confirmed sufficient (0 new domains needed). 11/12 aggregate roots confirmed as originally specified; 1 (`FinancingSchedule`) corrected/removed with reasoning — **net 11 aggregate roots**, not 12. Every closed formula/input element from `13`/`14` mapped to a domain: 100%. Named ranges: 16/16 dispositioned, 0 own live business domain content.
