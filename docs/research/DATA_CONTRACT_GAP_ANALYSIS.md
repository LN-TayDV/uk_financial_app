# DATA CONTRACT GAP ANALYSIS

**Status: AUDIT ONLY — NO CODE.** Phase 9. Compares each screen's **Business Data Contract** (from
[`SEMANTIC_SCREEN_DATA_CONTRACT_AUDIT.md`](SEMANTIC_SCREEN_DATA_CONTRACT_AUDIT.md) — what real data
*should* look like) against the **Existing Backend Data Contract** (from
[`BACKEND_CAPABILITY_INVENTORY.md`](BACKEND_CAPABILITY_INVENTORY.md) /
[`INSIGHT_SERVICE_DEEP_AUDIT.md`](INSIGHT_SERVICE_DEEP_AUDIT.md) — what the nearest real backend
capability actually provides today). Per the user's instruction: **integration is never forced when
the contract mismatches** — a `MISMATCH` or `MISSING` verdict blocks a wiring recommendation, it
doesn't just note a caveat.

| Screen | Business Contract Needs | Nearest Backend Contract Provides | Verdict | Why |
|---|---|---|---|---|
| `cfo/001/a` (DuPont) | Period-indexed panel of DT/LNST/TS/VCSH → ROE decomposition | `InsightService.dupontRange()` — period-indexed, exact same fields, same computation (`DupontCalculator`) | **MATCH** | Structurally identical — the backend was clearly designed for this exact screen's data shape, just never wired |
| `cfo/002/a` (Z-Score) | Period-indexed panel of WC/RE/EBIT/VCSH/NO/TS → Z-Score | `InsightService.zscoreRange()` — period-indexed, same fields, though weight formula is hardcoded BA-specific (6.56/3.26/6.72/1.05) rather than routed through the Formula Registry's #256/#257 | **PARTIAL_MATCH** | The shape matches; the *formula source* doesn't (backend uses its own hardcoded weights, not the catalog formulas) — a real but small reconciliation gap, already flagged as pre-existing in `InsightService`'s own code comments, not new to this audit |
| `apar/001/a` (DSO) | Monthly time series of DSO, ≥24 observations | `InsightService.aparAging()` — **single current-period scalar only** | **MISMATCH** | The backend method exists, in the right domain, but returns the wrong *shape* (point, not series) — wiring today would not give APAR001 a historical series, only a slightly-more-real current value. **A code change to `aparAging()` (or a new sibling method) is required before this becomes even a PARTIAL_MATCH.** |
| `apar/002/a` (DPO) | Same as APAR001, for DPO | Same `aparAging()` — returns `dpo` as a scalar too | **MISMATCH** | Same reasoning as APAR001 |
| `apar/003/a` (Inventory) | Quarterly turnover/DIO series | No backend method found for inventory turnover specifically | **MISSING** | No nearest-candidate contract exists at all |
| `cf/002/a` (13-week forecast) | A **historical** weekly cash-actuals series (for any future model-based upgrade) | `InsightService.cfForecast()` provides a **forward-generated scenario**, structurally the same kind of object CF002 already has locally — not a historical series either | **MISMATCH** (for the historical-modeling use case) / **PARTIAL_MATCH** (for the narrower "de-duplicate the forward-scenario logic" use case) | Two different questions get two different verdicts — wiring for de-duplication is fine; wiring in service of the econometric roadmap is not, because neither side of the contract is historical |
| `cfo/101/a` (β) | Weekly/monthly return series (company + market) | No backend method found — no return-series concept exists anywhere in the backend | **MISSING** | Confirms the already-established Tier-C/market-data-blocked conclusion from the contract-audit side too |
| `cfo/102/a`, `cfo/103/a` (covenant/credit-limit settings) | Current covenant thresholds/credit-limit roadmap | `InsightService.covenant()` — single current-state snapshot, same shape the screen needs | **MATCH** | Genuine, low-risk wiring opportunity |
| `data/003/a`, `data/004/a` | Cash ledger / open AR-AP items | `InsightService.liquidity()` (single-period snapshot) / `aparAging()`'s bucket+open-item lists (real, present, though the DSO/DPO scalar issue doesn't apply here — the *bucket and open-item* fields ARE structurally what these screens need) | **PARTIAL_MATCH** | The snapshot-shaped parts of `aparAging()` (buckets, open items) genuinely match `data/004/a`'s need; only the scalar-vs-series issue (irrelevant here) was the problem for APAR001/002 |
| `gov/001/a` | Current certification status per period | `InsightService.certify()`/`reopen()` — exact match, real, working, mutates the real store | **MATCH** | The single clearest, lowest-risk wiring opportunity in the entire audit — a real, tested, exactly-shaped backend mechanism with zero contract gap |
| `cbm/000-006,101` | Cached financial model bundle data | `func.ws.cbm`'s `/runtime/*` endpoints serve the **identical** JSON files the frontend already reads statically | **MATCH** (trivially — it's the same file either way) | Wiring here isn't about closing a data gap (there is none) — it's about removing the self-duplicate path so there's one source of truth instead of two copies of the same static file |
| `func/002/a` (any model's `time_series` input) | A versioned, period-indexed reference into another screen's real store | No backend concept of a `time_series` data-source reference exists yet anywhere (this was named as a future Phase E item in the already-approved roadmap) | **MISSING**, system-wide | Confirms the roadmap's own prerequisite — this contract needs to be *designed*, not just wired, before any cross-screen sourcing can happen |

## Verdict summary

| Verdict | Count | Implication |
|---|---:|---|
| **MATCH** | 4 (`cfo/001`, `cfo/102,103`, `gov/001`, `cbm/*`) | Safe to wire now, no contract redesign needed |
| **PARTIAL_MATCH** | 3 (`cfo/002`, `cf/002` for dedup only, `data/003,004`) | Safe to wire for the narrower matching part; do not over-claim the rest |
| **MISMATCH** | 3 (`apar/001,002` for the series use case, `cf/002` for the modeling use case) | **Do not wire as-is** — a scoped backend change is required first, exactly as the user's example anticipated |
| **MISSING** | 3 (`apar/003`, `cfo/101`, `func/002/a`'s `time_series` concept system-wide) | No nearest candidate exists — out of near-term scope, correctly deferred |

**This directly overturns any temptation to treat "wire APAR001/002 to InsightService" as a simple
integration task** — the Data Contract Gap Analysis confirms it is a **MISMATCH**, requiring a real,
scoped backend change (extending `aparAging()` into a period-indexed method) *before* any frontend
wiring is meaningful, exactly matching the more cautious framing already reached in
`REAL_DATA_READINESS_REASSESSMENT.md` §4(b) — this document arrives at the same conclusion via an
independent method (contract comparison rather than provenance tracing), which is a useful
cross-check, not a new finding.
