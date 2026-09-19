# Canonical Source of Truth

**Status: RESEARCH — NO CODE CHANGED.** Supersedes `05_SOURCE_OF_TRUTH.md`'s conclusions with §1's
correction folded in. One canonical owner assigned per entity, or explicitly marked
UNOWNED/MULTIPLE if none exists yet.

| Entity/category | Canonical owner (assigned) | Current reality |
|---|---|---|
| Business profile, Material, Unit, Category, Supplier, Channel | `SbizStore` | Single owner, real, working |
| Product (SBIZ) | **UNOWNED-CORRECTLY** — `sbiz-products.ts`/`localStorage` is the only implementation, but is architecturally the wrong tier (`07`) | Single implementation, wrong persistence layer — not a multi-owner problem, a tier problem |
| BCTC period / cert status | `InsightService.by_org` | Single owner, real for periods/certify; the statement *fields* themselves are never populated by any real import path (`GOV`'s real endpoint has zero callers) |
| Covenant parameters | **MULTIPLE, both fake**: `InsightService._newCovenant()` (stub, zero callers) AND `CFO002A`'s own `dscrHienTai=1.42` (independent hardcode, doesn't even read the stub) AND `CFO102A`'s `MOCK_COVENANTS` (a *third* independent copy, meant to feed `CFO002A`, doesn't) | **DUPLICATED SOURCE ×3**, none real |
| AR/AP aging / DSO / DPO | **MULTIPLE, both fake**: `InsightService._newApar()` (stub, zero callers) AND `APAR001A`/`APAR002A`/`APAR003A`/`DATA004A` (4 independent local hardcodes) | **DUPLICATED SOURCE ×5**, none real — the single richest duplication in the app |
| Cash forecast | **MULTIPLE, both fake**: `InsightService._newCf()` (stub, zero callers) AND `CF002A`'s own local recompute AND `DATA003A`/`CF001A`'s independently-agreeing (but still fake) account/transaction mocks | **DUPLICATED SOURCE ×3**, none real |
| WACC / capital structure params | `CFO101A` (via `fixtures.py` overlay — real within a process lifetime) | Single *intended* owner, but `CFO001A/003A/004A/006A` each independently fabricate their own input instead of reading it — **DUPLICATED STATE**, not duplicated storage |
| Z-Score weights | Formula Registry `#256`/`#257` (real, correct owner) | `CFO002A` uses its own inline copy instead — **DUPLICATED CALCULATION**, single real owner exists and is bypassed |
| Break-even | `SBIZ009A` via `#137/#138/#396` (real, correct owner for per-product CVP) | `CFO003A` computes a *different* concept (project-level, 3 variants) inline, uncataloged — not a duplicate of the SAME thing, but both use the label "break-even," a naming collision risk, not a data-ownership collision |
| Formula-evaluate results | `FormulaEvaluateEngine` | Single owner, real |
| Econometrics model runs | `EconometricsRunStore` | Single owner, real |
| Notifications/alerts | `notification-service-state.ts` | Single owner (mechanism); the *content* of 4/7 alert types is independently fabricated per-screen before being published — the store itself is not duplicated, its inputs are |
| Sys/CF/APAR/Form settings (company info, tax rate, bank accounts, scenarios, counterparties, credit-limit config, form variables) | `fixtures.py` overlay (intended) or **UNOWNED** (no backend at all for CF/APAR/Data/Form) | Overlay tier exists for Sys/CFO only; CF/APAR/Data/Form settings have literally no backend — the "canonical owner" is presently "whatever's in the browser tab's memory," which is not a source of truth at all |
| Reports (Excel/PDF exports) | N/A — reports read whatever their own screen already has in memory | Not a duplication problem (report and screen always agree, since they share the same array) — a **realness** problem, not a source-of-truth problem, correctly scoped out of this document |

## Explicit DUPLICATED-* findings, consolidated

- **DUPLICATED SOURCE**: Covenant (×3), AR/AP aging (×5), Cash forecast (×3) — all fake, all
  independent, none reading a shared owner even where one nominally exists.
- **DUPLICATED STATE**: WACC/capital-structure inputs across `CFO001/003/004/006A` — a real intended
  owner (`CFO101A`) exists, each consumer maintains its own copy instead of reading it.
- **DUPLICATED QUERY**: not found as a distinct pattern from the above (this app has no query layer
  sophisticated enough to duplicate a query independent of duplicating the underlying data source).
- **DUPLICATED CALCULATION**: Z-Score weights (`CFO002A` vs. catalog `#256/#257`) — the one confirmed
  case of a screen reimplementing a *cataloged* formula instead of calling it.
- **DUPLICATED CONFIGURATION**: `CFO102A`'s `MOCK_COVENANTS` vs. `InsightService`'s
  `_newCovenant()` — two independent hardcoded copies of the "what does a covenant threshold look
  like" shape, neither read by the screen that's supposed to consume it (`CFO002A`).

## The single most consequential ownership gap

**AR/AP aging/DSO/DPO has 5 independent fake sources and zero real one.** Fixing this requires (per
`SYSTEM_CANONICAL_DATA_GRAPH.md`'s §1 correction) building real aging computation from real invoice
data — which doesn't exist anywhere yet — not just picking one of the 5 existing fakes and
redirecting the other 4 to it (that would produce ONE fake source instead of five, which is a real
improvement in duplication but not in realness; see `ANALYTICS_CANONICALIZATION_PLAN.md` for the
two-step sequencing this implies).
