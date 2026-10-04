# DAT-102 — Domain Design

**Screen:** DAT-102 — Mapping chỉ tiêu & quy tắc validate
**Bounded Context:** Data Governance (Supporting — Transformation Service)
**Damodaran Refs:** BC-1 (Data Sources), BC-5 (Performance KPIs)

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `BangMapBCTC` | Bảng map: mã nội bộ → cột file Excel |
| `MaNoiBo` | Mã chỉ tiêu nội bộ (e.g. `revenue`, `cogs`) |
| `CotFile` | Cột tương ứng trong file Excel |
| `MaDongTT` | Mã dòng theo thông tư (e.g. `B01-31`) |
| `PackFieldRules` | Quy tắc validate per field per pack |
| `ChoPhepTinhWCTuCA_CL` | Cho phép tính WC từ CA − CL khi thiếu dữ liệu |
| `MappingStatus` | ACTIVE / DRAFT / DEPRECATED |
| `ValidationRule` | RULE_REQUIRED / RULE_TYPE_NUMBER / RULE_NON_NEGATIVE / RULE_SUM_MATCH |

### UC-DAT-201: Edit Mapping
**Actor:** KTT
**Flow:** Load current map → render table (MaNoiBo ↔ CotFile ↔ MaDongTT) → edit → save

### UC-DAT-202: Validate Import File
**Flow:** `POST /data/bctc/validate` với file → trả về `ValidationResult` (per-row errors)

## Business Rules

| Rule | Constraint | BC |
|------|-----------|-----|
| BR-DAT-201 | Sum-balance: tổng tài sản = tổng nguồn vốn (sai số < 0.5%) | BC-1 |
| BR-DAT-202 | Required field: doanh thu, LNST, tổng tài sản phải có giá trị | BC-1 |
| BR-DAT-203 | Type check: numeric fields phải parse được number | BC-1 |
| BR-DAT-204 | WC fallback: nếu AR/AP chưa có → cho phép dùng CA−CL (opt-in) | BC-4 |

## API Contract

```typescript
enum MappingStatus {
  Draft = 1,
  Active = 2,
  Deprecated = 3,
}

enum ValidationRule {
  Required = 1,
  TypeNumber = 2,
  NonNegative = 3,
  SumMatch = 4,
  DateISO = 5,
  EnumValue = 6,
  PositiveOnly = 7,
}

enum ThongTu {
  TT_99_2025 = 1,
  TT_200_2014 = 2,
  TT_133_2016 = 3,
}

interface MappingRowDTO {
  maNoiBo: string;
  cotFile: string;
  maDongTT: string;
  thongTu: ThongTu;
  status: MappingStatus;
}

interface ValidationResultDTO {
  valid: boolean;
  rowCount: number;
  errors: ValidationErrorDTO[];
  rules: PackFieldRulesDTO;
}

interface ValidationErrorDTO {
  rowIndex: number;
  field: string;
  rule: ValidationRule;
  message: string;
}
```

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/data/bctc/mapping` | `MappingRowDTO[]` |
| PUT | `/data/bctc/mapping` | `UpdateMappingRequest` |
| POST | `/data/bctc/validate` | `ValidationRequest` → `ValidationResultDTO` |