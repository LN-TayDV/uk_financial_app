# MODEL → SCREEN MAPPING

Phase 7 of the audit brief. Model-centric (23 Model Registry entries × best existing-screen
candidate), not screen-centric — a 72×23 matrix would be mostly empty cells and would obscure the
real question, which is "does this model have a natural home, and where." Integration Type is one
of `KEEP` (model correctly lives only in `func/002/a`, no source-screen change) · `EXTEND` ·
`ADD TAB` · `ADD SUBMODULE` · `LINK TO func/002/a` · `NEW SCREEN` · `NOT CURRENTLY APPLICABLE`.

| Model | Required Data | Required Variables | Required Frequency | Existing Screen Candidate | Integration Type | Reasoning |
|---|---|---|---|---|---|---|
| FE-M-001 OLS Regression | 2+ series, same length | Any 2 existing numeric series | Any | None specific — general-purpose | KEEP | Belongs in `func/002/a` precisely because it's general-purpose across many screens' series, not owned by one |
| FE-M-002 NLS (3 fixed forms) | 2 series | Any 2 | Any | None specific | KEEP | Same reasoning as OLS |
| FE-M-003 Fama-French 3-Factor | Asset return + 3 factor returns | Stock return, MKT/SMB/HML | Daily/monthly | None — no factor-return source anywhere in the fleet | NOT CURRENTLY APPLICABLE | Blocked on a missing *data source*, not a missing screen; revisit only after a market-data integration project |
| FE-M-004/005/006 AR/MA/ARMA | 1 series | Any | Any, ≥10-50 obs | **APAR001_A / APAR002_A** (DSO/DPO, N=24) is the only genuinely eligible source today | LINK TO func/002/a | APAR001/002 should each grow a "Phân tích xu hướng" link/button that opens `func/002/a` pre-loaded with the DSO/DPO series (Phase 8's "natural home" question — the model executes in func/002/a, the *entry point* lives on APAR001/002) |
| FE-M-007/008/009 ADF/PP/KPSS | 1 series | Any | Any | Same as above — any TS-2 screen (CFO001/002/007/010, CF002/003, APAR001/002/003) | LINK TO func/002/a | Same pattern — link, don't duplicate the test UI on each screen |
| FE-M-010…016 ARCH/GARCH family | 1 return series | Daily/weekly return | Daily/weekly, N≥100 | **CF004_A** (FX hedge) and **CFO003_A** (Monte Carlo VaR) are the natural *consumers* once a market-data source exists | NOT CURRENTLY APPLICABLE (today) → LINK TO func/002/a (future) | Correctly gated on the same missing market-data source as Fama-French; CF004/CFO003 are named now so the eventual wiring has a target, not because it's actionable today |
| FE-M-017 VAR (2-var/1-lag only) | 2 series, same length | Any 2 TS-2 series | Any, N≥15-40 | Cross-screen candidates: (ROE from CFO001) × (leverage/DSO from APAR001) | LINK TO func/002/a | Same "link, don't duplicate" pattern; multi-series composition is naturally a `func/002/a`-only workflow since it spans two source screens at once — no single source screen owns it |
| FE-M-018 Granger Causality | Same as VAR | Same | Same | Same as VAR | LINK TO func/002/a | Derived from VAR, same target |
| FE-M-019 IRF/FEVD | Same as VAR | Same | Same | Same as VAR | LINK TO func/002/a | Same |
| FE-M-020 Cointegration (Engle-Granger) | 2 non-stationary series | Any 2 | Any, N≥30-50 | Same cross-screen candidates as VAR | NOT CURRENTLY APPLICABLE | Panel too short (≤24) even for the eligible source screens — registry-only until `DATA006_A`'s `MaxHistory` grows |
| FE-M-021 VECM | Same as cointegration | Same | Same, N≥40-60 | Same | NOT CURRENTLY APPLICABLE | Same reason, higher floor |
| FE-M-022 Cointegration (Johansen) | k≥2 non-stationary series | Any k | Any, N≥50-80 | Same | NOT CURRENTLY APPLICABLE | Highest data requirement in the whole registry |
| FE-M-023 Variance Ratio | 1 return series | Return series | Any, N≥50-100 | None — no systematic return series anywhere | NOT CURRENTLY APPLICABLE | Same missing-data-source issue as GARCH/Fama-French |

## Additional mapping: existing screens that could consume `func/002/a` OUTPUT without hosting a model themselves

This is the Phase 8/12 "natural home" question in the other direction — not "where does the model
run" but "which existing calculated *quantity* could be enriched by a model's output":

| Existing Screen | Existing Quantity | Could Be Enriched By | Integration Type | Priority |
|---|---|---|---|---|
| CFO101_A | Manually-typed CAPM β | FE-M-001 rolling-window OLS β, sourced from a return series once one exists | ADD TAB (optional toggle, not a replacement) | **Priority 2** in the already-approved roadmap — smallest, safest, highest-precedent upgrade |
| CF004_A | Static hedge-ratio deviation check | FE-M-010…016 fitted volatility forecast (once GARCH is enabled) | LINK TO func/002/a | Priority 3+ (blocked on market data) |
| CFO003_A | Illustrative Monte Carlo VaR/CVaR | FE-M-010…016 fitted volatility as the VaR input, replacing the illustrative static number | LINK TO func/002/a | Priority 3+ (blocked on market data) |
| CF002_A | Scenario-multiplier deterministic cash forecast | FE-M-004/005/006 AR/ARMA forecast of the underlying weekly cash-flow drivers | LINK TO func/002/a | **Priority 2-3** — data-eligible *today* (N=13 weekly is thin but usable for AR(1)), highest realistic near-term upgrade after CFO101 |
| APAR001_A/002_A | DSO/DPO trend display (CAGR only) | FE-M-004 AR(1) trend-significance test, FE-M-007 ADF stationarity read | ADD TAB or LINK TO func/002/a | **Priority 2** — data-eligible today, N=24 is the fleet's best |
| CFO001_A/002_A/007_A/010_A | Δ/CAGR trend display | FE-M-004 AR(1) (marginal, N=8-12 is thin) | LINK TO func/002/a | Priority 3 — technically possible, low statistical power, lower priority than APAR/CF002 |

## Summary

Of 23 models: **3 (OLS/NLS/ADF) are `KEEP`** (correctly `func/002/a`-only, already shipped in
Phase A) · **6 (AR/MA/ARMA/PP/KPSS + VAR family) are `LINK TO func/002/a`** (data-eligible today or
soon, need an entry-point link from a source screen, not a duplicate UI) · **14 are
`NOT CURRENTLY APPLICABLE`**, split between a market-data gap (GARCH family, Fama-French, Variance
Ratio — 8 models) and a panel-length gap (cointegration/VECM/Johansen — 3 models) plus VAR's larger
configurations. **Zero models warrant `NEW SCREEN`, `ADD SUBMODULE`, or a full `EXTEND` of an
existing screen** — every genuinely actionable integration is a link from an existing TS-2 screen
into `func/002/a`, exactly matching the Architecture Contract's "no duplicated model execution
across 10 screens" rule.
