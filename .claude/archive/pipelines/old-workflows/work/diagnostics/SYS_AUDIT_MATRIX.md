# SYS Group Audit Matrix — 7 Screens (SYS-101..107)

**Date:** 2026-10-20  
**Scope:** All SYS screens in `.claude/screens/SYS/` and prototype in `.claude/screens/prototype/src/views/sys/`

---

## Legend

| Status | Meaning |
|--------|---------|
| **VERIFIED** | Confirmed by source code, domain artifacts, backend endpoint |
| **DERIVED** | Inferred from SPEC/domain design, not independently verified |
| **MOCK** | Uses hardcoded fixture data labeled as mock |
| **UNVERIFIED** | Claimed but no evidence found |
| **DOMAIN_GAP** | Missing domain definition, backend contract, or business rule |

---

## Screen-by-Screen Evaluation

### SYS-101 — Doanh nghiệp & chế độ BCTC (Company & Accounting Standards)

| Aspect | Evidence | Status | Notes |
|--------|----------|--------|-------|
| **Domain** | `domain/design.md` §1-§10: Company singleton, LoaiHinhDN/CheDoKeToan enums, 7 BRs, 3 UCs, 3 ALGOs | **VERIFIED** | Complete DDD design with regulatory mapping (TT 99/2025/TT-BTC) |
| **Ownership** | SYS owns Company aggregate; DAT-002 consumes accountingRegime; SYS-105 consumes fiscalYearStartMonth | **VERIFIED** | Clear boundaries documented in §9 Data Lineage |
| **Navigation** | Menu: Cài đặt → Doanh nghiệp & BCTC; Deep-link: `goToScreen('sys-101')` | **VERIFIED** | Parent = none (hub); Children: SYS-102..107 |
| **Layout** | SPEC §4: SDL-G Form with Sections (Z-CMD/Z-WORK), 3 sections, 4.3 wireframe, 4.4 slots, 4.5 bindings | **VERIFIED** | Canonical SPEC structure |
| **Data** | DTOs: CompanySettingsDTO, CompanyUpdateDTO, MigrateRegimeDTO; Mock in vm.ts `defaultCompanyData` | **MOCK** | No backend integration — uses fixture data |
| **Actions** | Save (PUT), Migrate regime (POST + modal), Cancel; State machine 8 states | **VERIFIED** | Spec complete; vm implements LOADED→DIRTY→SAVING→SAVED |
| **i18n** | SPEC §13: 91 keys vi/en parity; vm.ts has 33 keys (subset) | **VERIFIED (SPEC)** / **PARTIAL (vm)** | vm.ts missing many keys from SPEC |
| **Tests** | No test files found | **MISSING** | No unit, integration, or UI tests |

**Overall:** Domain **VERIFIED**, SPEC **VERIFIED**, Prototype **MOCK**, Tests **MISSING**

---

### SYS-102 — Thuế suất mô hình (Model Tax Rates)

| Aspect | Evidence | Status | Notes |
|--------|----------|--------|-------|
| **Domain** | `domain/design.md`: TaxModelSettings AR, TaxRateVO, VatMethodVO, VatPeriodVO, 4 BRs, 3 UCs, 3 ALGOs, BC-12 | **VERIFIED** | Complete with Damodaran BC-12 mapping |
| **Ownership** | SYS owns TaxModelSettings; CFN-001 consumes taxRate for WACC (1−T) | **VERIFIED** | Data lineage in domain §9 |
| **Navigation** | Parent = SYS-101; Deep-link: `/settings/tax-model` | **VERIFIED** | |
| **Layout** | SPEC §4: SDL-G Form with Sections (Z-CMD/Z-WORK), WACC hint, (1−T) live computed | **VERIFIED** | |
| **Data** | DTOs: TaxModelSettingsDTO, UpdateTaxModelSettingsDTO; Mock in vm.ts `INITIAL_TAX_RATE = 20` | **MOCK** | No backend — fixture only |
| **Actions** | Save (PUT), Cancel; State machine 7 states; (1−T) auto-computed on change | **VERIFIED (SPEC)** / **PARTIAL (vm)** | vm.ts missing (1−T) display and validation |
| **i18n** | SPEC §13: 20 actual + 18 planned keys; vm.ts has 13 keys | **PARTIAL** | vm missing validation, hint, enum keys |
| **Tests** | `sys102.test.ts` exists but minimal | **PARTIAL** | No state machine tests |

