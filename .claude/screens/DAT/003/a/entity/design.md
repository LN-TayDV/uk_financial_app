# DAT-003 — Entity Design

**Screen:** Tiền mặt & Sao kê ngân hàng
**Bounded Context:** N/A (Data Management — Bank Cash sub-domain)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: BankAccount (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| accountId | string | PK, required | Mã tài khoản | SET-CF-01 |
| bankName | string | required | Tên ngân hàng | SET-CF-01 |
| accountNumber | string | required | Số tài khoản | SET-CF-01 |
| accountName | string | required | Tên tài khoản | SET-CF-01 |
| currency | CurrencyCode | required, default VND | Tiền tệ | SET-CF-01 |
| status | ChannelStatus | required | ACTIVE / DISABLED / ERROR | SET-CF-01 |
| lastSyncedAt | datetime | optional | Lần đồng bộ cuối | DATA-03 |

---

## Entity: BankBalance (Entity, owned by BankAccount)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Identity balance record | system |
| accountId | string | FK, required | Parent bank account | BankAccount |
| balance | MonetaryAmount | required, >= 0 | Số dư | import / feed |
| asOf | date | required | Ngày sao kê | import / feed |
| nguonSo | SourceType | required | IMPORT / FEED | import |
| importedAt | datetime | auto | Thời điểm nạp | system |
| importedBy | string | auto | Người nạp | system |

---

## Entity: BankTransaction (Entity, owned by BankBalance)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Identity transaction | system |
| balanceId | UUID | FK, required | Parent balance | BankBalance |
| txnDate | date | required, <= today | Ngày giao dịch | import |
| description | string | required, max 500 | Nội dung GD | import |
| inflow | MonetaryAmount | required, >= 0 | Số tiền thu | import |
| outflow | MonetaryAmount | required, >= 0 | Số tiền chi | import |
| balanceAfter | MonetaryAmount | computed | Số dư sau GD | UC-DAT-031 |
| txnType | string | optional | Loại giao dịch | import |

**Invariant:** balanceAfter = balanceBefore + inflow - outflow

---

## Value Objects

### MonetaryAmount

| Field | Type | Description |
|---|---|---|
| value | number | Giá trị VND |
| currency | string | VND / USD |

### totalAvailable

| Field | Type | Description |
|---|---|---|
| value | number | Σ SoDu tất cả TK NH |
| currency | string | VND |
| accountCount | number | Số TK đã cộng |

### LechBctcNh

| Field | Type | Description |
|---|---|---|
| pctDiff | number | |TIEN_BCTC - totalAvailable| / TIEN_BCTC × 100% |
| warnLevel | string | OK / WARN / ERROR |
| threshold | number | Ngưỡng từ DAT-103 |

---

## Enums

### CurrencyCode

| Value | i18n | Description |
|---|---|---|
| VND | VND | Việt Nam Đồng (default) |
| USD | USD | US Dollar |

### ChannelStatus

| Value | i18n | Description |
|---|---|---|
| ACTIVE | Hoạt động | TK đang dùng |
| DISABLED | Tắt | TK không dùng |
| ERROR | Lỗi | Kênh bị lỗi |

### SourceType

| Value | i18n | Description |
|---|---|---|
| IMPORT | Import | Upload file CSV/JSON |
| FEED | Feed | Open Banking API sync |

---

## Relationships

```
BankAccount (aggregate root)
  1──n BankBalance
       1──n BankTransaction
  ├── ChannelStatus (enum)
  ├── CurrencyCode (enum)
  ├── SourceType (enum)
  ├── MonetaryAmount (value object)
  ├── totalAvailable (value object)
  └── LechBctcNh (value object)
```

---

## DTOs

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `BankBalanceQuery` | asOf, currency? | GET /data/bank/balances |
| `TransactionQuery` | accountId?, from, to | GET /data/bank/transactions |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `BankBalanceDTO` | accountId, tenNganHang, soTaiKhoan, soDu, asOf, totalAvailable, nguonSo | BankBalance |
| `BankTransactionDTO` | accountId, txnDate, noiDung, soTienThu, soTienChi, soDuSauGD | BankTransaction |
| `BankBalanceSummaryDTO` | totalAvailable, lechBctcNh, accountCount, asOf | computed from BankBalance[] |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `ImportBankCommand` | fileContent, fileType | POST /data/bank/import |
| `SyncCommand` | accountIds[] | POST /data/bank/sync |
| `PublishDraftCommand` | accountIds[] | POST /data/bank/publish-draft |

---

## Data Source

- **Bank statement**: from Open Banking API (FEED) or manual upload (IMPORT)
- **Balance reconciliation**: compared against TIEN from BCTC (DAT-002)
- **Stale threshold**: from DAT-103 (default 2 days for NH)
- **BC Reference:** BC-14 (bank statement as cash flow data source)
