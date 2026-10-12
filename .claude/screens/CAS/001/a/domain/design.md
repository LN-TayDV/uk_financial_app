# CAS-001 — Domain Design

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | Cash Flow — Cash Dashboard |
| Sub-domain | Cash Flow & Liquidity Management |
| Sub-domain Type | Core |
| Business Logic Pattern | Transaction Script |
| Architecture | Layered |
| Screen mapping | HOM-001 → CAS-001 (cash position detail); CAS-001 → CAS-002 (forecast), CAS-101 (source config) |
| Damodaran Refs | BC-14 (Portfolio NAV / liquidity position) |
| Parent screen | 01-phan-he-dong-tien.md |

## 2. Domain Events

| Event | Description |
|---|---|
| `CashPositionRefreshed` | Balance was refreshed via feed or re-import |
| `CashPositionImported` | Cash data was imported via CSV/JSON through DATA-03 |
| `BankAccountLinked` | A bank account was linked; CF-01 tab and DATA-01 cell updated |
| `BankAccountUnlinked` | A bank account was unlinked; CF-01 tab removed |
| `LiquidityRatiosComputed` | Quick ratio and cash ratio computed from BCTC BC-3 |

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| `TaiKhoanNH` | Bank account (bank name + account number) mapped to GL account 1111/1121 | BC-14 |
| `BoLocTienTe` | Currency filter: VND (default), USD, EUR; drives display unit | |
| `TongSoDuKhaDung` | Sum of available balances across all linked bank accounts as of last asOf | BC-14 |
| `DongTienThuanLuyKe` | Net cash flow = total inflows minus total outflows in the selected period | BC-14 |
| `HeSoThanhToanNhanh` | Quick ratio = (Current Assets - Inventory) / Current Liabilities; sourced from BCTC BC-3 | BC-3, BC-14 |
| `HeSoTienMat` | Cash ratio = (Cash + Short-term Deposits) / Current Liabilities; immediate liquidity | BC-3, BC-14 |
| `NgayGiaoDich` | Transaction date from bank statement | |
| `NguonSo` | Badge: IMPORT (CSV/JSON file) or FEED (Open Banking API); determines data lineage | |
| `TyLePhanBo` | % of each account balance / total balance; used for donut chart | BC-14 |

## 4. Value Objects

| VO | Type | Fields / Definition |
|---|---|---|
| `TaiKhoanNH` | VO | `accountId: string`, `tenNganHang: string`, `soTaiKhoan: string`, `taiKhoanKeToan: '1111' \| '1121'` |
| `BoLocTienTe` | enum | `VND \| USD \| EUR` |
| `TongSoDuKhaDung` | VO | `value: number`, `asOf: string`, `currency: BoLocTienTe`, `accountCount: number` |
| `DongTienThuanLuyKe` | VO | `value: number`, `fromDate: string`, `toDate: string`, `inflows: number`, `outflows: number` |
| `HeSoThanhToanNhanh` | VO | `value: number`, `unit: 'times'`, `asOf: string`, `source: 'BCTC'` |
| `HeSoTienMat` | VO | `value: number`, `unit: 'times'`, `asOf: string`, `source: 'BCTC'` |
| `NgayGiaoDich` | VO | `date: string`, `label: string` |
| `NoiDungGD` | VO | `text: string` |
| `SoDuSauGD` | VO | `before: number`, `inflow: number`, `outflow: number`, `after: number` |
| `NguonSo` | enum | `IMPORT \| FEED` |
| `TyLePhanBo` | VO | `accountId: string`, `proportion: number`, `balance: number` |

## 5. Entity & Aggregate Root

**Aggregate Root: `CashPosition`**
- Primary read model for CAS-001
- Composed from: list of `BankAccount` balances + aggregated `TongSoDuKhaDung` + `LiquidityRatios`

| Field | Type | Notes |
|---|---|---|
| `organizationId` | string | |
| `totalAvailable` | number | Sum of all linked account available balances |
| `netCashFlow` | number | DT thuan luy ke in selected date range |
| `quickRatio` | number | From BCTC BC-3 |
| `cashRatio` | number | From BCTC BC-3 |
| `asOf` | string | ISO date of latest balance |
| `currency` | BoLocTienTe | Default VND |

**Entity: `BankAccount`**
- Linked bank account; sourced from CAS-101