**Overall:** Domain **VERIFIED**, SPEC **VERIFIED**, Prototype **PARTIAL/MOCK**, Tests **PARTIAL**

---

### SYS-103 — Tài khoản ngân hàng (Bank Default Settings)

| Aspect | Evidence | Status | Notes |
|--------|----------|--------|-------|
| **Domain** | `domain/design.md`: BankDefaultSettings VO, CashFlowAccountVO, 3 UCs, 3 ALGOs, BC-1 | **VERIFIED** | Clear separation: SYS-103 = default selector; SET-CF-01 = detail config |
| **Ownership** | SYS-103 owns defaultAccountId; consumes CashFlowAccount[] from SET-CF-01 (UPSTREAM); CF-01 consumes default (DOWNSTREAM) | **VERIFIED** | Context contracts in SPEC §14.1 |
| **Navigation** | Parent = SYS-101; Link to SET-CF-01 (upstream); Deep-link: `/settings/bank-default` | **VERIFIED** | |
| **Layout** | SPEC §4: FB-15 SDL-A/T2, Z-CMD/Z-WORK/Z-ACTION, dropdown + empty state + link | **VERIFIED** | |
| **Data** | DTOs: BankDefaultSettingsDTO, CashFlowAccountVO; Mock in vm.ts `bankAccounts` array | **MOCK** | Backend has `/sys/coa-defaults` but not `/sys/bank-default` |
| **Actions** | Save (PUT), Cancel, Link to SET-CF-01; State machine 7 states | **VERIFIED (SPEC)** / **PARTIAL (vm)** | vm.ts missing empty state handling, loading/error states |
| **i18n** | SPEC §13: 17 keys; vm.ts has 8 keys | **PARTIAL** | vm missing error, empty, saved, retry keys |
| **Tests** | No test files found | **MISSING** | |

**Overall:** Domain **VERIFIED**, SPEC **VERIFIED**, Prototype **MOCK/PARTIAL**, Tests **MISSING** → **BEST VERTICAL SLICE CANDIDATE**

---

### SYS-104 — Phân quyền màn hình (Screen Permissions)

| Aspect | Evidence | Status | Notes |
|--------|----------|--------|-------|
| **Domain** | `domain/design.md`: PermissionMatrixVO, ScreenPermissionVO, RoleVO, PermissionLevelVO, 4 BRs, 3 UCs, 5 ALGOs, BC-1 | **VERIFIED** | QTV locked EDIT, session invalidation on change |
| **Ownership** | SYS-104 owns permission matrix; ALL screens consume via RBAC runtime | **VERIFIED** | Downstream = all screens |
| **Navigation** | Parent = SYS-101; Deep-link: `/settings/permissions` | **VERIFIED** | |
| **Layout** | SPEC §4: FB-15 SDL-A/T2, matrix table (7 screens × 4 roles), tri-state cells | **VERIFIED** | |
| **Data** | DTOs: PermissionMatrixDTO, UpdatePermissionMatrixRequest; Mock in SPEC wireframe | **MOCK** | Backend has `/sys/rbac` endpoint |
| **Actions** | Save (PUT + cache invalidation), Cancel, Restore defaults; State machine 8 states | **VERIFIED (SPEC)** / **MISSING (vm)** | No prototype implementation found |
| **i18n** | SPEC §13: 22 keys | **VERIFIED (SPEC)** | No vm.ts exists |
| **Tests** | No test files | **MISSING** | |

**Overall:** Domain **VERIFIED**, SPEC **VERIFIED**, Prototype **MISSING**, Tests **MISSING**

---

### SYS-105 — Kỳ phân tích & báo cáo (Current Period & Data Readiness)

