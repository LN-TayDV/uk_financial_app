# UID-001 — Entity Design

**Screen:** KPI Explain Panel (Component)
**Bounded Context:** Analytics Intelligence / KPI Explain (BC-3, BC-5)
**Spec:** `../SPEC.md` §4, §6 · Domain: `../domain/design.md`

---

## Entity: KPIExplain (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| kpiCode | string | required | Mã KPI (e.g., "ROE", "ROA", "DSO") | SPEC §4.2 |
| formulaRef | string | required | Tham chiếu Formula Catalog | SPEC §4.2 |
| value | number | required | Giá trị KPI | API computed |
| unit | string | required | Đơn vị (%, days, x, B VND) | SPEC §4.2 |
| certificationId | string | nullable | Mã chứng nhận (e.g., "#CERT-2026-Q2-001") | GOV-001 |
| scenario | Scenario | required | Actual / Budget / Forecast | SPEC §4.1 |
| inputs | InputComponent[] | required | Khai triển đầu vào | API |
| lineageSteps | LineageStep[] | required | Từng bước tính toán | API |
| asOf | date | required | ISO 8601 timestamp | API |
| paramHash | string | required | ETag for caching | API |

**Invariant:** `lineageSteps` computed from `inputs` via formula chain in FormulaCatalog

---

## Entity: InputComponent

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| componentName | string | required | Tên thành phần (e.g., "LNST") | API |
| value | number | required | Giá trị raw | API |
| source | string | required | Feed code (CFN-001..004) | SPEC §4.3 |
| period | string | required | Kỳ báo cáo (e.g., "Q2/2026") | API |
| formula | string | required | Công thức nguồn | FormulaCatalog |

---

## Entity: LineageStep

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| step | number | required, 1..n | Bước thứ tự | API |
| description | string | required | Mô tả bước (VN) | API |
| formula | string | required | Công thức (EN) | FormulaCatalog |
| result | number | required | Kết quả bước | API |

---

## Value Objects

### KPIIdentity

| Field | Type | Description |
|---|---|---|
| kpiCode | string | Mã KPI |
| kpiName | string | Tên KPI (from FormulaCatalog) |
| formula | string | Công thức gốc |
| unit | string | Đơn vị |

### ParamHash

| Field | Type | Description |
|---|---|---|
| value | string | ETag hash of (kpiCode + period + scenario) |
| computedAt | date | Thời điểm tính |

---

## Enums

### Scenario

| Value | i18n | Description |
|---|---|---|
| Actual | Thuc te | Du lieu da chot |
| Budget | Ngan sach | Du lieu budget |
| Forecast | Du bao | Du lieu forecast |

### Unit

| Value | Description |
|---|---|
| % | Percentage |
| days | Days |
| x | Times (ratio) |
| B VND | Billion VND |

---

## Relationships

```
KPIExplain (aggregate root)
  1──n InputComponent
  1──n LineageStep
  ├── KPIIdentity (value object)
  ├── Scenario (enum)
  └── ParamHash (value object)

InputComponent → Feed Source
  CFN-001 (Financial Balance)
  CFN-002 (Cash Flow / P&L)
  CFN-003 (Working Capital)
  CFN-004 (Debt Schedule)
```

---

## DTOs (from SPEC.md §4.1)

### Request DTOs

| DTO | Fields | Usage |
|---|---|---|
| `ExplainKPIRequest` | kpiCode, periodId, scenario | openKpiExplain() from parent |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `ExplainDTO` | kpiCode, formulaRef, value, unit, certificationId, inputs[], lineageSteps[], asOf, paramHash | GET /analytics/explain |
| `InputComponent` | componentName, value, source, period, formula | nested in ExplainDTO |
| `LineageStep` | step, description, formula, result | nested in ExplainDTO |

---

## KPI Formula Reference (from SPEC.md §4.2)

| KPI Code | Công thức | Unit | BC |
|---|---|---|---|
| ROE | LNST / VCSH BQ × 100 | % | BC-5 |
| ROA | EBIT / Tong tai san BQ × 100 | % | BC-5 |
| NPM | LNST / Doanh thu × 100 | % | BC-5 |
| DSO | No phai thu / Doanh thu × 365 | days | BC-4 |
| DPO | No phai tra / Gia von × 365 | days | BC-4 |
| DIO | Ton kho / Gia von × 365 | days | BC-4 |
| CCC | DSO + DIO − DPO | days | BC-4 |
| ICR | EBIT / Chi phi lai vay | x | BC-6 |
| CR | TSNH / No ngan han | x | BC-6 |
| QR | (TSNH − Ton kho) / No ngan han | x | BC-6 |
| OCF | Dòng tien tu HDKD | B VND | BC-3 |
| FCF | OCF − CapEx | B VND | BC-3 |

---

## Data Source

- **KPI values**: computed from FormulaCatalog (#1-521)
- **Input components**: sourced from CFN feeds (CFN-001..004)
- **Lineage steps**: traced via formula dependency graph in FormulaCatalog
- **BC Reference:** BC-3 (Cash Flow) + BC-4 (Working Capital) + BC-5 (Performance) + BC-6 (Solvency)
- **FormulaCatalog:** authoritative source for all KPI formulas
