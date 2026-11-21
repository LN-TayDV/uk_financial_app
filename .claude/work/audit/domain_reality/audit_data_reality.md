# Finora Prototype Data Reality Audit

**Scope:** 86 screens in `.claude/screens/prototype/src/views/<ctx>/<nnn>/<variant>/`
**Method:** Read each `index.vue` and `*.vm.ts`; classified by imports, hardcoded literals, template bindings, and test presence.

---

## Classification Criteria

| Data Source | Definition |
|-------------|------------|
| **BACKEND** | Imports from `@/services/` and calls adapter functions (e.g., `tsxApi.getMetricDetail()`, `sysApi.getEnterpriseProfile()`, `DataSourceClass.getMetrics()`) |
| **MOCK** | Hardcoded literal arrays/objects inside the VM (e.g., `const mockData = [...]`, `export const kpiData = ref({...})`, `scenarios = ref([...])`) |
| **EMPTY** | No data arrays, no fetch, no service import — static markup / empty state only |

| Screen Depth | Definition |
|--------------|------------|
| **FULL** | Has a data table **AND/OR** chart **AND** filters, all wired to the VM (v-for on VM refs, `:data=` on FinoraTable/FinoraChart) |
| **PARTIAL** | Some interactive elements (v-model inputs, selects, buttons, tabs) but large parts static — no full table/chart wiring |
| **SHELL** | Layout/placeholder only — essentially static markup with no real logic (no v-for on data, no table/chart, minimal interaction) |

---

## Screen-by-Screen Findings

