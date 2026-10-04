# DAT-003 — Domain Design

**Screen:** Tiền mặt & Sao kê ngân hàng
**Bounded Context:** Data Governance (DAT) — Bank Cash sub-domain
**Parent screen:** 04-nguon-du-lieu.md
**Damodaran Refs:** BC-14 (bank statement as cash flow data source)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `accountId` | Mã tài khoản | ValueObject | Identifier TK NH trong hệ thống. Nạp từ SET-CF-01 |
| `TenNganHang` | Ngân hàng | ValueObject | Tên ngân hàng: VCB, TCB, BIDV... Load từ SET-CF-01 |
| `SoTaiKhoan` | Số tài khoản | ValueObject | Số TK NH. Unique per accountId |
| `SoDu` | Số dư | ValueObject | Số dư TK tại asOf. Đơn vị: VND. Dùng cho CF-01 totalAvailable |
| `asOf` | Cập nhật đến | ValueObject | Ngày sao kê. Nếu > 2 ngày → Stale rule trigger |
| `totalAvailable` | Tổng khả dụng | ValueObject | Σ SoDu tất cả TK NH. Dùng cho CF-01 header KPI |
| `txnDate` | Ngày giao dịch | ValueObject | Ngày GD trên sao kê NH. Dùng cho CF-01 grid |
| `NoiDung` | Nội dung | ValueObject | Mô tả giao dịch. Dùng cho CF-01 grid |
| `SoTienThu` | Thu | ValueObject | Số tiền ghi có ( inflow). Dùng cho CF-01 grid |
| `SoTienChi` | Chi | ValueObject | Số tiền ghi nợ (outflow). Dùng cho CF-01 grid |
| `SoDuSauGD` | Số dư sau GD | ValueObject | Số dư sau mỗi GD. Dùng cho CF-01 grid |
| `NguonSo` | Nguồn | ValueObject | Badge: `Import` (file CSV/JSON) hoặc `Feed` (Open Banking API) |
| `LechBctcNh` | Lệch BCTC–NH | ValueObject | % chênh lệch: |TIEN_BCTC - totalAvailable| / TIEN_BCTC × 100%. So sánh với ngưỡng SET-DATA-03 |

---

## Use Cases

### UC-DAT-031: Import sao kê NH
- **Actor:** KTT, QTV
- **Trigger:** Upload CSV/JSON file
- **Preconditions:** Đã SET-CF-01; file đúng schema V-BANK-01
- **Flow:**
  1. Parse file → validate V-BANK-01 (schema structure), V-BANK-02 (số dư hợp lệ), V-BANK-03 (ngày hợp lệ)
  2. Validate Σ SoDu = totalAvailable
  3. Preview: hiển thị grid TK + grid GD
  4. Tính LechBctcNh = |TIEN_BCTC - totalAvailable| / TIEN_BCTC × 100%
  5. Nếu LechBctcNh > ngưỡng SET-DATA-03 → warn banner
  6. Enable "Publish nháp"
- **Postconditions:** Preview hiển thị; warn nếu lệch BCTC

### UC-DAT-032: Feed NH (Open Banking)
- **Actor:** QTV
- **Trigger:** Bấm "Feed NH"
- **Preconditions:** SET-CF-01 đã có MaAPI
- **Flow:**
  1. Gọi POST `/data/bank/sync` với accountIds từ SET-CF-01
  2. Backend gọi Open Banking API → nhận balance + transactions
  3. Map response → SoDu, txnDate, NoiDung, SoTienThu/Chi
  4. Update asOf = now; LanDongBoCuoi = now
  5. NguonSo = Feed
  6. Publish auto vào DATA
- **Postconditions:** DATA updated; CF-01 refresh; NguonSo = Feed

### UC-DAT-033: Publish nháp
- **Actor:** KTT
- **Trigger:** Bấm "Publish nháp"
- **Preconditions:** Đã import hoặc feed; validation OK
- **Flow:**
  1. Validate: tất cả TK có SoDu > 0; asOf hợp lệ
  2. Lưu vào `/data/bank/publish-draft`
  3. Update DATA-01 NH cell = Đủ
  4. Update CAS-101 LanDongBoCuoi
- **Postconditions:** DATA-01 update; CF-01 hiển thị data mới

---

## Key Calculations / Business Rules

### Bank Cash Validation (V-BANK-*)

```
V-BANK-01: File JSON/CSV đúng schema bank_cash.json
V-BANK-02: SoDu ≥ 0 (số dư không âm)
V-BANK-03: asOf ≤ hôm nay
V-BANK-04: Σ TK = totalAvailable (balances sum)
V-BANK-05: Mỗi txn: SoDuSauGD = SoDuTruocGD + SoTienThu - SoTienChi
```

### Reconciliation Check

```
LechBctcNh = |TIEN_BCTC - totalAvailable| / TIEN_BCTC × 100%

IF LechBctcNh > NguongLech (SET-DATA-03):
    → Banner "Lệch BCTC-NH {x}%" (vàng)
    → DATA-01 ô NH = Warning
```

### Stale Rule

```
IF (today - asOf) > StaleThreshold (SET-DATA-03):
    → TrangThaiO = "Stale"
    → DATA-01 ô NH = Stale badge
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `BankStatementImported` | POST `/data/bank/import` | DAT-001 (NH cell), CAS-001, CAS-002 |
| `BankStatementSynced` | POST `/data/bank/sync` | DAT-001, CAS-001, CAS-002, CAS-101 (LanDongBoCuoi) |
| `BankStatementPublished` | POST `/data/bank/publish-draft` | DAT-001, CAS-001 |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/data/bank/balances` | `BankBalanceQuery` → `BankBalanceDTO[]` |
| GET | `/data/bank/transactions` | `TransactionQuery` → `BankTransactionDTO[]` |
| POST | `/data/bank/import` | `ImportBankCommand` → `ImportResult` |
| POST | `/data/bank/sync` | `SyncCommand` → `SyncResult` |
| POST | `/data/bank/publish-draft` | `PublishDraftCommand` → `PublishResult` |

```typescript
interface BankBalanceDTO {
  accountId: string
  tenNganHang: string
  soTaiKhoan: string
  soDu: number           // VND
  asOf: string           // ISO date
  totalAvailable: number
  nguonSo: 'IMPORT' | 'FEED'
}

interface BankTransactionDTO {
  accountId: string
  txnDate: string
  noiDung: string
  soTienThu: number
  soTienChi: number
  soDuSauGD: number
}
```
