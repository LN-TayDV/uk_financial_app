# 04 — Data Flow Map

**Status: RESEARCH — NO CODE CHANGED.** Traces the directive's own required lifecycle
(`SOURCE → INPUT → VALIDATION → PERSISTENCE → DOMAIN → PROCESSING → ANALYTICS → DERIVED DATA →
PRESENTATION → REPORT → ALERT`) for representative real chains found in this repo, each fully cited
from `01`/`03`/`06`/`09`/`14`/`17`. No chain below is invented — each is either a complete real path
or a path with an explicitly marked break point.

## Chain 1 — SBIZ Material (the one complete, real chain in the app)

```
SOURCE: user types a material name/unit/cost on SBIZ004A
  ↓ INPUT: nts-t-grid onChange (sbiz004.a.vm.ts editField)
  ↓ VALIDATION: Number.isFinite + non-negative check on unitCost
  ↓ PERSISTENCE: saveMaterial() → sbizAjax() → real ajax() → POST /sbiz/materials/save
  ↓ DOMAIN: SbizStore.saveMaterial() (func/app/sbiz/sbiz_app_service.py)
  ↓ PROCESSING: none yet (no BOM cost-rollup screen built)
  ↓ ANALYTICS: none yet
  ↓ DERIVED DATA: none yet
  ↓ PRESENTATION: SBIZ004A's grid re-renders the saved row (provenance flips to USER_OBSERVED)
  ↓ REPORT: none
  ↓ ALERT: none
```
**Status: complete through Presentation, breaks at Processing/Analytics/Report/Alert because those
capabilities don't exist yet for this entity** (Recipe/BOM, per
`SMALL_BUSINESS_SCREEN_COUNT_PROPOSAL.md`, is planned, not built). This is a legitimate "not yet
implemented" break, not a broken chain — every step that exists is real.

## Chain 2 — GOV Certify (the one complete real chain with a downstream effect)

```
SOURCE: real BCTC period data (InsightService.by_org)
  ↓ INPUT: user clicks "Chốt" on GOV001A after real fetchRealPeriods() populated the checklist
  ↓ VALIDATION: hasBlockingChecklist local check (screen-side)
  ↓ PERSISTENCE: certifySingle() → governanceApi.postCertify() → real ajax() → InsightService.certify()
  ↓ DOMAIN: PeriodFact.certStatus flips, JSON-file persisted (INSIGHT_STORE_PATH)
  ↓ PROCESSING: real response branched on (result.succeeded/failed)
  ↓ ANALYTICS: N/A (certify is a state transition, not a calculation)
  ↓ DERIVED DATA: local state updated "as ground truth for what just happened" (own code comment)
  ↓ PRESENTATION: GOV001A reflects the new cert status
  ↓ REPORT: exportSinglePdf() — BREAKS HERE: generates a hardcoded-string .txt file, not a real
    certification document, and does not read the just-certified PeriodFact's real data
  ↓ ALERT: none found reacting to a certify event
```
**Status: complete and real through Presentation. Breaks at Report** (fake artifact,
`13_REPORT_AUDIT.md`) **and has no Alert leg at all.**

## Chain 3 — CFO Z-Score (the dangerous chain: looks complete, is fake at the source, now escalated to a CRITICAL alert)

```
SOURCE: buildZRows() in cfo002.a.vm.ts — comment: "mock cho proxy Merton/KMV"; dscrHienTai = ref(1.42)
  ↓ INPUT: none — hardcoded at module load, no user action produces this data
  ↓ VALIDATION: N/A
  ↓ PERSISTENCE: none — never leaves the browser tab
  ↓ DOMAIN: N/A (no backend entity)
  ↓ PROCESSING: vungRuiRo/zHienTai computed() from the mock series
  ↓ ANALYTICS: real Formula Registry call for a related metric (#261, Merton PD) exists on this
    same screen, but the Z-Score DISPLAYED (6.56/3.26/6.72/1.05 weights) is inline arithmetic, not
    a catalog call — see 09_ANALYTICS_ENGINE_AUDIT.md §3
  ↓ DERIVED DATA: vungRuiRo (risk zone classification)
  ↓ PRESENTATION: cfo002-a-badge--safe/warn/danger inline badge
  ↓ REPORT: N/A
  ↓ ALERT: publishNotification('CFO_ZSCORE_DISTRESS_ZONE', severity: CRITICAL/WARNING) — global,
    fleet-wide notification widget, zero disclosure that the underlying data is fabricated
```
**Status: this chain reaches Alert — the furthest stage in the directive's own lifecycle — while
being entirely fake from Source. This is the single most consequential finding in this whole audit
(see `14_ALERT_NOTIFICATION_AUDIT.md` §2)**: a chain reaching "the end" (a user-visible CRITICAL
alert) is not evidence of correctness; it is evidence that the fake-data problem is now
architecturally invisible to a user who trusts the alert system.

## Chain 4 — CFO101 WACC setting → CFO001 (the DISCONNECTED_CONFIGURATION pattern)

```
SOURCE: user types WACC/CAPM params on CFO101A
  ↓ INPUT: form fields
  ↓ VALIDATION: none traced
  ↓ PERSISTENCE: fixtures.py overlay dict — survives until Django process restart, then reverts
  ↓ DOMAIN: N/A (no entity, just an overlay dict key)
  ↓ CONSUMERS: CFO001A/003A/004A/006A each call #88 (WACC) — BUT each independently builds its own
    local mock capital-structure input rather than reading CFO101A's saved (even overlay-tier)
    value — confirmed by PRODUCT_CAPABILITY_OWNERSHIP_MAP.md §4 for the pre-existing state, pattern
    unchanged this session
```
**Status: breaks at Consumers** — the setting screen and the formula are each individually real
(CFO101A's save round-trips to the overlay tier; the formula call is genuinely the catalog's #88),
but they are not connected to each other. This is the directive's `DISCONNECTED CONFIGURATION`
pattern named explicitly in §6.

## Cross-cutting conclusion

This app has real infrastructure at almost every layer the directive asks about (a real formula
engine, a real notification store, a real JSON-persistence pattern, a real econometrics registry) —
the systemic failure is not "nothing is real," it is **"real infrastructure exists in isolated
pockets, and most screens' own input data was never connected to it."** The single most valuable
remediation lever, per this map, is not building new infrastructure — it's connecting existing
screens' `SOURCE`/`INPUT` stages to the real `PERSISTENCE`/`ANALYTICS` infrastructure that already
exists two or three stages downstream of where each screen currently starts its (fake) chain.
