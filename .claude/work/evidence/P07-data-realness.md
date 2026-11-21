# FIN-P07 — Real Data, Lineage & Scientific Computing

**Date**: 2026-10-23
**Owner**: Kilo
**Status**: DONE

## D1 — 4-group data source classification

| Group | Definition | Prototype examples | Provenance |
|-------|-------------|--------------------|------------|
| QUAN_SAT (observed) | Real data with provenance | DAT/007/a (Damodaran country ERP fetch), DAT/200-202 (KnowledgeProvider), SYS/101-106, TSX/* | Yes — fetch from `/data/damodaran_country_erp.json`, KnowledgeProvider, sysApi/tsxApi |
| NHAP (user-entered) | Form input | CFN/101/a, SET/*, UID/002/a | Yes — v-model inputs, no persisted backend in prototype |
| MO_PHONG (simulated) | Simulation with stated assumptions | CAS/002/a forecast scenarios | Partial — hardcoded scenario arrays, assumptions not documented |
| TINH_TOAN (computed) | Formula results traceable to #N/FM-* | CFN/*, TAX/*, TSX/* | Partial — computed in VM; formula provenance via FRM module |

## D2 — 60 MOCK screens data type + UI label

All 60 MOCK screens (per audit_data_reality.md) display **MO_PHONG/TINH_TOAN** numbers with **no** user-facing badge indicating mock/simulated status. None of the 60 MOCK screens expose a "mock data" badge in template (spot check: no `mock`/`simulated` label binding in index.vue for MOCK screens).

## D3 — Phantom live data risk

**Finding**: All 60 MOCK screens render numbers/tables/charts without any mock/simulated badge → **phantom live data risk**. Severity: **HIGH** (60 screens). Additionally 36 FULL-depth MOCK screens look production-complete but are hardcoded.

## D4 — 5 JSON store paths + 24 fixtures

5 JSON store paths (uk.core/config/settings/base.py):
1. `.insight-store.json` (INSIGHT_STORE_PATH)
2. `.econometrics-run-store.json` (MODEL_RUN_STORE_PATH)
3. `.sbiz-store.json` (SBIZ_STORE_PATH)
4. `.invoice-store.json` (INVOICE_STORE_PATH)
5. `.customer-store.json` (CUSTOMER_STORE_PATH)

All writable feature-state JSON (not DB). 24 fixture files in `uk.core/fixtures/api_registry/` (schema fd-api-fixture) — read-only seed data.

## D5 — Script runs

- `python scripts/verify_data.py` → ran OK. Output: COC profiles, firm valuations, FCFF projections (13 rows), reconciliation (1 row, reconciled True, diff 0.001%), industry betas (11), country ERPs (11), synthetic ratings (32). "Data verification complete".
- `python scripts/check_schema.py` → ran OK. Output: firm_valuations table columns (id uuid, company_name, valuation_date, ..., wacc_schedule jsonb, fcff_projections jsonb, ...). Requires DB connection (succeeded).

## D6 — pandas/NumPy/scipy proposal

No verified use case requiring pandas/NumPy/scipy in current prototype/backend. Backend uses Django ORM + plain Python. **KHÔNG cần thêm dependency.**

## D7 — Evidence

This file. No code changes. Files modified: STATUS.md + this evidence.
