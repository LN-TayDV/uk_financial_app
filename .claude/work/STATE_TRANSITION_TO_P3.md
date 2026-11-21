# Finora Prototype → Production Migration Matrix

**Document type:** P2 Migration tracking (screen-by-screen: prototype→SPEC→production→API→entity→status)  
**Created:** 2026-11-15  
**Status:** IN_PROGRESS  
**Scope:** 26 production screens (fn.web/view) mapped from prototype (65 screens) to SPEC/domain/backend

---

## Mục đích

Tracking toàn bộ quá trình chuyển đổi prototype sang production:

- Mỗi màn hình: từ prototype (tham chiếu chức năng/UI) → SPEC (nguồn quyết định thiết kế) → production (fn.web) → BE API → domain entity → data flow.
- Trạng thái triển khai: NOT_STARTED / IN_PROGRESS / IMPLEMENTED / TESTED / VERIFIED / BLOCKED.
- Truy vết: Screen → API → Application Service → Domain → Entity → Data.
- KPI/bảng/biểu đồ: truy vết về nguồn dữ liệu + logic tính toán.

---

## Cấu trúc

### 1. Tổng quan (26 production screens)

| Module | Production Screens | SPEC Coverage | Prototype Source | BE Status | FE Status | Overall Status |
|--------|-------------------|---------------|------------------|-----------|-----------|----------------|
| **ACC** (Account & Cashflow) | 4 | 4/4 ✓ | ✓ | Mock (0/4) | Mock (4/4) | NOT_STARTED |
| **DAT** (Data Hub) | 14 | 14/14 ✓ | ✓ | Mock (0/14) | Mock (14/14) | NOT_STARTED |
| **SET** (Settings) | 4 | 4/4 ✓ | ✓ | Mock (0/4) | Mock (4/4) | NOT_STARTED |
| **SYS** (System) | 6 | 6/6 ✓ | ✓ | Real (1/6) | Real (1/6) | PARTIAL |
| **Total** | **28** | **28/28 ✓** | **✓** | **1/28 real** | **1/28 real** | **PARTIAL** |

### 2. Chi tiết theo màn hình

#### 2.1 Module ACC (Account & Cashflow)

| Screen ID | Prototype | SPEC | Production | Domain Owner | BE API | BE Status | FE Status | Overall |
|-----------|-----------|------|------------|--------------|--------|-----------|-----------|---------|
| **ACC-001** | acc/001/a | ✓ SPEC | acc/001/a | Cash Flow & Liquidity | GET /api/cashflow/statement | Mock | Mock | NOT_STARTED |
| **ACC-002** | acc/002/a | ✓ SPEC | acc/002/a | Account | GET /api/accounts/{id} | Mock | Mock | NOT_STARTED |
| **ACC-002b** | acc/002/b | ✓ SPEC | acc/002/b | Account | (modal) | N/A | Mock | NOT_STARTED |
| **ACC-002c** | acc/002/c | ✓ SPEC | acc/002/c | Account | (modal) | N/A | Mock | NOT_STARTED |
| **ACC-003** | acc/003/a | ✓ SPEC | acc/003/a | Cash Flow Export | (export) | N/A | Mock | NOT_STARTED |

**Notes:**
- ACC-001: Cash flow statement —prototype fixture 9 dòng (LOCKED_V2), BE có `/webapi/ctx/ffr/cashflow/statement` (hàm GET) nhưng FE gọi mock.
- ACC-002: Account detail —prototype fixture 13 giao dịch + opening balance, BE chưa có `/api/accounts/{id}` endpoint (GAP-ACC002A-01).
- Domain: ffr (Cash Flow), Account (chưa có ffr.dom.account — GAP).

#### 2.2 Module DAT (Data Hub & Readiness)

