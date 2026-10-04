# CFN-004 — Entity Design

**Screen:** Buồng Chỉ huy Chiến lược
**Bounded Context:** CFO Analytics — BC-3 (FCFF/EVA) + BC-5 (DDM/Dupont)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: StrategicSimulation (Aggregate Root / View Model)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Simulation identity | system |
| organizationId | UUID | required | Tổ chức | system |
| simulationType | SimulationType | required | WC_WHATIF / CAPITAL_STRUCTURE | user tab |
| baselinePeriodId | string | required | Kỳ baseline (SET-SYS-05) | UC-CFO-041 |
| assumptions | SimulationAssumptions | required | Giả định sliders | user input |
| results | SimulationResults | computed | Kết quả mô phỏng | UC-CFO-041 |
| heatmapData | number[][] | computed | DSO × DPO sensitivity grid | UC-CFO-041 |
| deXuatChienLuoc | string[] | computed | Gợi ý rule-based VN | UC-CFO-041 |
| createdAt | datetime | required | Ngày tạo | system |
| runBy | UUID | required | Actor | system |

---

## Entity: SimulationAssumptions

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| giaDinhDSO | number | [baseline-30, baseline+30] | Giả định DSO (ngày) | user slider |
| giaDinhDPO | number | [baseline-30, baseline+30] | Giả định DPO (ngày) | user slider |
| giaDinhTyLeVay | number | [0, 0.80] | Tỷ lệ nợ/(nợ+VCSH) | user slider |
| ebitStress | number | -0.5 to 0 | % giảm EBIT (VD: -0.1 = -10%) | user input |
| scenarioId | string | nullable | Kịch bản Phase5 preset | user selection |

---

## Entity: SimulationResults

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Results identity | system |
| simulationId | UUID | FK, required | Parent StrategicSimulation | FK |
| roeMoPhong | Percentage | computed | ROE sau mô phỏng | UC-CFO-041 |
| waccMoPhong | Percentage | computed | WACC sau mô phỏng | UC-CFO-041 |
| fcfeMoPhong | MonetaryAmount[] | per period | FCFE mô phỏng | UC-CFO-041 |
| economicSpread | number | computed | ROE - WACC (điểm %) | UC-CFO-041 |
| maxApv | MonetaryAmount | nullable | Max APV từ Phase5 tab | UC-CFO-042 |
| deltaNwc | MonetaryAmount | computed | ΔNWC từ baseline | UC-CFO-041 |
| comparisonTable | ComparisonRow[] | for Cơ sở vs Mô phỏng | Bảng so sánh | UC-CFO-042 |

---

## Entity: StrategicPlan

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| planId | UUID | PK, auto | Plan identity | system |
| simulationId | UUID | FK, required | Parent simulation | FK |
| planName | string | required | Tên kế hoạch | user input |
| assumptions | SimulationAssumptions | snapshot | Giả định đã lưu | UC-CFO-043 |
| results | SimulationResults | snapshot | Kết quả đã lưu | UC-CFO-043 |
| deXuatChienLuoc | string[] | snapshot | Gợi ý đã lưu | UC-CFO-043 |
| status | PlanStatus | default SAVED | SAVED / APPROVED | UC-CFO-043 |
| createdAt | datetime | required | Ngày tạo | system |
| updatedAt | datetime | required | Ngày cập nhật | system |

---

## Value Objects

### GiaDinhDSO

| Field | Type | Description |
|---|---|---|
| value | number | Giả định DSO (ngày) |
| baseline | number | DSO baseline từ BCTC |
| delta | number | GiaDinhDSO - baseline |
| limit | string | [baseline-30, baseline+30] |

### GiaDinhDPO

| Field | Type | Description |
|---|---|---|
| value | number | Giả định DPO (ngày) |
| baseline | number | DPO baseline từ BCTC |
| delta | number | GiaDinhDPO - baseline |

### GiaDinhTyLeVay

| Field | Type | Description |
|---|---|---|
| value | number | Tỷ lệ nợ/(nợ+VCSH) |
| equityRatio | number | 1 - value |
| limit | string | [0%, 80%] |

### ROEMoPhong

| Field | Type | Description |
|---|---|---|
| value | number | ROE sau mô phỏng (%) |
| baseline | number | ROE baseline |
| delta | number | Δ ROE |

### WACCMoPhong

