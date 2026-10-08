# DAT-003 — Tiền mặt & Sao kê ngân hàng

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Main                                             |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Tiền mặt & Sao kê                |
| **Persona chính** | KTT, QTV                                         |
| **Priority MVP**  | P0                                               |
| **Độ chín**       | B                                                |

---

## 1. Mục đích (1–2 câu)

Nạp số dư và giao dịch ngân hàng phục vụ thanh khoản thực (CF-01/02) — đối chiếu mềm với TIEN trên BCTC, không bank-rec
kế toán.

## 2. User story

> Là **KTT**, tôi muốn **import sao kê và xem tổng khả dụng theo tài khoản**, để **CF dashboard và dự báo dùng số thực
**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện        | Đến tiếp             |
|-----------|------------------|----------------------|
| DATA-01   | Ô NH Thiếu/Stale | DATA-03              |
| SET-CF-01 | Cấu hình TK      | DATA-03 danh sách TK |
| CF-01     | Nguồn dữ liệu    | DATA-03              |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Kỳ asOf: [11/07/2026]  [Import CSV/JSON] [Feed NH] [Publish nháp] ─────────────┐
│ Tổng khả dụng: 154.230.000.000 ₫   Lệch BCTC: 0,2% ⚠                            │
├─ Tab: [Danh sách TK] [Giao dịch] [Lịch sử import] ────────────────────────────────┤
│ Grid TK: NH | Số TK | Số dư | asOf | Nguồn | Trạng thái                        │
├─ (Tab GD) Bộ lọc ngày · Grid: Ngày | Nội dung | Thu | Chi | Số dư | TK ─────────┤
└─ [Xuất lỗi] [Mở SET-CF-01] [Mở CF-01 insight] ──────────────────────────────────┘
```

*Wire §4 — **đã khóa** theo mock HTML (tab TK / GD / lịch sử + Import / Feed / Publish).*

## 5. Trường & control

| Mã               | Nhãn VN        | Kiểu  | BB | Nguồn / Ghi chú |
|------------------|----------------|-------|:--:|-----------------|
| `accountId`      | Mã tài khoản   | Text  | ✓  |                 |
| `TenNganHang`    | Ngân hàng      | Text  | ✓  | SET-CF-01       |
| `SoTaiKhoan`     | Số tài khoản   | Text  | ✓  |                 |
| `SoDu`           | Số dư          | Tiền  | ✓  |                 |
| `asOf`           | Cập nhật đến   | Date  | ✓  | Stale rule      |
| `totalAvailable` | Tổng khả dụng  | Tiền  |    | Σ TK            |
| `txnDate`        | Ngày giao dịch | Date  |    | Tab GD          |
| `NoiDung`        | Nội dung       | Text  |    |                 |
| `SoTienThu`      | Thu            | Tiền  |    |                 |
| `SoTienChi`      | Chi            | Tiền  |    |                 |
| `SoDuSauGD`      | Số dư sau GD   | Tiền  |    |                 |
| `NguonSo`        | Nguồn          | Badge |    | Import / Feed   |
| `LechBctcNh`     | Lệch BCTC–NH   | %     |    | SET-DATA-03     |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                            |
|-----------------------|------------------------------------|
| AnalysisMode mặc định | SINGLE (asOf snapshot)             |
| Grain · Horizon       | D cho GD; M cho tổng               |
| Bảng                  | TK + GD grid                       |
| Chart                 | N/A trên màn DATA (CF-01 có chart) |
| series_id             | N/A                                |
| TC-01…05              | N/A                                |

## 7. API / DTO

| Method | Resource                            | DTO                                      |
|--------|-------------------------------------|------------------------------------------|
| GET    | `/data/bank/balances?asOf=`         | → `BankBalanceDTO[]`                     |
| GET    | `/data/bank/transactions?from=&to=` | → `BankTransactionDTO[]`                 |
| POST   | `/data/bank/import`                 | `ImportBankCommand` → `BankBalanceSummaryDTO` |
| POST   | `/data/bank/sync`                   | `SyncCommand` → `BankBalanceDTO[]`        |
| POST   | `/data/bank/publish-draft`          | `PublishDraftCommand`                     |

### 7.1 Request DTO

```typescript
interface BankBalanceQuery {
    asOf: string;
    currency?: 'VND' | 'USD';
}

interface TransactionQuery {
    accountId?: string;
    from: string;
    to: string;
}

interface ImportBankCommand {
    fileContent: string;
    fileType: 'CSV' | 'JSON';
}

interface SyncCommand {
    accountIds: string[];
}