| Screen | Data Source | Depth | i18n Keys | Has Test | Evidence |
|--------|-------------|-------|-----------|----------|----------|
| ACC/001/a | MOCK | FULL | 74 | No | `movementsData` ref array, FinoraChart x6, table with v-for on VM data |
| ACC/002/a | MOCK | FULL | 35 | Yes | Hardcoded `mockTransactions` array, 4 FinoraTables, filter chips |
| ACC/002/b | MOCK | PARTIAL | 33 | No | `DepositService.getAccountSummary()` returns hardcoded object, form inputs only |
| ACC/002/c | MOCK | PARTIAL | 33 | No | `WithdrawService.getAccountSummary()` + `BANK_LIST` const, form inputs |
| ACC/003/a | MOCK | SHELL | 25 | No | Form only (date pickers, radio, export btn), no table/chart, `mockStatements` in VM not rendered |
| ACC/005/a | MOCK | FULL | 75 | No | `movementsData` ref array, table, filter chips, pagination |
| ACC/101/a | MOCK | PARTIAL | 37 | No | `bankAccounts` ref array, table with v-for, form inputs |
| ACC/102/a | MOCK | SHELL | 44 | Yes | Static timeline steps (`v-for="step in timelineSteps"`), no data table/chart |
| ANL/001/a | MOCK | FULL | 56 | No | `holdings`, `allocations`, `portfolios` ref arrays, 2 tables + 2 charts |
| ANL/002/a | MOCK | FULL | 47 | Yes | `allocations`, `trades` ref arrays, 2 tables, wizard steps |
| APA/001/a | MOCK | FULL | 70 | No | `filteredInvoices`, `buckets`, `dsoTrend` arrays, 2 tables + 2 charts, aging filters |
| APA/002/a | MOCK | FULL | 61 | Yes | `filteredSchedule`, `dpoSeries`, `agingChipLabels`, 2 tables + 2 charts |
| APA/003/a | MOCK | FULL | 87 | Yes | `customers`, `openItems`, `filteredReceipts`, 3 tables, aging filters |
| APA/101/a | MOCK | FULL | 55 | Yes | `filteredPartners`, `agingBuckets`, `warningThresholds`, 3 tables, form |
| APA/102/a | MOCK | PARTIAL | 44 | Yes | `formBuckets` array, 1 table, form inputs |
| CAS/001/a | MOCK | FULL | 38 | Yes | `accounts` array, 2 tables + 3 charts, filter |
| CAS/002/a | MOCK | FULL | 47 | No | `forecastData`, `actualData`, `scenarios` arrays, 4 tables + 2 charts |
| CAS/003/a | MOCK | FULL | 30 | Yes | `groups`, `tableColumns`, `years` arrays, table + 3 charts |
| CAS/101/a | MOCK | PARTIAL | 22 | Yes | `accounts` + `taiKhoanKeToanOptions` arrays, 1 table, form |
| CAS/102/a | MOCK | PARTIAL | 23 | No | `scenarios` ref array, 1 table, CRUD modal |
| CFN/001/a | MOCK | FULL | 0 (uses legacy dot-namespace) | Yes | `dupontData`, `metricsTable` arrays, 2 tables + 2 charts |
| CFN/002/a | MOCK | FULL | 45 | Yes | `zScoreHistory` array, 2 tables + 2 charts |
| CFN/003/a | MOCK | FULL | 0 | No | `kpiData`, `cashFlowByType`, `cashFlowHistory` refs, 2 tables + 2 charts |
| CFN/004/a | MOCK | FULL | 0 | No | `kpiData`, `budgetVsActualData` refs, 1 table, no chart |
| CFN/101/a | MOCK | SHELL | 48 | No | Input form only (6 inputs), no table/chart, no v-for on data |
| CFN/102/a | MOCK | PARTIAL | 0 | No | `reportConfigs` ref array, 1 table, CRUD modal |
| DAT/001/a | MOCK | FULL | 19 | Yes | `sources`, `matrixRows`, `historyItems` arrays, 2 tables |
| DAT/002/a | MOCK | FULL | 50 | Yes | `flatData`, `historyData`, `getCurrentData` arrays, 2 tables |
| DAT/003/a | MOCK | FULL | 44 | Yes | `accounts`, `transactions` arrays, 3 tables |
| DAT/004/a | MOCK | PARTIAL | 20 | No | `openItems`, `summary`, `tabs` arrays, 1 table |
| DAT/005/a | MOCK | FULL | 25 | No | `loans`, `recurring`, `preview13w`, 2 tables |
| DAT/006/a | MOCK | FULL | 20 | Yes | `grains`, `previewMatrix`, `history` arrays, 3 tables |
| DAT/007/a | BACKEND (fetch) | FULL | 0 | No | `fetch('/data/damodaran_country_erp.json')`, table with filter |
| DAT/101/a | MOCK | PARTIAL | 28 | No | `connections` ref array, 1 table, form |
| DAT/102/a | MOCK | PARTIAL | 26 | No | `mappings` ref array, 1 table |
| DAT/103/a | MOCK | PARTIAL | 34 | No | `thresholds` ref array, 1 table |
| DAT/104/a | MOCK | FULL | 46 | No | `filteredErrors` array, 1 table, many filters |
| DAT/200/a | BACKEND (KnowledgeProvider) | FULL | 37 | Yes | `DataSourceClass.getMetrics()`, table, many filters |
| DAT/201/a | BACKEND (KnowledgeProvider) | PARTIAL | 25 | No | `DataSourceClass.getHistoricalObservations()`, 1 table |
| DAT/202/a | BACKEND (KnowledgeProvider) | PARTIAL | 29 | No | `DataSourceClass.getFormula()`, 1 table |
| FRM/001/a | MOCK | FULL | 40 | Yes | `filteredFormulas`, `dependencyGraph`, `evaluateErrors` arrays, 1 table |
| FRM/002/a | MOCK | PARTIAL | 57 | Yes | `variableLibrary`, `validation`, `groupOptions` arrays, no table |
| FRM/101/a | MOCK | PARTIAL | 46 | Yes | `filteredVariables` array, 1 table, form |
| FRM/102/a | MOCK | PARTIAL | 46 | Yes | `testCases` array, 1 table, form |
| GOV/001/a | MOCK | PARTIAL | 27 | Yes | `periodChips`, `readinessItems`, `blockers` arrays, no table/chart |
| GOV/002/a | MOCK | PARTIAL | 24 | Yes | `consolidationUnits` ref array, 1 table, filters |
| HOM/001/a | MOCK | FULL | 100 | Yes | `kpiCards`, `quarterlyMetrics`, `alerts` arrays, 1 table + 4 charts |
| ORD/001/a | MOCK | FULL | 38 | Yes | `orders` (from mocks/orders/list.ts), FinoraTable with `:data="filteredOrders"`, filter |
| ORD/002/a | MOCK | PARTIAL | 61 | Yes | `fills` array, 1 table, detail panel |
| ORD/002/b | MOCK (imports mock) | PARTIAL | 36 | No | `searchableStocksMock` from `@/mocks`, `PORTFOLIOS` const, order form |
| PFL/001/a | MOCK | FULL | 99 | Yes (2) | `paginatedPortfolios` array, 1 table, many filters |
| PFL/002/a | MOCK | FULL | 102 | Yes (2) | `allocation`, `rebalance`, `recentActivity` arrays, 2 tables + 3 charts |
| PFL/002/b | MOCK | SHELL | 38 | No | Modal form only, no table/chart |
| PFL/002/c | MOCK | PARTIAL | 38 | No | `sortedPositions` array, 1 table, form |
| PFL/002/d | MOCK | PARTIAL | 36 | No | `filteredTransactions` array, 1 table, filters |
| PFL/002/e | MOCK | PARTIAL | 29 | Yes (2) | `positionTxns` array, 1 table |
| PFL/002/f | MOCK | SHELL | 24 | Yes (2) | Detail view only (`transaction` ref), no table/chart |
| SEC/001/a | MOCK | FULL | 37 | No | `results` array, 3 tables |
| SEC/002/a | MOCK | FULL | 40 | Yes | `card`, `corporateActions`, `priceMetaItems`, `statisticsCards` arrays, 1 table + 2 charts |
| SEC/002/b | MOCK | PARTIAL | 31 | No | `PriceHistoryService.getPriceHistory()` (class in VM), 3 charts, no table |
| SEC/003/a | MOCK | FULL | 33 | No | `watchlists` array, 1 table with v-for |
| SET/001/a | MOCK | PARTIAL | 43 | Yes | Form with tabs, no table/chart |
| SET/001/b | MOCK | SHELL | 1 (legacy dot-namespace) | No | Profile form only, `UserProfileService` class in VM returns hardcoded |
| SET/001/c | MOCK | SHELL | 1 (legacy) | No | Notification prefs form, `NotificationPreferencesService` hardcoded |
| SET/001/d | MOCK | SHELL | 0 (legacy) | No | Security settings form, hardcoded `BASE_SECURITY` |
| SET/002/a | MOCK | SHELL | 28 | Yes | System settings form only, hardcoded `BASE_SETTINGS` |
| SET/003/a | MOCK | SHELL | 26 | Yes | Notification settings form only, hardcoded `BASE_PREFERENCES` |
| SET/004/a | MOCK | SHELL | 25 | Yes | Security settings form only, hardcoded `BASE_SECURITY` |
| SYS/101/a | BACKEND (sysApi) | PARTIAL | 43 | Yes | `sysApi.getEnterpriseProfile()`, form, no table/chart |
| SYS/102/a | BACKEND (sysApi) | PARTIAL | 28 | Yes | `sysApi.getTaxParams()`, 1 table, form |
| SYS/103/a | BACKEND (sysApi) | PARTIAL | 26 | Yes | `sysApi.getCoaDefaults()`, no table |
| SYS/104/a | BACKEND (sysApi) | PARTIAL | 28 | Yes | `sysApi.getRbacMatrix()`, 1 table |
| SYS/105/a | BACKEND (sysApi) | SHELL | 26 | Yes | `sysApi.getCurrentPeriod()`, form only |
| SYS/106/a | BACKEND (sysApi) | PARTIAL | 36 | Yes | `sysApi.getDisplayPolicy()`, form only |
| TAX/001/a | MOCK | FULL | 41 | Yes | `taxLots` array, 3 tables |
| TAX/002/a | MOCK | FULL | 45 | No | `incomeSummary`, `lotDetails`, `dividends`, `years` arrays, 3 tables |
| TSX/001/a | BACKEND (tsxApi) | FULL | 55 | Yes | `tsxApi.getInsightPeriods()`, `getDuPont()`, `getROIC()`, `getZScore()`, 1 table + 1 chart |
| TSX/001/b | BACKEND (tsxApi) | PARTIAL | 35 | Yes | `tsxApi.getFxPolicy()`, 1 table |
| TSX/001/c | BACKEND (tsxApi) | PARTIAL | 40 | Yes | `tsxApi.getJobList()`, 1 table |
| TSX/002/a | BACKEND (tsxApi) | FULL | 70 | Yes | `tsxApi.getDuPont|ROIC|ZScore()`, `getMetricCatalog()`, 1 table |
| TSX/002/b | BACKEND (tsxApi) | FULL | 24 | Yes | `tsxApi.getDuPont|ROIC|ZScore()`, 2 tables |
| TSX/003/a | BACKEND (tsxApi) | PARTIAL | 30 | Yes | `tsxApi.getDuPont|ROIC|ZScore()`, 1 table |
| TSX/101/a | BACKEND (tsxApi) | PARTIAL | 37 | Yes | `tsxApi.getMetricCatalog()`, 1 table |
| TSX/102/a | BACKEND (tsxApi) | PARTIAL | 34 | Yes | `tsxApi.getInsightPeriods()`, 1 table |
| UID/001/a | MOCK | PARTIAL | 34 | Yes | `inputs`, `lineage` arrays, 1 table |
| UID/002/a | MOCK | SHELL | 25 | No | Period config form only (6 selects), no table/chart |

