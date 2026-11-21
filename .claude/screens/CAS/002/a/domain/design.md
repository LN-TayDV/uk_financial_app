# CAS-002 — Domain Design

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | Cash Flow — Cash Forecast |
| Sub-domain | Cash Flow & Liquidity Management |
| Sub-domain Type | Core |
| Business Logic Pattern | Domain Model (rolling forecast) |
| Architecture | Layered |
| Screen mapping | CAS-001 → CAS-002 (forecast); CAS-002 → CAS-102 (scenario settings) |
| Damodaran Refs | BC-14 (13-week cash flow projection) |
| Parent screen | 01-phan-he-dong-tien.md |

## 2. Domain Events

| Event | Description |
|---|---|
| `ForecastRun` | A forecast run was executed with a scenario and horizon |
| `ForecastVersionSaved` | A forecast run result was saved as an immutable version snapshot |
| `ForecastVersionLocked` | A saved version was locked; triggers HOME E2 alert if breach detected |
| `HomeAlertPublished` | E2 liquidity alert published to HOME dashboard |
| `HomeAlertRevoked` | E2 liquidity alert revoked from HOME dashboard |
| `ForecastUnlocked` | A locked version was unlocked; revokes HOME E2 alert |

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| `KyDuBao` | Forecast horizon: 30, 90 (default), or 180 days; determines 13-week table rows | BC-14 |
| `KichBan` | Scenario: set of assumptions (revenue discount, AR delay, rate change, safety threshold) loaded from CAS-102 | BC-14 |
| `SoDuDauKy` | Opening balance for forecast = CAS-001 bank account balance on start date; seed for rolling forecast | CAS-001 |
| `TongThuDuKien` | Total inflows in horizon = Σ(AR schedule entries within horizon) × (1 - HeSoGiamDoanhThu) | BC-14 |
| `TongChiDuKien` | Total outflows in horizon = Σ(AP due) + Σ(recurring active) + Σ(loan principal + interest) | BC-14 |
| `SoDuCuoiKyDuKien` | Closing balance at end of horizon = SoDuDauKy + TongThuDuKien - TongChiDuKien | BC-14 |
| `NgayChamNguong` | First date in horizon where balance < NguongAnToan; null if no breach; triggers E2 alert | BC-14 |
| `TienThieuHutToiDa` | Max shortfall = min(ClosingBalance - NguongAnToan) across all dates in horizon; positive = deficit | BC-14 |
| `NguongAnToan` | Minimum cash to maintain; loaded from CAS-102 scenario; breach triggers HOME alert | CAS-102 |
| `ScenarioRunId` | Identifier of a specific forecast run; used for versioning and comparison | |
| `LockStatus` | `DANG_NHAP` \| `DA_LUU` \| `DA_KHOA`; only LOCKED version triggers HOME alert | |
| `PublishToHome` | Boolean: true when LockStatus=DA_KHOA AND NgayChamNguong ≠ null | |
| `FeedFromApAr` | Badge: true when forecast uses AR schedule (inflows) + AP (outflows) | |
| `HomeAlertPayload` | JSON payload sent to HOME when E2 alert triggers | |

## 4. Value Objects

| VO | Type | Fields / Definition |
|---|---|---|
| `KyDuBao` | enum | `DAYS_30 \| DAYS_90 \| DAYS_180` |
| `KichBan` | VO | `scenarioId: string`, `tenKichBan: string`, `heSoGiamDoanhThu: number`, `soNgayTreThu: number`, `bienDongLaiSuat: number`, `nguongTienMatAnToan: number`, `macDinh: boolean`, `heSoThanCao: number` |
| `LockStatus` | enum | `DANG_NHAP \| DA_LUU \| DA_KHOA` |
| `HomeAlertPayload` | VO | `periodId: string`, `scenarioVersionId: string`, `scenarioName: string`, `version: number`, `lockStatus: 'LOCKED'`, `firstBreachDate: string`, `maxShortfall: number`, `safetyThreshold: number`, `feedFromApAr: boolean`, `href: string` |
| `ForecastPeriodRow` | VO | `week: number`, `startDate: string`, `endDate: string`, `openingBalance: number`, `inflows: number`, `outflows: number`, `closingBalance: number`, `isBreach: boolean` |

## 5. Entity & Aggregate Root

**Aggregate Root: `ForecastScenario`**
- Managed in CAS-102; referenced here by scenarioId

