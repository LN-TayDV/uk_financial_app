# CAS-102 — Domain Design

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | Cash Flow — Forecast Scenario Settings |
| Sub-domain | Cash Flow & Liquidity Management |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Active Record (CRUD for scenarios) |
| Architecture | Layered |
| Screen mapping | SET-CF-02 → CAS-002 (provides scenario data) |
| Damodaran Refs | BC-14 (scenario stress-testing) |
| Parent screen | 01-phan-he-dong-tien.md |

## 2. Domain Events

| Event | Description |
|---|---|
| `ForecastScenarioCreated` | A new forecast scenario was saved |
| `ForecastScenarioUpdated` | An existing scenario was edited |
| `ForecastScenarioDeleted` | A scenario was deleted |
| `DefaultScenarioChanged` | A different scenario was set as the new default |

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| `TenKichBan` | Scenario display name; unique per organization; used in CAS-002 dropdown (e.g., "Co so", "Than trong Q3", "Lac quan") | CAS-002 |
| `HeSoGiamDoanhThu` | Revenue discount factor (%); reduces AR inflow schedule in forecast. e.g., 10% → DT thuan = DT_plan × 0.9 | CAS-002, BC-14 |
| `SoNgayTreThu` | Additional days added to AR due date; effective delay = SoNgayTreThu × HeSoThanCao; affects DSO | CAS-002, BC-14 |
| `BienDongLaiSuat` | Interest rate change (%); applied to loan cost in forecast; range -10 to +10% | CAS-002 |
| `NguongTienMatAnToan` | Minimum cash threshold; if CAS-002 closing balance < threshold → breach → E2 HOME alert; > 0 mandatory | CAS-002, BC-14 |
| `MacDinh` | Boolean flag; exactly 1 scenario is MacDinh=true per organization; pre-fills in CAS-002 on load | CAS-002 |
| `scenarioId` | UUID internal identifier; used in CAS-002 `/cf/forecast/run` | CAS-002 |
| `HeSoThanCao` | Conservative multiplier for AR delay; e.g., 1.2 × SoNgayTreThu(15) → effective delay = 18 days | CAS-002, BC-14 |

## 4. Value Objects

| VO | Type | Fields / Definition |
|---|---|---|
| `HeSoGiamDoanhThu` | VO | `value: number`, `unit: '%'`, `range: [0, 100]` |
| `SoNgayTreThu` | VO | `value: number`, `unit: 'days'`, `range: [0, 90]` |
| `BienDongLaiSuat` | VO | `value: number`, `unit: '%'`, `range: [-10, 10]` |
| `NguongTienMatAnToan` | VO | `value: number`, `unit: 'VND'`, `range: > 0` |
| `HeSoThanCao` | VO | `value: number`, `range: [1.0, 2.0]`, `description: 'Conservative multiplier for AR delay'` |
| `ScenarioForm` | VO | `tenKichBan: string`, `heSoGiamDoanhThu: number`, `soNgayTreThu: number`, `bienDongLaiSuat: number`, `nguongTienMatAnToan: number`, `heSoThanCao: number`, `macDinh: boolean` |

## 5. Entity & Aggregate Root

**Aggregate Root: `ForecastScenario`**
- Single source of truth for forecast scenario parameters; consumed by CAS-002

| Field | Type | Notes | Range |
|---|---|---|---|
| `scenarioId` | string | UUID; primary key | |
| `organizationId` | string | | |
| `tenKichBan` | string | Display name; unique per org | 1-100 chars |
| `heSoGiamDoanhThu` | number | Revenue discount % | [0, 100] |
| `soNgayTreThu` | number | AR delay in days | [0, 90] |
| `bienDongLaiSuat` | number | Interest rate delta % | [-10, 10] |
| `nguongTienMatAnToan` | number | Minimum cash VND | > 0 |
| `heSoThanCao` | number | Conservative multiplier | [1.0, 2.0] |
| `macDinh` | boolean | Default flag; only 1 per org | |
| `createdAt` | string | ISO timestamp | |
| `updatedAt` | string | ISO timestamp | |

**Unique constraint:** `(organizationId, tenKichBan)` — scenario names are unique per organization

## 6. Business Rules & Invariants

**Effective Inflow Calculation (applied in CAS-002):**

**Revenue Discount:**
```
Thu_hieu_qua(w) = Σ(AR_entry where effectiveDueDate ∈ w) × (1 - HeSoGiamDoanhThu / 100)
```

