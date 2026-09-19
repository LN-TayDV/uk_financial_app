# 14 — Alert / Notification System Audit

**Status: RESEARCH — NO CODE CHANGED.** Source: a background research agent's fresh, file:line-cited
grep/read of every `publishNotification` call site and every legacy per-screen notification pattern
in the repo, 2026-09-02 (`[NOTIF-AGENT]`). This is the single most consequential finding of the
whole audit so far — read this document before touching the notification system.

## 1. The architecture is real and centralized (the good part)

Confirmed unchanged from earlier this session: exactly one notification store
(`notification-service-state.ts`), one renderer (`UkNotificationWidget.vue`), mounted once inside
`ScreenLayout.vue` so every qualifying screen gets it automatically, upserting by `code`+
`source.entityId` to prevent duplicate alerts for the same condition. No competing per-screen toast
system, no Pinia/Vuex. This part of the directive's Phase 14 requirement ("Domain Event →
Notification/Alert Service → Central Notification Store → Header/Notification Center → Relevant
Screen") is architecturally satisfied.

## 2. The alerts flowing through it are, almost entirely, not real (the critical part)

**Only 4 screens publish to the global store, and 4 of the resulting 4 alert *types* are built on
100%-fabricated data, rendered with CRITICAL/WARNING severity and zero disclosure to the user**
(`[NOTIF-AGENT]` §1):

| Code | Severity | Screen | Watches | Underlying data |
|---|---|---|---|---|
| `GOV_READINESS_MATRIX_MOCK` | INFO | `gov/001/a` | unconditional, on mount | **Explicitly self-discloses**: message text states *"hiện là dữ liệu minh hoạ cục bộ — chưa kết nối Trung tâm dữ liệu thật"* |
| `GOV_REAL_STATUS_FETCH_FAILED` | ERROR | `gov/001/a` | `realStatusError` from a real `governanceApi.fetchRealPeriods()` call | **Real** (a real API call failing) |
| `GOV_PERIOD_NO_REAL_DATA` | WARNING | `gov/001/a` | `hasRealBackendData` from the same real call | **Real** (absence-of-data case) |
| `CFO_ZSCORE_DISTRESS_ZONE` | CRITICAL/WARNING | `cfo/002/a` | `vungRuiRo`/`zHienTai`, both derived from `buildZRows()` — comment: *"CF HĐKD 12Q (tỷ ₫) — mock cho proxy Merton/KMV"* (`cfo002.a.vm.ts:82`) | **Fabricated**, no disclosure in the notification |
| `CFO_COVENANT_HEADROOM_NARROW` | CRITICAL/WARNING | `cfo/002/a` | `dscrHeadroom`, from `dscrHienTai = ref(1.42)` — comment: *"mock có headroom, chưa vi phạm"* (`:110`) | **Fabricated**, no disclosure |
| `CF_LIQUIDITY_THRESHOLD_BREACH` | CRITICAL/WARNING | `cf/002/a` | `ngayChamNguong`/`lockStatus` from `runForecast()`, own comment: *"tính lại mock 13 tuần ... client-side, không gọi API"* (`:159`) | **Fabricated**, no disclosure |
| `AR_CREDIT_LIMIT_NEAR_THRESHOLD` | CRITICAL/WARNING | `apar/001/a` | `arRows` from `buildArRows()`, file header: *"Phase 0 — chưa có BE ... Toàn bộ dữ liệu mock hard-code"* (`:5`) | **Fabricated**, no disclosure |

**In plain terms**: of the 3 non-INFO alert *conditions* this system currently raises with
CRITICAL/WARNING severity (Z-Score distress, covenant breach, cash-liquidity breach, credit-limit
breach — 4 codes across 3 screens), **none are computed from real data**, and only the one
INFO-severity, non-alarming case (`GOV_READINESS_MATRIX_MOCK`) tells the user this. A user watching
the header notification widget today can see a red "CRITICAL" card for a covenant breach or a
customer credit-limit breach that is entirely synthetic, with nothing distinguishing it from a real
one. This is the directive's own named failure mode (`ALERT PROBLEMS`, §16 "alert có dựa trên real
data?") occurring in the one part of the app built specifically to be the trustworthy alert surface.

