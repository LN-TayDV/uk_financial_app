# REAL DATA READINESS REASSESSMENT

**Status: CORRECTION AUDIT — NO CODE.** Triggered by the user's critical correction: the prior
audit's data-readiness conclusions were drawn from **values displayed in the UI**, without
verifying whether those values trace back to a real, growing, persisted historical store or are
hand-authored illustrative arrays with no backend path at all. This document reports what was
**actually verified by reading the source code's own data-provenance path** for every screen this
audit previously made a readiness claim about — not inference from displayed numbers.

## Method

For each screen in question, the VM file (`*.vm.ts`) and, where relevant, the Python backend
(`func/app/insight/insight_app_service.py`, the only real domain-data backend service found in the
codebase) were read directly, tracing: does the displayed series originate from an `ajax()`/API
call to a real backend store, or is it a `const ... = [...]` literal array (or an algorithmically-
generated illustrative sequence) inside the frontend file itself, with no network call at all?

## Verified findings, per screen

| Screen | Verified provenance (read directly from source) | What this means |
|---|---|---|
| **`APAR001_A`** (DSO, "24 months") | `apar001.a.vm.ts` line 5: *"Phase 0 — chưa có BE... Toàn bộ dữ liệu mock hard-code."* Line 138-140: `DSO_VALUES: number[]` is a literal array, explicitly commented *"chuỗi tự thiết kế minh hoạ"* (a self-designed illustrative sequence) — **not** read from any API. The `#17` formula-evaluate call on mount (line 266-289) computes a real turnover ratio, but its *input* is this same mock seed array. | **No real historical observations exist for DSO anywhere in the system.** The "N=24" this audit repeatedly cited as the fleet's best dataset is a hand-authored demonstration array. The Formula Evaluate step riding on top of it is real computation on fake input. |
| **`APAR002_A`** (DPO) | Same pattern confirmed (same file family, same "Phase 0" convention, DPO mirrors DSO's construction). | Same conclusion as APAR001_A. |
| **`CFO001_A`** (DuPont, "8 quarters") | `cfo001.a.vm.ts` line 5: *"Phase 0 — chưa có BE."* Panel is locally constructed, not fetched. | No real historical DuPont panel exists in what the screen displays. |
| **`CFO002_A`** (Z-Score, "12 quarters") | `Z_CANONICAL` array hardcoded directly in `cfo002.a.vm.ts`, explicitly commented *"SỐ LIỆU CANONICAL (BA §10, KHÔNG bịa lại)"* — i.e. a business-analyst-authored fixed reference sequence, not a live read. X1/X2/X4 components are algebraically back-solved to make the displayed Z match this fixed sequence exactly. | No real historical Z-Score panel exists. The internal consistency (components algebraically matching Z) is a *design* property of the mock, not evidence of real data. |
| **`CF002_A`** (13-week cash forecast) | `cf002.a.vm.ts` line 5: *"Phase 0 — chưa có BE. Dự phóng 13 tuần theo kịch bản... cấu hình mock."* Line 148: *"OP-02: tính lại mock 13 tuần theo kịch bản đang chọn (client-side, không gọi API)."* | Confirms the prior reassessment's conclusion (forward scenario, not history) **for an even more foundational reason than originally stated**: there isn't just "no history to fit a model to" — there is no backend at all, mock or real, for this screen's data. |
| **`DATA006_A`** (`MaxHistory`) | `data006.a.vm.ts` line 5: *"Phase 0 — chưa có BE."* Line 87: `MaxHistory` is a **client-side constant** (`MAX_HISTORY[grain]`) used only to reject an upload preview. Line 123: *"OP-05: Upload — parse + preview (mock, không gọi API thật)"* — no real API call exists. | **`MaxHistory` is not a data-ingestion architecture — it is a validation rule inside a mock upload-preview dialog that calls no backend at all.** Raising this constant changes what the mock dialog *permits a user to preview*; it creates zero real historical observations anywhere. This directly overturns the prior audit's characterization of "raise `MaxHistory`" as a real Data-Foundation / Phase-0 action. |
| **`CFO101_A`** (CAPM β) | `cfo101.a.vm.ts` line 5: *"Phase 0 — chưa có BE/API `/settings/cfo/wacc` thật."* β is a manually-typed mock input. | Confirms the already-approved Tier-C/market-data-blocked conclusion, for the same underlying reason (no real data path) rather than only the previously-stated "no return series exists" reason — both are true, and now both are verified, not inferred. |
| **`HOME001_A`** (dashboard) | `home001.a.vm.ts` line 198: its own APAR-sourced tile is explicitly labeled *"Nguồn: APAR-01 (Phase 0 mock)"* in the UI's own source note. Line 274: does make a real `postFormulaEvaluate` call for `#30` (ROE) — **but the inputs to that real call are themselves derived from the same Phase-0 mock chain** (confirmed, not assumed). | The one place in the fleet already doing "real Formula Evaluate on top of mock input" — useful precedent for architecture, not evidence of real historical data anywhere. |

## The one genuinely real backend data path found — and its actual reach

**`func.app.insight.InsightService`** (Python, `uk.fn/fn.ctx/func/app/insight/insight_app_service.py`)
is real, working backend code: a period-indexed store (`PeriodFact` objects keyed by period-id),
JSON-snapshot-persisted, with genuine multi-period methods — `dupontRange()` and `zscoreRange()`
each return an array across every period currently in the store (seeded with ~8 quarters of
plausible-looking demo financials, `2024-Q4` → `2026-Q2`, via `seedDemo()`).

**Verified via a repo-wide grep**: exactly one frontend file references any `InsightService`
endpoint (`view/_shared/insight-api.ts`), and **zero screens import that file** — confirmed by a
second grep finding no matches for `insight-api` anywhere under `view/`. **`InsightService`'s real,
period-indexed panel data is currently consumed by nothing in the frontend.** `CFO001_A` and
`CFO002_A` each independently hardcode their own local mock instead of calling the real
`dupontRange()`/`zscoreRange()` endpoints that already exist and already return genuine multi-
period arrays (albeit seeded with demo, not production, financial values).

This is the single most actionable finding in this reassessment: **the fleet already has one real
piece of historical-data backend infrastructure, unused by every screen that could benefit from
it.** Wiring `CFO001_A`/`CFO002_A` to `dupontRange()`/`zscoreRange()` would not, by itself, produce
*production* history (the store is still seeded with demo values today) — but it would replace
"illustrative array with zero backend path" with "real backend path, currently holding demo data,
architecturally ready to hold production data the moment real BCTC is loaded into it." That is a
qualitatively different, and much better, starting position than any of the other screens checked.

Note also that `aparAging()` (the `InsightService` method nearest to APAR001/002's domain) returns
only a **single current-period DSO/DPO scalar**, not a period-indexed series — so even a full
rewiring of APAR001/002 to the real backend would not, today, produce a historical series; the
method itself would need to be extended first (a real, scoped backend task, not a wiring task).

## Answering the Final Decision Gate

### 1. Conclusions still valid (confirmed, not weakened by the mock-data correction)

- The **architecture** conclusions (2 execution primitives, 2 registries, `func/002/a`'s role,
  Quantification-as-composition, the eligibility gate's 7 dimensions, the reliability-label
  mechanism) — **all confirmed valid.** None of these depend on any screen's displayed data being
  real; they are properties of the Phase-A-shipped code, independently verified via backend pytest
  and live-browser testing with user-entered data, not UI-displayed mock data.
- The **Formula Evaluate infrastructure** (`func/001/a`'s 510+9 formulas, the evaluate API) —
  confirmed real and correct (verified via known-answer tests). What was *fed into* it on various
  screens is mock, but the evaluate mechanism itself is not.
- The **conceptual/economic-meaning objections** (CF002's forward-scenario-isn't-history argument,
  cointegration's conceptual-fit objection for corporate ratios) — these hold regardless of whether
  the underlying arrays are mock or real; they're arguments about the *nature* of the data
  (deterministic vs. stochastic, I(1)-plausible vs. mean-reverting-by-construction), not its volume.
- **Model Tiering's Tier C reasoning for the market-data-blocked models** (GARCH family,
  Fama-French, Variance Ratio) — confirmed and, if anything, strengthened: there is no partial mock
  data for these either, consistent with "this data source doesn't exist at all."

### 2. Conclusions downgraded to "Unverified" (were stated as fact, are now flagged pending real data)

- **APAR001/002's suitability for AR(1)/ADF** — the *domain reasoning* (DSO/DPO plausibly has
  autocorrelation, a stationarity test would be operationally meaningful) is sound and stays as
  **semantic potential**. The claim that this is achievable *now*, on *existing* data, is downgraded
  to Unverified — there is no existing data, real or eligible, to run it on.
- **CFO001/CFO002's panel depth (8-12Q) as a basis for saying "insufficient"** — technically still
  true of what's displayed, but the more accurate statement is **"no real panel exists to be
  insufficient or sufficient"** — a different, more foundational classification (see the Maturity
  Model below).

### 3. Conclusions invalidated by the mock-data assumption (were wrong, not just unproven)

- **"Raise `MaxHistory` to N=20-24 as the Phase-0 Data Foundation action."** Invalidated as stated.
  `MaxHistory` is a mock-upload-dialog validation constant with no backend behind it — changing it
  produces zero real historical observations. The *target N* reasoning (why 20-24 is a statistically
  sensible near-term goal, why 40+ is impractical) remains valid **once a real ingestion path
  exists**, but "raise MaxHistory" is not itself that path and must not be presented as one.
- **"APAR001/002 is the fleet's best real dataset, N=24, ready for AR(1) now."** Invalidated as
  stated — there is no real dataset here at all, only a well-constructed illustrative one. The
  screen remains the best *semantic* candidate (§7 below), but "ready now" was false.
- **The implicit framing that CFO001/CFO002/CF003/APAR003's displayed quarter-counts represented
  real accumulated history** — invalidated; these are illustrative counts chosen for UI
  demonstration, not evidence of what the system has actually observed over time.

### 4. What Data Foundation must actually build

**Not** mock-data expansion. Per the corrected dependency chain:

```
BUSINESS DOMAIN (e.g. "receivables collection behavior")
        ↓
Required Real Data (e.g. monthly DSO, computed from real AR ledger balances over time)
        ↓
Source Discovery (does data/003_A's bank ledger or data/004_A's open-items already capture this
                  as a byproduct of normal operation, or does a new capture step have to be added?)
        ↓
Data Contract (field names, units, frequency, required vs. optional — per SEMANTIC_SCREEN_DATA_CONTRACT_AUDIT.md)
        ↓
Ingestion (wire the screen to write into a real, period-indexed store — InsightService is the one
           proven pattern already in the codebase for this, per the finding above)
        ↓
Validation (does the ingested value pass basic sanity/completeness checks — DATA001_A's readiness
            matrix is the existing, real mechanism for this, though currently pack-level not series-level)
        ↓
Historical Storage (accumulate over real elapsed time — there is no shortcut; N grows one real
                     period at a time, starting from whenever ingestion begins)
        ↓
Observed Dataset (only NOW does an eligibility check against a model's minimum_observations mean
                   anything)
        ↓
Eligibility (func/002/a's already-real, already-shipped gate — unchanged, still correct)
```

**Concretely, for the screens this audit cares about**: (a) wire `CFO001_A`/`CFO002_A` to the
already-real `dupontRange()`/`zscoreRange()` endpoints — real backend work, but *small*, since the
endpoints already exist; (b) extend `InsightService.aparAging()` (or add a sibling method) to
return a period-indexed DSO/DPO series instead of a single scalar, then wire `APAR001_A`/`002_A` to
it — real, scoped backend work, larger than (a) but well-defined; (c) begin accumulating real
periods from the moment (a)/(b) ship — there is no way to shortcut elapsed real time.

### 5. Screens with genuine Time-Series semantic potential (domain-level, independent of current mock data)

Unchanged from the original Time-Series Capability Matrix's *semantic* reasoning — business
concepts don't stop being time-aware just because today's display data is fake:
`APAR001_A`/`APAR002_A` (collections/payment behavior — genuinely plausible persistence),
`CFO001_A`/`CFO002_A`/`CFO007_A`/`CFO010_A`/`APAR003_A` (standard financial-ratio trend behavior),
`CF003_A` (statutory cash-flow statement history). All are now labeled **TS-P2/TS-P3 (semantic
potential)** rather than the previously-stated TS-2 (implying current readiness) — see the updated
`TIME_SERIES_CAPABILITY_MATRIX.md`.

### 6. Screens with genuine Econometric semantic potential

`APAR001_A`/`APAR002_A` remain the strongest candidates **on domain reasoning alone** — collections/
payment behavior is a plausible stochastic, autocorrelated process, and a stationarity/AR(1) read
on it has clear, real decision value *if and when real observations exist*. `CFO001_A`/`CFO002_A`
follow at lower confidence (ratio trends are meaningful but thinner conceptually — DuPont/Z-Score
components are themselves already derived from other ratios, one more remove from a raw observed
process). `CF002_A` and `CFO101_A` remain excluded per the already-approved reasoning (deterministic
scenario, missing market data respectively) — the mock-data correction does not change either
verdict, it only removes a data point (the illustrative "N=24"/"N=13") that had been incorrectly
used to argue timing ("ready now" vs. "semantically promising, pending real data").

### 7. First real implementation candidate, once real data exists

**`APAR001_A`/`APAR002_A`'s DSO/DPO**, wired to a real, period-indexed backend store (extending
`InsightService` per §4(b) above) — **not** because it's the most exciting model, but because it is
the only candidate in the fleet where the *business* reasoning (§6), the *architectural* pattern
(§4's `InsightService` precedent), and the *engine* (AR(1)/ADF, already spec'd in the Model
Registry as Tier A) are all simultaneously ready **except for the data itself existing** — which
is now honestly named as the actual remaining blocker, not glossed over.