| Field | Type | Notes |
|---|---|---|
| `accountId` | string | UUID, internal identifier |
| `tenNganHang` | string | Bank name |
| `soTaiKhoan` | string | 10-20 digits |
| `tenChuTK` | string | Must match bank statement |
| `taiKhoanKeToan` | string | 1111 or 1121 |
| `availableBalance` | number | After pending deductions |
| `trangThaiKetNoi` | ConnectionStatus | |
| `lanDongBoCuoi` | string | ISO timestamp |
| `nguonSo` | NguonSo | IMPORT or FEED |

**Entity: `Transaction`**
- Bank statement line item

| Field | Type | Notes |
|---|---|---|
| `transactionId` | string | |
| `accountId` | string | FK to BankAccount |
| `transactionDate` | string | yyyy-MM-dd |
| `description` | string | NoiDungGD |
| `inflow` | number | SoTienThu |
| `outflow` | number | SoTienChi |
| `balanceAfter` | number | SoDuSauGD |
| `source` | NguonSo | |

## 6. Business Rules & Invariants

**BC-14: Liquidity Ratios (Sourced from BCTC — BC-3)**

**Quick Ratio (HeSoThanhToanNhanh):**
```
HeSoThanhToanNhanh = (TaiSanLuongDong - HangTonKho) / NoNganHan
```
- Inputs: TS luong dong (B01 row 112), Hang ton kho (B01 row 152), No ngan han (B01 row 311)
- Unit: times

**Cash Ratio (HeSoTienMat):**
```
HeSoTienMat = (TienMat + TienGuiNganHan) / NoNganHan
```
- Inputs: Tien mat (B01 row 111), Tien gui NH (B01 row 112), No ngan han (B01 row 311)
- Unit: times

**Available Balance:**
```
TongSoDuKhaDung = Σ(accountId ∈ LinkedBankAccounts) SoDuHienTai(accountId)
```
- Available balance = account balance minus pending items
- Does NOT reconcile to GL 112 — reflects bank liquidity only

**Validation Rules:**
- `TuNgay` default: today - 30 days
- `DenNgay` default: today
- `TuNgay` ≤ `DenNgay` ≤ today
- Stale threshold: if `asOf` > 2 days → NH cell on DATA-01 shows Stale badge
- Reconciliation: if B03 `TienCuoiKy` differs from `TongSoDuKhaDung` by > threshold → yellow banner

## 7. Domain State (LOCKED scenario)

| State | Description |
|---|---|
| `INITIAL` | Screen loaded, no data fetched |
| `LOADING` | Fetching accounts + summary + transactions |
| `LOADED` | All data displayed |
| `EMPTY` | No linked bank accounts |
| `ERROR` | API error or all feeds failed |
| `REFRESHING` | Refresh operation in progress |

## 8. Domain Service

```typescript
// CAS-001 — CashPositionService

interface CashPositionService {
  // ALGO-CAS-001: Get aggregated cash position summary
  getSummary(params: { currency?: BoLocTienTe }): Promise<CashSummaryDTO>

  // ALGO-CAS-002: Get paginated transaction list
  getTransactions(params: TransactionQuery): Promise<Page<TransactionDTO>>

  // ALGO-CAS-003: Trigger balance refresh (feed or re-import)
  refreshPosition(params: RefreshCommand): Promise<RefreshResult>

  // ALGO-CAS-004: Export cash data to Excel
  exportCashData(params: TransactionQuery): Promise<Blob>
}

interface CashSummaryDTO {
  totalAvailable: number      // TongSoDuKhaDung (VND)
  netCashFlow: number        // DongTienThuanLuyKe
  quickRatio: number         // HeSoThanhToanNhanh (times)
  cashRatio: number          // HeSoTienMat (times)
  asOf: string               // ISO date of latest balance
  currency: BoLocTienTe
  accountCount: number
}

interface TransactionQuery {
  accountId?: string
  from: string               // yyyy-MM-dd
  to: string                 // yyyy-MM-dd
  currency?: BoLocTienTe
  page: number
  size: number
}

interface RefreshCommand {
  accountId?: string         // If omitted, refresh all
  source?: NguonSo
}

interface RefreshResult {
  success: boolean
  updatedAccounts: number
  errorCount: number
  errors: string[]
}
```

## 9. Data Lineage

### §6.1 Screen Item Traceability