| Screen ID | Prototype | SPEC | Production | Domain Owner | BE API | BE Status | FE Status | Overall |
|-----------|-----------|------|------------|--------------|--------|-----------|-----------|---------|
| **DAT-001** | dat/001/a | ✓ SPEC | dat/001/a | Data Readiness | GET /api/data/readiness/matrix | Mock | Mock | NOT_STARTED |
| **DAT-002** | dat/002/a | ✓ SPEC | dat/002/a | Data Import | POST /api/data/import/bctc | Mock | Mock | NOT_STARTED |
| **DAT-003** | dat/003/a | ✓ SPEC | dat/003/a | Bank Statements | (import) | N/A | Mock | NOT_STARTED |
| **DAT-004** | dat/004/a | ✓ SPEC | dat/004/a | AR/AP | (import) | N/A | Mock | NOT_STARTED |
| **DAT-005** | dat/005/a | ✓ SPEC | dat/005/a | Operating Assumptions | (config) | N/A | Mock | NOT_STARTED |
| **DAT-006** | dat/006/a | ✓ SPEC | dat/006/a | Bulk History Import | POST /api/data/import/history | N/A | Mock | NOT_STARTED |
| **DAT-007** | dat/007/a | ✓ SPEC | dat/007/a | Data Export | (export) | N/A | Mock | NOT_STARTED |
| **DAT-101** | dat/101/a | ✓ SPEC | dat/101/a | Data Sources | GET /api/data/sources | N/A | Mock | NOT_STARTED |
| **DAT-102** | dat/102/a | ✓ SPEC | dat/102/a | Mapping & Validation | (config) | N/A | Mock | NOT_STARTED |
| **DAT-103** | dat/103/a | ✓ SPEC | dat/103/a | Stale Thresholds | (config) | N/A | Mock | NOT_STARTED |
| **DAT-104** | dat/104/a | ✓ SPEC | dat/104/a | Data Quality Rules | (config) | N/A | Mock | NOT_STARTED |
| **DAT-200** | dat/200/a | ✓ SPEC | dat/200/a | Data Catalog | GET /api/data/catalog | N/A | Mock | NOT_STARTED |
| **DAT-201** | dat/201/a | ✓ SPEC | dat/201/a | Data Lineage | (lineage) | N/A | Mock | NOT_STARTED |
| **DAT-202** | dat/202/a | ✓ SPEC | dat/202/a | Data Quality Report | (report) | N/A | Mock | NOT_STARTED |

**Notes:**
- DAT-001: Readiness matrix (pack×source) —prototype mock trả 3 pack (Dupont/TS_RANGE/CF-02), BE có fml.app.insight.InsightAppService.listPeriods() nhưng chưa expose readiness matrix endpoint.
- Domain: fml (Data Management), ffr (Financial Data).
- GAP: DAT domain chưa hoàn chỉnh —chỉ có import BCTC (fml.ws.insight.bctcImport), chưa có bank/AR/AP import endpoints.

#### 2.3 Module SET (Settings)

| Screen ID | Prototype | SPEC | Production | Domain Owner | BE API | BE Status | FE Status | Overall |
|-----------|-----------|------|------------|--------------|--------|-----------|-----------|---------|
| **SET-001** | set/001/a | ✓ SPEC | set/001/a | Enterprise Profile | GET/PUT /api/v1/sys/enterprise | **Real** | **Real** | **VERIFIED** |
| **SET-001b** | set/001/b | ✓ SPEC | set/001/b | Tax Rates | (modal) | N/A | Mock | NOT_STARTED |
| **SET-001c** | set/001/c | ✓ SPEC | set/001/c | COA Defaults | (modal) | N/A | Mock | NOT_STARTED |
| **SET-001d** | set/001/d | ✓ SPEC | set/001/d | Period & Locale | (modal) | N/A | Mock | NOT_STARTED |
| **SET-002** | set/002/a | ✓ SPEC | set/002/a | User Management | (config) | N/A | Mock | NOT_STARTED |
| **SET-003** | set/003/a | ✓ SPEC | set/003/a | RBAC | (config) | N/A | Mock | NOT_STARTED |
| **SET-004** | set/004/a | ✓ SPEC | set/004/a | API Keys | (config) | N/A | Mock | NOT_STARTED |