**Effective AR Due Date (conservative delay):**
```
AR effective due date = AR_entry.dueDate + SoNgayTreThu × HeSoThanCao
→ Inflow is recognized in the Week containing the effective due date
```

**Breach Detection (passes to CAS-002):**
```
∀ date d ∈ [forecast horizon]:
  if ClosingBalance(d) < NguongTienMatAnToan:
    NgayChamNguong = d
    TienThieuHutToiDa = min_d(ClosingBalance(d) - NguongTienMatAnToan)
```

**Validation Rules:**

| Rule | Constraint | Error Message |
|------|-----------|---|
| TenKichBan unique | `NOT EXISTS(scenario WHERE orgId = currentOrg AND tenKichBan = input AND id != input.id)` | "Ten kich ban da ton tai" |
| NguongTienMatAnToan | `> 0` | "Nguong an toan phai > 0" |
| MacDinh cardinality | `COUNT(scenario WHERE macDinh=true) ≤ 1` after save | Backend enforces transactionally |
| HeSoGiamDoanhThu | `∈ [0, 100]` | "Gia tri khong hop le" |
| SoNgayTreThu | `∈ [0, 90]` | "So ngay tre thu khong hop le" |
| BienDongLaiSuat | `∈ [-10, 10]` | "Bien dong lai suat khong hop le" |
| HeSoThanCao | `∈ [1.0, 2.0]` | "He so than cao khong hop le" |

## 7. Domain State (LOCKED scenario)

| State | Description |
|---|---|
| `INITIAL` | Screen loaded |
| `LOADING` | Fetching scenario list |
| `LOADED` | Scenario list displayed |
| `EMPTY` | No scenarios configured |
| `SAVING` | Upsert in progress |
| `ERROR` | Save failed or validation error |

## 8. Domain Service

```typescript
// CAS-102 — ScenarioManagementService

interface ScenarioManagementService {
  // ALGO-CAS-017: List all scenarios for current org
  listScenarios(): Promise<ForecastScenarioDTO[]>

  // ALGO-CAS-018: Create or update scenarios (full list replace — FE manages CRUD)
  upsertScenarios(params: UpdateScenariosCommand): Promise<ForecastScenarioDTO[]>

  // ALGO-CAS-019: Delete a scenario by ID
  deleteScenario(params: { scenarioId: string }): Promise<DeleteResult>

  // ALGO-CAS-020: Set a scenario as the new default (clears previous default)
  setDefault(params: { scenarioId: string }): Promise<ForecastScenarioDTO>
}

interface ForecastScenarioDTO {
  scenarioId: string
  tenKichBan: string
  heSoGiamDoanhThu: number    // 0-100 (%)
  soNgayTreThu: number        // 0-90 (days)
  bienDongLaiSuat: number     // -10 to +10 (%)
  nguongTienMatAnToan: number // VND; > 0
  heSoThanCao: number         // 1.0-2.0
  macDinh: boolean
  createdAt: string
  updatedAt: string
}

interface UpdateScenariosCommand {
  scenarios: ForecastScenarioDTO[]  // Full list replace (FE-side CRUD)
}
```

## 9. Data Lineage

### §6.1 Screen Item Traceability

