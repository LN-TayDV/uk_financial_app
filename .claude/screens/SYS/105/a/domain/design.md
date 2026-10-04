# SYS-105 — Domain Design

**Screen:** SYS-105 — Kỳ phân tích & báo cáo
**Bounded Context:** Settings (Supporting — Generic)
**Damodaran Refs:** BC-3 (Time Spine)

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `KyHienTai` | Kỳ hiện tại đang xem (periodId) |
| `TrangThaiDuLieuKy` | READY / INCOMPLETE / STALE |
| `HanNopBCTCNam` | Hạn nộp BCTC năm (tuỳ chọn — reminder only) |

### UC-SYS-005: Set Current Analysis Period
**Actor:** KTT
**Flow:** Load period spine → chọn kỳ → save → broadcast global state change

### Side effect
Mọi dashboard và CFO screen sync đến periodId mới.

## API Contract

```typescript
enum TrangThaiDuLieuKy {
  Ready = 1,        // Có BCTC
  Incomplete = 2,   // Thiếu
  Stale = 3,        // Stale
}

enum PeriodType {
  Monthly = 1,
  Quarterly = 2,
}

interface CurrentPeriodSettingsDTO {
  currentPeriodId: string;
  currentPeriodLabel: string;
  annualDeadline?: string;
  updatedAt: string;
}

interface UpdateCurrentPeriodSettingsDTO {
  currentPeriodId: string;
  annualDeadline?: string;
}

interface DataReadinessDTO {
  periodId: string;
  status: TrangThaiDuLieuKy;
  lastUpdated: string;
  completenessPercent?: number;
}

interface PeriodDTO {
  id: string;
  label: string;
  year: number;
  quarter?: number;
  month?: number;
  type: PeriodType;
}
```

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/settings/sys/current-period` | `CurrentPeriodSettingsDTO` |
| PUT | `/settings/sys/current-period` | `UpdateCurrentPeriodSettingsDTO` → `CurrentPeriodSettingsDTO` |
| GET | `/data/readiness/summary?periodId=` | `DataReadinessDTO` (readonly badge) |
| GET | `/data/periods` | `PeriodDTO[]` (spine) |