**Notes:**
- SET-001 (Enterprise): **HOÀN THIỆN** —BE có `uk.core.application.web.api.platform_compat_router` expose `/api/v1/sys/enterprise` (GET/PUT), FE gọi thành công (set001.a.vm.ts:1303 fetch), test coverage (test_p06_api_integration.py).
- Domain: sys (System Settings).
- GAP: Tax/COA/Period locale endpoints chưa expose HTTP (có logic trong fml.ws.syssettings nhưng chỉ Ninja router không mount vào config.api).

#### 2.4 Module SYS (System)

| Screen ID | Prototype | SPEC | Production | Domain Owner | BE API | BE Status | FE Status | Overall |
|-----------|-----------|------|------------|--------------|--------|-----------|-----------|---------|
| **SYS-101** | sys/101/a | ✓ SPEC | sys/101/a | Company Profile | GET /api/v1/sys/enterprise | **Real** | **Real** | **VERIFIED** |
| **SYS-102** | sys/102/a | ✓ SPEC | sys/102/a | Tax Configuration | GET /api/v1/sys/tax | Real (BE) | Mock | PARTIAL |
| **SYS-103** | sys/103/a | ✓ SPEC | sys/103/a | Bank Accounts | (config) | N/A | Mock | NOT_STARTED |
| **SYS-104** | sys/104/a | ✓ SPEC | sys/104/a | Permissions | (config) | N/A | Mock | NOT_STARTED |
| **SYS-105** | sys/105/a | ✓ SPEC | sys/105/a | Analysis Period | GET /api/v1/sys/period | Real (BE) | Mock | PARTIAL |
| **SYS-106** | sys/106/a | ✓ SPEC | sys/106/a | Locale & Formats | GET /api/v1/sys/locale | Real (BE) | Mock | PARTIAL |

**Notes:**
- SYS-101/102/105/106: BE endpoints đã tồn tại (platform_compat_router hoặc syssettings), nhưng FE vẫn gọi mock (trừ SYS-101).
- Domain: sys (System Settings).

---

## 3. Domain & Entity Mapping

### 3.1 Domains (từ KB_DOMAIN_REDESIGN.md)

| Domain | Bounded Context | Owner Module | Status | Gap |
|--------|----------------|--------------|--------|-----|
| **Portfolio & Performance** | DG-01 | ffr.dom.portfolio | IMPLEMENTED (entity) | Chưa có FE screen (CFN-003 dùng ffr.dom.portfolio) |
| **Cash Flow & Liquidity** | CF | ffr.dom.cashflow | IMPLEMENTED (entity) | Chưa expose statement endpoint |
| **Account** | ACC | ffr.dom.account | **GAP** (chưa có entity) | GAP-ACC001-02 |
| **Data Management** | DAT | fml.dom.insight | IMPLEMENTED (PeriodFact) | Chưa expose readiness matrix endpoint |
| **System Settings** | SYS | application.web.api | IMPLEMENTED (enterprise/tax/period/locale) | Tax/period/locale chỉ BE, FE mock |
| **Risk & Scenarios** | DG-02 | ffr.dom.risk, ffr.dom.scenario | IMPLEMENTED (entity) | Chưa có FE screen |

### 3.2 Entities đã implement

| Entity | Aggregate Root | Repository | Status | Test |
|--------|---------------|------------|--------|------|
| **Portfolio** | ✓ | PortfolioRepository (interface) | IMPLEMENTED | test_portfolio_load.py |
| **Position** | ✓ | (in Portfolio) | IMPLEMENTED | test_portfolio_load.py |
| **CashFlowActual** | ✓ | FakeCashFlowActualRepository | IMPLEMENTED | test_ffr_cashflow.py |
| **FinancialOrder** | ✓ | InMemoryOrderRepository | IMPLEMENTED | test_ffr_order.py |
| **PeriodFact** | ✓ | InsightAppService (in-memory) | IMPLEMENTED | test_insight_app_service.py |
| **Account** | **GAP** | — | **MISSING** | — |

---

## 4. API Mapping

### 4.1 Endpoints đã tồn tại

