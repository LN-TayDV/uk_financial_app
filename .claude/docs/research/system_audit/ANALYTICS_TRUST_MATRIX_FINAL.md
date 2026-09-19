# Analytics Trust Matrix (FINAL)

**Status: RESEARCH — READ-ONLY, NO CODE CHANGED.** Mandatory 6-way classification per the review
directive's §8: **REAL DATA + REAL CALCULATION** / **REAL DATA + STUB CALCULATION** /
**MOCK DATA + REAL CALCULATION** / **MOCK DATA + STUB CALCULATION** / **MISSING DATA** /
**MISSING CALCULATION**. A screen is never called "real" merely because its formula is
mathematically correct — both axes are scored independently.

| Capability | Data source | Calculation | Classification |
|---|---|---|---|
| AR Aging | `buildArRows()` — hardcoded (`apar001.a.vm.ts:149-163`) | Real formula `#17`/`#19` called for DSO, but the aging-bucket logic itself is inline, duplicated 4 ways, not cataloged | **MOCK DATA + REAL CALCULATION** (for the DSO leg) blended with **MOCK DATA + STUB CALCULATION** (for the bucket logic, since `InsightService.aparAging()` — the nearest "canonical" version — is itself a stub) |
| AP Aging | `apar002.a.vm.ts`'s own hardcoded array | Same shape as AR | **MOCK DATA + REAL CALCULATION** / **STUB** blend, same reasoning |
| Cash Forecast | `CF002A`'s hardcoded `BASE_THU`/`BASE_CHI` | `runForecast()`'s own local recompute — not the Formula Registry, not a cataloged algorithm | **MOCK DATA + STUB CALCULATION** |
| Liquidity | `PeriodFact` fields — real shape, but never populated (real import endpoint has zero callers) | `_toLiquidity()` — real ratio math (`current = TS_NHANH/NO_NHANH` etc.) | **MISSING DATA + REAL CALCULATION** (the one case where the calculation is genuinely real and only the data is absent, not fake) |
| Covenant | `_newCovenant()` stub-seed (backend) AND `CFO002A`'s own separate hardcode (frontend) — two independent fakes | Ratio math itself (ICR/DSCR formulas) is standard/simple, implemented inline, not cataloged, not independently verified as "real" vs. "approximately right" | **MOCK DATA + STUB CALCULATION** |
| Z-Score | `CFO002A`'s `buildZRows()` — hardcoded 12Q series, comment: "mock cho proxy Merton/KMV" | Inline 6.56/3.26/6.72/1.05 weights — **not** the real catalog `#256`/`#257` | **MOCK DATA + STUB CALCULATION** (the display metric); the *related* Merton PD (`#261`) on the same screen is separately **REAL DATA-adjacent + REAL CALCULATION** since it does call the real formula — the screen is genuinely split, not uniformly one classification |
| WACC | 5 independent screen-local mocks (capital structure inputs) | Formula `#88` — real, correctly shared | **MOCK DATA + REAL CALCULATION** — the cleanest example of "formula correct, input fake" in the app |
| CAPM | Manually-typed β on `CFO101A`, no real market-data feed | Formula `#89`/`#90` (Hamada relevering) — real | **MOCK DATA + REAL CALCULATION** (β itself is user-typed, which is a legitimate configuration-style input, not necessarily "fake" in the pejorative sense — but no real market-data source backs it, so classified MOCK per the strict data-source test) |
| Financial Ratios (DuPont components, etc.) | Hardcoded per-screen driver arrays (`CFO001A`'s `DUPONT_DRIVERS`) | Formula `#30` and related — real | **MOCK DATA + REAL CALCULATION** |
| Econometrics (OLS/NLS/ADF) | User-typed series, real | Real `curve_fit`/OLS engines | **REAL DATA + REAL CALCULATION** — the one fully-clean case in this matrix besides SBIZ |
| Econometrics (remaining 20 models) | N/A | N/A — explicitly `REGISTRY_ONLY`, rejected rather than faked | **MISSING CALCULATION**, honestly disclosed — not misclassified as MOCK, since nothing pretends to compute it |
| Forecasting (general) | No dedicated forecasting entity beyond `CF002A`'s local recompute (covered above) | — | Covered under Cash Forecast |
| Scenario Analysis (capital-structure/APV) | Caller-supplied (real, whoever calls it) | Real engines exist (`debtCapitalScenarios` etc.) reachable via generic `/evaluate`; the 6 **dedicated** REST routes return a hardcoded constant regardless of input | **REAL DATA + REAL CALCULATION** via the generic endpoint; **REAL DATA + STUB CALCULATION** via the 6 dedicated routes — the same capability is simultaneously both, depending on which route a future caller uses (T-003 in `FINAL_IMPLEMENTATION_ORDER.md` closes this split) |
| SBIZ Break-even | `SbizProduct` (real, wrong tier) | `#137/#138/#396` — real | **REAL DATA + REAL CALCULATION** (with the caveat that "REAL DATA" here means `localStorage`-real, not backend-real — noted, not hidden) |

## Summary count

- **REAL DATA + REAL CALCULATION**: 2 (Econometrics OLS/NLS/ADF; SBIZ Break-even)
- **REAL DATA + STUB CALCULATION**: 0
- **MOCK DATA + REAL CALCULATION**: 5 (AR/AP aging's DSO leg, WACC, CAPM, Financial Ratios, and the generic-endpoint half of Scenario Analysis)
- **MOCK DATA + STUB CALCULATION**: 4 (Cash Forecast, Covenant, Z-Score, AR/AP aging's bucket leg)
- **MISSING DATA**: 1 (Liquidity — the one case with a real calculation waiting on real data)
- **MISSING CALCULATION**: 1 (Econometrics' 20 non-enabled models — honestly disclosed, not faked)

## The one actionable insight this matrix adds beyond the prior documents

**Liquidity is uniquely positioned**: it is the only capability in this matrix with a **real
calculation and only a data gap** — no stub calculation to fix, no BA decision needed (unlike
Z-Score), no duplicated-logic cleanup needed. If `POST /bctc/import` gets even one real caller
(T-004 in `FINAL_IMPLEMENTATION_ORDER.md`), Liquidity becomes the fastest capability in this entire
matrix to flip to fully REAL DATA + REAL CALCULATION — faster than the AR Aging / Cash Forecast
Transaction-Capture slice, because it only needs *statement-level* data (already has a real shape,
`PeriodFact.statements`), not new transaction-level entities.
