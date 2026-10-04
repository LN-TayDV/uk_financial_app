# UID-001 — Domain Design

**Screen:** UID-001 — KPI Explain Panel
**Bounded Context:** Analytics Intelligence / KPI Explain (Supporting — Domain Service)
**Damodaran Refs:** BC-5, BC-4, BC-6, BC-3

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `KPIExplain` | Panel giải thích KPI: công thức + inputs + calculation lineage |
| `FormulaRef` | Tham chiếu đến Formula Catalog (FRM) |
| `InputComponent` | Thành phần đầu vào: tên, giá trị, nguồn, kỳ, công thức |
| `LineageStep` | Bước tính toán: mô tả + công thức + kết quả |
| `CertificationId` | Mã chứng nhận dữ liệu KTT sign-off |
| `paramHash` | Hash tham số (ETag) để cache |

## Use Cases

### UC-UID-001: Open KPI Explain Panel
**Trigger:** Click KPI card hoặc icon `?` / `i`
**Flow:** `POST /analytics/kpi/explain` → render `ExplainDTO`

### UC-UID-002: Navigate to Source Screen
**Trigger:** Click source link trong Input Breakdown
**Flow:** Navigate to source screen (CFN-001/002/003/004)

## KPI Formulas (Damodaran BC)

| KPI | Formula | BC |
|-----|---------|-----|
| ROE | `LNST / VCSH_BQ × 100` | BC-5 |
| ROA | `EBIT / Tổng tài sản BQ × 100` | BC-5 |
| NPM | `LNST / Doanh thu × 100` | BC-5 |
| DSO/DPO/DIO | `Nợ / (Doanh thu hoặc Giá vốn) × 365` | BC-4 |
| CCC | `DSO + DIO − DPO` | BC-4 |
| ICR | `EBIT / Chi phí lãi vay` | BC-6 |
| CR | `TSNH / Nợ ngắn hạn` | BC-6 |
| QR | `(TSNH − HTK) / Nợ ngắn hạn` | BC-6 |
| OCF | Dòng tiền từ HĐKD | BC-3 |
| FCF | `OCF − CapEx` | BC-3 |

## API Contract

| Method | Resource | DTO |
|--------|----------|-----|
| POST | `/analytics/kpi/explain` | `ExplainKPIRequest` → `ExplainDTO` |

```typescript
enum KPICategory {
  Profitability = 1,   // ROE, ROA, NPM
  Liquidity = 2,       // DSO, DPO, DIO, CCC
  Solvency = 3,        // ICR, CR, QR
  CashFlow = 4,        // OCF, FCF
}

interface ExplainKPIRequest {
  kpiCode: string;
  periodId: string;
  scenario: 'Actual' | 'Budget' | 'Forecast';
}

interface InputComponent {
  componentName: string;
  value: number;
  source: string;
  period: string;
  formula: string;
}

interface LineageStep {
  step: number;
  description: string;
  formula: string;
  result: number;
}

interface ExplainDTO {
  kpiCode: string;
  kpiCategory: KPICategory;
  formulaRef: string;
  value: number;
  unit: string;
  certificationId: string;
  inputs: InputComponent[];
  lineageSteps: LineageStep[];
  asOf: string;
  paramHash: string;
}
```