**This is a regression this session introduced, not a pre-existing bug** — the notification store
and its 4 producer screens were all built this session, wiring real UI/UX plumbing onto data that
was already mock (the mock data itself pre-dates this session; wiring it into a CRITICAL-severity
global alert is what's new). See `22_IMPLEMENTATION_PLAN.md` for remediation ordering — the fix is
either (a) relabel these 4 notifications' severity down to INFO with an explicit mock-provenance
note in the message text, matching `GOV_READINESS_MATRIX_MOCK`'s own honest pattern, until the
underlying data is real, or (b) wire the underlying `buildZRows()`/`dscrHienTai`/`runForecast()`/
`buildArRows()` functions to real backend data first. (b) is the directive's actual goal but is a
much larger slice; (a) is a same-session-sized honesty fix that should not wait for (b).

## 3. Legacy per-screen pattern — mostly not migrated, one confirmed redundancy

`[NOTIF-AGENT]` §2: roughly 30 screens still use a local `<ui-notification>` for form-validation-style
inline hints — this is correct, expected usage (screen-local validation state, not a cross-screen
alert) per this session's own earlier STATUS-vs-NOTIFICATION distinction, not a migration gap.

**One confirmed genuine redundancy**: `cfo/002/a/index.vue`'s inline `cfo002-a-badge--safe/warn/danger`
color badge (`cfo002.a.style.css:298-312`) renders the exact same `vungRuiRo`/Z-Score condition that
`CFO_ZSCORE_DISTRESS_ZONE` already publishes to the global store — the same signal shown twice, once
as a local badge, once as a global notification, no single source of truth for "how is this
condition displayed." Low-severity (cosmetic duplication, not a data-correctness bug) but a direct
instance of the directive's "Screen X → hard-coded warning" anti-pattern (§16), worth cleaning up
alongside the mock-data fix above rather than as a separate task.

**One dead-CSS finding**: `cfo010-a-badge--minh-hoa/--that` classes exist in
`cfo/010/a/cfo010.a.style.css:99,104` but are never bound in `index.vue` — the actual "Thật"/"Minh
hoạ" label there is plain text, not this badge. Not a functional bug, just unused CSS.

## 4. Acceptance-criteria check (per the directive's own §29 ALERT checklist)

| Criterion | Status |
|---|---|
| Alert dựa trên real data? | **NO** for 4 of 7 codes (§2) |
| Threshold lấy từ settings? | Partially — `apar/001/a`'s threshold reads `apar101`'s config (real cross-screen config read), the other 3 use hardcoded local constants, not a settings screen |
| Rule có tồn tại? | Yes, as inline `watch()` + threshold comparison in each producing screen's `.vm.ts` — no separate "rule engine," rules are ad-hoc per screen |
| Alert có persist? | **NO** — `notificationServiceState` is in-memory only, regenerated by the producing screen's own `watch()` on every reload, never written to any backend store |
| Alert có severity? | Yes |
| Alert có timestamp? | Yes (`UkNotification.timestamp`) |
| Alert có source? | Yes (`source.module`/`source.screen`/`source.entityId`) |
| Alert có acknowledge/dismiss? | Yes (`markNotificationRead`/`dismissNotification`) |
| Alert xuất hiện trên các màn liên quan? | Yes, via `UkNotificationWidget.vue` fleet-wide + HOME's grouped feed |

## 5. What this document does not yet cover

Whether any OTHER screen's `.vm.ts` has real, unwatched threshold logic that *should* be publishing
a notification but isn't (an "orphan rule," the directive's §16 concept) was not exhaustively
checked this pass — the agent's scope was "find every actual publish site and its data source,"
not "find every screen that computes something alert-shaped and doesn't alert." That would require
re-reading every MIXED/NEEDS_FIX screen from `PRODUCT_FLEET_INVENTORY.md`'s status tally
specifically for threshold-comparison logic, flagged here as a follow-up, not done in this pass.
