# APA-001 — Phân tích Phải thu & Tuổi nợ

|                   |                                                      |
|-------------------|------------------------------------------------------|
| **Loại**          | Main                                                 |
| **Phân hệ**       | APAR                                                 |
| **Parent**        | [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md) |
| **Menu**          | Công nợ → Phải thu & tuổi nợ                         |
| **Persona chính** | CFO, KTT, GD                                         |
| **Priority MVP**  | P0                                                   |
| **Độ chín**       | A                                                    |

---

## 1. Mục đích (1–2 câu)

Phân tích WC phải thu: aging snapshot theo **5 bucket chuẩn** (days past due), DSO 24 tháng bảng+line — insight quyết
định, không nhắc nợ ops.

## 2. User story

> Là **CFO**, tôi muốn **xem tuổi nợ theo bucket chuẩn và xu hướng DSO 24 tháng**, để **đánh giá chất lượng thu và rủi
ro tín dụng KH**.

## 3. Điều kiện vào / Deep-link

| Từ              | Điều kiện             | Đến tiếp          |
|-----------------|-----------------------|-------------------|
| HOME PT quá hạn | Click                 | APAR-01 (lọc PD*) |
| TS Hub          | metric DSO            | APAR-01 RANGE     |
| Deep-link       | `?asOf=` / `?bucket=` | Snapshot + filter |

## 4. Bố cục (wire)

```
┌─ asOf: [30/06/2026]  Mode: RANGE 24M  Dải DSO: [24 tháng ▼] ─────────────────────┐
│ KPI: Tổng PT | Tỷ lệ quá hạn | DSO #17 | Stack 5 bucket %                        │
│ Chip bucket: [All] [Trong hạn] [1–30] [31–60] [61–90] [>90]                       │
├─ Grid aging: KH | HĐ | Ngày PH | Hạn | Còn nợ | dpd | Bucket | % HM ─────────────┤
├─ BẢNG DSO 24M: Tháng | DSO | Δ | YoY | CERT ─────────────────────────────────────┤
├─ CHART: Stacked 5-bucket aging + Line ar.dso 24M ────────────────────────────────┤
└─ [Lọc quá hạn] [Xuất Excel] [? DSO] [Mở DATA-04] [→ CF-02 thu] ─────────────────┘
```

## 5. Trường & control

| Mã               | Nhãn VN         | Kiểu   | BB | Nguồn / Ghi chú                                     |
|------------------|-----------------|--------|:--:|-----------------------------------------------------|
| `asOf`           | Ngày snapshot   | Date   | ✓  |                                                     |
| `TongPhaiThu`    | Tổng phải thu   | Tiền   |    | Σ còn nợ                                            |
| `TyLeNoXau`      | Tỷ lệ quá hạn   | %      |    | Σ PD* / Tổng                                        |
| `DSO`            | Kỳ thu tiền BQ  | Ngày   |    | `#17`                                               |
| `CCC`            | Chu kỳ tiền mặt | Ngày   |    | `#97` strip (DSO+DIO−DPO)                           |
| `TuKy` / `DenKy` | Dải DSO         | Period | ✓  | 24M                                                 |
| `AnalysisMode`   | Mode            | Enum   | ✓  | RANGE                                               |
| `days_past_due`  | Quá hạn (ngày)  | Số     |    | max(0, asOf−Hạn); NULL nếu Trong hạn → hiển thị "—" |
| `bucket_id`      | Bucket          | Enum   |    | CURRENT / PD1_30 / PD31_60 / PD61_90 / PD90P        |
| `PhanTramHanMuc` | % hạn mức       | %      |    | SET-APAR-01                                         |

### 5.1 Bucket aging chuẩn (SSOT — đóng G3)

| `bucket_id` | Nhãn VN            | `days_past_due` |
|-------------|--------------------|-----------------|
| `CURRENT`   | Trong hạn          | ≤ 0             |
| `PD1_30`    | Quá hạn 1–30 ngày  | 1–30            |
| `PD31_60`   | Quá hạn 31–60 ngày | 31–60           |
| `PD61_90`   | Quá hạn 61–90 ngày | 61–90           |
| `PD90P`     | Quá hạn >90 ngày   | > 90            |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                                   |
|-----------------------|-------------------------------------------|
| AnalysisMode mặc định | RANGE 24M                                 |
| Grain · Horizon       | M · 24M                                   |
| Bảng                  | Aging snapshot + DSO 24M                  |
| Chart                 | Stacked **5 bucket** + line `ar.dso`      |
| series_id             | `apar.dso` · snapshot `ar.aging_snapshot` |
| TC-01…05              | Có trên DSO bảng                          |

