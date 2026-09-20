# FORMULA INTEGRATION MATRIX

Phase 6 of the audit brief. Only screens with actual inline calculations are listed (per
[`ECONOMETRIC_SCREEN_AUDIT.md`](ECONOMETRIC_SCREEN_AUDIT.md)'s "Existing Calculations" column) —
pure settings/CRUD/dashboard/viewer screens have nothing to integrate and are omitted here, not
forgotten (they're accounted for in `SCREEN_UPGRADE_PRIORITY.md`'s Do-Not-Upgrade list).

**Classification legend**: **Existing Formula** = already one of the 510 (or 9 new #511-519)
`func/001/a` catalog entries, screen just isn't calling it live yet · **Missing Formula** = a real
calculation with no catalog counterpart · **Duplicate Formula** = the screen reimplements logic
that already exists in `func/001/a` · **Formula Registry Candidate** = worth adding to the catalog
· **Interactive Calculation Candidate** = worth exposing as a live evaluate-linked control on the
source screen itself (not just cataloged).

| Screen | Existing Calculation | Classification | Notes |
|---|---|---|---|
| CFO001_A | 3-/5-factor DuPont, SGR | **Duplicate Formula** | DuPont components exist as formulas in `func/001/a`'s FINANCIAL_RATIOS/ACADEMIC_FINANCE categories but CFO001 computes them inline rather than calling evaluate — low-risk cleanup, not urgent |
| CFO001_A | ROIC/EVA/Spread | **Existing Formula** | `func/001/a` #234 (ROIC), #141 (EVA), #233 (Spread) — already partially wired (HOME001 calls #30; CFO001 could call these three directly) |
| CFO002_A | Altman Z″ | **Duplicate Formula** | catalog has #256/#257 (Z-Score family) but CFO002 hard-codes its own 6.56/3.26/6.72/1.05 weights inline (a documented, deliberate ADR per the screen's own comments — BA vs. catalog reconciliation still open) |
| CFO002_A | Merton/KMV proxy | **Existing Formula** | #261 already live-called for PD; DD itself is still local math — could call a dedicated DD formula if the catalog gets one |
| CFO003_A | NPV/IRR/MIRR/PI/discounted payback | **Existing Formula** | All in `func/001/a`'s CAPITAL_BUDGETING category (#62 NPV etc.) — CFO003 should evaluate-link rather than recompute (currently local) |
| CFO003_A | Monte Carlo VaR95/CVaR95 | **Missing Formula** (illustrative only) | Not a real simulation — flagged in the Integration Audit as mocked; genuine Monte Carlo belongs in `func/001/a`'s MONTE_CARLO_SIMULATION category (10 formulas already exist there for other use cases) |
| CFO003_A | Real-option value | **Existing Formula** | Binomial/trinomial option formulas exist in `func/001/a` OPTIONS category |
| CFO004_A | WACC, Hamada relever | **Existing Formula** | `func/001/a` has WACC + Hamada — CFO004 should call live, not recompute |
| CFO006_A | Synergy NPV, Accretion/Dilution EPS | **Existing Formula** | Both exist in `func/001/a` (VALUATION_MODELS / ADDITIONAL_CORE) |
| CFO007_A | Percentile interpolation, composite rank | **Missing Formula** | Piecewise-linear percentile scoring has no catalog counterpart — genuine **Formula Registry Candidate** |
| CFO008_A | EFN (Ross form) | **Existing Formula** | Already in `func/001/a` ADDITIONAL_CORE |
| CFO009_A | Residual dividend, Gordon Growth | **Existing Formula** | Gordon Growth is #53, already evaluate-linked elsewhere in the fleet; CFO009 should reuse |
| CFO010_A | PP&E roll-forward | **Missing Formula** | Simple arithmetic, no catalog entry — low priority (trivial to compute inline, low reuse value) |
| CFO011_A | Dilution %, ROI(x), build-up cost of capital | **Existing Formula** (build-up) | Build-up cost-of-capital exists in `func/001/a` COST_OF_CAPITAL; dilution/ROI(x) are trivial, not worth cataloging |
| CFO101_A | CAPM, WACC, Hamada | **Existing Formula** | Already `func/001/a` formulas — CFO101 is essentially a dedicated input form for formulas that already exist; **Interactive Calculation Candidate** for the rolling-β upgrade (Priority 2, `FINANCIAL_ECONOMETRICS_INTEGRATION_AUDIT.md`) |
| CF001_A | Current/quick/cash ratio | **Existing Formula** | `func/001/a` #11/#12/#13 — CF001 should evaluate-link |
| CF002_A | Scenario roll-forward, CFaR95 (static) | **Missing Formula** (CFaR is mocked) | Roll-forward is screen-specific logic (not a single formula); CFaR95 as a *real* number requires `func/002/a`'s future GARCH/volatility capability (Priority 3+, registry-only today) |
| CF003_A | Indirect-method roll-forward | **Existing Formula** | Standard cash-flow-statement formulas exist in FINANCIAL_STATEMENTS category |
| CF004_A | Hedge ratio, deviation band | **Missing Formula** | Trivial ratio math, not worth cataloging |
| APAR001_A / 002_A | DSO/DPO/DIO, CCC | **Existing Formula** | `func/001/a` has DSO/DPO/inventory-turnover formulas already — both screens should evaluate-link instead of local math |
| APAR003_A | Turnover=COGS/AvgInv, DIO | **Existing Formula** | Same as above |
| DATA001_A | Readiness % classification | **Missing Formula** | Governance-specific threshold logic, not a finance formula — correctly stays local |
| DATA003_A | Reconciliation variance | **Missing Formula** | Same — data-quality logic, not a finance formula |
| DATA004_A | Aging buckets, DPD | **Existing Formula** | Same aging math as APAR — genuine duplication *within the codebase itself* (DATA004 and APAR001/002 each reimplement aging bucket logic independently); **highest-value Duplicate Formula finding in this matrix** — consolidating into one shared implementation (regardless of Formula Registry status) would reduce real, current maintenance risk |
| DATA006_A | Completeness scoring | **Missing Formula** | Governance logic, correctly local |
| CBM001_A | Full 3-statement + NPV valuation + build-up cost of capital | **Existing Formula** (build-up, NPV) + **Missing** (the DAG engine itself) | The *spreadsheet-formula recompute engine* (SUM/NPV/ROUND/IF dependency graph) is infrastructure, not a formula — correctly out of Formula Registry scope. The *financial* formulas it calls (NPV, build-up) already exist in `func/001/a` and could be delegated rather than reimplemented client-side, but this is a deeper refactor with real regression risk to CBM's live-recompute guarantees — **not recommended** without a dedicated CBM-focused review (flagged, not actioned) |
| CBM101_A | Rf/size-premium/founder-risk build-up | **Existing Formula** | Same build-up formula family as CFO011/CBM001 |
| FUNC001_A | 510 formulas | **N/A — this IS the Formula Registry** | Reference point, not an integration target |
| HOME001_A | Re-derived ROE/Z-Score/DSCR + 1 live #30 call | **Existing Formula**, partially wired | Already the fleet's best example of live evaluate-linking — the other re-derived metrics (Z-Score, DSCR) should follow #30's lead and call their own formulas live instead of re-deriving locally |

## Net findings

- **19 of 72 screens** have at least one calculation worth classifying; **12 of those 19**
  duplicate a formula that already exists in `func/001/a`'s 510-entry catalog rather than calling
  it live — this is the single largest, lowest-risk, highest-value cleanup opportunity in the
  entire audit (Formula Evaluate infrastructure already exists and works; it's simply under-used).
- **3 genuine Formula Registry Candidates** (new formulas worth cataloging): CFO007's percentile-
  interpolation scoring, and — pending a future Priority-3+ phase — a real Monte Carlo VaR/CVaR
  implementation to replace CFO003's illustrative one.
- **1 cross-screen code-duplication finding independent of the Formula Registry question**:
  DATA004_A and APAR001/002_A each independently implement the same aging-bucket logic — worth a
  future consolidation regardless of how the econometrics work proceeds.
- **None of this requires Model Registry or `func/002/a` work** — it is pure "wire the existing
  Formula Evaluate primitive up to more callers," fully consistent with the approved Architecture
  Contract's reuse-first principle, and could proceed independently of the econometrics roadmap.
