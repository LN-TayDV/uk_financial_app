# Final Implementation Order

**Status: PLAN ONLY — READ-ONLY, NO CODE CHANGED.** Rewrites `22_IMPLEMENTATION_PLAN.md`'s phase
ordering per this gate's correction (`SYSTEM_DATA_BACKBONE_FINAL.md` §3): Transaction Capture
carries more architectural leverage than Settings Persistence and must not be sequenced last. Task
IDs T-001 through T-019 are carried over unchanged from `22_IMPLEMENTATION_PLAN.md` (full field
detail — problem/root cause/data flow/risks/verification — lives there, not repeated here); this
document adds 4 new tasks (T-020..T-023) for the corrected first-priority work and re-sequences
everything into phases.

## What changed from the prior order, and why

The prior plan put Transaction Capture (as T-019) after all Settings work, reasoning "settings are
cheaper, do them first." Re-examined against the review directive's explicit ranking criteria
(leverage over ease), this was wrong: Settings work (specifically the 14 non-WACC settings screens)
unlocks little-to-no real downstream analytics (`SETTINGS_DATA_ANALYTICS_FINAL.md` — most have zero
consumers), while Transaction Capture is the actual blocker for the app's highest-visibility,
highest-risk cluster (all 4 P0 alerts trace to it). **Corrected**: Transaction Capture moves to
Phase 1, running in parallel with (not after) the cheap Settings/WACC track — both start
immediately, neither blocks the other, but Transaction Capture is no longer treated as optional
late-stage work.

## Phase 0 — Zero-dependency safety and correctness fixes (start immediately, parallel)

| Task | Classification | Dependency | Expected outcome | Verification |
|---|---|---|---|---|
| T-001 Alert honesty downgrade | REPAIR | none | 4 UNSAFE alerts become disclosed-DEMO | Live reload, confirm INFO+disclosure |
| T-002 DialogService bootstrap wiring | REPAIR | none | Zero "not registered" errors fleet-wide | Live click-through of any settings screen |
| T-003 Capital-structure/scenario route repair | REPAIR | a grep for hidden callers first (see `22`) | Dedicated routes return real, input-varying results | `pytest` + 2-input comparison |
| T-004 Import-dialog validation | REPAIR | none (backend endpoint already real) | Fake-success import dialogs become real | Upload a real file, confirm persisted `PeriodFact` |

## Phase 1 — Foundational persistence, TWO PARALLEL TRACKS (corrected from the prior single-track order)

**Track A (cheap, narrow leverage) — Settings**
| Task | Classification | Dependency | Expected outcome |
|---|---|---|---|
| T-005 Durable CFO/Sys settings stores | IMPLEMENT | none | `CFO101-104A`/`SYS101-106A` survive restart |
| T-006 Stores for CF/APAR/Data/Form settings | IMPLEMENT | none | Same for the 4 domains with zero backend today |
| T-007 Wire 18 settings screens to real endpoints | CONNECT | T-005/T-006 | `06`'s BROKEN table empties |

**Track B (expensive, high leverage) — Transaction Capture** *(new, elevated from last-place to Phase 1 by this gate)*
| Task ID | Title | Classification | Dependency | Expected outcome |
|---|---|---|---|---|
| **T-020** | Design + implement a minimal Invoice/Receivable entity | **IMPLEMENT** | none | A `SbizStore`-pattern JSON-file singleton (`InvoiceStore` or similar) owning `{id, partner, amount, dueDate, status}` — deliberately minimal, not the full AR/AP module |
| **T-021** | Real invoice-capture Input screen (extend `APAR001A` or new screen) | **IMPLEMENT** | T-020 | A real create/edit UI backed by T-020's store, following `SBIZ004A`'s exact CRUD pattern |
| **T-022** | Wire `APAR001A/002A/003A`/`DATA004A`'s aging computation to real invoice data | **CONNECT** | T-020/T-021 | Aging buckets computed from real, persisted invoices instead of hardcoded arrays — the DSO/DPO formula call (`#17/19`, already real) now runs on real input for the first time in the app |
| **T-023** | Flip `AR_CREDIT_LIMIT_NEAR_THRESHOLD` from disclosed-DEMO to real | **CONNECT** | T-022 | The first genuinely real CRITICAL/WARNING alert in the app, closing `ALERT_TRUST_FINAL.md`'s P0 finding for good, not just as an interim measure |

Track A and Track B have zero dependency on each other — they should be staffed/scheduled in
parallel, not sequentially, per this gate's corrected leverage ranking.

## Phase 2 — Canonicalize remaining duplicated fake sources, using Track B's now-proven pattern