## 7. API / DTO

### 7.1 Query Parameters

```
GET /apar/ar/aging?asOf=YYYY-MM-DD&bucket=CURRENT|PD1_30|PD31_60|PD61_90|PD90P
GET /analytics/series?series_id=apar.dso&from=YYYY-MM&to=YYYY-MM
GET /analytics/matrix?metrics=DSO&grain=M&from=YYYY-MM&to=YYYY-MM&companyId=
```

### 7.2 Request DTO

```typescript
interface ARAgingQuery {
    asOf: string;       // YYYY-MM-DD snapshot date
    bucket?: AgingBucket; // optional filter
    companyId?: string;
}

type AgingBucket = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';

type CreditLimitStatus = 'WITHIN_LIMIT' | 'NEAR_LIMIT' | 'OVER_LIMIT' | 'UNKNOWN';
// WITHIN_LIMIT: utilization < 80%
// NEAR_LIMIT:    80% <= utilization < 100%
// OVER_LIMIT:    utilization >= 100%
// UNKNOWN:       creditLimit = null or no source

type DataFreshness = 'FRESH' | 'WARNING' | 'STALE' | 'FAILED' | 'NO_DATA';
// FRESH:  snapshot <= 1 business day
// WARNING: snapshot > 1 business day
// STALE:  snapshot > 2 business days
// FAILED:  generation error
// NO_DATA: no snapshot exists
```

### 7.3 Result DTO

```typescript
// AROpenItem — GRAIN entity; one row per open invoice
interface AROpenItem {
    customerId: string;                    // UUID
    customerName: string;                  // max 200 chars
    invoiceId: string;
    invoiceNumber: string;
    issueDate: string;                    // ISO date
    dueDate: string;                      // ISO date
    asOfDate: string;                     // ISO date
    originalAmount: Money;                // >= 0, VND
    openAmount: Money;                    // >= 0, VND
    daysPastDue: number;                  // can be negative
    agingBucket: AgingBucket;
    creditLimit: Money | null;            // nullable
    creditLimitUtilizationPct: number | null; // 0–infinity
    creditLimitStatus: CreditLimitStatus;
    snapshotAt: string;                   // ISO datetime
    dataFreshness: DataFreshness;
}

// ARBuckets — 5-bucket summary
interface ARBuckets {
    current: Money;   // >= 0
    pd1_30: Money;    // >= 0
    pd31_60: Money;   // >= 0
    pd61_90: Money;   // >= 0
    pd90p: Money;     // >= 0
}

// AccountsReceivable — aggregate summary
interface AccountsReceivable {
    companyId: string;
    asOfDate: string;               // ISO date
    generatedAt: string;           // ISO datetime
    dataFreshness: DataFreshness;
    totalReceivables: Money;        // >= 0, VND
    overdueReceivables: Money;      // >= 0, VND
    overdueRate: number;            // 0–100 %
    dsoDays: number;                // >= 0
    dsoYoY: number | null;
    cccDays: number;                // >= 0
    buckets: ARBuckets;
}

// DSO — Value Object
interface DSO {
    dsoDays: number;
    beginningAR: Money;
    endingAR: Money;
    averageAR: Money;
    netCreditSales: Money;
    daysInPeriod: number;  // 28–31
}

// DSOSeries — time-series DSO
interface DSOSeries {
    period: string;          // YYYY-MM
    periodStart: string;
    periodEnd: string;
    daysInPeriod: number;
    beginningAR: Money;
    endingAR: Money;
    averageAR: Money;
    netCreditSales: Money;
    dsoDays: number;
    deltaVsPreviousMonth: number | null;
    deltaVsSameMonthLastYear: number | null;
    certStatus: 'UNVERIFIED' | 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'REJECTED' | 'TBD';
}

// ARAgingResponse
interface ARAgingResponse {
    rows: AROpenItem[];
    buckets: ARBuckets;
    summary: {
        totalReceivables: Money;
        overdueReceivables: Money;
        overdueRate: number;
        dsoDays: number;
        cccDays: number;
        dataFreshness: DataFreshness;
    };
}
```

