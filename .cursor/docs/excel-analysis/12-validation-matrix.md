# 12 — Validation Matrix

Per source-prompt §23: `Excel Result vs Domain vs API vs UI`, sanity-checked below wherever both sides have a real computed value to compare. **Full numeric validation is [BLOCKED] for every row** — reason and required information stated once here rather than repeated per row:

> **[BLOCKED]** — All 44 in-scope financial-app screens are `fe-built`: front-end only, mock data, **no backend/domain-engine implementation exists yet** (confirmed in `10-ui-gap-analysis.md` and the registry.md status column). There is no live "Domain" layer or "API" layer to run a number through and compare against the Excel's computed value — both are empty/not-yet-built for every screen in scope. Required information to unblock: a backend implementation for the relevant screen(s), or explicit mock-data values treated as the "UI" column with the understanding that they are illustrative Vietnamese-company figures (e.g. `fn-cfo-001`'s ₫238.9 tỷ revenue), not derived from this Excel's fictional US tech company — the two datasets are unrelated and their *numbers* were never meant to tie out, only their *formulas/methodology* can be compared.

Given that, this matrix does **formula/methodology validation** (does the app's documented calculation logic match, differ deliberately, or differ unintentionally from the Excel's), which is the part that's actually answerable from the artifacts available (BA docs, not running code).

| Metric | Excel formula | financial-app documented formula | Match? | Note |
|---|---|---|---|---|
| Return on Equity | `NetIncome / (TotalEquity/2)` | 3-factor DuPont: `NetMargin × AssetTurnover × EquityMultiplier` (`fn-cfo-001`) | **Methodology differs, both valid** | DuPont decomposition is mathematically equivalent to NI/Equity when multiplied out, but the app additionally exposes the 3 (and 5) drivers — a superset, not a conflict. Averaging convention not confirmed from BA doc alone — [BLOCKED, would need `.vm.ts` read] whether app uses proper `(Begin+End)/2` vs Excel's `End/2`. |
| Current Ratio | `CurrentAssets / CurrentLiabilities` | Not the exact metric shown in `fn-cf-001` (app shows "Hệ số thanh toán nhanh" = quick-ratio family, and "Hệ số tiền mặt" = cash ratio) | **Different ratio, same ratio family** | Excel's plain Current Ratio isn't reproduced verbatim anywhere found; app instead favors quick/cash ratios (arguably more decision-relevant for a cash-management dashboard) — [ASSUMED] this is intentional design, not an oversight; would need user confirmation to treat as a gap. |
| DSO (Days Sales Outstanding) | Not computed directly — Excel only has AR *Turnover* (`Revenue/AR`, a times/year ratio), no days-based conversion | `fn-apar-001` computes DSO directly (days) | **App is more complete** | Excel would need `365/AR Turnover` to get an equivalent DSO — not present in the workbook. |
| DPO | Same gap as DSO | `fn-apar-002` computes DPO directly | **App is more complete** | Same as above. |
| DIO / CCC | **Not present in either** | `fn-apar-001` has a CCC KPI slot, renders `N/A` | **Both missing** | Confirms `10-ui-gap-analysis.md` — this Excel provides no formula to import for the gap. |
| WACC | Not computed (Excel uses build-up method instead, see below) | CAPM+WACC: `Re=Rf+β(Rm−Rf)`, `WACC=E/V·Re+D/V·Rd(1−T)`, NĐ132 30%-EBITDA interest-deduction cap (`fn-cfo-101`) | **N/A — different methodology by design** | Not a validation candidate; see `10`/`11` MATCH rows for why both are legitimate for their respective contexts. |
| Discount rate (Excel's "CAP RATE") | `Σ(Rf + risk premium + 12 qualitative risk factors)` | No equivalent build-up-method screen exists | **N/A — Excel-only** | Nothing to validate against. |
| NPV | `=NPV(rate, cashflows)` (Excel built-in function) | `fn-cfo-003` NPV/IRR/MIRR/PI + Monte Carlo, discount rate sourced from `fn-cfo-101` WACC | **Same NPV mechanic, richer app context** | Standard NPV formula is identical in both (same math); app additionally handles the NĐ132 interest-deduction cap inside Monte Carlo iterations, which the Excel's simple `NPV()` call doesn't need to (Excel's project cash flows aren't tax-affected in the same way). |
| Balance Sheet identity (`Assets = Liabilities+Equity`) | **Not asserted by any formula** — holds only if every upstream aggregate is internally consistent (see `06-aggregate-roots.md` §9 risk note); no CHECKSUM/error-flag row found for this specific identity (unlike several other reconciliations in the workbook that do have CHECKSUM rows) | `fn-data-002` shows `Tổng TS = Tổng NV = 420 tỷ` as a stated validation fact in its BA doc | **Cannot compare — Excel doesn't self-verify this identity, app's BA doc asserts it holds for its mock data** | To actually validate the Excel's balance sheet ties out would require opening the file in Excel and reading the cached computed values for `FIN-BALANCE_CWS!D60` (Total Assets) vs `!D82` (Total Liab+Equity) across all 6 years — not done in this pass; **[BLOCKED]**, required action: re-open with `data_only=True` cached values (the extraction already loaded this workbook twice, once per mode — a targeted follow-up could pull just these two cells per year in under a minute if requested). |

## What WAS validated numerically

One thing this pass *can* verify without a backend — whether the **cached values Excel itself stored** for the Balance Sheet identity actually balance, since the extraction already has `data_only=True` access. Unlike every other row in this matrix, this one check doesn't need a domain engine at all, only re-reading two cell ranges from the file already on disk — so it was run:

| Year | Total Assets (`FIN-BALANCE_CWS!{col}60`) | Total Liab+Equity (`!{col}82`) | Diff |
|---|---:|---:|---:|
| YR0 | 813,149.17 | 813,149.17 | 0.0000 |
| YR1 | 666,087.50 | 666,087.50 | 0.0000 |
| YR2 | 546,714.17 | 546,714.17 | 0.0000 |
| YR3 | 424,284.17 | 424,284.17 | 0.0000 |
| YR4 | 295,295.83 | 295,295.83 | 0.0000 |
| YR5 | 1,216,111.23 | 1,216,111.23 | −0.0000 (float rounding) |

**[EVIDENCED] — the Balance Sheet balances exactly in every year**, despite no explicit balancing formula/CHECKSUM existing for this identity (noted as a risk in `06-aggregate-roots.md` §9). This confirms the aggregate-root dependency chain traced in `04-dependency-tree.md` (`WorkingCapital`/`CapitalAssets`/`CashFlowStatement` → `BalanceSheet`) is internally consistent end-to-end in the source workbook — useful as a known-good reference dataset if this model is ever used to sanity-check a from-scratch 3-statement calculation engine.

## Recommendation

Do not attempt fuller validation until a screen in this domain gets a real backend. At that point, this matrix's structure (Excel formula ↔ app formula ↔ methodology note) is reusable as-is — just add the computed numeric columns.