| Aspect | Evidence | Status | Notes |
|--------|----------|--------|-------|
| **Domain** | `domain/design.md`: CurrentPeriodSettingsVO, PeriodVO, DataReadinessVO, 4 UCs, 5 ALGOs, BC-3 | **VERIFIED** | Period from DAT spine (TSX-102), broadcast GLOBAL |
| **Ownership** | SYS-105 owns currentPeriodId; UPSTREAM: DAT period spine; DOWNSTREAM: ALL insight screens | **VERIFIED** | Global broadcast contract |
| **Navigation** | Parent = SYS-101; Header app (P1), Deep-link: `/settings/current-period` | **VERIFIED** | |
| **Layout** | SPEC §4: FB-15 SDL-A/T2, dropdown + readiness badge + annual deadline | **VERIFIED** | |
| **Data** | DTOs: CurrentPeriodSettingsDTO, PeriodVO, DataReadinessVO; No vm.ts found | **MOCK** | Backend has `/sys/period` endpoint |
| **Actions** | Save (PUT + broadcast), Cancel; State machine 7 states | **VERIFIED (SPEC)** / **MISSING (vm)** | No prototype implementation found |
| **i18n** | SPEC §13: 20 keys | **VERIFIED (SPEC)** | No vm.ts exists |
| **Tests** | No test files | **MISSING** | |

**Overall:** Domain **VERIFIED**, SPEC **VERIFIED**, Prototype **MISSING**, Tests **MISSING**

---

### SYS-106 — Cài đặt Ngôn ngữ & Địa phương (Locale Settings Data)

| Aspect | Evidence | Status | Notes |
|--------|--------|--------|-------|
| **Domain** | `domain/design.md`: LocaleDataDTO, LocaleSetting, 14 BRs, 5 UCs, 2 ALGOs, BC-1 | **VERIFIED** | MVP lock vi-VN, 4 format sections, live preview, cache invalidation |
| **Ownership** | SYS-106 owns locale data; UPSTREAM: `/locales/{localeId}.json`; DOWNSTREAM: ALL screens | **VERIFIED** | Supplier to all BCs |
| **Navigation** | Parent = SYS-101; Deep-link: `/settings/locale-data` | **VERIFIED** | |
| **Layout** | SPEC §4: FB-15 SDL-A/T2, 4 sections + live preview panel | **VERIFIED** | |
| **Data** | DTOs: LocaleDataDTO, UpdateLocaleDataRequest; No vm.ts found | **MOCK** | Backend has `/sys/locale` endpoint |
| **Actions** | Save (PUT + cache invalidation), Cancel, Load locale JSON, Toggle active; State machine 7 states | **VERIFIED (SPEC)** / **MISSING (vm)** | No prototype implementation found |
| **i18n** | SPEC §13: 22 keys | **VERIFIED (SPEC)** | No vm.ts exists |
| **Tests** | No test files | **MISSING** | |

**Overall:** Domain **VERIFIED**, SPEC **VERIFIED**, Prototype **MISSING**, Tests **MISSING**

---

### SYS-107 — Ngôn ngữ & định dạng (Locale & Formatting)

| Aspect | Evidence | Status | Notes |
|--------|--------|--------|-------|
| **Domain** | `domain/design.md`: LocaleSettingsVO, CurrencyVO, 4 BRs, 2 UCs, 2 ALGOs, BC-1 | **VERIFIED** | MVP lock: language/date/currency format readonly; only defaultCurrency editable |
| **Ownership** | SYS-107 consumes SYS-106 locale data; owns defaultCurrency; DOWNSTREAM: ALL screens + PDF + SYS-101 | **VERIFIED** | Consumer of SYS-106, supplier to all |
| **Navigation** | Parent = SYS-101; Deep-link: `/settings/locale` | **VERIFIED** | |
| **Layout** | SPEC §4: FB-15 SDL-A/T2, 2 sections (readonly locked + currency dropdown) | **VERIFIED** | |
| **Data** | DTOs: LocaleSettingsDTO, UpdateLocaleSettingsRequest; No vm.ts found | **MOCK** | Backend has `/sys/locale` endpoint |
| **Actions** | Save (PUT + broadcast), Cancel; State machine 7 states | **VERIFIED (SPEC)** / **MISSING (vm)** | No prototype implementation found |
| **i18n** | SPEC §13: 18 keys | **VERIFIED (SPEC)** | No vm.ts exists |
| **Tests** | No test files | **MISSING** | |