> **Screen**: CAS-001 — Bảng điều khiển Dòng tiền
> **Screen Type**: S2 Dashboard | **Density**: D1 | **Anchor**: dashboardGrid
> **Screen Role**: main | **Pattern**: R-fin-D-01

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | DISPLAY | "Bảng điều khiển Dòng tiền" | — | — | — | LOADED |
| 2 | accountTabs | NAVIGATION | Tab tài khoản NH | — | ALGO-001 | UC-CAS-001 | LOADED |
| 3 | addAccountBtn | COMMAND | Thêm tài khoản | — | — | UC-CAS-001 | LOADED |
| 4 | totalAvailableBalance | KPI | Tổng số dư khả dụng | CashSummaryDTO.totalAvailable | ALGO-001 | UC-CAS-001 | LOADED |
| 5 | netCashFlowYtd | KPI | Dòng tiền thuần lũy kế | CashSummaryDTO.netCashFlow | ALGO-001 | UC-CAS-001 | LOADED |
| 6 | quickRatio | KPI | Hệ số thanh toán nhanh | CashSummaryDTO.quickRatio | ALGO-001 | UC-CAS-001 | LOADED |
| 7 | cashRatio | KPI | Hệ số tiền mặt | CashSummaryDTO.cashRatio | ALGO-001 | UC-CAS-001 | LOADED |
| 8 | asOfTimestamp | DISPLAY | Thời điểm dữ liệu | CashSummaryDTO.asOf | ALGO-001 | UC-CAS-001 | LOADED |
| 9 | allocationDonut | CHART | Phân bổ theo NH | CashPositionResponse[] | ALGO-001 | UC-CAS-001 | LOADED |
| 10 | weeklyInOutChart | CHART | Thu/Chi theo tuần | BankTransactionDTO[] | ALGO-002 | UC-CAS-001 | LOADED |
| 11 | currencyFilter | FILTER | Loại tiền | CashPositionQuery.currency | — | UC-CAS-001 | LOADED |
| 12 | fromDate | FILTER | Từ ngày | CashPositionQuery.from | — | UC-CAS-001 | LOADED |
| 13 | toDate | FILTER | Đến ngày | CashPositionQuery.to | — | UC-CAS-001 | LOADED |
| 14 | refreshBtn | COMMAND | Làm mới số dư | — | ALGO-003 | UC-CAS-001 | LOADED |
| 15 | exportBtn | COMMAND | Xuất Excel | — | ALGO-004 | UC-CAS-001 | LOADED |
| 16 | transactionGrid | TABLE | Bảng giao dịch | BankTransactionDTO[] | ALGO-002 | UC-CAS-001 | LOADED |
| 17 | reconciliationBadge | STATUS | Trạng thái đối chiếu | BankTransactionDTO.reconciliationStatus | ALGO-002 | UC-CAS-001 | LOADED |
| 18 | pagination | NAVIGATION | Phân trang | page/size | ALGO-002 | UC-CAS-001 | LOADED |
| 19 | b03VarianceBanner | FEEDBACK | Cảnh báo lệch B03 | — | ALGO-001 | UC-CAS-001 | LOADED |
| 20 | feedErrorBanner | FEEDBACK | Lỗi feed | RefreshResult.errors | ALGO-003 | UC-CAS-001 | ERROR |
| 21 | emptyState | FEEDBACK | Chưa có TK | — | — | UC-CAS-001 | EMPTY |
| 22 | staleBadge | STATUS | TK NH stale | lanDongBoCuoi > 48h | — | UC-CAS-001 | LOADED |
| 23 | loadingSkeleton | FEEDBACK | Đang tải | — | — | — | LOADING |
| 24 | errorState | FEEDBACK | Lỗi tải | — | — | — | ERROR |

**Total: 24 items. Target: >= 10. Status: PASS.**

### §6.2 Domain Traceability Summary

| Direction | BC / Screen | Data Flow |
|---|---|---|
| **Produces for** | HOM-001 | Cash summary (KPI: totalAvailable, netCashFlow) |
| **Produces for** | DATA-01 | Matrix cell NH (cash balance) |
| **Consumes from** | CAS-101 | Bank account list + connection status + last sync |
| **Consumes from** | BCTC BC-3 | Quick ratio, cash ratio, current period |
| **Cross-checks with** | CAS-003 | B03 TienCuoiKy vs TongSoDuKhaDung |
| **Triggers** | CAS-002 | Opening balance as SoDuDauKy |
| **Traces to** | fn-formula.md §1 | BC-14 cash flow metrics (quick ratio, cash ratio, net cash flow) |

