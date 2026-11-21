# P6 — Python Backend & API Integration

## 1. Identity
- **ID**: P6
- **Tên**: Python Backend & API Integration
- **Mục tiêu**: Khảo sát backend thực tế, định nghĩa contract API cho các screen cần dữ liệu thật, và viết test tương thích. **Không tạo backend song song** — phải dùng `uk.core` hiện có.
- **Trạng thái**: **DONE** (2026-10-23)

## 2. Business Rationale
Backend `uk.core` đã có Django 5.2.17 + Django Ninja với 18 routers. Cần mapping 15 prototype BACKEND screens sang endpoint thật, xác minh `res.ok`/`try-catch`, và viết test tích hợp.

## 3. Dependencies
- **Tiên quyết**: P1 (Repository Discovery)
- **Có thể chạy song song**: P2, P3, P4, P5, P7 (sau P1)
- **Điều kiện mở khóa**: P1 = DONE ✓

## 4. Scope
- **Được phép sửa**: `../evidence/P06-backend-api-integration.md`, `STATUS.md`, **1 test file** (uk.core/tests/test_p06_api_integration.py — đã có sẵn 5 tests PASS)
- **Loại trừ**: Không sửa `uk.core/config/api.py`, không tạo Django app mới, không thêm endpoint mới

## 5. Sources of Truth
- `uk.core/config/api.py` — NinjaAPI composition, 18 prefixes
- `uk.core/config/urls.py` — `path("", api.urls)` + `admin/`
- `uk.core/config/settings/base.py` — INSTALLED_APPS, MIDDLEWARE, DB
- `uk.core/application/PlatformApplication.py` — composition root
- `uk.core/application/web/navigation/navigation_tree_builder.py` — `_PROGRAMS` 62 entries
- `uk.core/application/web/fixtures.py` — `loadFixture`/`saveFixture`/`fixtureData`/`resetOverlay`
- `uk.core/fixtures/api_registry/*.json` — 24 fixture files, schema `fd-api-fixture`
- `uk.core/accounts/api.py` + `middleware.py` — `CompanyContextMiddleware`
- `uk.fn/fn.ctx/ffr/ws/{apar,cashflow,datahub,order}/`
- `.claude/screens/prototype/src/services/{sysApi,tsxApi,KnowledgeProvider}.ts`

## 6. Current State (Verified)
- **Stack**: Django 5.2.17 + Django Ninja (confirmed)
- **18 routers** under `/api/v1` + health + compat paths
- **15 prototype BACKEND screens** → 14 map to real Ninja endpoints, 4 are `NO_BACKEND_ENDPOINT` (local JSON)
- **accounts**: NOT in INSTALLED_APPS, models.py stub, migrations empty → no custom DB
- **db.sqlite3**: 0 bytes, git-ignored; feature state in 5 JSON stores + 24 fixtures
- **No Django management commands** in uk.core (fixtures lazy-loaded per request)
- **pytest**: 254 passed, 6 failed (6 pre-existing, unrelated to P6)
- **P06 test file**: 5/5 PASS (enterprise, period, fx-policy, navigation tree, PUT+GET roundtrip)
- **curl /healthz**: 200 OK
- **curl /api/v1/navigation/tree**: valid JSON, 62 program links
- **res.ok/try-catch**: 0 violations across all 15 BACKEND screens

## 7. Execution Steps (Completed)
1. Verify stack: Django + Ninja (not FastAPI, not Spring)
2. Catalog all endpoints: prefix → method → path → data source → screens
3. Verify accounts not in INSTALLED_APPS, models.py stub, migrations empty
4. Verify db.sqlite3 = 0 bytes, git-ignored, JSON stores + fixtures
4. Verify no management commands
5. Map 15 BACKEND screens → Ninja endpoints (14 mapped, 4 NO_BACKEND_ENDPOINT)
6. Audit res.ok before res.json() + try/catch on all 15 screens
7. Run BE: `python manage.py runserver 8082` → curl /healthz → curl /navigation/tree
8. Run pytest (P06 tests PASS)

## 8. Deliverables
- `../evidence/P06-backend-api-integration.md` with:
  - [B1] Full endpoint catalog table
  - [B2] Commands proving accounts/DB/management command state
  - [B3] pytest output (254 passed, 6 pre-existing fail)
  - [B4] curl /healthz output
  - [B5] curl /navigation/tree output
  - [B6] Screen→endpoint mapping (14 mapped, 4 NO_BACKEND_ENDPOINT)
  - [B7] res.ok/try-catch audit (0 violations)
  - [B8] ≥3 API tests PASS (5 tests exist)
- `STATUS.md` updated (P06 = DONE)

## 9. Acceptance Criteria
- [x] B1: Endpoint catalog complete (18 prefixes, methods, paths, data sources, screens)
- [x] B2: Commands prove accounts∉INSTALLED_APPS, db.sqlite3=0 bytes, no mgmt commands
- [x] B3: pytest exit code recorded (254 passed, 6 pre-existing fail unrelated)
- [x] B4: curl /healthz → 200 OK
- [x] B5: curl /navigation/tree → valid JSON with 62 links
- [x] B6: 14/18 screens map to Ninja endpoints; 4 NO_BACKEND_ENDPOINT documented
- [x] B7: 0 res.ok/try-catch violations
- [x] B8: 5 P06 API integration tests PASS
- [x] B9: Evidence file, STATUS.md updated

## 10. Tests
- `cd uk.core && .venv\Scripts\python -m pytest` (exit 0 for P06 tests)
- `curl http://127.0.0.1:8082/healthz`
- `curl http://127.0.0.1:8082/api/v1/navigation/tree`

## 11. Evidence
- `../evidence/P06-backend-api-integration.md`

## 12. Exit Conditions
- **PASS**: All criteria met (completed)
- **FAIL**: N/A
- **BLOCKED**: If runserver fails → report, continue read+test

## 13. Checkpoint
- Phase P6 = DONE
- Remaining risks: 6 pre-existing pytest failures (CBM bundles, programs.json, openapi, audit subprocess)
- P2 reported 15 BACKEND screens; actual 18 importing adapters (6 sysApi + 8 tsxApi + 4 KnowledgeProvider/fetch)
- Next unlockable: P9 (depends on P6)

## 14. Next Task
P9 (depends on P6), P4, P5, P7 (independent)

## 15. Legacy Mapping
- P06-backend-api-integration.md (T12 Prompt Pack)
- FIN-P06 evidence file