| Task | Classification | Dependency |
|---|---|---|
| T-008 (revised) Extend the Transaction Capture pattern to Cash transactions, wire `CF002A` | now **IMPLEMENT+CONNECT** (upgraded from "CANONICALIZE onto a stub," since T-020's pattern proves a cheap real alternative exists) | T-020's pattern, T-004 (real `PeriodFact`/BCTC data helps Liquidity too, see `ANALYTICS_TRUST_MATRIX_FINAL.md`) |
| T-010 Covenant canonicalization + `CFO102A` wiring | CANONICALIZE + CONNECT | T-007 |
| T-011 Connect `CFO001/003/004/006A` to `CFO101A`'s WACC seed | CONNECT | T-005/T-007 |
| T-012 Connect `CFO002A` Z-Score to catalog `#256/257` | CONNECT | **BA sign-off** (external, unscheduled) |

## Phase 3 — Remaining cross-screen wiring and secondary connections

T-013 (remaining `DISCONNECTED_CONFIGURATION` pairs), T-014 (SBIZ Product tier upgrade), T-015 (new
Formula IDs for CFO003A/CFO007A), T-016 (resolve orphaned `_shared/insight-api.ts`) — unchanged from
`22_IMPLEMENTATION_PLAN.md`, all depend on Phase 1/2 per-pair.

## Phase 4 — Reporting and polish

T-017 (real report engine, per screen, only once its data is real), T-018 (report label honesty,
independent, can happen anytime) — unchanged, correctly last.

## Task classification summary (all 23 tasks, T-001..T-023)

- **CONNECT**: T-011, T-012, T-013, T-016 (conditionally), T-022, T-023 = 6
- **CANONICALIZE**: T-008 (partially superseded by IMPLEMENT, see Phase 2), T-009, T-010 = 3
- **REPAIR**: T-001, T-002, T-003, T-004, T-018 = 5
- **IMPLEMENT**: T-005, T-006, T-014, T-015, T-017, T-019 (superseded by T-020/021), T-020, T-021 = 8
- **REMOVE**: 0 (none identified — see `ALERT_TRUST_FINAL.md`'s explicit reasoning for why REMOVE
  was considered and rejected for the 4 unsafe alerts)
- **DECISION NEEDED (not yet classifiable)**: T-016 (CONNECT vs. REMOVE, pending a product decision)

## First NEW vertical slice — the concrete answer to the review directive's §15

**Transaction Capture → AR Aging (T-020 through T-023), not `CFO101A`/WACC.** Comparison:

| | `CFO101A`/WACC | Transaction Capture → AR Aging | Transaction Capture → Cash Forecast |
|---|---|---|---|
| Reaches a real Alert? | **No** — no alert is tied to WACC | **Yes** — `AR_CREDIT_LIMIT_NEAR_THRESHOLD` already exists, currently fake, would flip to real | Yes — `CF_LIQUIDITY_THRESHOLD_BREACH` exists |
| Downstream screens | 4 (`CFO001,003,004,006A`) | 4 (`APAR001,002,003A`, `DATA004A`) | 1-3 |
| Duplication eliminated | Consolidates 4 mocks into 1 real source | Eliminates the single richest duplication in the whole audit (5 independent fake sources) | Eliminates 2-3 |
| Cost | Low (existing settings form, just needs persistence) | Medium-high (new domain entity + new Input UI) | Medium-high, similar to AR |
| Proves the FULL requested chain (Input→...→Alert→Notification)? | **No** — stops at KPI/Chart, no alert leg | **Yes** — the only candidate that exercises every stage the directive's §15 template names | Yes, also qualifies |

**AR Aging over Cash Forecast**: more consumer screens (4 vs 1-3), and is explicitly named by the
audit as *"the single richest concentration of duplication evidence for any concept in this
document"* (`PRODUCT_CAPABILITY_OWNERSHIP_MAP.md` §3) — fixing it retires more accumulated technical
debt per unit of new work.

**WACC remains valuable** — cheap, low-risk, real leverage for its narrower scope — and should
proceed in parallel (Phase 1, Track A) as a second, faster proof point, not as *the* first slice.

## Real-data propagation test for the recommended slice (review directive §16)

**Exact field to change**: on the new real invoice-capture screen (T-021), change one invoice's
`dueDate` to push it past a credit-limit threshold (or add a new overdue invoice for a partner
already near their limit).

**Every downstream artifact expected to change**:
1. `InvoiceStore`'s JSON file (persistence) — new/updated record.
2. `APAR001A`'s aging table (on reload) — the invoice now appears in a later bucket.
3. `APAR001A`'s DSO KPI (`#17`, real formula) — recalculates from the now-real series.
4. `APAR001A`'s aging chart (paired with the table, same dataset per `11_CHART_AUDIT.md`'s
   confirmed pairing mechanism) — reflects the new bucket distribution.
5. `APAR001A`'s CSV export — reflects the new row (per `REPORT_LINEAGE_FINAL.md`'s confirmed
   always-in-sync mechanism).
6. `AR_CREDIT_LIMIT_NEAR_THRESHOLD` notification — flips from not-triggered to triggered (or
   vice versa) for that partner, for the first time based on real data.
7. `UkNotificationWidget.vue` (global) + `HOME001A`'s grouped feed — both show the new/changed
   notification, fleet-wide, automatically (existing real mechanism, no new engineering).

This is the concrete acceptance test — if all 7 steps are observed live (matching
`19_E2E_USER_JOURNEYS.md`'s methodology), the slice is proven.