## §36B Canonical Checklist

- [x] **Bounded Context** — Cash Flow — Cash Dashboard (PASS)
- [x] **Sub-domain** — Cash Flow & Liquidity Management, Core (PASS)
- [x] **Business Logic Pattern** — Transaction Script (PASS)
- [x] **Entity & Aggregate Root** — CashPosition (AR), BankAccount, Transaction (PASS)
- [x] **Value Objects** — TaiKhoanNH, BoLocTienTe, TongSoDuKhaDung, DongTienThuanLuyKe, HeSoThanhToanNhanh, HeSoTienMat, etc. (PASS)
- [x] **Domain Services** — CashPositionService (getSummary, getTransactions, refreshPosition, exportCashData) (PASS)
- [x] **Domain Events** — 5 events (CashPositionRefreshed, CashPositionImported, BankAccountLinked/Unlinked, LiquidityRatiosComputed) (PASS)
- [x] **Business Rules** — Quick Ratio, Cash Ratio, Available Balance, date validation, reconciliation (PASS)
- [x] **Domain State** — State machine (INITIAL/LOADING/LOADED/EMPTY/ERROR/REFRESHING) (PASS)
- [x] **Data Lineage** — produces for HOM-001, DATA-01; consumes CAS-101, BCTC BC-3; cross-checks CAS-003 (PASS)
- [x] **Screen Traceability** — §6.1 with 27 items (PASS)
- [x] **Algorithm Index** — §10 with ALGO-CAS-001 through ALGO-CAS-004 (PASS)
- [x] **I18N** — §6.3 numeric registry `CAS001_N`, vi+en parity (36 keys), HTML wired via getText (PASS)

### §6.3 I18N Key Coverage

**Convention (verified):** flat numeric registry `CAS001_N` in `i18n/vi.json` + `i18n/en.json` — NOT `xxx_000_` snake_case, NOT legacy semantic (`fields`/`messages`), NOT shared `common_*`/`cf_*` prefixes (singleton prefix rule). HTML wireframe embeds identical vi+en blocks; all labels render via `i18n.getText('CAS001_N')`.

| Prefix | Keys | Count |
|---|---|---|
| `CAS001_` | CAS001_1..CAS001_36 (dashboard title, bank account / cash fund / add tabs, KPI labels total-available / net-cash-flow-YTD / quick-ratio / cash-ratio, allocation-by-bank + weekly in/out chart titles, refresh / export-excel / data-source / view-forecast actions, currency / from-date / to-date filters, transaction table columns date / description / inflow / outflow / balance / reconciliation / action / data-source, no-bank-account empty state + configure CTA, no-transactions state, feed-error state, loading state, recent-transactions title, apply filter, week axis, pagination total / transactions / page) | 36 |

**36 keys** total — `CAS001_1` … `CAS001_36`.

**Traceability:** `CAS001_5/6/7/8` → TongSoDuKhaDung/DongTienThuanLuyKe/HeSoThanhToanNhanh/HeSoTienMat VOs; `CAS001_2/3/4` → TaiKhoanNH aggregate; `CAS001_15/16/17` → BoLocTienTe VO; `CAS001_18..22` → Transaction entity fields; `CAS001_25/26/27/28` → domain states EMPTY / NO_DATA / FEED_ERROR.

## §10 Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | File | Status |
|---|---|---|---|---|---|
| ALGO-001 | getCashPositionSummary | `{ currency, fromDate, toDate }` | `CashFlowSummaryResponse` | domain/service/ALGO-001_get-cash-flow-summary.md | :white_check_mark: PASS |
| ALGO-002 | getTransactions | `TransactionQuery` | `Page<TransactionDTO>` | domain/service/ALGO-002_get-inflow-outflow.md | :white_check_mark: PASS |
| ALGO-003 | refreshPosition | `RefreshCommand` | `RefreshResult` | domain/service/ALGO-003_get-net-cash-position.md | :white_check_mark: PASS |
| ALGO-004 | exportCashData | `TransactionQuery` | `Blob (.xlsx)` | domain/service/ALGO-004_export-cash-data.md | :white_check_mark: PASS |
