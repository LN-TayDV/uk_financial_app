# CAS-001 — Bảng điều khiển Dòng tiền

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Main                                                     |
| **Phân hệ**       | CF                                                       |
| **Parent**        | [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md) |
| **Menu**          | Dòng tiền → Bảng điều khiển                              |
| **Persona chính** | CFO, KTT, GD                                             |
| **Priority MVP**  | P0                                                       |
| **Độ chín**       | B                                                        |

---

## 1. Mục đích (1–2 câu)

Xem số dư thực tế và biến động thu/chi theo thời gian — thanh khoản phục vụ quyết định.

## 2. User story

> Là **CFO**, tôi muốn **xem số dư từng TK NH và giao dịch 30 ngày**, để **nắm vị thế tiền mặt hôm nay**.

## 3. Điều kiện vào / Deep-link

| Từ            | Điều kiện     | Đến tiếp |
|---------------|---------------|----------|
| HOME KPI Tiền | Click         | CF-01    |
| SET-CF-01     | Sau cấu hình  | CF-01    |
| Deep-link     | `?accountId=` | Tab TK   |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Tab tài khoản: [VCB 1234567890] [TCB 9876543210] [Quỹ tiền mặt] [+Thêm] ─┐
│ Tổng số dư khả dụng: 154.230.000.000 ₫    Hệ số thanh toán nhanh: 1,42    │
├────────────────────────────┬───────────────────────────────────────────────┤
│ Donut: Phân bổ theo NH     │ Cột: Thu / Chi theo tuần (4 tuần gần nhất)   │
├────────────────────────────┴───────────────────────────────────────────────┤
│ Bộ lọc: [Loại tiền ▼] [Từ ngày] [Đến ngày]  [Làm mới] [Xuất Excel]         │
├──────────────────────────────────────────────────────────────────────────────┤
│ Bảng giao dịch (20 dòng/trang)                                               │
│ Ngày GD | Nội dung | Thu | Chi | Số dư | Đối chiếu | Thao tác              │
└──────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã                        | Nhãn VN             | Kiểu     | BB | Nguồn / Ghi chú |
|---------------------------|---------------------|----------|:--:|-----------------|
| `TaiKhoanNH`              | Tài khoản NH        | Tab      | ✓  | SET-CF-01       |
| `BoLocTienTe`             | Loại tiền           | Dropdown |    | VND default     |
| `TuNgay` / `DenNgay`      | Từ/Đến ngày         | Date     | ✓  | −30 ngày        |
| `TongSoDuKhaDung`         | Tổng số dư KĐ       | Tiền     |    | readonly        |
| `DongTienThuanLuyKe`      | DT thuần LK         | Tiền     |    | readonly        |
| `HeSoThanhToanNhanh`      | HS thanh toán nhanh | Số       |    | `#12`           |
| `HeSoTienMat`             | HS tiền mặt         | Số       |    | `#13`           |
| `NgayGiaoDich`            | Ngày GD             | Date     |    | Grid            |
| `NoiDungGD`               | Nội dung            | Text     |    |                 |
| `SoTienThu` / `SoTienChi` | Thu / Chi           | Tiền     |    |                 |
| `SoDuSauGD`               | Số dư sau GD        | Tiền     |    |                 |
| `NguonSo`                 | Nguồn số            | Badge    |    | Import/Feed     |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                          |
|-----------------------|----------------------------------|
| AnalysisMode mặc định | RANGE 30–90D (GD grid)           |
| Grain · Horizon       | D/W · CF-01: 30–90D              |
| Bảng                  | Giao dịch 20/trang               |
| Chart                 | Donut phân bổ + cột Thu/Chi tuần |
| series_id             | `cf.balance`, `cf.inout.weekly`  |
| TC-01…05              | N/A snapshot liquidity           |

## 7. API / DTO

### 7.1 Query DTO

```typescript
// GET /cf/position?accountId=&from=&to=
interface CashPositionQuery {
    accountId?: string;   // optional filter
    from: string;         // ISO date, e.g. '2026-07-01'
    to: string;           // ISO date, e.g. '2026-09-30'
    currency?: string;     // default 'VND'
}

// GET /cf/position/summary
interface CashSummaryQuery {
    accountId?: string;
    currency?: string;
}
```

### 7.2 Result DTO

```typescript
// CashPositionResponse — one row per bank account
interface CashPositionResponse {
    id: string;
    accountId: string;
    accountName: string;
    availableBalance: Money;
    pendingBalance: Money;
    asOf: string;            // ISO datetime
    source: string;          // 'MANUAL' | 'FEED' | 'IMPORT'
}

// CashSummaryDTO — liquidity ratios summary
interface CashSummaryDTO {
    totalAvailable: Money;
    netCashFlow: Money;
    quickRatio: number;
    cashRatio: number;
    asOf: string;           // ISO datetime
}

// BankTransactionDTO — individual transaction line
interface BankTransactionDTO {
    id: string;
    transactionDate: string; // ISO date
    description: string;
    inflow: Money | null;    // positive for INFLOW
    outflow: Money | null;   // positive for OUTFLOW
    balanceAfter: Money;
    source: string;         // 'MANUAL' | 'FEED' | 'IMPORT'
    reconciliationStatus: 'RECONCILED' | 'PENDING' | 'UNRECONCILED';
}

// CashPositionListResponse
interface CashPositionListResponse {
    positions: CashPositionResponse[];
    summary: CashSummaryDTO;
    transactions: BankTransactionDTO[];
    pagination?: {
        current: number;
        pageSize: number;
        total: number;
        totalPages: number;
    };
}
```

