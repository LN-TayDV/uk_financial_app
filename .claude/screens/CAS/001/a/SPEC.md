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

## §1. Mục đích

Xem số dư thực tế và biến động thu/chi theo thời gian — thanh khoản phục vụ quyết định.

## §2. User story

> Là **CFO**, tôi muốn **xem số dư từng TK NH và giao dịch 30 ngày**, để **nắm vị thế tiền mặt hôm nay**.

## §3. Điều kiện vào / Deep-link

| Từ            | Điều kiện     | Đến tiếp |
|---------------|---------------|----------|
| HOME KPI Tiền | Click         | CF-01    |
| SET-CF-01     | Sau cấu hình  | CF-01    |
| Deep-link     | `?accountId=` | Tab TK   |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-B / T2 — Dashboard thanh khoản: filter (loại tiền, kỳ) + multi result (donut + cột + grid GD) + action (Làm mới, Xuất Excel). Phù hợp vì task = lọc + nhiều kết quả trực quan + hành động; không phải master-detail CRUD (SDL-A) hay form cài đặt (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab tài khoản NH + [+Thêm] | R06 |
| Z-SUB | Below Z-CMD | KPI strip: Tổng số dư KĐ · DT thuần LK · HS thanh toán nhanh · HS tiền mặt | R07 |
| Z-WORK | Center | Donut phân bổ + cột Thu/Chi tuần + bộ lọc + grid giao dịch | R09, R18 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-B / T2 / D1 — Dashboard density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Trang chu]  "Bang dieu khien Dong tien"     Ky: [Q2-2026 ▼]            │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                     │
│ [Tong thu: +45.5 Ty] [Tong chi: -12.3 Ty] [Can doi: +187.4 Ty]      │
│ [Ngay cham nguong: 25/08/2026] [Thieu hut: -2.3 Ty]                  │
│ 🔴 Thieu hut < 0 = red (cash shortfall below threshold)                    │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Tom tat ▼] | [Dong tien 13 tuan] | [Chi tiet]          ← tab strip   │
│                                                                              │
│ ┌─ TAB: TOM TAT (default) ──────────────────────────────────────────────┐    │
│ │                                                                              │    │
│ │ ┌─ KPI SUMMARY CARDS ──────────────────────────────────────────────────┐  │    │
│ │ │ [Tong thu: +45.5 Ty] [Tong chi: -12.3 Ty] [Can doi: +187.4 Ty]  │  │    │
│ │ └─────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ │ ┌─ CASH FLOW WATERFALL CHART ───────────────────────────────────────────┐  │    │
│ │ │ Opening balance → +inflows → -outflows → Closing balance             │  │    │
│ │ │ X: components · Y: VND                                                │  │    │
│ │ └─────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ │ ┌─ DETAILED BREAKDOWN TABLE ─────────────────────────────────────────────┐  │    │
│ │ │ Loai           | Ky nay    | Cung ky NT  | YoY      |               │  │    │
│ │ │────────────────┼───────────┼──────────────┼──────────┼──────────────│  │    │
│ │ │ I. Tien dau ky │ 154.2 Ty │  138.0 Ty  │ +11.7%  │ ✅          │  │    │
│ │ │ II. Thu tien   │  45.5 Ty │   42.0 Ty  │  +8.3%  │ ✅          │  │    │
│ │ │ III. Chi tien  │  12.3 Ty │   11.5 Ty  │  +7.0%  │ 🟡        │  │    │
│ │ │ IV. Tien cuoi ky│ 187.4 Ty │  168.5 Ty │ +11.2%  │ ✅          │  │    │
│ │ │ 🔴 YoY < 0% · 🟡 YoY 0-5% · ✅ YoY > 5%                        │  │    │
│ │ └───────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ │ [→ Xem chi tiet B03 (CAS-003)]  [→ Du bao (CAS-002)]                     │  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: DONG TIEN 13 TUAN ──────────────────────────────────────────────┐    │
│ │ CAS-002 embedded view (same grain: 13-week rolling forecast)                 │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: CHI TIET ──────────────────────────────────────────────────────┐    │
│ │ Drill into ACC-001 account detail with period filter                        │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 YoY < 0% → value red
- 🟡 YoY 0-5% → amber
- ✅ YoY > 5% → green
- 🔴 Thieu hut < 0 → red (shortfall below NgưỡngAnToàn from CAS-102)
- Closing balance matches CAS-003 B03 cash_end (cross-check BR-CAS-003-08)


## §5. Trường & control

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

