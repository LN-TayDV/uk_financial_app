# ACC-001 — Entity Design

**Screen:** ACC-001 — Chi tiet Dong tien & Thanh khoan

## Entity: CashFlowStatement (Aggregate Root)

| Field | Type | Validation | Description |
|---|---|---|---|
| id | UUID | PK, auto-generated | Movement identity |
| accountId | string | required | Owner company |
| period | ReportingPeriod | required | Ky bao cao |
| totalInflow | MonetaryAmount | computed | SUM(inflow movements) |
| totalOutflow | MonetaryAmount | computed | SUM(outflow movements) |
| netFlow | MonetaryAmount | computed | totalInflow - totalOutflow |
| safetyThreshold | MonetaryAmount | constant 120 ty | Nguong an toan |
| breachDate | string | nullable | Ngay vi pham dau tien |
| statements | CashMovement[] | 1:n aggregation | Chi tiet dong tien |

**Invariant:** breachDate = FIRST date WHERE cumulative < safetyThreshold

## Entity: CashMovement

| Field | Type | Validation | Description |
|---|---|---|---|
| id | UUID | PK | Movement identity |
| date | string | ISO date | Ngay giao dich |
| type | MovementType | required | Tien vao / Tien ra |
| category | FlowCategory | required | Hoat dong / Dau tu / Tai tro |
| amount | MonetaryAmount | > 0 | So tien goc |
| netAmount | MonetaryAmount | computed | +amount (inflow) / -amount (outflow) |
| status | MovementStatus | required | Trang thai |
| cumulative | MonetaryAmount | computed | Tong tich luy sau dong nay |
| isBreachDate | boolean | computed | Dong nay la ngay vi pham dau tien |
| reference | string | optional | NAP_xxx, WIT_xxx |
| description | string | optional | Mo ta giao dich |

**Invariant:** isBreachDate = true chi khi day la dong dau tien lam cumulative < safetyThreshold

## Value Objects

### MonetaryAmount

| Field | Type | Description |
|---|---|---|
| value | number | Gia tri tien |
| currency | string | 'VND' |
| unit | string | 'ty' (ty dong) |

### ReportingPeriod

| Field | Type | Description |
|---|---|---|
| year | number | 2026 |
| quarter | number | 3 |
| dateFrom | string | 2026-07-01 |
| dateTo | string | 2026-09-30 |

## Enums

### MovementType

| Value | i18n | Description |
|---|---|---|
| INFLOW | Tien vao | Tien di vao |
| OUTFLOW | Tien ra | Tien di ra |

### MovementStatus

| Value | i18n | Description |
|---|---|---|
| COMPLETED | Hoan thanh | Da xu ly xong |
| PENDING | Dang xu ly | Dang cho xu ly |
| BREACH | Vi pham | Vi pham nguong |
| FAILED | That bai | Xu ly that bai |

### FlowCategory

| Value | i18n | Description |
|---|---|---|
| OPERATING | Hoat dong | Dong tien hoat dong kinh doanh chinh |
| INVESTING | Dau tu | Dong tien dau tu |
| FINANCING | Tai tro | Dong tien tai tro/vay |

## Relationships

```
CashFlowStatement (aggregate root)
  1──n CashMovement
         ├── MovementType (enum)
         ├── FlowCategory (enum)
         └── MovementStatus (enum)
```

## Data Source

**LOCKED_V2** (read-only scenario) — khong co write operations tren ACC-001.