### 7.3 Command DTO

```typescript
// POST /cf/position/refresh
interface RefreshCommand {
    accountId: string;
}

// RefreshResult
interface RefreshResult {
    success: boolean;
    updatedCount: number;
    error?: string;
}
```

### 7.4 Actions

| Nút               | Kết quả             | Quyền    |
|-------------------|---------------------|----------|
| **Làm mới số dư** | Feed/import DATA    | CFO, KTT |
| **Xuất Excel**    | Tải .xlsx           | CFO, KTT |
| **Nguồn dữ liệu** | DATA-01 / SET-CF-01 | KTT, QTV |
| **Xem dự báo**    | → CF-02             | CFO      |

## 8. Quy tắc & validation

1. Đồng bộ theo lịch DATA/feed; lỗi → banner vàng.
2. Số dư = khả dụng thanh khoản (không khớp sổ 112 bắt buộc).
3. TuNgay ≤ DenNgay ≤ hôm nay.

## 9. API / dữ liệu

| Method | Resource                            |
|--------|-------------------------------------|
| GET    | `/cf/position?accountId=&from=&to=` |
| GET    | `/cf/position/summary`              |
| POST   | `/cf/position/refresh`              |

## 10. Empty / Error / Stale

| State            | Copy VN                                                |
|------------------|--------------------------------------------------------|
| Chưa cấu hình NH | *"Chưa liên kết tài khoản ngân hàng. [Cấu hình ngay]"* |
| Không có GD      | *"Không có giao dịch trong khoảng thời gian đã chọn."* |
| Feed lỗi         | Banner vàng + chi tiết                                 |

## 11. UAT tối thiểu

| ID          | Given             | When     | Then                        |
|-------------|-------------------|----------|-----------------------------|
| UAT-CF01-01 | 2 TK + GD 30 ngày | Mở CF-01 | Tổng = Σ TK; grid có dòng   |
| UAT-CF01-02 | Chưa SET-CF-01    | Mở       | Empty state + link cấu hình |
| UAT-CF01-03 | Xuất Excel        | Bấm      | File có cột grid            |

## 12. Cần bổ sung? (review)

| # | Thiếu               | Mức | Đề xuất                                                |
|---|---------------------|:---:|--------------------------------------------------------|
| 1 | **Portfolio: THIN** | P0  | Bỏ cảm giác workstation sao kê; KPI + donut + spark đủ |
| 2 | Grid GD chi tiết    | P2  | Giữ ở DATA-03                                          |

*DATA-03 = import/sao kê; CF-01 = tóm tắt thanh khoản quyết định.*

## 13. I18N Keys

| Key | Label |
|---|---|
| CAS001_1 | Bảng điều khiển Dòng tiền |
| CAS001_2 | Tài khoản NH |
| CAS001_3 | Quỹ tiền mặt |
| CAS001_4 | Thêm |
| CAS001_5 | Tổng số dư khả dụng |
| CAS001_6 | Dòng tiền thuần lũy kế |
| CAS001_7 | Hệ số thanh toán nhanh |
| CAS001_8 | Hệ số tiền mặt |
| CAS001_9 | Phân bổ theo ngân hàng |
| CAS001_10 | Thu / Chi theo tuần |
| CAS001_11 | Làm mới |
| CAS001_12 | Xuất Excel |
| CAS001_13 | Nguồn dữ liệu |
| CAS001_14 | Xem dự báo |
| CAS001_15 | Loại tiền |
| CAS001_16 | Từ ngày |
| CAS001_17 | Đến ngày |
| CAS001_18 | Ngày giao dịch |
| CAS001_19 | Nội dung |
| CAS001_20 | Thu |
| CAS001_21 | Chi |
| CAS001_22 | Số dư |
| CAS001_23 | Đối chiếu |
| CAS001_24 | Thao tác |
| CAS001_25 | Chưa liên kết tài khoản ngân hàng |
| CAS001_26 | Cấu hình ngay |
| CAS001_27 | Không có giao dịch trong khoảng thời gian đã chọn |
| CAS001_28 | Feed lỗi |
| CAS001_29 | Làm mới số dư |
| CAS001_30 | Đang tải |

---

## 14. Liên kết

- Parent: [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md)
- DATA-03: [MAIN-DATA-03.md](../MAIN-DATA-03/)
- SET-CF-01: [SET-CF-01.md](../SET-CF-01/)