interface PublishDraftCommand {
    accountIds: string[];
}
```

### 7.2 Result DTO

```typescript
interface BankBalanceDTO {
    accountId: string;
    tenNganHang: string;
    soTaiKhoan: string;
    soDu: number;
    asOf: string;
    totalAvailable: number;
    nguonSo: 'IMPORT' | 'FEED';
}

interface BankTransactionDTO {
    accountId: string;
    txnDate: string;
    noiDung: string;
    soTienThu: number;
    soTienChi: number;
    soDuSauGD: number;
}

interface BankBalanceSummaryDTO {
    totalAvailable: number;
    lechBctcNh: number;
    accountCount: number;
    asOf: string;
}
```

### 7.3 Enums

| Enum          | Values                               |
|---------------|--------------------------------------|
| `CurrencyCode`| `VND`, `USD`                         |
| `ChannelStatus`| `ACTIVE`, `DISABLED`, `ERROR`       |
| `SourceType`  | `IMPORT`, `FEED`                     |

## 8. Hành động

| Nút                 | Kết quả            | Quyền    |
|---------------------|--------------------|----------|
| **Import CSV/JSON** | Validate V-BANK-01 | KTT, QTV |
| **Feed NH**         | Đồng bộ API        | QTV      |
| **Publish nháp**    | Cập nhật DATA-01   | KTT      |
| **Mở SET-CF-01**    | Cấu hình TK        | KTT, QTV |
| **Mở CF-01**        | Xem insight        | CFO, KTT |

## 9. Quy tắc & validation

1. V-BANK-01: Σ TK = totalAvailable.
2. Lệch `|TIEN_BCTC − Tổng NH|` > ngưỡng SET-DATA-03 → warn DATA-01 & CF.
3. Stale theo `asOf` và SET-DATA-03.
4. DATA nạp số; CF-01 xem insight.

## 9. API / dữ liệu

| Method | Resource                            |
|--------|-------------------------------------|
| GET    | `/data/bank/balances?asOf=`         |
| GET    | `/data/bank/transactions?from=&to=` |
| POST   | `/data/bank/import`                 |
| POST   | `/data/bank/sync`                   |
| POST   | `/data/bank/publish-draft`          |

Schema: IMPORT-SCHEMAS §5 · `bank_cash.json`.

## 10. Empty / Error / Stale

| State            | Copy VN                                      |
|------------------|----------------------------------------------|
| Chưa liên kết TK | *"Chưa cấu hình tài khoản. [Cấu hình ngay]"* |
| Stale            | *"Số dư chưa cập nhật {n} ngày."*            |
| Import lỗi       | *"File không đúng schema — xem mẫu."*        |

## 11. UAT tối thiểu

| ID            | Given                 | When       | Then              |
|---------------|-----------------------|------------|-------------------|
| UAT-DATA03-01 | Sample bank_cash.json | Import     | Tổng = Σ TK       |
| UAT-DATA03-02 | Lệch BCTC > ngưỡng    | Publish    | Warn trên DATA-01 |
| UAT-DATA03-03 | asOf > 2 ngày         | Mở ma trận | Ô NH = Stale      |

## 12. Cần bổ sung? (review)

| # | Thiếu                        | Mức | Đề xuất                 |
|---|------------------------------|:---:|-------------------------|
| 1 | Luồng Feed NH vs Import file | P1  | product/14 integrations |
| 2 | UAT thêm feed lỗi            | P1  |                         |

**Đã đóng:** Wire layout tab + Import/Publish (G2 một phần).

## 13. I18N Keys

| Key | Label |
|---|---|
| DAT003_1 | Cập nhật đến |
|DAT003_2|Nhập CSV/JSON|
| DAT003_3 | Feed NH |
| DAT003_4 | Tổng khả dụng |
| DAT003_5 | Lệch BCTC |
| DAT003_6 | Danh sách TK |
| DAT003_7 | Giao dịch |
| DAT003_8 | Lịch sử import |
| DAT003_9 | Mã tài khoản |
| DAT003_10 | Ngân hàng |
| DAT003_11 | Số tài khoản |
| DAT003_12 | Số dư |
| DAT003_13 | Nguồn |
| DAT003_14 | Ngày giao dịch |
| DAT003_15 | Nội dung |
| DAT003_16 | Thu |
| DAT003_17 | Chi |
| DAT003_18 | Số dư sau GD |
| DAT003_19 | Xuất lỗi |
| DAT003_20 | Chưa liên kết TK |
|DAT003_21|Lỗi thời|
|DAT003_22|Nhập lỗi|

## 14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- CF: [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md)
- SET-CF-01: [SET-CF-01.md](../SET-CF-01/)