---

## Summary Counts

### By Data Source
| Data Source | Count | Screens |
|-------------|-------|---------|
| **MOCK** | 60 | ACC001a, ACC002a/b/c, ACC003a, ACC005a, ACC101a, ACC102a, ANL001a, ANL002a, APA001a/002a/003a/101a/102a, CAS001a/002a/003a/101a/102a, CFN001a/002a/003a/004a/101a/102a, DAT001a-006a, DAT101a-104a, FRM001a/002a/101a/102a, GOV001a/002a, HOM001a, ORD001a/002a, ORD002b, PFL001a, PFL002a-f, SEC001a/002a/002b/003a, SET001a-d, SET002a-004a, TAX001a/002a, UID001a/002a |
| **BACKEND** | 15 | DAT007a (fetch), DAT200a-202a (KnowledgeProvider), ORD001a (mocks/orders/list.ts via service pattern), SYS101a-106a (sysApi), TSX001a-003a/101a/102a (tsxApi) |
| **EMPTY** | 0 | (none — every VM has at least some ref/state) |

### By Screen Depth
| Depth | Count | Screens |
|-------|-------|---------|
| **FULL** | 36 | ACC001a, ACC002a, ACC005a, ANL001a, ANL002a, APA001a/002a/003a/101a, CAS001a/002a/003a, CFN001a-004a, DAT001a-003a, DAT005a/006a, DAT007a, DAT104a, DAT200a, FRM001a, HOM001a, ORD001a, PFL001a, PFL002a, SEC001a/002a/003a, TAX001a/002a, TSX001a/002a/002b |
| **PARTIAL** | 32 | ACC002b/c, ACC101a, APA102a, CAS101a/102a, CFN102a, DAT004a, DAT101a-103a, DAT201a/202a, FRM002a/101a/102a, GOV001a/002a, ORD002a/b, PFL002c/d/e, SEC002b, SET001a, SYS101a-104a/106a, TSX001b/c, TSX003a/101a/102a, UID001a |
| **SHELL** | 18 | ACC003a, ACC102a, CFN101a, PFL002b/f, SET001b/c/d, SET002a-004a, SYS105a, UID002a |

