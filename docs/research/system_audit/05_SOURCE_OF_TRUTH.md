# 05 — Source of Truth Map

**Status: RESEARCH — NO CODE CHANGED.**

## By data category

| Category | Canonical owner (where one exists) | Duplicate sources found |
|---|---|---|
| Master Data (Business/Material/Unit/Category/Supplier/Channel) | `SbizStore` (real, JSON-file) | `SBIZ001A`'s Product data uses a **separate** mechanism (`localStorage` via `sbiz-products.ts`) — two different persistence tiers for conceptually adjacent master data within the same module |
| Transactional Data (BCTC periods, cert status, cash/AR/AP) | `InsightService` (real, JSON-file) — but with 4 real methods (`aparAging/cfForecast/liquidity/covenant`) that no screen calls | `APAR001-003A`, `DATA003A/004A`, `CF002A` each independently fabricate their own version of the same transactional concept instead of reading `InsightService` |
| Configuration (CFO/Sys settings) | `application/web/fixtures.py`'s overlay dict — **not durable**, so "canonical" only within one process lifetime | N/A — no second source exists, the problem is non-durability + disconnection from consumers, not duplication |
| Derived Data (ratios, aging buckets, WACC) | Formula Registry (`#1-519`) where a screen calls it correctly | Break-even (`CFO003A` vs `SBIZ009A`), Z-Score weights (`CFO002A`'s own inline copy vs catalog `#256/#257`), aging-bucket logic (`APAR001-003A` + `DATA004A`, 4-way duplication of the same computation) |
| Analytics Result (formula evaluate output, econometrics runs) | Real — `POST /evaluate` response, `EconometricsRunStore` | None found — this is the one category with a clean single canonical path once a screen actually calls it |
| Alert/Notification | `notification-service-state.ts` (real, centralized, session-only) | `CFO002A`'s local `cfo002-a-badge--*` duplicates the same Z-Score condition the global store already carries — one confirmed redundant-display case, not a second source of truth for the underlying data itself |

## The clearest "duplicate source of truth" case: DSO/DPO/aging

Per `PRODUCT_CAPABILITY_OWNERSHIP_MAP.md` §3 (2026-09-01, not yet re-confirmed this session,
**PENDING**) and consistent with this session's fresh confirmation that `InsightService` still has
no confirmed screen callers (`09_ANALYTICS_ENGINE_AUDIT.md` §4): **4 independent consumers**
(`APAR001A`, `APAR002A`, `APAR003A`, `DATA004A`), **1 real backend method built to be the shared
source of truth, used by zero of them** (`InsightService.aparAging()`), **1 shared formula** used
correctly by 2 of the 4 (`#17`/`#19` via `APAR001A`/`APAR002A`). This is layered duplication — not
one duplicate, but three distinct kinds stacked on the same business concept (mock-series
duplication, aging-bucket-logic duplication, real-backend-orphaning).

## Orphaned shared infrastructure (built to BE the source of truth, unused)

- `InsightService.aparAging()` / `.cfForecast()` / `.liquidity()` / `.covenant()` — 4 real methods,
  no confirmed callers.
- `_shared/insight-api.ts` — a documented "client InsightStore stub for DATA/GOV/CFO/HOME/CF/APAR"
  with real `ajaxPost` calls and rich types, imported by **zero** of the 6 modules it names itself
  after (`[CRUD-AGENT]`'s additional finding, `10_TABLE_AUDIT.md`/`13`'s source doc). `HOME001A`
  specifically — the module this file most directly claims to serve — pulls its KPI/plan data from
  hardcoded local arrays instead.

## What this means

This app does not have a "many competing sources of truth" problem in the classic sense (the
directive's named worst case — Revenue computed 3 different ways) — per
`PRODUCT_CAPABILITY_OWNERSHIP_MAP.md` §6-9, Revenue/Cost/Profit/Working-Capital specifically show no
confirmed independent-duplication case. It has a **"the source of truth exists, is real, and is
ignored" problem**, concentrated in a handful of high-value entities (aging/DSO/DPO, WACC inputs,
break-even, Z-Score), plus one architecturally-orphaned shared API client. The remediation is
connection, not consolidation — the canonical services mostly already exist.