| Endpoint | Router | Domain | Status | FE Consumer |
|----------|--------|--------|--------|-------------|
| `GET /api/v1/sys/enterprise` | platform_compat_router | System | **Real** | SET-001, SYS-101 |
| `PUT /api/v1/sys/enterprise` | platform_compat_router | System | **Real** | SET-001, SYS-101 |
| `GET /api/v1/sys/tax` | syssettings | System | **Real** | SYS-102 (FE mock) |
| `GET /api/v1/sys/period` | syssettings | System | **Real** | SYS-105 (FE mock) |
| `GET /api/v1/sys/locale` | syssettings | System | **Real** | SYS-106 (FE mock) |
| `POST /webapi/ctx/ffr/cashflow/statement` | cashflow_api | Cash Flow | **Real** (helper function) | ACC-001 (FE mock) |
| `POST /webapi/ctx/ffr/cashflow/actual` | cashflow_api | Cash Flow | **Real** | (chưa có FE consumer) |
| `GET /api/v1/insight/periods` | insight_web_service | Data | **Real** | DAT-001 (FE mock) |
| `POST /api/v1/insight/certify` | insight_web_service | Data | **Real** | GOV-001 (FE mock) |
| `GET /api/v1/navigation/tree` | navigation_router | System | **Real** | (FE layout) |

### 4.2 Endpoints cần implement (GAP)

| Screen | Endpoint | Domain | Priority | Note |
|--------|----------|--------|----------|------|
| **ACC-001** | `GET /api/cashflow/statement?period=&accountId=` | Cash Flow | **P0** | Expose cashflow_web_service.getCashflowStatement() |
| **ACC-002** | `GET /api/accounts/{id}` | Account | **P0** | Chưa có account domain/entity |
| **ACC-002** | `GET /api/accounts/{id}/transactions` | Account | **P0** | Transaction list |
| **ACC-002** | `POST /api/accounts/{id}/deposit` | Account | P1 | Deposit modal (ACC-002b) |
| **ACC-002** | `POST /api/accounts/{id}/withdraw` | Account | P1 | Withdraw modal (ACC-002c) |
| **DAT-001** | `GET /api/data/readiness/matrix?periodId=` | Data | **P0** | Readiness pack×source matrix |
| **DAT-001** | `GET /api/data/readiness/history?from=&to=` | Data | P1 | Historical readiness |
| **DAT-002** | `POST /api/data/import/bctc` | Data | P1 | (đã có fml.ws.insight.bctcImport, chỉ cần mount) |
| **DAT-003** | `POST /api/data/import/bank` | Data | P2 | Bank statement import |
| **DAT-004** | `POST /api/data/import/ardap` | Data | P2 | AR/AP import |

---

## 5. Business Logic & Calculations

### 5.1 Implemented

| Calculation | Formula | Domain | Test | Status |
|-------------|---------|--------|------|--------|
| **Portfolio Valuation** | Σ(position.marketValue) + cash | Portfolio | test_portfolio_load.py | IMPLEMENTED |
| **Dupont ROE** | (LNST/TS) × (TS/VCSH) × ... | Insight | test_insight_app_service.py | IMPLEMENTED |
| **Altman Z-Score** | 1.2×WC/TA + 1.4×RE/TA + ... | Insight | test_insight_app_service.py | IMPLEMENTED |
| **NPV** | Σ(CFt / (1+r)^t) - C0 | Formula | test_formula_calculation_app_service.py | IMPLEMENTED |
| **WACC** | E/V × Re + D/V × Rd × (1-Tc) | Formula | test_formula_calculation_app_service.py | IMPLEMENTED |
| **Gordon Growth** | D1 / (r - g) | Formula | test_formula_calculation_app_service.py | IMPLEMENTED |

### 5.2 To implement (từ SPEC)

| Calculation | SPEC Section | Domain | Priority | Note |
|-------------|--------------|--------|----------|------|
| **Cash Flow Statement** | ACC-001 §5.2 | Cash Flow | **P0** | Cumulative, breach detection, category breakdown |
| **Account Balance** | ACC-002 §11 | Account | **P0** | totalBalance, pendingBalance, availableBalance |
| **Readiness Score** | DAT-001 §5.2 | Data | **P0** | overallReadyPct, missingPeriodCount |
| **AR/AP Aging** | APAR-001/002 §5.2 | AR/AP | P1 | Current/30/60/90+ buckets |

---

## 6. Test Coverage