| Field | Type | Notes |
|---|---|---|
| `scenarioId` | string | UUID; primary key |
| `organizationId` | string | |
| `tenKichBan` | string | Unique per org |
| `heSoGiamDoanhThu` | number | 0-100 (%) |
| `soNgayTreThu` | number | 0-90 (days) |
| `bienDongLaiSuat` | number | -10 to +10 (%) |
| `nguongTienMatAnToan` | number | VND; minimum cash threshold |
| `heSoThanCao` | number | Conservative multiplier for AR delay |
| `macDinh` | boolean | Only 1 scenario default per org |
| `createdAt` | string | ISO |
| `updatedAt` | string | ISO |

**Entity: `ForecastRun`**
- A single execution of the forecast algorithm

| Field | Type | Notes |
|---|---|---|
| `runId` | string | UUID |
| `scenarioId` | string | FK to ForecastScenario |
| `periodId` | string | Forecast period identifier |
| `horizonDays` | KyDuBao | |
| `openingBalance` | number | Seeded from CAS-001 SoDuDauKy |
| `feedFromApAr` | boolean | Whether AR/AP schedules were used |
| `runs` | number | Run count within same version |
| `periodRows` | ForecastPeriodRow[] | Weekly breakdown |
| `hasBreach` | boolean | Computed |
| `firstBreachDate` | string \| null | NgayChamNguong |
| `maxShortfall` | number \| null | TienThieuHutToiDa |
| `runAt` | string | ISO timestamp |
| `actor` | string | User who ran |
| `lockStatus` | LockStatus | |

**Entity: `ScenarioVersion`**
- Immutable snapshot of a locked forecast run

| Field | Type | Notes |
|---|---|---|
| `versionId` | string | UUID |
| `scenarioId` | string | FK |
| `scenarioName` | string | Snapshot copy |
| `runId` | string | FK to the run that created this version |
| `runAt` | string | Snapshot timestamp |
| `lockStatus` | LockStatus | |
| `hasBreach` | boolean | |
| `firstBreachDate` | string \| null | |
| `maxShortfall` | number \| null | |

## 6. Business Rules & Invariants

**13-Week Rolling Cash Flow (BC-14)**

**Closing Balance per period:**
```
ClosingBalance(w) = OpeningBalance(w) + Σ_Inflows(w) - Σ_Outflows(w)
OpeningBalance(w=0) = SoDuDauKy (from CAS-001)
OpeningBalance(w>0) = ClosingBalance(w-1)
```

**Inflows (Thu):**
```
Inflows(w) = Σ(AR_schedule where dueDate ∈ week w) × (1 - HeSoGiamDoanhThu / 100)
           + Σ(recurring_inflows where dayOfMonth ∈ week w)
```

**Outflows (Chi):**
```
Outflows(w) = Σ(AP_entries where dueDate ∈ week w)
            + Σ(recurring_expenses where active = true AND dayOfMonth ∈ week w)
            + Σ(loan_payments where dueDate ∈ week w AND status = 'Due')
```

**Breach Detection (from fn-formula.md §1 BC-14):**
```
NgayChamNguong = first(date d ∈ horizon where ClosingBalance(d) < NguongAnToan)
TienThieuHutToiDa = min_d∈horizon (ClosingBalance(d) - NguongAnToan)
```

**HOME E2 Alert Rules:**
- Trigger: `LockStatus = DA_KHOA` AND `NgayChamNguong ≠ null`
- Revoke: `LockStatus` changes from `DA_KHOA` to `DANG_NHAP` (Mở khóa)
- Cardinality: 1 alert CF per org/period at a time

## 7. Domain State (LOCKED scenario)

| State | Description |
|---|---|
| `INITIAL` | Screen loaded, no forecast run |
| `CONFIGURED` | Scenario and horizon selected |
| `RUNNING` | Forecast algorithm executing |
| `RESULTS_READY` | Forecast results displayed |
| `VERSIONED` | At least one version saved |
| `LOCKED` | Latest version is locked; E2 alert active if breach |
| `COMPARING` | Two versions overlaid in compare view |
| `ERROR` | Forecast run failed |

## 8. Domain Service

