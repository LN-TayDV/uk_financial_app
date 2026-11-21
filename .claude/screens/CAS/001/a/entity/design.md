# CAS-001 — Entity Design

**Screen:** Bảng điều khiển Dòng tiền
**Bounded Context:** Cash Flow (CF) — BC-14 (Portfolio NAV / Liquidity)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: CashPosition (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Position identity | system |
| accountId | string | required, FK | Linked bank account | SET-CF-01 |
| currency | Currency | required, default VND | Tiền tệ | BoLocTienTe |
| availableBalance | MonetaryAmount | >= 0 | Số dư khả dụng | NH statement |
| pendingBalance | MonetaryAmount | >= 0 | Số dư chờ xử lý | NH statement |
| asOf | date | required | Ngày số dư | NH statement |
| source | TransactionSource | required | Nguồn: IMPORT/FEED | DATA-01 |
| accountName | string | required | Tên tài khoản NH | SET-CF-01 |
| accountNumber | string | required | Số TK ngân hàng | SET-CF-01 |

**Invariant:** `availableBalance` = số dư thực tế trừ `pendingBalance`. Không âm.

---

## Entity: BankTransaction

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Transaction identity | system |
| positionId | UUID | FK, required | Parent CashPosition | FK |
| transactionDate | date | required, <= today | Ngày giao dịch | NH statement |
| description | string | required, max 500 | Nội dung GD | NH statement |
| inflow | MonetaryAmount | >= 0, default 0 | Số tiền thu | NH statement |
| outflow | MonetaryAmount | >= 0, default 0 | Số tiền chi | NH statement |
| balanceAfter | MonetaryAmount | computed | Số dư sau GD | NH statement |
| source | TransactionSource | required | Nguồn số | Import/Feed |
| reconciliationStatus | ReconStatus | required | Đã đối chiếu? | manual/auto |

**Invariant:** `balanceAfter` = `balanceBefore` + `inflow` - `outflow`

---

## Entity: CashPositionSummary (View Model)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| totalAvailable | MonetaryAmount | computed | Tổng số dư KĐ (Σ accounts) | UC-CF-001 |
| netCashFlow | MonetaryAmount | computed | DT thuần LK trong dải | UC-CF-001 |
| quickRatio | ratio | computed | HS thanh toán nhanh | #12 BC-14 |
| cashRatio | ratio | computed | HS tiền mặt | #13 BC-14 |
| asOf | date | latest | Ngày số dư cuối | NH statement |

---

## Value Objects

### MonetaryAmount

| Field | Type | Description |
|---|---|---|
| value | number | Giá trị VND |
| currency | string | VND/USD/EUR |
| unit | string | đ / tr / tỷ |

### Currency

| Field | Type | Description |
|---|---|---|
| code | string | VND / USD / EUR |
| symbol | string | ₫ / $ / € |
| decimals | number | 0 / 2 / 2 |

### DateRange

| Field | Type | Description |
|---|---|---|
| from | date | Từ ngày (default: today-30) |
| to | date | Đến ngày (default: today) |

---

## Enums

### TransactionSource

| Value | i18n | Description |
|---|---|---|
| IMPORT | Import | File CSV/JSON uploaded manually |
| FEED | Feed | Open Banking API auto-sync |

### ReconStatus

| Value | i18n | Description |
|---|---|---|
| MATCHED | Da dong bo | Số dư NH = Sổ kế toán |
| UNMATCHED | Chua dong bo | Cần đối chiếu thủ công |
| PENDING | Dang cho | Đang xử lý |

### CurrencyCode

| Value | i18n | Description |
|---|---|---|
| VND | Viet Nam Dong | Default |
| USD | US Dollar | Foreign currency |
| EUR | Euro | Foreign currency |

---

## Relationships

```
CashPosition (aggregate root)
  1──n BankTransaction
  ├── Currency (value object)
  ├── TransactionSource (enum)
  └── ReconStatus (enum)
```

---

## DTOs (from SPEC.md §9)

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `CashPositionQuery` | accountId?, from, to, currency? | GET /cf/position |
| `CashSummaryQuery` | accountId?, currency? | GET /cf/position/summary |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `CashPositionResponse[]` | id, accountId, accountName, availableBalance, pendingBalance, asOf, source | CashPosition entity |
| `CashSummaryDTO` | totalAvailable, netCashFlow, quickRatio, cashRatio, asOf | CashPositionSummary |
| `BankTransactionDTO[]` | id, transactionDate, description, inflow, outflow, balanceAfter, source, reconciliationStatus | BankTransaction entity |
| `RefreshResult` | success, updatedCount, error? | POST /cf/position/refresh |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `RefreshCommand` | accountId | POST /cf/position/refresh |
| `ImportCommand` | accountId, file | Import CSV/JSON |

---

## Data Source

- **NH Statement**: from Open Banking API (FEED) or manual upload (IMPORT)
- **BCTC**: Quick Ratio (#12), Cash Ratio (#13) computed from B01 lines
- **BC Reference:** BC-14 (Portfolio NAV / Liquidity Position)
