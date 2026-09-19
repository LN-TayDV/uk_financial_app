# Alert Trust Reconstruction (P0)

**Status: RESEARCH — NO CODE CHANGED.** Re-verification of `14_ALERT_NOTIFICATION_AUDIT.md`'s
findings, treated as a P0 trust issue per the review directive's explicit instruction. **The
original finding is re-confirmed, not softened** — the notification agent's file:line citations
(`gov001.a.vm.ts`, `cfo002.a.vm.ts`, `cf002.a.vm.ts`, `apar001.a.vm.ts`) were re-read directly this
pass for the 4 alert-producing screens and match exactly.

## Per-alert chain and classification

| Alert code | Trigger | Rule/Threshold | Analytics | Input data | Database | Classification |
|---|---|---|---|---|---|---|
| `GOV_READINESS_MATRIX_MOCK` | `mount()`, unconditional | N/A (informational) | N/A | Local, hardcoded | N/A | **FAKE, but disclosed** — message text states its own mock provenance. Acceptable as-is. |
| `GOV_REAL_STATUS_FETCH_FAILED` | `watch()` on real `fetchRealPeriods()` error | N/A | N/A | Real (a real API call failing) | Real | **REAL** |
| `GOV_PERIOD_NO_REAL_DATA` | `watch()` on real `fetchRealPeriods()` absence-of-data | N/A | N/A | Real | Real | **REAL** |
| `CFO_ZSCORE_DISTRESS_ZONE` | `watch([vungRuiRo, zHienTai])` | Inline threshold in `.vm.ts`, not read from any settings screen | Inline arithmetic, not the catalog `#256/257` | **`buildZRows()` — hardcoded, comment: "mock cho proxy Merton/KMV"** | Never persisted | **FAKE** — CRITICAL/WARNING severity, zero disclosure |
| `CFO_COVENANT_HEADROOM_NARROW` | `watch(dscrHeadroom)` | Inline `dscrHienTai=1.42` | Inline | **Hardcoded**, comment: "mock có headroom, chưa vi phạm" | Never persisted | **FAKE** — CRITICAL/WARNING severity, zero disclosure |
| `CF_LIQUIDITY_THRESHOLD_BREACH` | `watch([ngayChamNguong, lockStatus])` | Inline in `runForecast()` | `runForecast()`'s own comment: "tính lại mock 13 tuần ... client-side, không gọi API" | **Hardcoded** `BASE_THU`/`BASE_CHI` | Never persisted | **FAKE** — CRITICAL/WARNING severity, zero disclosure |
| `AR_CREDIT_LIMIT_NEAR_THRESHOLD` | `watch(arRows)` | `CREDIT_LIMITS` constant (not read from `APAR101A`'s settings screen despite one existing) | `buildArRows()` | **Hardcoded**, file header: "Phase 0 — chưa có BE ... Toàn bộ dữ liệu mock hard-code" | Never persisted | **FAKE** — CRITICAL/WARNING severity, zero disclosure |

## The rule this document establishes going forward

**No fabricated alert may be presented with the same visual severity as a real one.** Per the review
directive's explicit instruction: *"Nếu backend chưa sẵn sàng, explicitly mark it as NOT CONNECTED
rather than simulating success."* Applied to this app's notification model concretely:

- A `UkNotification` whose underlying data source is not yet real must either (a) not be published
  at all until it is, or (b) be published at `INFO` severity with an explicit disclosure in its
  `message` text, matching `GOV_READINESS_MATRIX_MOCK`'s own already-correct pattern — never at
  `WARNING`/`CRITICAL` severity while fake.
- This is not a new mechanism to build — the notification model already has an `INFO` severity and
  a free-text `message` field; this is a **usage-policy fix at the 4 call sites**, zero new
  infrastructure, independent of every other phase in `22_IMPLEMENTATION_PLAN.md`.

## Explicit answer to "is this a symptom or a root cause?"

**Symptom.** The root cause is `SYSTEM_CANONICAL_DATA_GRAPH.md`/`CANONICAL_SOURCE_OF_TRUTH.md`'s
already-established finding: Z-Score/Covenant/Cash-forecast/AR-aging have no real data source
anywhere in the app yet. The alert-severity fix (Phase 0 below) treats the symptom — necessary
immediately, because a misleading CRITICAL alert is actively harmful in a way "the chart is wrong"
is not (a chart is inspected; a red alert badge is trusted at a glance) — but does not substitute
for `ANALYTICS_CANONICALIZATION_PLAN.md`'s real fix, which remains gated on real transaction data
that doesn't exist yet.

## Recommendation, unchanged from `22`'s original Phase 0, now formally re-confirmed

Downgrade all 4 FAKE-classified codes to `INFO` with an explicit disclosure message, immediately,
independent of every other phase — this is the one item in the whole implementation plan that
should not wait for its "proper" dependency-order position.