## 8. Actions

| Nút                  | Kết quả              | Quyền    |
|----------------------|----------------------|----------|
| **Xuất Excel**       | Aging + cột bucket   | CFO, KTT |
| **Lọc quá hạn**      | Chip = 4 bucket PD*  | CFO      |
| **Chip bucket**      | Filter 1 bucket      | CFO      |
| **Mở nguồn dữ liệu** | DATA-04 AR           | KTT      |
| **? DSO**            | UI-EXPLAIN `#17`     | Xem      |
| **→ CF-02**          | Feed thu (deep-link) | CFO      |

## 9. Quy tắc & validation

1. `dpd = asOf − HanThanhToan` (ngày dương lịch); map bucket theo §5.1.
2. Σ 5 bucket = `TongPhaiThu` (±1₫).
3. Vượt hạn mức SET-APAR-01 (≥ `CanhBaoDatPhanTram`) → hàng đỏ.
4. DSO tooltip `#17`.
5. **Đã bỏ:** gửi nhắc nợ, ghi nhận thu KT.
6. Cutoffs bucket **cố định MVP** (không cấu hình UI).

## 9. API / DTO

### 9.1 Query Parameters

```
GET /apar/ar/aging?asOf=YYYY-MM-DD&bucket=CURRENT|PD1_30|PD31_60|PD61_90|PD90P
GET /analytics/series?series_id=apar.dso&from=YYYY-MM&to=YYYY-MM
GET /analytics/matrix?metrics=DSO&grain=M&from=YYYY-MM&to=YYYY-MM&companyId=
```

### 9.2 Request DTO

```typescript
interface ARAgingQuery {
    asOf: string;       // YYYY-MM-DD snapshot date
    bucket?: AgingBucket; // optional filter
    companyId?: string;
}

type AgingBucket = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';

type CreditLimitStatus = 'WITHIN_LIMIT' | 'NEAR_LIMIT' | 'OVER_LIMIT' | 'UNKNOWN';
// WITHIN_LIMIT: utilization < 80%
// NEAR_LIMIT:    80% <= utilization < 100%
// OVER_LIMIT:    utilization >= 100%
// UNKNOWN:       creditLimit = null or no source

type DataFreshness = 'FRESH' | 'WARNING' | 'STALE' | 'FAILED' | 'NO_DATA';
// FRESH:  snapshot <= 1 business day
// WARNING: snapshot > 1 business day
// STALE:  snapshot > 2 business days
// FAILED:  generation error
// NO_DATA: no snapshot exists
```

### 9.3 Result DTO

