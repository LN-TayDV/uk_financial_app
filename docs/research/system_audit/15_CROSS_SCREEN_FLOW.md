# 15 — Cross-Screen Data Flow

**Status: RESEARCH — NO CODE CHANGED.**

## The directive's required graph, mapped onto what actually exists

```
SETTINGS (fixtures.py overlay, non-durable)          MASTER DATA (SbizStore, real)
        ↓ mostly DISCONNECTED (06 §Setting→Consumer)          ↓ real for SBIZ only
INPUT (per-screen local mock, 39/60 screens)   →   DATABASE (3 tiers, see 01 §3, 08)
        ↓                                                      ↓
ANALYTICS (Formula Registry, real engine)      ←──────────────┘
        ↓ real formula, fabricated input (09 §3) for 15 MIXED screens
KPI / DERIVED DATA
        ↓
REPORT (fake — CSV/txt Blobs, 13)          ALERT (real store, fake data in 4/7 codes, 14)
        ↓                                          ↓
     (dead end, no consumer)              Notification Center (UkNotificationWidget, real)
```

**The only screen-to-screen transition in this graph confirmed to move real data end-to-end**:
`SBIZ002A/003A/004A/005A` → `SbizStore` (backend) → back to the same 4 screens on reload. No cross-
*module* real data flow (e.g. Settings screen → a different module's Analysis screen) was found
anywhere in the app — every DISCONNECTED_CONFIGURATION case in `06` is exactly this missing edge.

## Per-transition answers (the directive's own required questions), for the one real chain

**SBIZ004A (Material CRUD) → future BOM screen (not yet built)**:
- *What data moves?* `SbizMaterial` rows (id/name/unitCode/unitCost/supplier/active/provenance).
- *How?* HTTP POST via `sbizAjax()`, `SbizStore.saveMaterial()`.
- *Through what state?* No cross-screen frontend state — each screen independently calls
  `fetchMaterials()` on its own mount; there is no shared reactive cache, so two screens open
  simultaneously would each hold their own snapshot (consistent since both re-fetch, but no
  push-based sync exists — a save on one tab won't live-update another open tab).
- *Through what API?* `POST ctx/func/sbiz/materials/save`.
- *Through what database?* `SbizStore`'s JSON-file snapshot.
- *Who owns the state?* The backend `SbizStore` singleton is the sole owner; no frontend caching
  layer exists to get out of sync with it (a strength, not a gap — simple, always-fresh-on-mount).
- *When is it refreshed?* On every screen mount (`reload()` in each `.vm.ts`'s `mount()`), never
  proactively pushed.

## Per-transition answers, for a representative BROKEN case

**CFO101A (WACC settings) → CFO001A (DuPont, calls #88)**:
- *What data moves, in theory?* WACC/CAPM parameters.
- *What actually moves?* Nothing — `CFO001A` builds its own separate mock input set
  (`PRODUCT_CAPABILITY_OWNERSHIP_MAP.md` §4). The transition this graph edge implies does not exist
  in code.

## Cross-screen state synchronization — none exists beyond the notification store

Per `16_STATE_MANAGEMENT_AUDIT.md`, the only cross-screen-visible shared state in the whole frontend
is `notification-service-state.ts` (deliberately global, by design) and
`screen-dialog-service-state.ts` (a service registry, not data state). No screen "pushes" a data
change to another open screen; every real data dependency between screens (where one exists at all)
is refetch-on-mount, not live sync. This is architecturally acceptable for a page-navigation SPA
(not a real-time collaborative app) but means the directive's "when is it refreshed?" question has
the same answer everywhere real data exists: on mount, never push-based.

## The Cross-Screen Mutation Test (directive §16) — see `19_E2E_USER_JOURNEYS.md`

A live browser test using a real entity (SBIZ Material) is required by the directive before this
document can claim the SBIZ chain above is not just source-code-plausible but actually works when
clicked through. That live verification is performed in `19_E2E_USER_JOURNEYS.md`, not here (this
document is the static graph; `19` is the live proof).