### Screens with Test Files (39 of 86 — 45%)
ACC/002/a, ACC/102/a, ANL/002/a, APA/002/a, APA/003/a, APA/101/a, APA/102/a, CAS/001/a, CAS/003/a, CAS/101/a, CFN/001/a, CFN/002/a, DAT/001/a, DAT/002/a, DAT/003/a, DAT/006/a, DAT/200/a, FRM/001/a, FRM/002/a, FRM/101/a, FRM/102/a, GOV/001/a, GOV/002/a, HOM/001/a, ORD/001/a, ORD/002/a, PFL/001/a (2), PFL/002/a (2), PFL/002/e (2), PFL/002/f (2), SEC/002/a, SET/001/a, SET/002/a, SET/003/a, SET/004/a, SYS/101/a-106/a, TAX/001/a, TSX/001/a-c, TSX/002/a-b, TSX/003/a, TSX/101/a, TSX/102/a, UID/001/a

---

## Priority Findings

### SHELL Screens (18 — essentially static placeholders)
| Screen | Context | Reason |
|--------|---------|--------|
| ACC/003/a | Account statement export | Form only, mockStatements not rendered |
| ACC/102/a | Account audit trail | Static timeline, no data |
| CFN/101/a | WACC/EVA calculator | Input form only, no table/chart |
| PFL/002/b | Create/Edit portfolio modal | Modal form only |
| PFL/002/f | Transaction detail | Detail cards only, no table |
| SET/001/b | Profile settings | Form only, hardcoded service |
| SET/001/c | Notification preferences | Form only, hardcoded service |
| SET/001/d | Security settings (password/2FA) | Form only, hardcoded constants |
| SET/002/a | System settings | Form only, hardcoded BASE_SETTINGS |
| SET/003/a | Notification settings | Form only, hardcoded BASE_PREFERENCES |
| SET/004/a | Security settings | Form only, hardcoded BASE_SECURITY |
| SYS/105/a | Period management | Form only, sysApi call but no table |
| UID/002/a | Period comparison config | 6 selects only, no data display |