```typescript
// AROpenItem — GRAIN entity; one row per open invoice
interface AROpenItem {
    customerId: string;                    // UUID
    customerName: string;                  // max 200 chars
    invoiceId: string;
    invoiceNumber: string;
    issueDate: string;                    // ISO date
    dueDate: string;                      // ISO date
    asOfDate: string;                     // ISO date
    originalAmount: Money;                // >= 0, VND
    openAmount: Money;                    // >= 0, VND
    daysPastDue: number;                  // can be negative
    agingBucket: AgingBucket;
    creditLimit: Money | null;            // nullable
    creditLimitUtilizationPct: number | null; // 0–infinity
    creditLimitStatus: CreditLimitStatus;
    snapshotAt: string;                   // ISO datetime
    dataFreshness: DataFreshness;
}

// ARBuckets — 5-bucket summary
interface ARBuckets {
    current: Money;   // >= 0
    pd1_30: Money;    // >= 0
    pd31_60: Money;   // >= 0
    pd61_90: Money;   // >= 0
    pd90p: Money;     // >= 0
}

// AccountsReceivable — aggregate summary
interface AccountsReceivable {
    companyId: string;
    asOfDate: string;               // ISO date
    generatedAt: string;           // ISO datetime
    dataFreshness: DataFreshness;
    totalReceivables: Money;        // >= 0, VND
    overdueReceivables: Money;      // >= 0, VND
    overdueRate: number;            // 0–100 %
    dsoDays: number;                // >= 0
    dsoYoY: number | null;
    cccDays: number;                // >= 0
    buckets: ARBuckets;
}

// DSO — Value Object
interface DSO {
    dsoDays: number;
    beginningAR: Money;
    endingAR: Money;
    averageAR: Money;
    netCreditSales: Money;
    daysInPeriod: number;   // 28–31
}

// DSOSeries — time-series DSO
interface DSOSeries {
    period: string;          // YYYY-MM
    periodStart: string;
    periodEnd: string;
    daysInPeriod: number;
    beginningAR: Money;
    endingAR: Money;
    averageAR: Money;
    netCreditSales: Money;
    dsoDays: number;
    deltaVsPreviousMonth: number | null;
    deltaVsSameMonthLastYear: number | null;
    certStatus: 'UNVERIFIED' | 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'REJECTED' | 'TBD';
}

// ARAgingResponse
interface ARAgingResponse {
    rows: AROpenItem[];
    buckets: ARBuckets;
    summary: {
        totalReceivables: Money;
        overdueReceivables: Money;
        overdueRate: number;
        dsoDays: number;
        cccDays: number;
        dataFreshness: DataFreshness;
    };
}
```

---

## 10. API / dữ liệu (endpoint summary)

| Method | Resource                                                                               |
|--------|----------------------------------------------------------------------------------------|
| GET    | `/apar/ar/aging?asOf=&bucket=` → `{ rows[], buckets: { CURRENT, PD1_30, … amounts } }` |
| GET    | `/analytics/series?series_id=apar.dso&from=&to=`                                       |
| GET    | `/analytics/matrix?metrics=DSO&grain=M&...`                                            |

## 10. Empty / Error / Stale

| State          | Copy VN                                                     |
|----------------|-------------------------------------------------------------|
| Chưa AR        | *"Chưa nạp phải thu mở. [Nguồn dữ liệu]"*                   |
| Stale snapshot | Badge *Stale*                                               |
| Σ lệch         | *"Tổng bucket không khớp tổng phải thu — kiểm tra import."* |

## 11. i18n / Domain Vocabulary

### File: `i18n/vi.json`

```json
{
  "apar001.title": "Phải thu & Tuổi nợ",
  "apar001.asOf.label": "Ngày snapshot",
  "apar001.mode.label": "Chế độ",
  "apar001.mode.RANGE": "Dải",
  "apar001.mode.SNAPSHOT": "Một thời điểm",
  "apar001.kpi.totalAR": "Tổng phải thu",
  "apar001.kpi.overdueRate": "Tỷ lệ quá hạn",
  "apar001.kpi.dso": "Kỳ thu tiền BQ",
  "apar001.kpi.ccc": "Chu kỳ tiền mặt",
  "apar001.kpi.dso.unit": "ngày",
  "apar001.kpi.ccc.unit": "ngày",
  "apar001.chip.all": "Tất cả",
  "apar001.chip.current": "Trong hạn",
  "apar001.chip.pd1_30": "1–30 ngày",
  "apar001.chip.pd31_60": "31–60 ngày",
  "apar001.chip.pd61_90": "61–90 ngày",
  "apar001.chip.pd90p": ">90 ngày",
  "apar001.grid.col.customer": "Khách hàng",
  "apar001.grid.col.invoice": "Hóa đơn",
  "apar001.grid.col.issueDate": "Ngày phát hành",
  "apar001.grid.col.dueDate": "Hạn thanh toán",
  "apar001.grid.col.outstanding": "Còn nợ",
  "apar001.grid.col.dpd": "Quá hạn",
  "apar001.grid.col.bucket": "Bucket",
  "apar001.grid.col.pctLimit": "% HM",
  "apar001.grid.col.dpd.settled": "—",
  "apar001.table.dso.header.period": "Kỳ",
  "apar001.table.dso.header.dso": "DSO",
  "apar001.table.dso.header.delta": "Δ",
  "apar001.table.dso.header.yoy": "YoY",
  "apar001.table.dso.header.cert": "CERT",
  "apar001.chart.title.aging": "Cơ cấu tuổi nợ 5 bucket",
  "apar001.chart.title.dsoTrend": "Xu hướng DSO 24 tháng",
  "apar001.chart.series.current": "Trong hạn",
  "apar001.chart.series.pd1_30": "1–30 ngày",
  "apar001.chart.series.pd31_60": "31–60 ngày",
  "apar001.chart.series.pd61_90": "61–90 ngày",
  "apar001.chart.series.pd90p": ">90 ngày",
  "apar001.chart.series.dso": "DSO thực tế",
  "apar001.btn.filterOverdue": "Lọc quá hạn",
  "apar001.btn.exportExcel": "Xuất Excel",
  "apar001.btn.helpDso": "? DSO",
  "apar001.btn.openData": "Mở DATA-04",
  "apar001.btn.toCf02": "→ CF-02 thu",
  "apar001.state.empty": "Chưa nạp phải thu mở. [Nguồn dữ liệu]",
  "apar001.state.stale": "Dữ liệu cũ",
  "apar001.state.bucketMismatch": "Tổng bucket không khớp tổng phải thu — kiểm tra import.",
  "apar001.alert.overLimit": "Vượt hạn mức",
  "apar001.deepLink.fromHome": "Từ HOME PT quá hạn",
  "apar001.deepLink.fromTsHub": "Từ TS Hub DSO"
}
```