**Overall:** Domain **VERIFIED**, SPEC **VERIFIED**, Prototype **MISSING**, Tests **MISSING**

---

## Backend Endpoint Mapping (uk.fn → SYS screens)

| Endpoint | SYS Screen | Status |
|----------|------------|--------|
| `GET/PUT /sys/enterprise` | SYS-101 | **EXISTS** (fixture-backed) |
| `GET/PUT /sys/tax` | SYS-102 | **EXISTS** (fixture-backed) |
| `GET/PUT /sys/coa-defaults` | SYS-103 (partial) | **EXISTS** — provides account list, not defaultAccountId |
| `GET/PUT /sys/rbac` | SYS-104 | **EXISTS** (fixture-backed) |
| `GET/PUT /sys/period` | SYS-105 | **EXISTS** (fixture-backed) |
| `GET/PUT /sys/locale` | SYS-106, SYS-107 | **EXISTS** (fixture-backed) |
| `GET/PUT /sys/bank-default` | SYS-103 | **MISSING** — no dedicated endpoint |

**Key Finding:** Backend endpoints exist for all SYS screens **except SYS-103** (bank default). The `/sys/coa-defaults` provides the account list (CashFlowAccount[]) but there's no endpoint for the singleton `defaultAccountId` setting.

---

## Vertical Slice Selection: SYS-103

**Rationale:**
1. ✅ Domain **VERIFIED** with clear boundaries (SYS-103 = default selector only)
2. ✅ SPEC **VERIFIED** — complete canonical 14 sections
3. ✅ Smallest scope — single dropdown + save/cancel
4. ✅ Upstream dependency (SET-CF-01 / `/sys/coa-defaults`) **EXISTS** in backend
5. ✅ Downstream consumer (CF-01) identified
6. ❌ Missing dedicated backend endpoint for `defaultAccountId` → **DOMAIN_GAP** to address
7. ❌ Prototype is **MOCK/PARTIAL** — needs full implementation
8. ❌ **No tests** — greenfield test opportunity

**Decision:** SYS-103 is the optimal first vertical slice. The DOMAIN_GAP (missing `/sys/bank-default` endpoint) will be documented and the fixture will be explicitly labeled `MOCK` with clear boundary marking.

---

## Domain Ownership Boundaries — Verified

| Subsystem | Owns | Consumes | Notes |
|-----------|------|----------|-------|
| **SYS** | Company (singleton), TaxModelSettings, BankDefaultSettings, PermissionMatrix, CurrentPeriodSettings, LocaleData, LocaleSettings | — | All are singleton settings |
| **DAT** | Period spine (TSX-102), BCTC import (DAT-002) | SYS-101 (accountingRegime), SYS-105 (currentPeriodId) | DAT-002 remaps on regime change |
| **SET** | SET-CF-01 (bank account details), SET-TS-02 (period spine) | SYS-103 (defaultAccountId ← SET-CF-01) | SET-CF-01 upstream for SYS-103 |
| **CFN** | WACC, NPV models | SYS-102 (taxRate for 1−T), SYS-101 (company header) | |
| **CAS** | Cash flow forecast | SYS-103 (defaultAccountId for CF-01), SYS-101 (company) | |
| **ALL** | — | SYS-104 (RBAC), SYS-105 (period), SYS-106/107 (locale) | Global consumers |

---

## Next Actions

1. **Immediate:** Implement SYS-103 vertical slice
   - Wire prototype to existing `/sys/coa-defaults` for account list
   - Create labeled MOCK fixture for `defaultAccountId` (mark DOMAIN_GAP)
   - Implement full state machine (LOADING/LOADED/DIRTY/SAVING/SAVED/ERROR)
   - Add i18n keys from SPEC §13 to vm.ts
   - Write unit tests for vm state machine
   - Run typecheck + build

2. **After SYS-103 verified:** Apply pattern to SYS-102 (similar form pattern, has backend endpoint)

3. **Parallel:** Implement missing prototypes for SYS-104, 105, 106, 107

4. **Backend gap:** Document `/sys/bank-default` endpoint requirement for SYS-103 persistence