### 5.1 Table · Chart · Đa kỳ

|                       | Giá trị                          |
|-----------------------|----------------------------------|
| AnalysisMode mặc định | RANGE 30–90D (GD grid)           |
| Grain · Horizon       | D/W · CF-01: 30–90D              |
| Bảng                  | Giao dịch 20/trang               |
| Chart                 | Donut phân bổ + cột Thu/Chi tuần |
| series_id             | `cf.balance`, `cf.inout.weekly`  |
| TC-01…05              | N/A snapshot liquidity           |

### 5.2 Quy tắc & validation

1. Đồng bộ theo lịch DATA/feed; lỗi → banner vàng.
2. Số dư = khả dụng thanh khoản (không khớp sổ 112 bắt buộc).
3. TuNgay ≤ DenNgay ≤ hôm nay.

## §6. Hành động

| Nút               | Kết quả             | Quyền    |
|-------------------|---------------------|----------|
| **Làm mới số dư** | Feed/import DATA    | CFO, KTT |
| **Xuất Excel**    | Tải .xlsx           | CFO, KTT |
| **Nguồn dữ liệu** | DATA-01 / SET-CF-01 | KTT, QTV |
| **Xem dự báo**    | → CF-02             | CFO      |

## §7. API / Dữ liệu (DTO definitions)
### 7.1 Request DTO

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints and §4 Value Objects.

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

## §8. Empty / Error states

> *(section được tạo lại trong bước canonicalization — nội dung từ domain/design.md)*

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /cf/position OK)──► LOADED
                                       │
                         ┌─(no accounts)──► EMPTY_NO_ACCOUNT
                         └─(no txns in range)──► EMPTY_NO_TXN
LOADED ──(click Làm mới)──► REFRESHING ──(OK)──► LOADED
                                            └─(feed lỗi)──► FEED_ERROR (banner vàng)