### File: `i18n/en.json`

```json
{
  "apar001.title": "AR Aging Analysis",
  "apar001.asOf.label": "Snapshot Date",
  "apar001.mode.label": "Mode",
  "apar001.mode.RANGE": "Range",
  "apar001.mode.SNAPSHOT": "Single point",
  "apar001.kpi.totalAR": "Total AR",
  "apar001.kpi.overdueRate": "Overdue Rate",
  "apar001.kpi.dso": "Days Sales Outstanding",
  "apar001.kpi.ccc": "Cash Conversion Cycle",
  "apar001.kpi.dso.unit": "days",
  "apar001.kpi.ccc.unit": "days",
  "apar001.chip.all": "All",
  "apar001.chip.current": "Current",
  "apar001.chip.pd1_30": "1–30 days",
  "apar001.chip.pd31_60": "31–60 days",
  "apar001.chip.pd61_90": "61–90 days",
  "apar001.chip.pd90p": ">90 days",
  "apar001.grid.col.customer": "Customer",
  "apar001.grid.col.invoice": "Invoice",
  "apar001.grid.col.issueDate": "Issue Date",
  "apar001.grid.col.dueDate": "Due Date",
  "apar001.grid.col.outstanding": "Outstanding",
  "apar001.grid.col.dpd": "Days PD",
  "apar001.grid.col.bucket": "Bucket",
  "apar001.grid.col.pctLimit": "% Limit",
  "apar001.grid.col.dpd.settled": "—",
  "apar001.table.dso.header.period": "Period",
  "apar001.table.dso.header.dso": "DSO",
  "apar001.table.dso.header.delta": "Δ",
  "apar001.table.dso.header.yoy": "YoY",
  "apar001.table.dso.header.cert": "CERT",
  "apar001.chart.title.aging": "5-Bucket Aging Breakdown",
  "apar001.chart.title.dsoTrend": "DSO 24-Month Trend",
  "apar001.chart.series.current": "Current",
  "apar001.chart.series.pd1_30": "1–30 days",
  "apar001.chart.series.pd31_60": "31–60 days",
  "apar001.chart.series.pd61_90": "61–90 days",
  "apar001.chart.series.pd90p": ">90 days",
  "apar001.chart.series.dso": "Actual DSO",
  "apar001.btn.filterOverdue": "Filter Overdue",
  "apar001.btn.exportExcel": "Export Excel",
  "apar001.btn.helpDso": "? DSO",
  "apar001.btn.openData": "Open DATA-04",
  "apar001.btn.toCf02": "→ CF-02 Collection",
  "apar001.state.empty": "No open AR loaded. [Data source]",
  "apar001.state.stale": "Stale data",
  "apar001.state.bucketMismatch": "Bucket total does not match AR total — check import.",
  "apar001.alert.overLimit": "Over credit limit",
  "apar001.deepLink.fromHome": "From HOME overdue AR",
  "apar001.deepLink.fromTsHub": "From TS Hub DSO"
}
```