| Field | Type | Description |
|---|---|---|
| value | number | WACC sau mô phỏng (%) |
| baseline | number | WACC baseline (SET-CFN-101) |
| delta | number | Δ WACC |

### FCFEMoPhong

| Field | Type | Description |
|---|---|---|
| values | MonetaryAmount[] | FCFE per period sau mô phỏng |
| baselineValues | MonetaryAmount[] | FCFE baseline |
| deltaValues | MonetaryAmount[] | Δ FCFE |
| source | string | BC-3 #166 |

### ScenarioId (Phase5)

| Field | Type | Description |
|---|---|---|
| value | string | Bộ giả định Phase5 (#456-495) |
| label | string | Tên kịch bản |
| presets | object | Ebit stress, APV preset |

### EbitStress

| Field | Type | Description |
|---|---|---|
| value | number | % giảm EBIT (VD: -0.1 = -10%) |
| label | string | "Stress EBIT %" |
| source | string | BC-3 #488 |

### MaxApv

| Field | Type | Description |
|---|---|---|
| value | MonetaryAmount | Maximum Adjusted Present Value |
| formula | string | APV = V_unlevered + V_tax_shield |
| source | string | BC-3 #493 |

### HeatmapNhay

| Field | Type | Description |
|---|---|---|
| grid | number[][] | DSO × DPO sensitivity matrix |
| outputMetric | string | ROE at each cell |
| range | string | ±10% of baseline |
| rows | number[] | DSO values |
| cols | number[] | DPO values |

### DeXuatChienLuoc

| Field | Type | Description |
|---|---|---|
| items | string[] | Bullet points tiếng Việt |
| category | string | WC / CAP_STRUCTURE / BOTH |
| source | string | Rule-based engine |

---

## Enums

### SimulationTypeEnum

| Value | i18n | Description |
|---|---|---|
| WC_WHATIF | WC what-if | Tab 1: Working Capital simulation |
| CAPITAL_STRUCTURE | Co cau von / APV | Tab 2: Capital structure & APV |

### PlanStatusEnum

| Value | i18n | Description |
|---|---|---|
| SAVED | Da luu | Kế hoạch đã lưu |
| APPROVED | Da duyet | CFO phê duyệt |

---

## Relationships

```
StrategicSimulation (aggregate root / view model)
  1──n SimulationResults
  1──n StrategicPlan
  ├── SimulationAssumptions (value object)
  ├── GiaDinhDSO, GiaDinhDPO, GiaDinhTyLeVay (value objects)
  ├── ROEMoPhong, WACCMoPhong, FCFEMoPhong (computed value objects)
  ├── EbitStress, MaxApv, HeatmapNhay (value objects)
  ├── DeXuatChienLuoc (value object)
  └── Data sources: B01/B02 (WC), SET-CFN-101 (WACC), CFN-003 (projects)
```

---

## DTOs (from SPEC.md §9)

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `PlanQuery` | organizationId | GET /cfo/command/plans |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `SimulateResult` | roeMoPhong, waccMoPhong, fcfeMoPhong[], economicSpread, heatmap[][], deXuatChienLuoc[], maxApv? | SimulationResults |
| `StrategicPlanDTO` | planId, planName, assumptions, results, deXuatChienLuoc[], status, createdAt, updatedAt | StrategicPlan |
| `ComparisonResult` | baselineRow[], simulationRow[], deltaRow[] | UC-CFO-042 |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `SimulateCommand` | giaDinhDSO, giaDinhDPO, giaDinhTyLeVay, ebitStress?, scenarioId? | POST /cfo/command/simulate |
| `SavePlanCommand` | planName, simulationId, assumptions, results, deXuatChienLuoc | POST /cfo/command/save-plan |
| `DeletePlanCommand` | planId | DELETE /cfo/command/plans/{id} |

---

## Data Source

- **B01 BCTC**: Total Assets, Equity, Debt → NWC, D/E baseline
- **B02 BCTC**: Revenue, COGS, EBIT → DSO, DPO, ROE baseline
- **SET-CFN-101**: WACC params (Re, Rd, T) → WACC simulation
- **CFN-003**: Investment projects for APV scenarios
- **APAR**: DSO baseline from AR aging; DPO baseline from AP aging
- **BC Reference:** BC-3 (FCFF/FCFE #119/#120/#165/#166, WACC #88, EVA #141, APV #456-495)
