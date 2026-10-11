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

### 4.3 ASCII Wireframe (SDL glyphs)

```
FULL SCREEN (SDL-B / T2 -- cash position dashboard, D1 density)
Domain grain: CashPosition (Aggregate Root) -- per bank account per snapshot
BC: Cash Flow (BC-7) -- Cash Dashboard sub-domain
VPs: TaiKhoanNH, TongSoDuKhaDung, DongTienThuanLuyKe, HeSoThanhToanNhanh, HeSoTienMat, NguonSo
NO CCC/DSO/DIO/DPO here -- these belong to CAS-003 (CCC analysis)

Z-CMD:
  Bank account tabs: [VCB 1234567890] [TCB 9876543210] [+Thêm]
  [+Thêm] = [SEC] nav to CAS-101 (bank account configuration)
  Bank tab click = switch CashPosition snapshot to that account

Z-SUB: KPI strip (4 KPIs in 1 row)
  ┌─ KPI STRIP ─────────────────────────────────────────────────────────────┐
  │  TongSoDuKhaDung     DongTienThuanLuyKe       HeSoThanhToanNhanh   HeSoTienMat  │
  │  154.230 tỷ đ         LK 30 ngày: +12.5 tỷ      1.42 lần           0.68 lần   │
  └─────────────────────────────────────────────────────────────────────────┘
  TongSoDuKhaDung = sum(availableBalance) across linked bank accounts (domain § 2)
    availableBalance = account balance - pending items (bank liquidity, NOT GL 112)
  DongTienThuanLuyKe = sum(inflow) - sum(outflow) in [TuNgay, DenNgay] (domain § 2)
    default range: today - 30 days to today
  HeSoThanhToanNhanh = (TS_luong_dong - Hang_ton_kho) / No_ngan_han (domain § 2)
    = (B01 row 112 - B01 row 152) / B01 row 311
  HeSoTienMat = (Tien_mat + Tien_gui_NH) / No_ngan_han (domain § 2)
    = (B01 row 111 + B01 row 112) / B01 row 311
  B01 row refs per domain design § 6 (BC-3 inputs):
    row 111 = Tien_mat, row 112 = Tien_gui, row 152 = Hang_ton_kho, row 311 = No_ngan_han

Z-WORK:
  L1 -- Charts row
  ┌─ Donut: Phan bo theo NH ───────┬─ Cột: Thu / Chi theo tuần ────────────┐
  │                                  │                                       │
  │     [donut chart]              │   [stacked bar: inflow vs outflow]  │
  │                                  │                                       │
  │  VCB: 45%  TCB: 35%  Cash: 20%│   [4 tuần × inflow/outflow bars]    │
  └──────────────────────────────────┴───────────────────────────────────────┘
  Donut: TyLePhanBo by bank account (domain § 2)
  Bar chart: weekly inflow/outflow for last 4 weeks (ALGO-CF-002)

  L2 -- Filters + Transaction Grid
  Bo loc: [Loai tiền ▼]  [Tu ngay ▼]  [Den ngay ▼]  [Lam moi]  [Xuat Excel]
  TuNgay default = today - 30 days; DenNgay default = today (domain BR-001)

  TRANSACTION GRID (nts-t-grid, full-width, paginated 20 rows/page):
  | Ngay GD | Noi dung          | Thu        | Chi        | So du       | Doi chieu | Thao tac |
  | 05/07   | Chuyen khoan den | 500.000.000| --        | 1.234.567.890| OK       | [Chi tiet]|
  | 04/07   | Thanh toan NCC   | --         | 150.000.000| 734.567.890 | OK       | [Chi tiet]|
  | 04/07   | Thanh toan NVL  | --         | 230.000.000| 884.567.890| RECONCILING| [Chi tiet]|
  | Ngay GD: date of bank transaction                                             |
  | Noi dung: transaction description                                             |
  | Thu / Chi: inflow (+) / outflow (-) amounts                                 |
  | So du: running balance after transaction                                      |
  | Doi chieu: reconciliation status (OK | RECONCILING | ERROR) per BR-003   |
  | Thao tac: [Chi tiet] nav to CAS-102 or transaction detail                   |

  RECONCILIATION ALERT (below grid):
  ┌─ CANH BAO DOI CHIEU ───────────────────────────────────────────────────┐
  │ Chenh lech: TienCuoiKy(B03) = 150 tỷ ≠ SoDuHienTai(CF-01) = 154 tỷ  │
  │   Δ = +4 tỷ (CF-01 cao hon B03).  [Doi chieu]  [Chi tiet]         │
  └─────────────────────────────────────────────────────────────────────────┘
  Per domain BR-003: if |TienCuoiKy(B03) - SoDuHienTai| > threshold -> yellow banner
  This is the CAS-001 vs CAS-003 cross-check per domain § 5

  STALE BADGE: if asOf > 48 hours -> stale badge on bank account tab (domain BR-004)
  FEED_ERROR STATE: feed sync error -> yellow banner + error detail (domain BR-005)
```