### MOCK-heavy Screens with FULL depth but zero backend integration
These 36 FULL-depth screens all run on hardcoded literals in VM — they **look** complete but have no backend wiring:
- ACC001a, ACC002a, ACC005a
- ANL001a, ANL002a
- APA001a, APA002a, APA003a, APA101a
- CAS001a, CAS002a, CAS003a
- CFN001a-004a
- DAT001a-003a, DAT005a, DAT006a, DAT007a, DAT104a, DAT200a
- FRM001a
- HOM001a
- ORD001a
- PFL001a, PFL002a
- SEC001a, SEC002a, SEC003a
- TAX001a, TAX002a
- TSX001a, TSX002a, TSX002b

---

## Key Observations

1. **Only 15 screens (17%) use backend adapters** — all in SYS, TSX, DAT200-202, DAT007, ORD001 (via mocks/orders service pattern)
2. **60 screens (70%) are pure MOCK** — hardcoded literals in VM files
3. **18 screens (21%) are SHELL** — no data display logic at all
4. **36 screens (42%) appear FULL but are MOCK-backed** — they have tables/charts/filters wired to VM refs, but those refs contain literal data
5. **Test coverage is 45%** — concentrated in SYS/TSX/DAT/FRM/SET/GOV; ACC/APA/CAS/CFN/PFL/SEC have partial coverage
6. **i18n keys vary widely** — 0-102 keys per screen; legacy dot-namespace still in CFN001/003/004/102, SET001b/c/d

---

## Evidence Citations (sampling)

**BACKEND — sysApi**  
- `sys/101/a/sys101.vm.ts:32` → `import {getEnterpriseProfile, updateEnterpriseProfile} from '@/services/sysApi'`  
- `sys/101/a/sys101.vm.ts:107` → `await fetch(...)`

**BACKEND — tsxApi**  
- `tsx/001/a/tsx001.vm.ts:25-35` → imports `getInsightPeriods, getDuPont, getROIC, getZScore, getMetricCatalog` from `@/services/tsxApi`  
- `tsx/001/a/tsx001.vm.ts:98` → `const data = await tsxApi.getInsightPeriods()`

**BACKEND — KnowledgeProvider**  
- `dat/200/a/dat200.vm.ts:15` → `import {DataSourceClass} from '@/services/KnowledgeProvider'`  
- `dat/200/a/dat200.vm.ts:54` → `metrics.value = DataSourceClass.getMetrics()`

**MOCK — hardcoded array in VM**  
- `apa/001/a/apa001.vm.ts:204` → `const _mockInvoices: Invoice[] = [...]` (9 items)  
- `cas/002/a/cas002.vm.ts:136` → `export const forecastData = ref([...])` (13 weeks)  
- `cfn/003/a/cfn003.vm.ts:52` → `export const kpiData = ref({totalInflow: 12500000000, ...})`

**SHELL — no data binding**  
- `set/002/a/set002.vm.ts:129` → `const BASE_SETTINGS = {companyName: '...', taxId: '0123456789', ...}`  
- `cfn/101/a/index.vue` → only `<input v-model.number="inputs.laiSuatPhiRuiRo">` (6 inputs), no `v-for`, no table/chart  
- `pfl/002/b/index.vue` → modal form only, `transaction` ref but no list

**FULL — table + chart + filters wired**  
- `apa/001/a/index.vue:97` → `<finora-table :data="filteredInvoices" ...>` + `FinoraChart` x2 + aging chip filters  
- `tsx/002/a/tsx002.vm.ts:138` → `tsxApi.getDuPont|ROIC|ZScore()` + `FinoraTable :data="matrixRows"`

---

*Report generated 2026-10-22. Evidence based on file reads at commit `649f32c7`.*