## 12. Visual / Responsive

### Screen Type

- **Type:** `S2` — Analysis (Explore / Compare / Drill)
- **Density:** `D2` — Analytical: trend + driver + filter. Chrome budget ≤3 KPI packs trên fold.

### Layout

```
┌─ Page Header ────────────────────────────────────────────────┐
│  Câu hỏi: "Phải thu & Tuổi nợ"                             │
├─ Criteria Strip ─────────────────────────────────────────────┤
│  [asOf] [Mode] [Dải DSO]  │  KPI 4-pack                   │
├─ Chip Filter ────────────────────────────────────────────────┤
│  [All] [Trong hạn] [1–30] [31–60] [61–90] [>90]           │
├─ Primary: Grid ──────────────────────────────────────────────┤
│  AR Aging Grid — scroll owner                                │
├─ Secondary: Table + Chart ──────────────────────────────────┤
│  DSO 24M Table  │  Stacked 5-bucket + DSO line             │
├─ Function Area ──────────────────────────────────────────────┤
│  [Xuất Excel] [Lọc quá hạn]  link · link · link            │
└───────────────────────────────────────────────────────────────┘
```

- **Primary region:** Grid (task chính = kiểm chứng / drill từng KH)
- **Secondary region:** DSO table + Chart (context / trend)
- **Grid ratio:** `12` — không split cột cho 2 vùng đồng cấp
- **Grid implementation:** `nts-t-grid` trong `.uk-app-grid-host`

### Viewport

| Breakpoint | Behavior |
|------------|----------|
| `≥1400` | Full layout như wire §4 |
| `960–1399` | KPI 4-pack → 2×2; Grid giữ nguyên; Chart thu nhỏ |
| `<960` | Criteria → accordion; KPI strip → 2-col; Grid horizontal scroll; Table + Chart stack dọc |

### Visual

- **Page max-width:** `1400` (Analysis desk — `layout-grid-density.md` §4)
- **KPI tone:** `TyLeNoXau > threshold` → warn/alert accent; `PhanTramHanMuc ≥ limit` → ô đỏ trong grid
- **Chart color:** 5 bucket → 5 tone theo severity; DSO line → primary brand
- **Font:** `text-base` body, `text-sm` label, `text-xs` secondary; số căn phải
- **No border panel** trên KPI strip — KPI strip là L1 chunk đã đủ tín hiệu
- **No card decoration** — grid + chart là data chunk, không bọc card
- **Function Area:** `.fn-actions` → primary (Xuất Excel) → secondary (Lọc quá hạn) → support links (? DSO, DATA-04, CF-02)
- **No brand bar** trên page header — dùng ink đậm (`--text-xl`)

## 13. UAT tối thiểu

| ID            | Given                 | When     | Then                            |
|---------------|-----------------------|----------|---------------------------------|
| UAT-APAR01-01 | AR open + 24M history | Mở       | Aging 5 bucket + DSO bảng/chart |
| UAT-APAR01-02 | KH vượt HM            | Grid     | Ô đỏ                            |
| UAT-APAR01-03 | ? DSO                 | Explain  | `#17` lineage                   |
| UAT-APAR01-04 | Σ bucket              | Validate | Khớp tổng ±1₫                   |
| UAT-APAR01-05 | HĐ dpd=45             | Map      | Badge `31–60`                   |
| UAT-APAR01-06 | Chip `>90`            | Lọc      | Chỉ dòng PD90P                  |

## 14. Cần bổ sung? (review)

| # | Thiếu                         | Mức | Đề xuất                    |
|---|-------------------------------|:---:|----------------------------|
| 1 | Peer IND trên chart           | P1  | SET-IND P1                 |
| 2 | Đổi cutoffs bucket theo ngành | Out | P2 — giữ chuẩn cố định MVP |

**Đã đóng:** G3 bucket aging chuẩn (5 bucket days past due).

## 15. Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- DATA-04: [MAIN-DATA-04](../MAIN-DATA-04/)
- SET-APAR-01: [SET-APAR-01](../SET-APAR-01/)