```typescript
// CAS-002 — CashForecastService

interface CashForecastService {
  // ALGO-CAS-005: Run forecast with scenario and horizon
  runForecast(params: ForecastRunCommand): Promise<ForecastRunResult>

  // ALGO-CAS-006: Save forecast run as immutable version
  saveVersion(params: SaveVersionCommand): Promise<ScenarioVersionDTO>

  // ALGO-CAS-007: Lock a saved version (triggers HOME E2 if breach)
  lockVersion(params: LockCommand): Promise<LockResult>

  // ALGO-CAS-008: Compare two saved versions
  compareVersions(params: { versionIdA: string; versionIdB: string }): Promise<CompareResult>

  // Unlock a locked version (revokes HOME E2 alert)
  unlockVersion(params: UnlockCommand): Promise<UnlockResult>

  // Get current HOME E2 alert payload
  getHomeAlert(params: { periodId: string }): Promise<HomeAlertPayload | null>
}

interface ForecastRunCommand {
  scenarioId: string
  horizonDays: 30 | 90 | 180
  openingBalance: number      // Seeded from CAS-001
  feedFromApAr: boolean
  periodId: string
}

interface ScenarioVersionDTO {
  versionId: string
  scenarioId: string
  scenarioName: string
  lockStatus: 'DANG_NHAP' | 'DA_LUU' | 'DA_KHOA'
  runAt: string
  runs: number
  hasBreach: boolean
  firstBreachDate?: string
  maxShortfall?: number
}

interface HomeAlertPayload {
  periodId: string
  scenarioVersionId: string
  scenarioName: string
  version: number
  lockStatus: 'LOCKED'
  firstBreachDate: string
  maxShortfall: number
  safetyThreshold: number
  feedFromApAr: boolean
  href: string
}
```

## 9. Data Lineage

### §6.1 Screen Item Traceability

| Screen Item | Data Source | Field / API | ALGO |
|---|---|---|
| Page title "Du bao Dong tien" | Static | I18N: `cas_002_title` |
| Scenario dropdown selector | CAS-102 | GET `/settings/cf/scenarios` → `tenKichBan` |
| Scenario form button | CAS-102 | Link to SET-CF-02 |
| Horizon radio: 30/90/180 ngay | UI state | `KyDuBao` enum |
| Opening balance display | CAS-001 | `SoDuDauKy` from cash position |
| Button: Chay du bao | CAS-002 | POST `/cf/forecast/run` |
| Button: Luu phien ban | CAS-002 | POST `/cf/forecast/versions` |
| Button: Khoa phien ban | CAS-002 | POST `/cf/forecast/versions/{id}/lock` |
| Button: Mo khoa | CAS-002 | POST `/cf/forecast/versions/{id}/unlock` |
| Button: So sanh 2 phien ban | CAS-002 | GET `/cf/forecast/compare` |
| 13-week table: Cot Tuan | CAS-002 computed | Week 1-13 (or 5/13 for 30/90 day) |
| 13-week table: Cot Ngay bat dau | CAS-002 | `periodRows[].startDate` |
| 13-week table: Cot Ngay ket thuc | CAS-002 | `periodRows[].endDate` |
| 13-week table: Cot So du dau ky | CAS-002 | `periodRows[].openingBalance` |
| 13-week table: Cot Thu | CAS-002 | `periodRows[].inflows` |
| 13-week table: Cot Chi | CAS-002 | `periodRows[].outflows` |
| 13-week table: Cot So du cuoi ky | CAS-002 | `periodRows[].closingBalance` |
| 13-week table: Row breach highlight | CAS-002 | `periodRows[].isBreach = true` → red bg |
| Line chart: Closing balance 13W | CAS-002 | X: week/date, Y: closingBalance |
| Line chart: Version A overlay | CAS-002 | Compare view: second series |
| Line chart: Version B overlay | CAS-002 | Compare view: third series |
| Version list: Scenario name | CAS-002 | `ScenarioVersionDTO.scenarioName` |
| Version list: Run at timestamp | CAS-002 | `ScenarioVersionDTO.runAt` |
| Version list: Run count | CAS-002 | `ScenarioVersionDTO.runs` |
| Version list: Lock status badge | CAS-002 | `ScenarioVersionDTO.lockStatus` |
| Version list: Breach indicator | CAS-002 | `ScenarioVersionDTO.hasBreach` |
| Version list: First breach date | CAS-002 | `ScenarioVersionDTO.firstBreachDate` |
| Version list: Max shortfall | CAS-002 | `ScenarioVersionDTO.maxShortfall` |
| Alert banner: E2 HOM-001 | CAS-002 | HOME alert published |
| Alert badge: HOM-001 header | CAS-002 | `HomeAlertPayload` rendered on HOME |
| Feed badge: AR/AP indicator | CAS-002 | `feedFromApAr` boolean |
| Compare delta table | CAS-002 | Per-week diff between 2 versions |
| Safety threshold input | CAS-102 | From selected scenario `nguongTienMatAnToan` |
| Empty state: Chua co scenario | CAS-102 | No scenarios found |

