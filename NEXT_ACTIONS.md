# NEXT ACTIONS
**Generated:** 2026-09-27

---

## NOW

### P0-001: Wire ffr CashFlow to persistent store

**Why this first:**
- CF forecast is the backbone of CFO analytics (P1-001), Datahub screens (P1-002), and PDF export (P1-003).
- All 8 quarters of BCTC data already exist in `.insight-store.json`.
- The `FakeCashFlowActualRepository` / `FakeCashFlowForecastRepository` are 1:1 drop-in replacements — just swap the import.

**Current:** `uk.fn/fn.ctx/ffr/infra/repository/cashflow/` has `fake_*_repository.py` files.
**Action:** Replace `fake_*` imports in `ffr/ws/cashflow/` with `InMemoryCashFlowActualRepository` (or create a JSON-backed repo matching the existing DTO interface).

**Verification:** Restart server → CF data persists.

---

## NEXT

### P0-002: Mount ffr Order web service to API

**Why second:** `router = None` in `ffr/ws/order/order_web_service.py`. One-line fix — remove `router = None`, add route to `config/api.py`. Unblocks any order management feature.

### P0-003: Seed Customer + Invoice stores with demo data

**Why third:** APAR screens (APAR001, APAR002, APAR003) have real invoice/customer CRUD APIs wired, but both stores are empty arrays. Seed with 5-10 demo customers + invoices so the APAR flow is demo-able end-to-end.

---

## AFTER

### P1-001: Complete CFO analytics stubs → real CF data

Once P0-001 is done, CFO analytics (credit-room, liquidity, covenant) can consume real CF forecast data instead of hardcoded stubs.

### P1-002: Wire Datahub screens to real backend

DATA001~006 screens have ~25 TODO BE markers. With CF data persisted (P0-001) and seed data (P0-003), these screens can wire to real endpoints.

### P3-001: Review 9 legacy context prefixes

APA, CAS, CFN, DAT, FRM, GOV, SYS, TSX, UID are marked ⚠️ in REGISTRY. Once P1-002 is stable, audit these against current BA.

---

## LATER

- P1-003: PDF export infrastructure (GOV001)
- P1-004: File upload / Open Banking (CF101)
- P2-001: Formula catalog parity check
- P3-002: SCREEN_UPGRADE_MAP.md actions
- P4-001: CBM parity test in CI
- P5-001: Sync REGISTRY.md
