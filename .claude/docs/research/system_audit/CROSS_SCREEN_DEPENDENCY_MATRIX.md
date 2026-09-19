# Cross-Screen Dependency Matrix

**Status: RESEARCH — NO CODE CHANGED.** Not a navigation-reachability check (that's
`18_NAVIGATION_AUDIT.md`, already clean) — this document answers the review directive's actual
question: if data changes in one place, which other screens *should* reflect it, and do they
*actually*?

## "If Input changes, which screens must change?" — today's reality vs. target

| If this changes... | ...these screens should reflect it | Do they, today? |
|---|---|---|
| A material is added on `SBIZ004A` | Any future BOM/Recipe screen (not built yet) | N/A — no consumer exists yet |
| `SBIZ003A`'s unit list | `SBIZ004A`'s material rows (unit reference) | **NO** — `unitCode` is a free-text field, not a real FK/dropdown lookup against `SBIZ003A`'s saved units (`02_DOMAIN_ENTITY_REGISTRY.md`) |
| `CFO101A`'s WACC params | `CFO001A`, `CFO003A`, `CFO004A`, `CFO006A` | **NO** — each maintains its own independent mock input (`CANONICAL_SOURCE_OF_TRUTH.md`) |
| `APAR101A`'s credit-limit config | `APAR001A`'s `AR_CREDIT_LIMIT_NEAR_THRESHOLD` alert threshold | **NO** — `apar001.a.vm.ts`'s `CREDIT_LIMITS` is a separate hardcoded constant |
| `CF101A`'s bank accounts | `CF001A`'s dashboard | **NO** — `CF001A`'s `MOCK_ACCOUNTS` is independent |
| `CF102A`'s scenarios | `CF002A`'s forecast | **NO** — independent |
| `CF103A`'s counterparties | `CF004A`'s FX hedge screen | **NO** — independent |
| `CFO102A`'s covenant thresholds | `CFO002A`'s covenant display + `CFO_COVENANT_HEADROOM_NARROW` alert | **NO** — independent |
| `CFO103A`'s credit-limit params | `CFO005A` | **NO** — independent |
| `CFO104A`'s concentration thresholds | `CFO006A` | **NO** — independent |
| GOV certifies a period | Any screen displaying that period's KPI as "final" vs. "draft" | **PARTIAL** — `GOV001A` itself reflects it; no other screen was found reading cert status to gate its own display |

**Pattern**: every "setting → analysis screen" edge in this matrix is currently a **NO**. This is the
same finding as `06_SETTINGS_CRUD_AUDIT.md`'s `DISCONNECTED_CONFIGURATION` list, restated as a
change-propagation question rather than a persistence question — same root cause, different lens.

## "If a Setting changes, which calculations must change?"

Per `ANALYTICS_CANONICALIZATION_PLAN.md`: today, **none** — because no calculation currently reads
any settings screen's saved value (real or fake) for CFO/CF/APAR. The formula calls themselves
(`#88`, `#17/19`, etc.) are correctly parameterized functions — *if* given real input, they would
correctly reflect a changed setting — but nothing in the current wiring supplies that input from a
settings screen.

## "If Analysis changes, which reports must change?"

Per `REPORT_DATA_LINEAGE.md`: **all of them, automatically, correctly** — every report reads its
own screen's already-computed state at export time, so a change in analysis (once analysis becomes
real) propagates to the report with zero additional engineering. This is the one row in this whole
document that's already correct by construction.

## "If a threshold changes, which alerts must change?"

Per `ALERT_TRUST_RECONSTRUCTION.md`: **the 4 FAKE-classified alerts have no real threshold to
change** — their triggering condition is a hardcoded constant compared against hardcoded data, not
a user-configurable threshold. `DATA103A` (staleness/variance thresholds) is the one settings screen
whose entire purpose is configuring alert behavior, and it has **zero** alert-rule consumer
anywhere — the directive's own named `ORPHAN SETTING` pattern, confirmed.

## Live cross-screen state check (mechanism, not content)

Per `15_CROSS_SCREEN_FLOW.md`: no screen pushes a live update to another open screen — every real
data dependency (where one exists at all, i.e. SBIZ) is refetch-on-mount. Two tabs open
simultaneously on `SBIZ004A` would each hold their own snapshot until manually reloaded. This is an
acceptable, common SPA pattern (not a bug) but is worth stating explicitly as the ceiling on "how
synchronized can cross-screen state ever be without further work": even after every
`DISCONNECTED_CONFIGURATION` pair above is wired, synchronization will be "correct on next load,"
not "live," unless a push mechanism is separately built (not recommended — out of proportion to
this app's actual usage pattern, a page-navigation business app, not a real-time collaborative one).

## Summary: the dependency graph this app needs, vs. what exists

The correct target graph is exactly what `ANALYTICS_CANONICALIZATION_PLAN.md`'s fan-out diagram
shows: settings screens as the single writable source, analysis screens as read-only consumers.
Today, every settings/analysis pair is two independent islands. Closing this gap is
`22_IMPLEMENTATION_PLAN.md`'s Phase L, and it cannot start before Phase D (settings screens
persisting for real) and Phase E/G (analysis screens' own input becoming real) — wiring a real
settings screen to a still-fake analysis screen produces a real-looking configuration UI with no
actual effect, a new and different kind of misleading result.