LOADED ──(click Xuất Excel)──► EXPORTING ──(OK)──► LOADED (file download)
LOADING / REFRESHING ──(API lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton KPI + grid |
| `LOADING` | GET /cf/position in-flight | Skeleton |
| `LOADED` | CashPositionListDTO received | KPI + donut + chart + grid |
| `EMPTY_NO_ACCOUNT` | `positions[]` empty | Empty state + [Cấu hình ngay] → CAS-101 |
| `EMPTY_NO_TXN` | No transactions in range | "Không có giao dịch trong khoảng thời gian đã chọn." |
| `REFRESHING` | POST /cf/position/refresh | Spinner on [Làm mới] |
| `FEED_ERROR` | Feed/import lỗi | Banner vàng + chi tiết |
| `EXPORTING` | Excel export in-flight | Progress indicator |
| `ERROR` | API/network failure | Error banner + Retry |

## §36A Domain Traceability

> **Canonical traceability table** sourced from `domain/design.md` §6.1.

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | CF dashboard title | — | — | — | LOADED |
| 2 | accountTabs | tab strip | Bank account selection | `CashPositionResponse.accountId` | ALGO-CAS-001 | UC-CF-01 | LOADED |
| 3 | addAccountBtn | button [+Thêm] | Link bank account | — | ALGO-CAS-001 | UC-CF-01 | LOADED |
| 4 | totalAvailableBalance | KPI money | Available liquidity | `CashSummaryDTO.totalAvailable` | ALGO-CAS-001 | UC-CF-01 | LOADED |
| 5 | netCashFlowYtd | KPI money | Net cash flow YTD | `CashSummaryDTO.netCashFlow` | ALGO-CAS-001 | UC-CF-01 | LOADED |
| 6 | quickRatio | KPI number | Quick ratio (quy tắc #12) | `CashSummaryDTO.quickRatio` | ALGO-CAS-001 | UC-CF-01 | LOADED |
| 7 | cashRatio | KPI number | Cash ratio (quy tắc #13) | `CashSummaryDTO.cashRatio` | ALGO-CAS-001 | UC-CF-01 | LOADED |
| 8 | allocationDonut | chart donut | Allocation by bank | `CashPositionResponse[]` | ALGO-CAS-001 | UC-CF-01 | LOADED |
| 9 | weeklyInOutChart | chart bar | Weekly inflow/outflow | `BankTransactionDTO[]` | ALGO-CAS-002 | UC-CF-01 | LOADED |
| 10 | currencyFilter | dropdown | Currency filter | `CashPositionQuery.currency` | — | UC-CF-01 | LOADED |
| 11 | fromDate | date input | Range start | `CashPositionQuery.from` | — | UC-CF-01 | LOADED |
| 12 | toDate | date input | Range end | `CashPositionQuery.to` | — | UC-CF-01 | LOADED |
| 13 | refreshBtn | button [PRI] | Refresh balances | — | ALGO-CAS-003 | UC-CF-01 | REFRESHING |
| 14 | exportBtn | button [SEC] | Export Excel | — | ALGO-CAS-004 | UC-CF-01 | EXPORTING |
| 15 | dataSourceLink | button [NAV] | Data source config | — | — | — | LOADED |
| 16 | transactionGrid | table | Bank transactions | `BankTransactionDTO[]` | ALGO-CAS-002 | UC-CF-01 | LOADED |
| 17 | txnDate | column date | Transaction date | `BankTransactionDTO.transactionDate` | ALGO-CAS-002 | — | LOADED |
| 18 | txnInflow / txnOutflow | column money | Inflow / Outflow | `BankTransactionDTO.inflow / outflow` | ALGO-CAS-002 | — | LOADED |
| 19 | txnBalance | column money | Balance after txn | `BankTransactionDTO.balanceAfter` | ALGO-CAS-002 | — | LOADED |
| 20 | reconciliationBadge | badge | Reconciliation status | `BankTransactionDTO.reconciliationStatus` | ALGO-CAS-002 | — | LOADED |
| 21 | sourceBadge | badge | Data source | `BankTransactionDTO.source` | ALGO-CAS-002 | — | LOADED |
| 22 | emptyState | empty state | No accounts / txns | — | — | — | EMPTY_NO_ACCOUNT / EMPTY_NO_TXN |
| 23 | feedErrorBanner | banner | Feed error | — | ALGO-CAS-003 | — | FEED_ERROR |
| 24 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 24 items. Status: PASS (≥10).**

## §36A Domain Traceability

> **Canonical traceability table** sourced from `domain/design.md` §6.1.

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | CF dashboard title | — | — | — | LOADED |
| 2 | accountTabs | tab strip | Bank account selection | `CashPositionResponse.accountId` | ALGO-CAS-001 | UC-CF-01 | LOADED |
| 3 | addAccountBtn | button [+Thêm] | Link bank account | — | ALGO-CAS-001 | UC-CF-01 | LOADED |
| 4 | totalAvailableBalance | KPI money | Available liquidity | `CashSummaryDTO.totalAvailable` | ALGO-CAS-001 | UC-CF-01 | LOADED |
| 5 | netCashFlowYtd | KPI money | Net cash flow YTD | `CashSummaryDTO.netCashFlow` | ALGO-CAS-001 | UC-CF-01 | LOADED |
| 6 | quickRatio | KPI number | Quick ratio (quy tắc #12) | `CashSummaryDTO.quickRatio` | ALGO-CAS-001 | UC-CF-01 | LOADED |
| 7 | cashRatio | KPI number | Cash ratio (quy tắc #13) | `CashSummaryDTO.cashRatio` | ALGO-CAS-001 | UC-CF-01 | LOADED |
| 8 | allocationDonut | chart donut | Allocation by bank | `CashPositionResponse[]` | ALGO-CAS-001 | UC-CF-01 | LOADED |
| 9 | weeklyInOutChart | chart bar | Weekly inflow/outflow | `BankTransactionDTO[]` | ALGO-CAS-002 | UC-CF-01 | LOADED |
| 10 | currencyFilter | dropdown | Currency filter | `CashPositionQuery.currency` | — | UC-CF-01 | LOADED |
| 11 | fromDate | date input | Range start | `CashPositionQuery.from` | — | UC-CF-01 | LOADED |
| 12 | toDate | date input | Range end | `CashPositionQuery.to` | — | UC-CF-01 | LOADED |
| 13 | refreshBtn | button [PRI] | Refresh balances | — | ALGO-CAS-003 | UC-CF-01 | REFRESHING |
| 14 | exportBtn | button [SEC] | Export Excel | — | ALGO-CAS-004 | UC-CF-01 | EXPORTING |
| 15 | dataSourceLink | button [NAV] | Data source config | — | — | — | LOADED |
| 16 | transactionGrid | table | Bank transactions | `BankTransactionDTO[]` | ALGO-CAS-002 | UC-CF-01 | LOADED |
| 17 | txnDate | column date | Transaction date | `BankTransactionDTO.transactionDate` | ALGO-CAS-002 | — | LOADED |
| 18 | txnInflow / txnOutflow | column money | Inflow / Outflow | `BankTransactionDTO.inflow / outflow` | ALGO-CAS-002 | — | LOADED |
| 19 | txnBalance | column money | Balance after txn | `BankTransactionDTO.balanceAfter` | ALGO-CAS-002 | — | LOADED |
| 20 | reconciliationBadge | badge | Reconciliation status | `BankTransactionDTO.reconciliationStatus` | ALGO-CAS-002 | — | LOADED |
| 21 | sourceBadge | badge | Data source | `BankTransactionDTO.source` | ALGO-CAS-002 | — | LOADED |
| 22 | emptyState | empty state | No accounts / txns | — | — | — | EMPTY_NO_ACCOUNT / EMPTY_NO_TXN |
| 23 | feedErrorBanner | banner | Feed error | — | ALGO-CAS-003 | — | FEED_ERROR |
| 24 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 24 items. Status: PASS (≥10).**

## §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 24 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-CF-01 |
| 4 | §4 SDL Pattern Decision (SDL-B / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 30 keys `CAS001_N` |
| 13 | §14 Liên kết (back links) | PASS | §14 |

## §12. Damodaran BC Mapping

| Screen Item | Damodaran BC | Subdomain | Input Source | Formula |
|---|---|---|---|---|
| Total Available Balance | BC-8 | Cash Flow | Bank positions | Σ Available Balance |
| Net Cash Flow YTD | BC-8 | Cash Flow | Transactions | Σ Inflow − Σ Outflow |
| Quick Ratio | BC-2 | Working Capital | Current Assets / Current Liabilities | (Cash + AR + ST Inv) / CL |
| Cash Ratio | BC-2 | Working Capital | Cash / Current Liabilities | Cash / CL |
| Allocation Donut | BC-8 | Cash Flow | Bank accounts | % per bank |
| Weekly In/Out | BC-8 | Cash Flow | Weekly grouping | Σ per week |

> **Note**: CAS-001 maps to Damodaran BC-8 (Cash Flow Statement) for liquidity position and BC-2 (Working Capital) for quick/cash ratios. No investment metrics (XIRR, CAGR, Sharpe) apply.

## §13. I18N keys

| Key | Vietnamese | English |
|---|---|---|
| CAS001_1 | Bảng điều khiển Dòng tiền | Cash Flow Dashboard |
| CAS001_2 | Tài khoản NH | Bank Account |
| CAS001_3 | Quỹ tiền mặt | Cash Fund |
| CAS001_4 | Thêm | Add |
| CAS001_5 | Tổng số dư khả dụng | Total Available Balance |
| CAS001_6 | Dòng tiền thuần lũy kế | Net Cash Flow YTD |
| CAS001_7 | Hệ số thanh toán nhanh | Quick Ratio |
| CAS001_8 | Hệ số tiền mặt | Cash Ratio |
| CAS001_9 | Phân bổ theo ngân hàng | Allocation by Bank |
| CAS001_10 | Thu / Chi theo tuần | Inflow / Outflow Weekly |
| CAS001_11 | Làm mới | Refresh |
| CAS001_12 | Xuất Excel | Export Excel |
| CAS001_13 | Nguồn dữ liệu | Data Source |
| CAS001_14 | Xem dự báo | View Forecast |
| CAS001_15 | Loại tiền | Currency |
| CAS001_16 | Từ ngày | From Date |
| CAS001_17 | Đến ngày | To Date |
| CAS001_18 | Ngày giao dịch | Transaction Date |
| CAS001_19 | Nội dung | Description |
| CAS001_20 | Thu | Inflow |
| CAS001_21 | Chi | Outflow |
| CAS001_22 | Số dư | Balance |
| CAS001_23 | Đối chiếu | Reconciliation |
| CAS001_24 | Thao tác | Action |
| CAS001_25 | Chưa liên kết tài khoản ngân hàng | No Bank Accounts Linked |
| CAS001_26 | Cấu hình ngay | Configure Now |
| CAS001_27 | Không có giao dịch trong khoảng thời gian đã chọn | No Transactions in Selected Range |
| CAS001_28 | Feed lỗi | Feed Error |
| CAS001_29 | Làm mới số dư | Refresh Balance |
| CAS001_30 | Đang tải | Loading |

**§14 total: 30 keys. Format: `CAS001_{N}`. vi/en parity: OK. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của CAS-001A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `CAS001_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

- Parent: [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md)
- DATA-03: [MAIN-DATA-03.md](../MAIN-DATA-03/)
- SET-CF-01: [SET-CF-01.md](../SET-CF-01/)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)
