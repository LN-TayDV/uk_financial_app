# TSX-102 — Domain Design

**Screen:** TSX-102 — Period spine & horizon hệ thống
**Bounded Context:** Time Series Analytics (Core — Analysis Service)
**Damodaran Refs:** BC-3 (Time Spine)

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `MaxHistoryMonths` | Giới hạn tháng lịch sử: 60 tháng (5 năm) default |
| `MaxHistoryYears` | Giới hạn năm lịch sử: 10 năm default |
| `FiscalYearStartMonth` | Tháng bắt đầu năm tài chính (từ SYS-101) |
| `AllowFutureActual` | Cho phép actual data trong tương lai |
| `ShowUncertified` | Hiển thị kỳ chưa CERT với badge nháp |
| `PeriodSpine` | Cây kỳ hệ thống |

## Use Cases

### UC-TSX-110: Configure Period Spine
**Actor:** QTV, KTT
**Trigger:** Open TSX-102
**Flow:** Load spine config → render form → validate → save

### UC-TSX-111: Warn on Horizon Reduction
**Trigger:** User giảm MaxHistoryMonths/Years
**Flow:** Check existing data → if data exceeds new max → warn user before proceeding

## Key Calculations / Business Rules

| Rule | Formula | BC |
|------|---------|-----|
| Max quý logic | `MaxHistoryMonths / 3` (backend computed) | BC-3 |
| Max năm logic | `MaxHistoryYears` (explicit) | BC-3 |
| BR-TSX-110 | Giảm max < dữ liệu hiện có → warn trước khi save | — |

## API Contract

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/settings/ts/spine` | `PeriodSpineConfigDTO` |
| PUT | `/settings/ts/spine` | `UpdatePeriodSpineConfigDTO` → `PeriodSpineConfigDTO` |

```typescript
interface PeriodSpineConfigDTO {
  maxHistoryMonths: number;
  maxHistoryYears: number;
  maxHistoryQuarters: number;
  fiscalYearStartMonth: number;
  allowFutureActual: boolean;
  showUncertified: boolean;
  updatedAt: string;
  updatedBy: string;
}
```
