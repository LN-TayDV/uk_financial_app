# MASTER TODO
**Generated:** 2026-09-27
**Based on:** Full project audit (2026-09-27)

---

## P0 — BLOCKER

| ID | Task | Current State | Reason | Expected Result | Verification |
|---|---|---|---|---|---|
| P0-001 | Wire up ffr CashFlow actuals/forecast to persistent store | ffr module uses `Fake*Repository` — in-memory only, resets on restart | 8 quarters of BCTC data already in insight store; CF forecast should integrate with it | CF forecast uses real persisted data, survives server restart | Restart server → CF forecast data persists |
| P0-002 | Mount ffr Order web service to API | `ffr/ws/order/order_web_service.py` has `router = None` — entire order module unreachable | Order domain defined but API returns 404 | GET /api/v1/orders returns order list; POST creates orders | curl /api/v1/orders after creating an order |
| P0-003 | Seed Customer + Invoice stores with demo data | Both stores are empty — APAR demo can't show real data | APAR screens (APAR001, APAR002, APAR003) use customer/invoice APIs but stores are empty | APAR screens show demo customers and invoices | Open APAR001 → see seeded customer list |

---

## P1 — CORE FUNCTIONALITY

| ID | Task | Current State | Reason | Dependency | Expected Result | Verification |
|---|---|---|---|---|---|---|
| P1-001 | Complete CFO analytics stub implementations | CFO analytics (credit-room, liquidity, covenant) use hardcoded stub data | cf/forecast, insight store all exist but analytics compute from stub values | P0-001 (CF data) | CFO analytics show real computed values from CF forecast | CFO001 shows non-stub numbers |
| P1-002 | Wire Datahub data sources to real backend | Datahub screens (DATA001~006) load from TODO BE mock APIs — fixture JSON only | No real data source connection | P0-001, P0-003 | DATA screens load real bank/ARAP/BCTC data | DATA001 shows real bank reconciliation data |
| P1-003 | Implement PDF export infrastructure | GOV001, CFO screens marked TODO PDF export — no implementation | Governance requires certified period PDF export | P0-003 | Export button generates real PDF | Click export → PDF downloads |
| P1-004 | Implement file upload / Open Banking | CF101 has TODO Open Banking check API — not implemented | CF cash flow needs bank transaction import | P0-001 | Bank transactions import via file upload | Upload bank CSV → CF transactions appear |

---

## P2 — BACKEND / API / DATABASE INTEGRATION

| ID | Task | Current State | Reason | Dependency | Expected Result | Verification |
|---|---|---|---|---|---|---|
| P2-001 | Verify FormulaCatalog parity — fix broken formula IDs | ~148 TODO markers across codebase; some formulas may have wrong IDs or incomplete implementations | Many formula calls may reference wrong catalog IDs | — | Run `python -m pytest uk.core` → all tests pass | pytest uk.core |
| P2-002 | Add real persistence to CBM runtime | CBM `/runtime/*` reads from `.claude/docs/excel-analysis/runtime/` filesystem path | Path may not exist in fresh clone | — | CBM works from any clone location | Fresh `git clone` → CBM still functional |
| P2-003 | Verify econometrics OLS/NLS/ADF engines produce correct output | 3 engines implemented but not end-to-end tested with real data | Econometrics module needs input data pipeline | P0-003 | Estimate → run → quantify → store results | Complete econometrics workflow in UI |
| P2-004 | Add more platform/i18n stub messages | `/api/v1/platform/i18n/{lang}` returns only 3 stub messages | Vue UI i18n depends on real translation keys | — | Full Vietnamese + English translation set | UI renders translated labels |

---

## P3 — UI/UX

| ID | Task | Current State | Reason | Dependency | Expected Result | Verification |
|---|---|---|---|---|---|---|
| P3-001 | Review + upgrade 9 legacy context prefixes | REGISTRY.md marks APA/CAS/CFN/DAT/FRM/GOV/SYS/TSX/UID as ⚠️ "need review" | Screens may not match current BA | P1-002, P2-001 | All 42 screens meet current design standard | All screens pass uk-design audit |
| P3-002 | SCREEN_UPGRADE_MAP.md actions | docs/mock/SCREEN_UPGRADE_MAP.md lists P0-P4 upgrade plan for HOM/PFL/SEC/ANL screens | Plan not yet actioned | P1-001 | Upgrade plan completed | P0 screens upgraded per plan |
| P3-003 | Dashboard KPI / chart tone alignment | Dashboard screens (CFO001, HOME001) need visual audit | Existing KPIs may not match `07-financial-dashboard-visual-patterns.md` | P1-001 | All dashboards match tone/color SSOT | Visual audit PASS |

