# DAT-005 — Domain Design

## 1. Bounded Context & Sub-domain
| Field | Value |
|---|---|
| Bounded Context | Data Governance (DAT) |
| Sub-domain | Forecast Assumption Drivers |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Transaction Script |
| Architecture | Layered (FE Vue-TS + BE Django DDD) |
| Screen mapping | `04-nguon-du-lieu.md` (parent) |

## 2. Domain Events
| Event | Description |
|---|---|
| `ForecastDriversUpdated` | Forecast driver row was created or updated |
| `ForecastDriversImported` | Forecast drivers were bulk imported |
| `ForecastDriversPublished` | Forecast drivers were published as draft |

## 3. Core Domain Concepts
| Concept | Description | Consistent with parent |
|---|---|---|
| `KyNhap` | Assumption period: Q1-Q4 or monthly. Grid rows. Must be in SET-TS-02 | SET-TS-02 |
| `MucTieuDoanhThu` | Target revenue for the period in VND. Used for CAS-002 forecast inflow | — |
| `MucTieuLoiNhuan` | Target EBIT/LNST for the period in VND | — |
| `TyLeTangTruong` | % growth rate vs prior period. Auto-computed from MucTieuDoanhThu | — |
| `GiaTriCoDinh` | Fixed costs for the period in VND | — |
| `GiaTriBienDoi` | Variable costs as % of revenue | — |
| `HeSoThuHoi` | Collection rate: % of revenue collected in the period (AR inflow driver) | — |
| `driverId` | UUID identifier for each assumption row | — |
| `NguongCanhBao` | % deviation threshold vs baseline. Triggers warn banner if exceeded | — |
| `DeltaBaseline` | % deviation from baseline assumption | — |

## 4. Value Objects

### ForecastDriver
```typescript
interface ForecastDriverDTO {
  driverId: string;
  kyNhap: string;
  mucTieuDoanhThu: number;
  mucTieuLoiNhuan: number;
  tyLeTangTruong: number;
  giaTriCoDinh: number;
  giaTriBienDoi: number;
  heSoThuHoi: number;
  deltaBaseline: number;   // % deviation from baseline
  status: 'DRAFT' | 'CERTIFIED';
}
```

### DriverImportResult
```typescript
interface DriverImportResult {
  success: boolean;
  rowCount: number;
  errors: ValidationErrorDTO[];
  okRows: number;
  errorRows: number;
}
```

## 5. Entity & Aggregate Root

### ForecastDriverRecord (Aggregate Root)

> Represents a single forecast assumption period. Feeds CAS-002 cash flow forecast.

```typescript
class ForecastDriverRecord {
  driverId: string;
  kyNhap: string;
  mucTieuDoanhThu: number;
  mucTieuLoiNhuan: number;
  tyLeTangTruong: number;
  giaTriCoDinh: number;
  giaTriBienDoi: number;
  heSoThuHoi: number;
  status: 'DRAFT' | 'CERTIFIED';
  updatedAt: string;
  updatedBy: string;

  // Auto-computed
  computeTyLeTangTruong(prior: ForecastDriverRecord): number;
  computeDeltaBaseline(baseline: ForecastDriverRecord): number;

  // Validation
  isValid(): { ok: boolean; errors: ValidationErrorDTO[] };
}
```

## 6. Business Rules & Invariants

| ID | Rule | Severity |
|---|---|---|
| BR-DAT005-001 | KyNhap must be in SpineKy from SET-TS-02 (V-FCAST-01) | CRITICAL |
| BR-DAT005-002 | MucTieuDoanhThu >= 0. MucTieuLoiNhuan can be negative (loss) (V-FCAST-02) | CRITICAL |
| BR-DAT005-003 | TyLeTangTruong ∈ [-50, 200] (V-FCAST-03) | WARNING |
| BR-DAT005-004 | HeSoThuHoi ∈ [0, 100] (V-FCAST-04) | CRITICAL |
| BR-DAT005-005 | |DeltaBaseline| > NguongCanhBao → warn banner "Thay đổi lớn: {Δ%}%" | WARNING |
| BR-DAT005-006 | Vay cell on DAT-001 is updated when driver for debt is published | — |