### Domain alignment notes (§ 4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Bank tabs | BankAccount entity | One tab per linked bank account |
| TongSoDuKhaDung KPI | TongSoDuKhaDung | sum(availableBalance) across linked accounts -- bank liquidity only |
| availableBalance | CashPosition.availableBalance | account balance minus pending items; NOT GL 112 |
| DongTienThuanLuyKe KPI | DongTienThuanLuyKe | sum(inflow) - sum(outflow) in [TuNgay, DenNgay] |
| HeSoThanhToanNhanh KPI | HeSoThanhToanNhanh | (TS_luong_dong - Hang_ton_kho) / No_ngan_han = (row112-row152)/row311 |
| HeSoTienMat KPI | HeSoTienMat | (Tien_mat + Tien_gui) / No_ngan_han = (row111+row112)/row311 |
| Donut chart | TyLePhanBo | allocation by bank account per CashPosition |
| Bar chart (weekly) | BankTransactionDTO aggregation | ALGO-CF-002: weekly inflow/outflow |
| Reconciliation alert | Reconciliation delta | |TienCuoiKy(B03) - SoDuHienTai| vs threshold |
| Reconciliation status | BankTransactionDTO.reconciliationStatus | OK | RECONCILING | ERROR per domain BR-003 |
| Stale badge | asOf > 48h | domain BR-004: bank balance older than 48 hours |
| Feed error | NguonSo = FEED + error | domain BR-005: yellow banner + error detail |
| [+Thêm] -> CAS-101 | BankAccount AR | nav to CAS-101 (bank account config) |
| CCC / DSO / DIO / DPO | -- | NOT in CAS-001 -- belong to CAS-003 (Cash Conversion Cycle) |
| Quick Ratio row refs | BC-3 B01 rows | row 111/112/152/311 per domain § 6 -- SPEC uses #12/#13 labels, same numbers |

### § 4.3 --> § 5 field mapping:
| § 4.3 Zone | § 5 Field | Domain Source |
|---|---|---|
| Bank account tabs | TaiKhoanNH | BankAccount entity |
| TongSoDuKhaDung | TongSoDuKhaDung | CashSummaryDTO.totalAvailable |
| DongTienThuanLuyKe | DongTienThuanLuyKe | CashSummaryDTO.netCashFlow (date range) |
| HeSoThanhToanNhanh | HeSoThanhToanNhanh | CashSummaryDTO.quickRatio (#12) |
| HeSoTienMat | HeSoTienMat | CashSummaryDTO.cashRatio (#13) |
| Donut allocation | TyLePhanBo | CashPositionResponse[] |
| Bar chart weekly | BankTransactionDTO[] | ALGO-CF-002 aggregation |
| Bo loc Loai tien | BoLocTienTe | BoLocTienTe VO (enum) |
| Bo loc TuNgay / DenNgay | TuNgay / DenNgay | default: today-30d to today |
| Transaction grid | BankTransactionDTO[] | ALGO-CF-002 |
| Reconciliation | NguonSo | FEED | IMPORT per BankAccount.nhaCungTienTe |
### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| accountTabs | Z-CMD | tab strip | ✓ | M | always; empty → EMPTY_NO_ACCOUNT |
| addAccountBtn | Z-CMD | [+Thêm] | — | S | KTT, QTV → CAS-101 |
| totalAvailableBalance | Z-SUB | KPI money | — | M | readonly |
| netCashFlowYtd | Z-SUB | KPI money | — | M | readonly |
| quickRatio | Z-SUB | KPI number | — | S | readonly (quy tắc #12) |
| cashRatio | Z-SUB | KPI number | — | S | readonly (quy tắc #13) |
| allocationDonut | Z-WORK | chart donut | — | M | group by NH |
| weeklyInOutChart | Z-WORK | chart bar | — | L | 4 tuần gần nhất |
| currencyFilter | Z-WORK | [▼] dropdown | — | S | default VND |
| fromDate / toDate | Z-WORK | [__] date | ✓ | S | TuNgay ≤ DenNgay ≤ hôm nay (quy tắc 3) |
| refreshBtn | Z-WORK | [PRI] | — | S | CFO, KTT |
| exportBtn | Z-WORK | [SEC] | — | S | CFO, KTT |
| transactionGrid | Z-WORK | table | — | L | 20 rows/page |
| reconciliationBadge | Z-WORK | badge | — | S | RECONCILED / PENDING / UNRECONCILED |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| accountTabs | select | filter | — | LOADED (filtered) | CAS001_2 |
| currencyFilter | change | filter | — | LOADED (filtered) | CAS001_15 |
| fromDate / toDate | change | validate | date order check (quy tắc 3) | LOADED / invalid | CAS001_16/17 |
| refreshBtn | click | refresh | POST /cf/position/refresh | LOADING → LOADED | CAS001_29 |
| exportBtn | click | export | GET /cf/position → .xlsx | EXPORTING | CAS001_12 |
| addAccountBtn | click | navigate | — | → CAS-101 | CAS001_4/26 |
| transactionGrid | page | paginate | — | LOADED | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| (none) | — | — | — |

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| totalAvailableBalance | — | `CashSummaryDTO.totalAvailable` |
| netCashFlowYtd | — | `CashSummaryDTO.netCashFlow` |
| quickRatio | quy tắc #12 | `CashSummaryDTO.quickRatio` |
| cashRatio | quy tắc #13 | `CashSummaryDTO.cashRatio` |
| allocationDonut | — | `CashPositionResponse[]` group by accountName |
| weeklyInOutChart | — | `BankTransactionDTO[]` group by week |
| transactionGrid | — | `BankTransactionDTO[]` |
| reconciliationBadge | — | `BankTransactionDTO.reconciliationStatus` |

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