## Data Maturity Model — screens mapped honestly

| Level | Definition | Screens at this level (verified) |
|---|---|---|
| **LEVEL 0 — Mock/Demonstration Data** | Hardcoded illustrative array, zero backend path | `APAR001_A`, `APAR002_A`, `CFO001_A`, `CFO002_A`, `CF002_A`, `DATA006_A`, `CFO101_A`, `CFO003_A`/`CFO004_A`/etc. (all "Phase 0" screens — the large majority of the fleet, consistent with the "Phase 0/mock" label already visible throughout the codebase's own comments) |
| **LEVEL 1 — Defined Data Contract** | A real field/shape is specified even if not yet backed | `DATA102_A`'s 16-field canonical mapping registry (the contract exists; whether every field is populated with real values end-to-end is separate) |
| **LEVEL 2 — Real Data Source Identified** | A real backend method exists for this exact data | `CFO001_A`'s DuPont (`InsightService.dupontRange`), `CFO002_A`'s Z-Score (`InsightService.zscoreRange`) — **source exists, screen doesn't call it** |
| **LEVEL 3 — Real Data Ingested** | The real source holds actual values (even if demo-quality) | Same two, at the backend layer only — `seedDemo()`'s ~8 quarters are real *stored* values, just not production-sourced ones |
| **LEVEL 4 — Historical Coverage Established** | Enough real periods accumulated for the intended use | **No screen reaches this today** — `seedDemo()`'s 8 quarters is demo seed data, not organically accumulated real history |
| **LEVEL 5 — Data Quality Validated** | Systematic gap/staleness/duplicate checking | `DATA001_A`'s readiness matrix exists at the *pack* level, real, but not yet applied to any of the above series specifically |
| **LEVEL 6 — Statistically Eligible Dataset** | Passes `func/002/a`'s eligibility gate for real | **No screen reaches this today** — the gate itself is real and shipped (Phase A), but nothing feeds it real qualifying data yet |
| **LEVEL 7 — Econometric Model Ready** | All of the above, for a specific model | **No screen reaches this today** |

**Honest summary: the fleet's data maturity today clusters almost entirely at Level 0, with exactly
two data points (`CFO001_A`/`CFO002_A`'s underlying `InsightService` methods) reaching Level 2-3 at
the backend layer only.** This is a materially more foundational starting point than the prior
audit's framing implied.