### Auto-computed Fields
```
TyLeTangTruong(N) = (MucTieuDoanhThu(N) / MucTieuDoanhThu(N-1) - 1) x 100%

MucTieuLoiNhuan(N) = MucTieuDoanhThu(N) x (1 - GiaTriBienDoi_pct) - GiaTriCoDinh(N)

HeSoThuHoi_chuan = 80%
```

### CAS-002 Mapping

| DAT-005 Field | CAS-002 Input | Formula |
|---|---|---|
| MucTieuDoanhThu x HeSoThuHoi | AR inflow | Revenue x Collection rate |
| MucTieuLoiNhuan | EBIT projection | From driver |
| GiaTriCoDinh | COGS fixed | From driver |
| GiaTriBienDoi | COGS variable % | From driver |

## 7. Domain State (LOCKED scenario)

| State | Description |
|---|---|
| `INITIAL` | Page loaded, no assumptions |
| `LOADING` | Fetching driver list |
| `DIRTY` | User added/edited a row, save available |
| `IMPORTING` | File being parsed |
| `PREVIEW` | Import preview with errors highlighted |
| `PUBLISHING` | POST `/data/forecast/drivers/publish-draft` in-flight |
| `ERROR` | Validation error |
| `CERTIFIED` | Read-only — must reopen GOV |

## 8. Domain Service
```typescript
// TypeScript signatures
interface DriverQuery { kyNhap?: string; }
interface UpdateDriverCommand {
  driverId?: string;
  kyNhap: string;
  mucTieuDoanhThu: number;
  mucTieuLoiNhuan: number;
  tyLeTangTruong: number;
  giaTriCoDinh: number;
  giaTriBienDoi: number;
  heSoThuHoi: number;
}
interface ImportDriverCommand {
  fileContent: string;
  dryRun: boolean;
}
interface PublishDraftCommand { periodId?: string; }

interface IForecastDriverService {
  getDrivers(query: DriverQuery): Promise<ForecastDriverDTO[]>;
  updateDriver(cmd: UpdateDriverCommand): Promise<ForecastDriverDTO>;
  importDrivers(cmd: ImportDriverCommand): Promise<DriverImportResult>;
  publishDraft(cmd: PublishDraftCommand): Promise<PublishResult>;
}
```

## 9. Data Lineage

```
DAT-005: ForecastDriverRecord[]
  ├─ KyNhap → SET-TS-02 (period spine)
  └─ Published drivers → DAT-001 Vay cell (DU)
      └─ CAS-002 (cash forecast)
          └─ MucTieuDoanhThu x HeSoThuHoi → AR inflow projection
          └─ MucTieuLoiNhuan → EBIT projection
          └─ GiaTriCoDinh, GiaTriBienDoi → COGS projection
```

## §6.1 Screen Item Traceability
> Deferred — DAT-005 SPEC.md not yet created.

## §6.2 Domain Traceability Summary
> DAT-005 provides operating assumptions for cash flow forecasting in CAS-002. All drivers feed directly into the forecast model.

## §6.3 I18N Key Coverage
> Deferred — DAT-005 SPEC.md not yet created.

## 10. Service Algorithm Index
| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-DAT005-001 | getDrivers | DriverQuery | ForecastDriverDTO[] | fn.ctx/dat/ |
| ALGO-DAT005-002 | updateDriver | UpdateDriverCommand | ForecastDriverDTO | fn.ctx/dat/ |
| ALGO-DAT005-003 | importDrivers | ImportDriverCommand | DriverImportResult | fn.ctx/dat/ |
| ALGO-DAT005-004 | publishDraft | PublishDraftCommand | PublishResult | fn.ctx/dat/ |
| ALGO-DAT005-005 | computeTyLeTangTruong | current, prior | number | fn.ctx/dat/ |
| ALGO-DAT005-006 | validateDriver | ForecastDriverRecord | ValidationErrorDTO[] | fn.ctx/dat/ |