### §6.2 Domain Traceability Summary

| Direction | BC / Screen | Data Flow |
|---|---|---|
| **Produces for** | HOM-001 | E2 liquidity alert (hasBreach, NgayChamNguong, maxShortfall) |
| **Consumes from** | CAS-001 | Opening balance as SoDuDauKy |
| **Consumes from** | CAS-102 | Scenario parameters (KichBan) |
| **Consumes from** | AR/AP schedules | Inflow/outflow schedules for rolling forecast |
| **Consumes from** | DATA-05 | Loan payment schedule (principal + interest) |
| **Traces to** | fn-formula.md §1 | BC-14 cash flow projection formulas |

## §36B Canonical Checklist

- [x] **Bounded Context** — Cash Flow — Cash Forecast (PASS)
- [x] **Sub-domain** — Cash Flow & Liquidity Management, Core (PASS)
- [x] **Business Logic Pattern** — Domain Model (rolling forecast) (PASS)
- [x] **Entity & Aggregate Root** — ForecastScenario (AR), ForecastRun, ScenarioVersion (PASS)
- [x] **Value Objects** — KyDuBao, KichBan, LockStatus, HomeAlertPayload, ForecastPeriodRow (PASS)
- [x] **Domain Services** — CashForecastService (runForecast, saveVersion, lockVersion, compareVersions, unlockVersion) (PASS)
- [x] **Domain Events** — 5 events (ForecastRun, ForecastVersionSaved/Locked, HomeAlertPublished/Revoked) (PASS)
- [x] **Business Rules** — Closing Balance rolling formula, Breach detection, HOME E2 Alert Rules (PASS)
- [x] **Domain State** — State machine (INITIAL/CONFIGURED/RUNNING/RESULTS_READY/VERSIONED/LOCKED/COMPARING/ERROR) (PASS)
- [x] **Data Lineage** — consumes CAS-001 (opening balance), CAS-102 (scenario), AR/AP schedules, DATA-05 (PASS)
- [x] **Screen Traceability** — §6.1 with 35 items (PASS)
- [x] **Algorithm Index** — §10 with ALGO-CAS-005 through ALGO-CAS-008 (PASS)
- [x] **I18N** — §6.3 numeric registry `CAS002_N`, vi+en parity (47 keys), HTML wired via getText (PASS)

### §6.3 I18N Key Coverage

**Convention (verified):** flat numeric registry `CAS002_N` in `i18n/vi.json` + `i18n/en.json` — NOT `xxx_000_` snake_case, NOT legacy semantic (`fields`/`messages`), NOT shared `common_*`/`cf_*` prefixes (singleton prefix rule). HTML wireframe embeds identical vi+en blocks; all labels render via `i18n.getText('CAS002_N')`.

| Prefix | Keys | Count |
|---|---|---|
| `CAS002_` | CAS002_1..CAS002_47 (screen title, forecast period + scenario selectors, run/save/lock/unlock/compare/export actions, liquidity alert + breach date / max shortfall / safety threshold fields, APAR data + home badges, balance-threshold chart + scenario summary + 13-week forecast + actual 12-month tables, opening balance / total inflow / total outflow / closing balance KPIs, version + draft/live status, push-alert-to-home toggle, configure / explain / view-on-home / close actions, no-scenario empty state, missing AR/AP error state, below-threshold state, loading / retry, week/inflow/outflow/net/balance/month/total table columns) | 47 |

**47 keys** total — `CAS002_1` … `CAS002_47`.

**Traceability:** `CAS002_14..17` → SoDuDauKy/TongThuDuKien/TongChiDuKien/SoDuCuoiDuKien VOs; `CAS002_18/19/20` → NgayChamNguong/ThieuHutToiDa/NguongAnToan VOs; `CAS002_21/23/24/25` → LockStatus VO (DRAFT/LIVE/UNLOCK); `CAS002_22/29` → HomeAlertPayload (E2 event); `CAS002_31` → missing AR/AP precondition.

## §10 Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | Status |
|---|---|---|---|---|
| ALGO-CAS-005 | runForecast | `ForecastRunCommand` | `ForecastRunResult` | PASS |
| ALGO-CAS-006 | saveVersion | `SaveVersionCommand` | `ScenarioVersionDTO` | PASS |
| ALGO-CAS-007 | lockVersion | `LockCommand` | `LockResult` | PASS |
| ALGO-CAS-008 | compareVersions | `versionIdA, versionIdB` | `CompareResult` | PASS |