---

## P4 — TESTING / QA

| ID | Task | Current State | Reason | Dependency | Expected Result | Verification |
|---|---|---|---|---|---|---|
| P4-001 | Add CBM parity test to CI | `packages/cbm-model` has `npm run parity` but not in `.github/workflows/ci.yml` | CBM parity not verified in CI | P2-002 | `npm run parity` runs in CI | CI green for CBM parity |
| P4-002 | Write API integration tests for ffr CashFlow | No pytest tests for ffr cash flow module | ffr module is entirely MOCK — needs real persistence tests | P0-001 | `pytest uk.fn/fn.ctx/ffr/` → all pass | pytest ffr |
| P4-003 | End-to-end test for APAR CRUD flow | APAR screens have real invoice/customer APIs but stores are empty | Cannot verify Create → List → Edit → Delete flow | P0-003 | Full APAR CRUD works through UI | Manual UI test complete |

---

## P5 — DOCUMENTATION

| ID | Task | Current State | Reason | Dependency | Expected Result | Verification |
|---|---|---|---|---|---|---|
| P5-001 | Sync REGISTRY.md with actual screen status | REGISTRY.md says all screens ✅ but 9 contexts are ⚠️ legacy | Outdated registry misleads about completion | P3-001 | REGISTRY.md accurately reflects screen status | REGISTRY.md matches live Vue screens |
| P5-002 | Document the JSON-file persistence pattern | No documentation explains why no Django ORM, how stores work, seed data lifecycle | New developers may be confused by empty db.sqlite3 | — | `docs/ARCHITECTURE.md` or `uk.core/docs/` explains persistence model | New dev understands without asking |
| P5-003 | Document routing codegen pipeline | No documentation for ProgramsManager → routing-graph.generated.ts pipeline | Route changes require understanding build chain | — | Adding a new screen route is documented | Can add screen route without guessing |

---

## P6 — CLEANUP (DONE THIS SESSION)

| ID | Task | Action | Status |
|---|---|---|---|
| P6-001 | Remove empty T21.md | `docs/mock/T21.md` deleted | DONE |
| P6-002 | Fix .claude/AGENTS.md broken `_tools/` script references | Replaced with working commands from .claude/README.md | DONE |
| P6-003 | Clarify .claude/AGENTS.md header (CLAUDE.md reference) | Updated header to remove stale CLAUDE.md mention | DONE |
| P6-004 | Create .claude/tasks/PROJECT_CURRENT_STATE.md | Full project state documented | DONE |
| P6-005 | Create .claude/CLAUDE_RULE_SKILL_REGISTRY.md | All rules/skills audited and classified | DONE |
| P6-006 | Create .claude/tasks/MASTER_TODO.md | All tasks documented with IDs and DoD | DONE |
| P6-007 | Create .claude/tasks/NEXT_ACTIONS.md | Prioritized next steps | PENDING |

---

## BLOCKERS SUMMARY

1. **P0-001 (ffr CashFlow persistence)** — Everything CF-related is in-memory. Blocks P1-001, P1-002, P1-004.
2. **P0-002 (ffr Order API)** — Order module unreachable. Blocks any order management feature.
3. **P0-003 (Customer/Invoice seed data)** — Empty stores. Blocks APAR demo and P1-003, P4-003.

---

## DEFINITION OF DONE REFERENCE

A feature is DONE when ALL of:
- Implementation exists (file + code)
- Frontend renders correctly (npm run dev works)
- Backend returns expected data (API returns valid JSON)
- Data persists across server restart (for persisted features)
- No TODO/FIXME/HACK markers left in that feature's code
- Unit/integration test exists (if non-trivial logic)
- Verified manually or by test