| Screen Item | Data Source | Field / API | ALGO |
|---|---|---|
| Page title "Kich ban Du bao Dong tien" | Static | I18N: `cas_102_title` |
| Scenario list: scenario card | CAS-102 | `ForecastScenarioDTO[]` |
| Scenario card: Scenario name | CAS-102 | `ForecastScenarioDTO.tenKichBan` |
| Scenario card: Default badge | CAS-102 | `ForecastScenarioDTO.macDinh = true` → "Mac dinh" chip |
| Scenario card: He so giam doanh thu | CAS-102 | `ForecastScenarioDTO.heSoGiamDoanhThu` with % |
| Scenario card: So ngay tre thu | CAS-102 | `ForecastScenarioDTO.soNgayTreThu` with "ngay" |
| Scenario card: Bien dong lai suat | CAS-102 | `ForecastScenarioDTO.bienDongLaiSuat` with +/- % |
| Scenario card: Nguong TM an toan | CAS-102 | `ForecastScenarioDTO.nguongTienMatAnToan` with VND |
| Scenario card: He so than cao | CAS-102 | `ForecastScenarioDTO.heSoThanCao` |
| Button: Them kich ban | CAS-102 | Opens add scenario form |
| Button: Sua | CAS-102 | Opens edit form pre-filled |
| Button: Xoa | CAS-102 | Opens delete confirmation modal |
| Button: Dat mac dinh | CAS-102 | POST set default |
| Button: Luu | CAS-102 | PUT `/settings/cf/scenarios` |
| Form field: Ten kich ban | CAS-102 | `tenKichBan` with uniqueness validation |
| Form field: He so giam doanh thu | CAS-102 | `heSoGiamDoanhThu` slider 0-100% |
| Form field: So ngay tre thu | CAS-102 | `soNgayTreThu` input 0-90 days |
| Form field: Bien dong lai suat | CAS-102 | `bienDongLaiSuat` input -10 to +10% |
| Form field: Nguong TM an toan | CAS-102 | `nguongTienMatAnToan` VND input |
| Form field: He so than cao | CAS-102 | `heSoThanCao` input 1.0-2.0 |
| Form field: Mac dinh checkbox | CAS-102 | `macDinh` boolean |
| Form validation error: Ten kich ban da ton tai | CAS-102 | Unique constraint violation |
| Form validation error: Nguong <= 0 | CAS-102 | `NguongTienMatAnToan` must be > 0 |
| Form validation error: Gia tri khong hop le | CAS-102 | Range constraint violations |
| Delete confirmation modal | CAS-102 | Scenario name displayed |
| Empty state: Chua co kich ban | CAS-102 | No scenarios configured |

### §6.2 Domain Traceability Summary

| Direction | BC / Screen | Data Flow |
|---|---|---|
| **Produces for** | CAS-002 | Full scenario list + default scenario pre-fill |
| **Consumes from** | SET-SYS-01 | Organization context |
| **Traces to** | fn-formula.md §1 | BC-14 scenario stress-testing parameters |

## §36B Canonical Checklist

- [x] **Bounded Context** — Cash Flow — Forecast Scenario Settings (PASS)
- [x] **Sub-domain** — Cash Flow & Liquidity Management, Supporting (PASS)
- [x] **Business Logic Pattern** — Active Record (CRUD for scenarios) (PASS)
- [x] **Entity & Aggregate Root** — ForecastScenario (AR) (PASS)
- [x] **Value Objects** — HeSoGiamDoanhThu, SoNgayTreThu, BienDongLaiSuat, NguongTienMatAnToan, HeSoThanCao, ScenarioForm (PASS)
- [x] **Domain Services** — ScenarioManagementService (listScenarios, upsertScenarios, deleteScenario, setDefault) (PASS)
- [x] **Domain Events** — 4 events (ForecastScenarioCreated/Updated/Deleted, DefaultScenarioChanged) (PASS)
- [x] **Business Rules** — Effective inflow calc, AR delay, breach detection, validation constraints (PASS)
- [x] **Domain State** — State machine (INITIAL/LOADING/LOADED/EMPTY/SAVING/ERROR) (PASS)
- [x] **Data Lineage** — produces for CAS-002; consumes SET-SYS-01 (PASS)
- [x] **Screen Traceability** — §6.1 with 25 items (PASS)
- [x] **Algorithm Index** — §10 with ALGO-CAS-017 through ALGO-CAS-020 (PASS)

### §6.3 I18N Key Coverage

| Key Prefix | Coverage |
|---|---|
| `cas_102_` | All screen labels, scenario form labels |
| `cf_scenario_` | Scenario-specific labels, parameter names |
| `cf_param_` | Parameter labels (heSoGiamDoanhThu, soNgayTreThu, etc.) |
| `cf_default_` | Default scenario labels |
| `cf_threshold_` | Safety threshold labels |
| `common_action_` | Common action labels (add, edit, delete, save, set default) |
| `common_validation_` | Validation error messages |

## §10 Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | Status |
|---|---|---|---|---|
| ALGO-CAS-017 | listScenarios | — | `ForecastScenarioDTO[]` | PASS |
| ALGO-CAS-018 | upsertScenarios | `UpdateScenariosCommand` | `ForecastScenarioDTO[]` | PASS |
| ALGO-CAS-019 | deleteScenario | `scenarioId` | `DeleteResult` | PASS |
| ALGO-CAS-020 | setDefaultScenario | `scenarioId` | `ForecastScenarioDTO` | PASS |