### 6.1 Backend tests (pytest)

| Module | Test File | Status | Coverage |
|--------|-----------|--------|----------|
| Portfolio | test_portfolio_load.py | ✓ PASS | 17 tests |
| Cash Flow | test_ffr_cashflow.py | ✓ PASS | CashFlowActual, setting |
| Order | test_ffr_order.py | ✓ PASS | FinancialOrder |
| Insight | test_insight_app_service.py | ✓ PASS | PeriodFact, Dupont, Z-Score |
| Formula | test_formula_calculation_app_service.py | ✓ PASS | NPV, WACC, Gordon, Black-Scholes |
| API | test_p06_api_integration.py | ✓ PASS | sys/enterprise, sys/period, cf/fx-policy |
| Navigation | test_navigation_tree.py | ✓ PASS | nav tree, orphan check |
| **Total** | | **235/241 pass** | **6 pre-existing failures** (health/openapi/lock/formula) |

### 6.2 Frontend tests (VM tests)

| Module | Test Runner | Status | Coverage |
|--------|-------------|--------|----------|
| ACC | run-view-vm-tests.cjs | ✓ PASS (30/30) | All ACC VMs (acc001/002/002b/002c/003) |
| DAT | (same) | ✓ PASS | All DAT VMs (dat001..007, 101..104, 200..202) |
| SET | (same) | ✓ PASS | All SET VMs (set001..004) |
| SYS | (same) | ✓ PASS | All SYS VMs (sys101..106) |
| **Total** | | **26/26 suites pass** | **30 test files** |

### 6.3 Type checking

| Check | Tool | Status | Errors |
|-------|------|--------|--------|
| FE typecheck | vue-tsc (fn.json) | ✓ PASS | 0 view errors (23 runtime/vue-ui pre-existing) |

---

## 7. Mock Data Inventory

### 7.1 Production VMs với mock

| Screen | Mock Location | Mock Type | Size | Note |
|--------|---------------|-----------|------|------|
| ACC-001 | acc001.a.vm.ts:226 | LOCKED_V2 fixture | 9 dòng | prototype fixture |
| ACC-002 | acc002.a.vm.ts:921 | Mock fetch | 13 giao dịch + opening balance | prototype fixture + ALGO fix |
| DAT-001 | dat001.a.vm.ts:412 | Mock matrix | 3 pack × 5 source | prototype fixture |
| DAT-002..007 | (tương tự) | Mock | (chưa kiểm tra chi tiết) | |
| SET-001b..004 | (tương tự) | Mock | | |
| SYS-102..106 | (tương tự) | Mock | | |

### 7.2 Mock replacement plan

**Strategy:** Thay mock bằng real BE endpoint, giữ fixture làm test data (khi BE chưa có dữ liệu thực).

**Approach:**
1. Implement BE endpoint (domain + app service + ws router).
2. Rewire FE VM fetch → HTTP thay mock.
3. Update tests (VM tests dùng fixture, integration tests dùng BE).
4. Remove mock code (sau khi BE + FE integration pass).

---

## 8. Implementation Roadmap (P3-P7)

### P3: Backend Implementation ( Ưu tiên P0)

#### Slice 1: Cash Flow Statement (ACC-001)
- [ ] Expose `/api/v1/ffr/cashflow/statement` (GET) → ffr.ws.cashflow.cashflow_web_service.getCashflowStatement().
- [ ] Implement domain entity: ffr.dom.cashflow.CashFlowStatement (nếu chưa có).
- [ ] Implement app service: ffr.app.cashflow.CashFlowStatementService.
- [ ] Add test: test_ffr_cashflow_statement.py.
- [ ] Rewire ACC-001 FE: acc001.a.vm.ts fetch → HTTP.
- [ ] Update VM test: acc001.a.vm.test.ts.

#### Slice 2: Account Summary (ACC-002)
- [ ] **GAP:** Implement ffr.dom.account.Account entity (thiếu).
- [ ] Implement AccountRepository (interface + in-memory impl).
- [ ] Implement ffr.app.account.AccountService.
- [ ] Expose `/api/v1/ffr/accounts/{id}` (GET) + `/transactions` (GET).
- [ ] Add test: test_ffr_account.py.
- [ ] Rewire ACC-002 FE: acc002.a.vm.ts fetch → HTTP.
- [ ] Update VM test: acc002.a.vm.test.ts.

