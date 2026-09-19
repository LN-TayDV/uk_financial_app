# SCREEN-BY-SCREEN UPGRADE MATRIX & PRIORITY

Phases 13-16 of the audit brief — the most important table in the audit. Derived from
[`ECONOMETRIC_SCREEN_AUDIT.md`](ECONOMETRIC_SCREEN_AUDIT.md),
[`TIME_SERIES_CAPABILITY_MATRIX.md`](TIME_SERIES_CAPABILITY_MATRIX.md), and
[`MODEL_SCREEN_MAPPING.md`](MODEL_SCREEN_MAPPING.md).

**Recommended Action legend**: `NO CHANGE` · `MINOR UPGRADE` · `FORMULA INTEGRATION` ·
`TIME-SERIES UPGRADE` · `DIAGNOSTIC UPGRADE` · `ECONOMETRIC TAB` · `MODEL LINK` ·
`MODEL EXECUTION LINK` · `SUBMODULE` · `NEW SCREEN`.

## Phase 13 — Full matrix (72 screens)

| Screen | Current Capability | Missing Capability | TS Potential | Econ. Potential | Formula Opportunity | Model Opportunity | Recommended Action |
|---|---|---|---|---|---|---|---|
| CFO001_A | DuPont decomposition, 8Q | Trend significance, live formula calls | Medium | Low (n=8 too thin) | High (5 duplicate formulas) | Low | **FORMULA INTEGRATION** |
| CFO002_A | Z-Score + covenant, 12Q | Trend test, live formula calls | Medium | Low (n=12 thin) | High (Z-Score, Merton) | Low | **FORMULA INTEGRATION** |
| CFO003_A | DCF/Monte Carlo/real options | Real Monte Carlo (currently illustrative) | Low | Medium (future GARCH consumer) | High (NPV/IRR/options all duplicated) | Low today | **FORMULA INTEGRATION** now, **MODEL EXECUTION LINK** later (Priority 3+) |
| CFO004_A | What-if simulation | Live WACC/Hamada calls | None | None | High | None | **FORMULA INTEGRATION** |
| CFO005_A | Debt/limit tracking | — | None | None | Low | None | NO CHANGE |
| CFO006_A | M&A DCF | Live formula calls | None | None | Medium | None | **FORMULA INTEGRATION** |
| CFO007_A | Peer benchmarking, 8Q | Percentile-formula cataloging | Medium | Low | Medium (new candidate) | Low | MINOR UPGRADE |
| CFO008_A | EFN forecast | — | Low | Low | Medium | None | NO CHANGE |
| CFO009_A | Payout policy | Live Gordon call | None | None | Medium | None | **FORMULA INTEGRATION** |
| CFO010_A | CAPEX roll-forward, 8Q | Δ/growth columns | Medium | Low | Low | Low | MINOR UPGRADE |
| CFO011_A | Fundraising history | — | Low | None | Low | None | NO CHANGE |
| CFO101_A | CAPM/WACC config | **Rolling-estimated β** | N/A (consumer) | **High** | High (already formulas) | **High** | **MODEL LINK** — Priority 2, top candidate |
| CFO102_A | Covenant CRUD | — | None | None | None | None | NO CHANGE |
| CFO103_A | Lender roadmap CRUD | — | None | None | None | None | NO CHANGE |
| CFO104_A | Concentration threshold CRUD | — | None | None | None | None | NO CHANGE |
| CF001_A | Cash dashboard | — | Low | Low | Medium | None | **FORMULA INTEGRATION** (ratios) |
| CF002_A | 13-week forecast | Real AR/ARMA on driver series | **High** | **High** | Low | **High** | **MODEL EXECUTION LINK** — Priority 2-3, second top candidate |
| CF003_A | B03 statement, 5Y | — | Low (n=5) | Low | Medium | None | **FORMULA INTEGRATION** |
| CF004_A | FX hedge compliance | Real volatility-based risk | None today | Medium (future) | Low | Low today | NO CHANGE now, **MODEL EXECUTION LINK** later |
| CF101_A | Bank connection CRUD | — | None | None | None | None | NO CHANGE |
| CF102_A | Scenario param CRUD | — | None | None | None | None | NO CHANGE |
| CF103_A | FX counterparty CRUD | — | None | None | None | None | NO CHANGE |
| APAR001_A | AR aging/DSO, 24M | Trend test, ADF | **High** | **High** | High (duplicate formulas) | **High** | **MODEL LINK** — Priority 2, third top candidate |
| APAR002_A | AP aging/DPO, 24M | Trend test, ADF | **High** | **High** | High | **High** | **MODEL LINK** — same tier as APAR001 |
| APAR003_A | Inventory turnover, 8Q | — | Medium | Low (n=8) | Medium | Low | MINOR UPGRADE |
| APAR101_A | Credit terms CRUD | — | None | None | None | None | NO CHANGE |
| DATA001_A | Readiness matrix | Per-series (not just per-pack) gap detection | Low | None | None | None | MINOR UPGRADE |
| DATA002_A | BCTC viewer/import | — | Low | None | None | None | NO CHANGE |
| DATA002_B | Import dialog | — | None | None | None | None | NO CHANGE |
| DATA003_A | Bank ledger | — | Low | None | None | None | NO CHANGE |
| DATA003_B | Import dialog | — | None | None | None | None | NO CHANGE |
| DATA004_A | Open AR/AP items | Consolidate aging logic with APAR | Low | None | High (duplicate w/ APAR) | None | **FORMULA INTEGRATION** (code-dedup, not Formula Registry) |
| DATA004_B | Import dialog | — | None | None | None | None | NO CHANGE |
| DATA005_A | Forecast drivers, 13wk | — | Medium | Medium (feeds CF002) | None | Medium (via CF002) | NO CHANGE (upgrade happens via CF002) |
| DATA006_A | Bulk loader, panel cap | **Raise `MaxHistory`** | **Structural — governs everyone** | **Structural** | None | None | **TIME-SERIES UPGRADE** — Foundation-phase, highest system-wide leverage |
| DATA006_B | Import dialog | — | None | None | None | None | NO CHANGE |
| DATA101_A | Intake config CRUD | — | None | None | None | None | NO CHANGE |
| DATA102_A | Field mapping registry | — | None | None | None | None | NO CHANGE |
| DATA103_A | Staleness threshold CRUD | Feed into eligibility gate's data_quality dimension | None | Low (infra) | None | None | MINOR UPGRADE (backend wiring, not UI) |
| CBM000_A | Hub | — | None | None | None | None | NO CHANGE |
| CBM001_A | Live 3-statement model | — | Low (forward, not historical) | None | Medium (NPV/build-up dup.) | None | NO CHANGE (flagged in Formula Matrix, not actioned — regression risk to live-recompute guarantees) |
| CBM002_A-006_A | Read-only cached viewers | Live recompute (bigger, separate project) | Low | None | None | None | NO CHANGE |
| CBM101_A | Assumption registry | — | None | None | Low | None | NO CHANGE |
| SYS101_A,103_A,104_A,106_A | Settings CRUD | — | None | None | None | None | NO CHANGE |
| SYS102_A | Tax roadmap | — | Low | None | None | None | NO CHANGE |
| SYS105_A | Period selector | — | None | None | None | None | NO CHANGE |
| FORM101_A | Variable registry | — | None | None | None | None | NO CHANGE |
| FUNC001_A | 510-formula library | New STATISTICAL_DIAGNOSTICS category surfaced in UI | Low | Low | **This IS the formula layer** | Low | MINOR UPGRADE — close Phase A Deviation 1 (append #511-519 to the frontend catalog) |
| FUNC002_A | Model workbench (Phase A) | Cross-screen `time_series` sourcing, Phase D-G models | **This IS the TS engine** | **This IS the model layer** | N/A | **This IS the model layer** | (Not scored — see roadmap, not this matrix) |
| HOME001_A | Executive dashboard | Full live-formula-call coverage (currently 1 of 3) | None | None | Medium | None | **FORMULA INTEGRATION** |
| GOV001_A | Period certification | — | None | None | None | None | NO CHANGE |
| demo/001/a-o (15 screens) | UI-pattern reference catalog | — | None | None | None | None | NO CHANGE (see Section 7 of the Upgrade Plan) |

## Phase 14 — Priority scoring (0-5 each dimension; only screens scoring ≥3 on at least 3 dimensions shown — the rest cluster at 0-1 across the board and aren't worth individually re-tabulating)

| Screen | Business Relevance | Data Readiness | TS Potential | Econ. Potential | Formula Integration Potential | User Value | Implementation Complexity (5=simple) | **Priority Score** (sum) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **APAR001_A** | 4 | 4 | 5 | 5 | 4 | 4 | 4 | **30** |
| **APAR002_A** | 4 | 4 | 5 | 5 | 4 | 4 | 4 | **30** |
| **CFO101_A** | 5 | 3 | 3 | 4 | 5 | 5 | 4 | **29** |
| **CF002_A** | 5 | 3 | 5 | 5 | 2 | 5 | 3 | **28** |
| **DATA006_A** (MaxHistory) | 3 | 5 | 5 | 4 | 1 | 3 | 4 | **25** (structural multiplier — its true value is the +N it grants every screen above, not its own score) |
| CFO001_A | 4 | 2 | 2 | 1 | 4 | 3 | 4 | 20 |
| CFO002_A | 4 | 2 | 2 | 1 | 4 | 3 | 4 | 20 |
| APAR003_A | 3 | 2 | 2 | 1 | 3 | 3 | 4 | 18 |
| CFO003_A | 4 | 2 | 1 | 2 | 4 | 3 | 2 | 18 |
| CFO007_A | 3 | 2 | 2 | 1 | 3 | 3 | 3 | 17 |
| FUNC001_A (Deviation 1 close-out) | 3 | 5 | 1 | 1 | 3 | 2 | 5 | 20 |
| HOME001_A | 4 | 2 | 0 | 0 | 3 | 3 | 3 | 15 |

Scoring method matches the brief's explicit priority rule: **Data + Business Value + Analytical
Potential + Architectural Fit simultaneously strong** — not "most technically interesting."
`APAR001_A`/`APAR002_A` win on every dimension at once (best data, real business relevance, proven
architectural fit via the already-shipped `func/002/a` LINK pattern) rather than winning on
technical novelty alone, which is exactly what the brief warns against over-weighting.

## Phase 15 — Top 10 screens to upgrade

1. **APAR001_A (AR Aging/DSO)** — *Why it matters*: longest, cleanest series in the fleet, directly
   feeds a real business decision (collections trend). *Weakness*: trend is eyeballed (CAGR only),
   no significance test. *Capability*: AR(1)/ADF link to `func/002/a`. *Data*: already sufficient
   (N=24). *Opportunity*: genuine, statistically defensible trend-significance answer. *UI*: one
   "Phân tích xu hướng →" link button. *Backend*: none — reuses Phase A's shipped engines. *Priority*: 1.
2. **APAR002_A (AP Aging/DPO)** — identical case to #1, same priority tier.
3. **CFO101_A (CAPM/WACC)** — *Why*: β is the single most-reused parameter in the corporate-finance
   catalog (feeds CAPM, WACC, every downstream valuation). *Weakness*: manually typed, never
   estimated. *Capability*: rolling-OLS β via `func/002/a`. *Data*: needs a return series (not yet
   sourced — the one real gap in this otherwise-ready candidate). *UI*: optional toggle on the
   existing β field. *Backend*: `time_series` source resolver (not yet built). *Priority*: 1,
   contingent on resolving the return-series sourcing question first.
4. **CF002_A (13-Week Cash Forecast)** — *Why*: already the fleet's only real forward-looking,
   higher-frequency screen — the natural home for a genuine forecast upgrade. *Weakness*:
   deterministic scenario multipliers, not an estimated model. *Capability*: AR/ARMA on the
   underlying weekly driver series. *Data*: N=13 is thin but usable for AR(1) today. *Opportunity*:
   materially better cash-shortfall early-warning. *UI*: an "estimated" toggle alongside the 3
   existing scenarios. *Backend*: needs the driver series exposed distinctly from the scenario
   layer. *Priority*: 2.
5. **DATA006_A (`MaxHistory` cap)** — *Why*: not a screen upgrade in the usual sense — a data-layer
   change that upgrades APAR001/002, CFO001/002/007/010, and CF002/003 simultaneously.
   *Weakness*: today's cap is the single biggest structural ceiling in the whole audit.
   *Capability*: none new — makes every other model's eligibility gate pass more often, honestly.
   *Data*: this IS the data change. *UI*: none. *Backend*: raise the cap + confirm downstream
   screens tolerate longer panels. *Priority*: 1 (Foundation-phase).
6. **FUNC001_A (close Phase A Deviation 1)** — *Why*: 9 already-built, already-tested formulas
   (#511-519) aren't discoverable in the UI yet. *Weakness*: pure omission, not a design gap.
   *Capability*: none new — just visibility. *Data*: N/A. *UI*: one category label + catalog
   append. *Backend*: none (already done). *Priority*: 1 (trivial, high ratio of value to effort).
7. **CFO001_A (DuPont)** — formula-integration cleanup (5 duplicate formulas), moderate value.
8. **CFO002_A (Z-Score)** — same tier as #7.
9. **CFO003_A (Capital Budgeting)** — formula-integration cleanup now; real Monte Carlo /
   GARCH-consumer upgrade later (Priority 3+, blocked on market data).
10. **CFO007_A (Peer Benchmark)** — percentile-formula cataloging + trend formalization.

## Phase 16 — DO NOT UPGRADE list

| Screen(s) | Why adding econometrics here would be wrong |
|---|---|
| All pure settings/CRUD screens (CFO102-104, CF101-103, APAR101, DATA101-103, SYS101/103/104/106, FORM101, CBM101) | No analytical question exists to answer — these configure *other* screens' behavior. Adding statistics here would be architecture-boundary confusion (mixing config with analysis), the exact anti-pattern Phase 9 warns against. |
| DATA002_B/003_B/004_B/006_B (import dialogs) | Pure upload UI. Zero conceptual connection to analysis. |
| GOV001_A (period certification) | A governance gate, not an analysis screen — its only "temporal" property (per-period lock) is structural, not statistical. Adding diagnostics here would blur "is this data certified" with "is this data statistically valid," two genuinely different questions that should stay visually and architecturally separate. |
| HOME001_A (dashboard) | By design a *display* surface for numbers computed elsewhere (Section 8 of the Integration Audit already established this). Adding model execution here would recreate the "everything screen" anti-pattern the whole architecture has been built to avoid. |
| CBM002_A-006_A (read-only cached viewers) | Static by design, one layer removed from the live CBM001_A engine. Upgrading these before CBM001_A itself would build on a foundation (static cache) that's itself scheduled to change — premature investment. |
| CFO004_A, CFO006_A, CFO008_A, CFO009_A, CFO011_A (one-shot appraisal/policy tools) | Each answers a single point-in-time business question (this deal, this payout, this raise) that has no meaningful "over time" dimension — forcing a time-series lens onto them would be exactly the brief's warned-against "time series because it sounds useful," not a real analytical need. |
| SYS105_A (period selector) | Purely structural (governs which period every *other* screen displays) — has no data of its own to analyze. |
| `demo/*` (15 screens) | Explicitly a UI-pattern reference catalog, not a functional domain — confirmed in the original Integration Audit, restated in the Architecture Review. Touching these for econometrics would be a category error. |
| CF004_A (FX hedge) **today** | Correctly on this list *for now* — no market/FX-rate time-series data source exists anywhere in the fleet, so any "upgrade" here today would either fabricate data or produce a UI that looks functional but isn't. Revisit only after a market-data integration project (out of this audit's scope). |

**Total: 33 screens on the do-not-touch list** — matching exactly the 33 `TS-0` screens identified
in the Time-Series Capability Matrix, which is not a coincidence: a screen with no temporal or
analytical surface area is definitionally a screen with no econometric upgrade opportunity.
