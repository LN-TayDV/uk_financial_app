# 14 — Implementation Priority (P0–P5)

Documentation-only recommendations derived from `12_GAP_ANALYSIS.md`. No code was changed to
produce this list; it is a prioritized punch list for whoever picks up implementation work later,
subject to the user's explicit sign-off (per the task's ground rules, this audit does not proceed
to implementation).

## P0 — cheap, high-confidence, de-risks duplication

| Item | Why P0 | Effort | Gap ref |
|---|---|---|---|
| Route `cbm/005/a`'s 6 ratio cells through the existing `ctx/func/formula/evaluate` API (#11,12,14,16,18,22,25) instead of showing a frozen Excel copy | The two numbers already agree today (same textbook ratios), so this is a pure de-risking move with no behavior change — but every month they're maintained separately is a month they can silently drift | Small — swap a data source, formulas already exist and are tested | #17 |
| Add human-readable labels to the 162 frozen `assumptions.bundle.json` entries (currently `label: None` for everything except the 18 live drivers) sourced from each cell's own row-B text | Blocks any future work that wants to expose more of these 162 cells — the row labels already exist in the workbook (documented row-by-row in `03_FORMULA_REGISTRY.md`/structural extraction), this is a mechanical fill-in | Small | #19 |

## P1 — high value, moderate effort, clear existing owner

| Item | Why P1 | Effort | Gap ref |
|---|---|---|---|
| Complete Wave 13 in `cbm-pilot-engine.ts`: wire the remaining 3 STAFF departments (Biz Ops, Sales & Mkt, Tech Ops — currently only Executive is live) and extend the live DAG from year 1 to the full 5-year Cash Flow/Balance Sheet | Explicitly the team's own next planned step (`wavePlan` marks it `(planned)`, not `(done)`); the dependency chain and formulas needed are already fully documented in `03_FORMULA_REGISTRY.md`/`09_DEPENDENCY_GRAPH.md` | Medium — mechanical extension of an existing, working pattern (Executive dept + year 1 already prove the approach) | #10 |
| Add the build-up discount-rate method (Rf + size premium + Σ risk factors) as a new formula in the Formula Registry, and connect `cbm/101/a`'s already-extracted 18-cell build-up table to `cfo/011/a`'s existing "build-up cost-of-capital" UI | Closes the clearest LINK gap found (#16): one screen already has the UI language, the other already has the real data, neither talks to the other | Medium — one new registry formula + a data-wiring change in an existing screen | #4, #16 |

## P2 — moderate value, needs product decision

| Item | Why P2 | Effort | Gap ref |
|---|---|---|---|
| Add venture cap-table dilution / share-issuance formulas (`Shares = Existing/(1-Target%) - Existing`, exit-return-multiple) to the Formula Registry and surface them in `cfo/011/a`'s dilution chart | Real capability gap (#5), but lower urgency than P1 items since CFO011_A is already "presentational" and functioning without it; needs a product decision on whether venture-style dilution math belongs in a corporate-finance app aimed at SME/macro BCTC analysis | Medium | #5, #6 |
| Decide whether `cbm/005/a`'s frozen `FIN-VALUE_CWS`/`FIN-VALUE_DB` display should be replaced by, or kept alongside, `cfo/003/a`'s richer DCF/Monte Carlo/real-options workbench | Avoids the app carrying two divergent-quality valuation surfaces long-term | Small (decision) + Medium (follow-through) | #12 |

## P3 — polish, verification, lower urgency

| Item | Why P3 | Effort | Gap ref |
|---|---|---|---|
| Independently verify pixel-level fidelity of the 21 rendered `charts.wave10.json` charts against the chart definitions in `07_CHART_REGISTRY.md` (this audit only verified the JSON extraction exists, not the rendered output) | Currently unverified, not a confirmed defect — worth a pass before trusting the charts in a customer-facing context | Small (visual QA pass) | #13 |
| Add per-cell provenance ("this figure came from `STAFF_CWS!G212`") to at least the live `cbm/001/a` screen | Nice-to-have for an audit-conscious finance app; not blocking | Medium | #18 |
| Fix cosmetic source-data typos if the raw Excel chart titles are ever surfaced verbatim (`"DEV_CHART-Operating Expensee"`) | Cosmetic only | Trivial | #14 |

## P4 — larger architectural investment, needs explicit buy-in

| Item | Why P4 | Effort | Gap ref |
|---|---|---|---|
| Build a real `func.dom.cbm` backend domain package so CBM becomes a true live-recomputed model (server-side) rather than a frontend-only DAG interpreter over static JSON bundles | Structural gap (#2) — meaningfully changes CBM's architecture from "frozen Excel viewer with a client-side toy DAG" to "real backend model," but is a significant investment or that only pays off if CBM is meant to support live, editable, multi-scenario modeling long-term | Large | #2 |
| Support loading a *different* company's Excel workbook through the same extraction pipeline (multi-source, not single-snapshot) | Structural gap (#3) — turns CBM from a single hardcoded example into a general Excel-import feature; large scope, needs product validation that this is even wanted | Large | #3 |

## P5 — explicitly deprioritized / likely out of scope

| Item | Why P5 | Gap ref |
|---|---|---|---|
| A milestone/Gantt-style screen for `FIN-M-SCHEDULE_DB`'s product/engineering task dates | Not a financial-modeling capability — it's a project-management artifact riding along in the same workbook; building a screen for it would be scope creep into PM-tooling territory this app doesn't otherwise cover. Recommendation: leave the dates displayed as-is inside `cbm/005/a` (already the case) and do nothing further | (informational only, no numbered gap) |
| EBITDA/EBIT sub-totaling or Cash-Conversion-Cycle roll-up *inside the CBM/Excel pipeline* | The *source workbook* lacks these, and the *app* already computes them natively and more richly from real BCTC data (APAR001-003 for CCC, no EBITDA line needed since the app's Formula Registry already covers operating-income-adjacent formulas) — reconciling the Excel model's simpler P&L to add these would be effort spent making a static example marginally less simple, for no real user benefit | #8, #9 |