#### Slice 3: Data Readiness (DAT-001)
- [ ] Implement fml.app.insight.ReadinessService (hoặc mở rộng InsightAppService).
- [ ] Expose `/api/v1/data/readiness/matrix` (GET) + `/history` (GET).
- [ ] Add test: test_data_readiness.py.
- [ ] Rewire DAT-001 FE: dat001.a.vm.ts fetch → HTTP.
- [ ] Update VM test: dat001.a.vm.test.ts.

### P4: Frontend Integration

- [ ] Rewire tất cả FE VMs (26 screens) fetch → real HTTP endpoints.
- [ ] Remove mock code (sau khi BE + FE integration pass).
- [ ] Update VM tests (dùng fixture thay mock).

### P6: Integration Testing

- [ ] Backend: pytest (235 pass → 26 screens coverage).
- [ ] Frontend: VM tests (30/30 pass → real BE).
- [ ] API integration: test_p06_api_integration.py (mở rộng cho ACC/DAT).

### P7: Production Verification

- [ ] Build: npm run build (fn module).
- [ ] Type check: vue-tsc (0 errors).
- [ ] Test suite: pytest + VM tests (all pass).
- [ ] No-mock audit: grep mock/TODO in view/ (target: 0).
- [ ] UTF-8 check: Tất cả file .ts/.py UTF-8, không mojibake.

---

## 9. BLOCKERS & RISKS

### 9.1 Blockers

| Issue | Impact | Mitigation | Owner |
|-------|--------|------------|-------|
| **Account domain chưa có entity** | ACC-002 blocked | Implement ffr.dom.account.Account | P3 Slice 2 |
| **Cashflow statement helper function** | ACC-001 chưa expose HTTP | Mount vào router | P3 Slice 1 |
| **Readiness matrix chưa expose** | DAT-001 mock | Implement ReadinessService | P3 Slice 3 |

### 9.2 Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| **Mock data persist trong production** | Medium | High | Audit + remove sau BE ready |
| **Test coverage thấp** | Low | Medium | Mở rộng pytest + VM tests |
| **Domain gap (Account, AR/AP)** | Medium | High | Implement entities + register gaps |
| **UTF-8 mojibake** | Low | Medium | Encoding check trước commit |

---

## 10. Tiến độ tổng thể

| Phase | Status | Completion | Notes |
|-------|--------|------------|-------|
| **P1** Discovery | ✓ DONE | 100% | Surveyed repo, SPEC, DOMAIN, prototype, BE infra |
| **P2** Migration matrix | ✓ DONE | 100% | Document này |
| **P3** Backend impl | IN_PROGRESS | 0/3 slices | Slice 1 (Cashflow), Slice 2 (Account), Slice 3 (Readiness) |
| **P4** Frontend integration | NOT_STARTED | 0/26 screens | Rewire FE VMs + remove mock |
| **P5** Financial logic | N/A | — | (Đã có trong domain: Dupont, Z-Score, NPV, WACC) |
| **P6** Integration testing | NOT_STARTED | 0% | Pytest + VM tests + API integration |
| **P7** Verification | NOT_STARTED | 0% | Build, typecheck, no-mock audit |

---

## 11. Next Steps (Immediate)

**Current checkpoint:** P2 DONE → P3 START

**Next action:** P3 Slice 1 — Cash Flow Statement

1. Implement BE:
   - Expose `/api/v1/ffr/cashflow/statement` endpoint.
   - Verify domain entity (CashFlowStatement or CashFlowActual).
   - Add test.

2. Rewire FE:
   - Update acc001.a.vm.ts fetch → HTTP.
   - Update VM test.

3. Verify:
   - pytest (cashflow statement test pass).
   - VM test (acc001.a.vm.test.ts pass).
   - Integration test (API call success).

---

**Document owner:** Migration task (P2-P7)  
**Last updated:** 2026-11-15  
**Next review:** After P3 Slice 1 complete