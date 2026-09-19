# Real Data Vertical Slices

**Status: RESEARCH — NO CODE CHANGED.** Each major workflow, scored end-to-end (Input→DB→Analytics→
Output) as **COMPLETE** / **PARTIAL** / **BROKEN** / **FAKE** / **UNKNOWN**, per the review
directive's §7 requirement. Live-verified slices are marked; the rest are static-audit-derived
(citation given).

| Slice | Input | DB | Analytics | Output | Overall |
|---|---|---|---|---|---|
| SBIZ Material CRUD | REAL | REAL | N/A | REAL | **COMPLETE** (live-verified, `19` Journey 1) |
| SBIZ Business/Unit/Category/Supplier/Channel CRUD | REAL | REAL | N/A | REAL | **COMPLETE** (structurally identical to Material, not individually re-clicked) |
| SBIZ Product → Break-even | PARTIAL (`localStorage`, not shared backend) | BROKEN (wrong tier) | REAL (`#137/138/396`) | REAL | **PARTIAL** |
| GOV Certify | REAL (real period metadata + action) | REAL | N/A | PARTIAL (UI reflects it; export is FAKE, `13`) | **PARTIAL** |
| GOV BCTC readiness/statement fields | FAKE (checklist references statements never really imported) | N/A (no real statement ever lands) | N/A | FAKE | **FAKE** |
| Settings CRUD (Sys/CF/APAR/CFO/Data/Form, 18 screens) | BROKEN (`06`, live-confirmed Journey 2) | N/A / OVERLAY | N/A | FAKE success | **BROKEN** |
| Import dialogs (`data/00{2,3,4,6}/b`) | FAKE (no validation) | N/A (never written) | N/A | FAKE (unconditional success) | **FAKE** |
| CFO WACC (`#88`) call chain | FAKE (5 independent mock inputs) | N/A | REAL (formula itself) | REAL-shaped, fake-sourced | **PARTIAL** (algorithm real, everything else fake) |
| CFO Z-Score display | FAKE input, FAKE inline weights (not the real `#256/257`) | N/A | FAKE (bypasses catalog) | FAKE, escalated to a CRITICAL alert | **FAKE** |
| APAR DSO/DPO/aging | FAKE (5 independent sources, `CANONICAL_SOURCE_OF_TRUTH.md`) | FAKE (stub seed only) | PARTIAL (real `#17/19` formula, fake input) | FAKE, escalated to a CRITICAL alert (`AR001A`) | **FAKE** |
| CF cash forecast | FAKE | FAKE (stub seed) | N/A (local recompute, not the real — also fake — engine) | FAKE, escalated to a CRITICAL alert | **FAKE** |
| Formula Evaluate (generic, any of `#1-519`) | REAL (user-typed, via `FUNC001A` or any of the 21 consuming screens) | N/A (stateless) | REAL | REAL | **COMPLETE**, gated on the calling screen's own input reality |
| Econometrics OLS/NLS/ADF | REAL (user-typed series) | REAL (`EconometricsRunStore`) | REAL | REAL | **COMPLETE** |
| Econometrics remaining 20 models | N/A | N/A | **NOT_CONNECTED** (explicitly, `REGISTRY_ONLY`, never faked) | N/A | **N/A — honestly not implemented, not FAKE** (the one place in the app that does this correctly) |
| Notification: `GOV_READINESS_MATRIX_MOCK` | FAKE, but disclosed | N/A | N/A | Honest INFO alert | **FAKE, but honestly labeled — acceptable** |
| Notification: 4 CRITICAL/WARNING codes | FAKE, undisclosed | N/A | N/A | **Misleading CRITICAL alert** | **FAKE — P0, see `ALERT_TRUST_RECONSTRUCTION.md`** |
| CBM Pilot Engine (`CBM001A`) | REAL (client-side, user-editable `localStorage` assumptions) | localStorage only | REAL (client engine) | REAL | **PARTIAL** (real computation, wrong persistence tier, same shape as SBIZ Product) |
| Report exports (all modules) | Inherits screen's own reality | N/A | N/A | **Mislabeled** (CSV as "Excel", txt as "PDF") of whatever the screen already has | **FAKE the label, honest the content** — content-realness matches the source screen exactly |

## Reading this table

Two clean patterns emerge that the implementation plan should exploit directly:

1. **Every COMPLETE slice shares the same shape**: real typed input → real `ajax()` call → real
   persistence tier (JSON-file singleton) → real read-back. This is not a coincidence — it's one
   proven pattern (`SbizStore`'s), reused correctly 3 times (SBIZ, GOV-certify-narrowly,
   Econometrics), never reused for the other ~15 workflows that need it.
2. **Every FAKE slice's Analytics column is more often PARTIAL/REAL than its Input column** — the
   math is more often correct than the data feeding it. This confirms `SYSTEM_CANONICAL_DATA_GRAPH.md`
   §3's conclusion: the implementation plan's leverage is concentrated at INPUT/PERSISTENCE, not at
   rebuilding calculation logic that mostly already works.
