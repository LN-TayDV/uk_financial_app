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
| **Screen Type**   | S2 — Analysis (Explore / Compare / Drill)            |
| **Pattern**       | SDL-A (Analysis Dashboard)                           |
| **Density**       | D2                                                   |
| **Bounded Context** | Accounts Receivable Analysis (APAR) — Core          |

---

## §1 Mục đích

Phân tích WC phải thu: aging snapshot theo **5 bucket chuẩn** (days past due), DSO 24 tháng bảng+line — insight quyết định, không nhắc nợ ops.

## §2 User story

> Là **CFO**, tôi muốn **xem tuổi nợ theo bucket chuẩn và xu hướng DSO 24 tháng**, để **đánh giá chất lượng thu và rủi ro tín dụng KH**.

## §3 Điều kiện vào / Deep-link

| Từ              | Điều kiện             | Đến tiếp          |
|-----------------|-----------------------|-------------------|
| HOME PT quá hạn | Click                 | APAR-01 (lọc PD*) |
| TS Hub          | metric DSO            | APAR-01 RANGE     |
| Deep-link       | `?asOf=` / `?bucket=` | Snapshot + filter |

## §4 Layout (wireframe) — ASCII, zones, glyphs, slot sheet, binding sheet, ALGO mapping

### 4.1 Pattern Decision

- **Task:** Explore AR aging snapshot (primary grid) + compare DSO trend (secondary table/chart) + filter by bucket
- **Taxonomy:** T2 Exploration (Filter + Primary result + Secondary result) → **SDL-A** (Analysis Dashboard)
- **Pattern:** SDL-A with Z-CMD (function bar), Z-WORK (KPI strip + primary grid + secondary table/chart)
- **Density:** D2 (Analytical — KPI strip + grid + table + chart)

### 4.2 Zone Allocation

```
FULL SCREEN (SDL-A)
┌─────────────────────────────────────────────────────────────────────────────┐
│ Z-CMD: [Xuất Excel] [Lọc quá hạn] [? DSO] [Mở DATA-04] [→ CF-02 thu]        │
├─────────────────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                                      │
│   L0 Header: asOf + Mode + DSO Range + KPI Strip (4 KPIs)                   │
│   L1 Chip Filter: 6 bucket chips                                            │
│   L2 Primary: Aging Grid (nts-t-grid, full width)                           │
│   L3 Secondary: DSO 24M Table + Stacked Aging Chart (stacked vertical)      │
└─────────────────────────────────────────────────────────────────────────────┘
```

| Zone | Content | Role |
|------|---------|------|
| Z-CMD | Export, Filter, Explain, Nav links | Screen-level function bar |
| Z-WORK L0 | asOf, Mode, DSO Range, 4 KPIs | Context + summary metrics |
| Z-WORK L1 | 6 bucket chips | Quick filter |
| Z-WORK L2 | Aging Grid (Primary) | Main analysis — drill per customer |
| Z-WORK L3 | DSO Table + Chart (Secondary) | Trend comparison |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Analytical density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Xuất Excel]  [Lọc quá hạn]  [? DSO]  [Mở DATA-04]  [→ CF-02 thu]        │
├─ Z-WORK L0 ────────────────────────────────────────────────────────────────┤
│ asOf: [30/06/2026 ▼]   Mode: [RANGE 24M ▼]   Dải DSO: [24 tháng ▼]       │
│         [Stale ▲]  ← red badge: dữ liệu cũ > 30 ngày (BR-APA-001-11)     │
│                                                                              │
│ KPI: [Tổng PT: 1.234 Tỷ] [Tỷ lệ quá hạn: 23%] [DSO: 45 ngày] [CCC: 67] │
│      └─ Stacked bucket %: [████████████████████░░░░] 77% trong hạn          │
│                                                                              │
│ Chips: [Tất cả 128] [Trong hạn 98] [1–30 18] [31–60 8] [61–90 3] [>90 1] │
│        ↑ active chip = blue/bold highlight                                      │
├─ Z-WORK L1 ────────────────────────────────────────────────────────────────┤
│ Aging Grid (Primary — scroll ngang nếu > 20 cột)                               │
│ ┌─ TABLE ────────────────────────────────────────────────────────────────┐    │
│ │ KH       │ HĐ     │ Ngày PH  │ Hạn    │ Còn nợ    │ dpd │ Bucket  │ %HM│
│ │──────────┼────────┼──────────┼─────────┼────────────┼─────┼─────────┼────┤
│ │ Cty A    │ INV-001│ 01/05/26 │ 31/05/26│ 500.000.000│  30 │ PD1_30  │ 45%│
│ │ Cty B    │ INV-002│ 15/04/26 │ 15/05/26│ 300.000.000│  46 │ PD31_60  │120%│ 🔴
│ │ Cty C    │ INV-003│ 28/02/26 │ 30/04/26│ 800.000.000│  91 │ PD90P    │250%│ 🔴
│ │ Cty D    │ INV-004│ 10/05/26 │ 10/06/26│ 200.000.000│   0 │ CURRENT │ 22%│
│ └───────────────────────────────────────────────────────────────────────────┘    │
│ 🔴 = %HM ≥ 100% → row highlight red (BR-APA-006)                              │
│ Bucket dạng chip: CURRENT / PD1_30 / PD31_60 / PD61_90 / PD90P              │
│ dpd = daysPastDue (số ngày quá hạn tính từ due_date)                       │
├─ Z-WORK L2 ────────────────────────────────────────────────────────────────┤
│ ┌─ DSO 24M Table ─────────────────┐  ┌─ Stacked 5-Bucket Aging Chart ──┐    │
│ │ Kỳ      │ DSO │ ΔQoQ │ YoY │CERT│  │ █ Current █ PD1_30           │    │
│ │─────────┼─────┼──────┼─────┼────│  │ █ PD31_60 █ PD61_90 █ PD90P │    │
│ │ 2025-Q2 │  45 │  +2  │ -1  │ ✅ │  │                               │    │
│ │ 2025-Q3 │  47 │  +2  │  0  │ ✅ │  │ - - - DSO line (red) - - - - │    │
│ │ 2025-Q4 │  52 │  +5  │ +2  │ ⏳ │  │                               │    │
│ └──────────────────────────────↑───┘  └───────────────────────────────────┘    │
│ ⏳ = draft (chưa CERT) · ✅ = CERT OK · table có ΔQoQ% + ΔYoY% + CERT col   │
│ Chart: stacked bar 5 bucket % + DSO line overlay. Click row → drill filter.    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 row = `%HM ≥ 100%` (over-limit, BR-APA-006) — highlight entire row red
- 🔴 KPI = value > threshold (so hạn cao)
- ✅ badge = CERT OK period (GOV-001 certified)
- ⏳ badge = draft period (chưa CERT, amber)
- Stale ▲ badge = dữ liệu cũ > staleDays threshold (BR-APA-001-11)
- Chip active = blue/bold; count in chip = số invoice
- Bucket dạng: CURRENT ≤ 0d, PD1_30 1–30d, PD31_60 31–60d, PD61_90 61–90d, PD90P ≥ 91d
- Grid dpd = daysPastDue = (asOf date − invoice due_date); negative = trong hạn

### 4.8 IA Review

> Vòng review kiến trúc thông tin (WP6). Layout không được chấp nhận vì "đã có sẵn" —
> phải ghi **phương án thay thế** đã cân nhắc và lý do layout hiện tại thắng.

- **Layout hiện tại thắng:** SDL-A (desk analysis) — KPI strip trên cùng, aging grid là
  khối trung tâm, DSO trend (table + stacked chart) chạy bên dưới. Lý do: task là
  "đọc cơ cấu → ai nợ → xu hướng", nên thứ tự nội dung = thứ tự đọc; grid phải là vùng
  rộng nhất vì là kết quả chính.
- **Phương án thay thế đã cân nhắc (rejected):**
  - **(a) Master–Detail (SDL-A với detail phải–trái):** grid + panel detail cố định bên
    phải. *Bác:* chi tiết invoice là thứ yếu (may-want, không must-see); panel cố định
    làm hẹp grid chính trên desk; detail đã có thể mở đóng (drawer) theo nhu cầu.
  - **(b) Tabs (grid / DSO / chart tách từng tab).** *Bác:* vi phạm LAW.md "CẤM nested
    tabs + table‖chart luôn 2 pane"; trend DSO và grid cùng cần thấy để so, tách tab
    làm mất so sánh.
  - **(c) Card layout (mỗi bucket 1 card).** *Bác:* vi phạm "4.3 không thay table bằng
    card" — aging là **transaction history / ledger**, phải là table; card làm mất cột
    so sánh (dpd, %HM, bucket).
- **Quyết định:** giữ SDL-A + KPI strip + grid trung tâm + trend (table‖chart 2 pane).
  Ghi vào review record `APA001.md` §2/§4.

### 4.9 Financial UX Fit

> Đánh giá "màn này trình bày đúng archetype tài chính của nó không".

- **Archetype:** **transaction history + period comparison** (AR aging theo bucket + DSO
  theo 24 kỳ).
- **Phù hợp trình bày:**
  - Aging = **table/ledger** (không phải card) — khớp archetype "transaction history".
  - DSO trend = **table + stacked chart 2 pane** — khớp "period comparison" (ΔQoQ, YoY).
  - Anomaly = red row khi `%HM ≥ 100` (BR-006) — detectable, khớp "risk analysis".
  - Provenance = asOf + CERT badge + freshness badge — traceable.
- **Điểm chưa tối ưu (ghi nhận, review record §5):** `dataFreshness` runtime cứng FRESH
  (mock), STALE state trong SPEC §9 chưa khớp runtime; "Lọc quá hạn" chưa lọc đúng 4 PD*.

## §5 Trường & control (field list)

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

### 5.2 Enums

```typescript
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

## §6 Hành động (action list)

| Nút                  | Trigger | Hành động              | Use Case    | Quyền    |
|----------------------|---------|------------------------|-------------|----------|
| **Xuất Excel**       | Click   | Aging + cột bucket     | UC-APAR-002 | CFO, KTT |
| **Lọc quá hạn**      | Click   | Chip = 4 bucket PD*    | UC-APAR-001 | CFO      |
| **Chip bucket**      | Click   | Filter 1 bucket        | UC-APAR-001 | CFO      |
| **Mở nguồn dữ liệu** | Click   | DATA-04 AR             | —           | KTT      |
| **? DSO**            | Click   | UI-EXPLAIN `#17`       | UC-UI-001   | Xem      |
| **→ CF-02**          | Click   | Feed thu (deep-link)   | —           | CFO      |
| **Retry**            | Click   | Thử lại request failed | UC-APAR-001 | —        |

## §7 API / Dữ liệu (DTO definitions — TypeScript)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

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

## §8 Empty / Error states

| State       | UX                                                                                                 |
|-------------|----------------------------------------------------------------------------------------------------|
| **Loading** | Skeleton loaders: KPI strip (4 cards) + chip filter + aging grid header + DSO table header + chart area. No full-screen spinner. |
| **Empty**   | "Chưa nạp phải thu mở cho công ty này." + icon. Chip filter + export still available.              |
| **Error**   | StatusMessage `#alert` với error banner. Retry button reloads last request. asOf/Mode/Range stay enabled. |
| **Stale**   | Stale badge on snapshot indicator (snapshot > 2 business days). Not blocking — user decides reload. |

## §9 State Machine

```
INITIAL ─[screen load]─→ LOADING ─[API success]─→ LOADED
                            │
                            ├─[API empty]─→ EMPTY
                            └─[API fail]─→ ERROR ──[retry]─→ LOADING

LOADED ──[asOf/Mode/Range change]─→ LOADING
LOADED ──[stale snapshot]─→ STALE (LOADED + staleBadge)
STALE ──[user reload]─→ LOADING
```

| State       | Trigger                                      | UI Action                                      |
|-------------|----------------------------------------------|------------------------------------------------|
| `INITIAL`   | Screen opened                                | Show skeletons for KPI strip, grid, table, chart |
| `LOADING`   | Data request in-flight                       | Skeletons active, disable export/filter        |
| `LOADED`    | API success                                  | Full content: KPIs, chips, grid, table, chart  |
| `EMPTY`     | No AROpenItem for company/period             | Empty message, chips + export enabled          |
| `ERROR`     | API failure (network, server)                | Error banner + retry button                    |
| `STALE`     | Snapshot > 2 business days after asOf        | Stale badge on asOf display (non-blocking)     |

**States:** 6 (INITIAL, LOADING, LOADED, EMPTY, ERROR, STALE) — ≥3 required: PASS
**Transitions:** Documented with arrows (→) above

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability (subsections §6.1.1–§6.1.7).
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

**§36A items traced (from this SPEC actual UI — domain §6.1 canonical):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | companyName | display | Company name | — | — | UC-01 | LOADED |
| 2 | asOfDate | input | Snapshot date | `ARAgingRequest.asOf` | — | UC-02 | LOADED |
| 3 | dsoRange | select | DSO time range | `ARAgingRequest.range` | — | UC-03 | LOADED |
| 4 | kpiTotalReceivables | KPI | Total receivables | `kpis.totalReceivables` | ALGO-APA-001 | UC-01 | LOADED |
| 5 | kpiOverdueRate | KPI | Overdue rate | `kpis.overdueRate` | ALGO-APA-001 | UC-01 | LOADED |
| 6 | kpiDso | KPI | Days Sales Outstanding | `kpis.dso` | ALGO-APA-002 | UC-01 | LOADED |
| 7 | kpiCcc | KPI | Cash Conversion Cycle | `kpis.ccc` | ALGO-APA-003 | UC-01 | LOADED |
| 8 | staleBadge | badge | Data freshness status | `snapshot.dataFreshness` | — | UC-01 | LOADED |
| 9 | asOfDisplay | text | Snapshot date display | `snapshot.date` | — | UC-01 | LOADED |
| 10 | generatedAt | text | Report generation time | `snapshot.generatedAt` | — | UC-01 | LOADED |
| 11 | chipAll | chip | Filter all buckets | — | — | UC-04 | LOADED |
| 12 | chipCurrent | chip | Filter current (in-hạn) | — | — | UC-04 | LOADED |
| 13 | chipPd1_30 | chip | Filter 1–30 days past due | — | — | UC-04 | LOADED |
| 14 | chipPd31_60 | chip | Filter 31–60 days past due | — | — | UC-04 | LOADED |
| 15 | chipPd61_90 | chip | Filter 61–90 days past due | — | — | UC-04 | LOADED |
| 16 | chipPd90p | chip | Filter >90 days past due | — | — | UC-04 | LOADED |
| 17 | arAgingGrid | table | AR open items | `openItems[]` | ALGO-APA-001 | UC-01 | LOADED |
| 18 | colCustomer | col | Customer name | `openItems.customerName` | ALGO-APA-001 | — | LOADED |
| 19 | colInvoice | col | Invoice ID | `openItems.invoiceId` | ALGO-APA-001 | — | LOADED |
| 20 | colIssueDate | col | Invoice issue date | `openItems.issueDate` | ALGO-APA-001 | — | LOADED |
| 21 | colDueDate | col | Payment due date | `openItems.dueDate` | ALGO-APA-001 | — | LOADED |
| 22 | colOpenAmount | col | Open amount | `openItems.openAmount` | ALGO-APA-001 | — | LOADED |
| 23 | colDaysPastDue | col | Days past due | `openItems.daysPastDue` | ALGO-APA-001 | — | LOADED |
| 24 | colBucket | col | Aging bucket | `openItems.bucket` | ALGO-APA-001 | — | LOADED |
| 25 | colCreditUtil | col | Credit limit utilization % | `openItems.creditLimitUtilizationPct` | ALGO-APA-001 | — | LOADED |
| 26 | colFreshness | col | Data freshness badge | `openItems.dataFreshness` | ALGO-APA-001 | — | LOADED |
| 27 | dsoTable | table | DSO time series | `dsoSeries[]` | ALGO-APA-002 | UC-01 | LOADED |
| 28 | colPeriod | col | Period | `dsoSeries.period` | ALGO-APA-002 | — | LOADED |
| 29 | colDsoDays | col | DSO days | `dsoSeries.dsoDays` | ALGO-APA-002 | — | LOADED |
| 30 | colDelta | col | Month-over-month change | `dsoSeries.deltaVsPrevMonth` | ALGO-APA-002 | — | LOADED |
| 31 | colYoy | col | Year-over-year change | `dsoSeries.deltaVsLastYear` | ALGO-APA-002 | — | LOADED |
| 32 | chartBuckets | chart | AR aging buckets stacked bar | `chartData` | ALGO-APA-001 | UC-01 | LOADED |
| 33 | chartDso | chart | DSO trend line | `chartData.dso` | ALGO-APA-002 | UC-01 | LOADED |

**Total: 33 items. Status: PASS (≥10). ALGO coverage: ALGO-APA-001/002/003.**

> ALGO Index: `ALGO-APA-001` = getARAging → ARAgingResponse; `ALGO-APA-002` = getDSOSeries → DSOSeries[]; `ALGO-APA-003` = getCCC → number. Source: `domain/design.md` §10.

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability table present (≥10 rows) | PASS | §10: 33 rows |
| 2 | §36A table has ALGO column filled | PASS | ALGO-APA-001/002/003 |
| 3 | §36A each KPI traces to ALGO output | PASS | kpiTotalReceivables → ALGO-APA-001 |
| 4 | §36A each chart traces to ALGO output | PASS | chartBuckets → ALGO-APA-001, chartDso → ALGO-APA-002 |
| 5 | §36A each table traces to ALGO output | PASS | arAgingGrid → ALGO-APA-001, dsoTable → ALGO-APA-002 |
| 6 | §36B Checklist section present | PASS | This section |
| 7 | §36B has ≥10 criteria | PASS | 13 criteria |
| 8 | TypeScript DTO interfaces present (§7) | PASS | §7 |
| 9 | State Machine section present (§9) | PASS | §9: 6 states |
| 10 | State Machine has ≥3 states | PASS | INITIAL/LOADING/LOADED/ERROR/STALE/EMPTY |
| 11 | Damodaran BC mapping present (§12) | PASS | §12 |
| 12 | I18N keys section present (§13) | PASS | §13: 43 keys `APA001_N` |
| 13 | Layout wireframe present (§4) | PASS | §4 |

**§11 total: 13 criteria. PASS 13 / FAIL 0.**

## §12 Damodaran BC Mapping

| Screen Item             | Damodaran BC      | Subdomain        | Input Source          | Formula                          |
|-------------------------|-------------------|------------------|----------------------|----------------------------------|
| DSO (KPI + Table)       | BC-2              | Working Capital  | AR + Credit Sales     | DSO = (Avg AR / Credit Sales) × Days |
| CCC                     | BC-2              | Working Capital  | DSO + DIO - DPO       | CCC = DSO + DIO - DPO           |
| Overdue Rate            | BC-2              | Working Capital  | Overdue AR / Total AR | Overdue% = Overdue / Total × 100 |
| Aging Buckets           | BC-2              | Working Capital  | Invoice due dates     | 5-bucket by days past due       |
| Credit Limit Utilization| BC-2              | Credit Risk      | AR / Credit Limit     | Util% = Open Amount / Limit     |

> **Note**: APA-001 maps AR aging to Damodaran Working Capital (BC-2: Cash Conversion Cycle, DSO, Aging). Credit limit utilization maps to Credit Risk (BC-2).

## §13 I18N keys

```json
{
  "APA001_1": "Phải thu & Tuổi nợ",
  "APA001_2": "Ngày snapshot",
  "APA001_3": "Dải",
  "APA001_4": "Dải DSO",
  "APA001_5": "Tổng phải thu",
  "APA001_6": "Tỷ lệ quá hạn",
  "APA001_7": "Kỳ thu tiền BQ",
  "APA001_8": "Chu kỳ tiền mặt",
  "APA001_9": "tỷ VND",
  "APA001_10": "%",
  "APA001_11": "ngày",
  "APA001_12": "Tất cả",
  "APA001_13": "Trong hạn",
  "APA001_14": "1–30 ngày",
  "APA001_15": "31–60 ngày",
  "APA001_16": "61–90 ngày",
  "APA001_17": ">90 ngày",
  "APA001_18": "Khách hàng",
  "APA001_19": "Hóa đơn",
  "APA001_20": "Ngày phát hành",
  "APA001_21": "Hạn thanh toán",
  "APA001_22": "Còn nợ",
  "APA001_23": "Quá hạn",
  "APA001_24": "Nhóm tuổi nợ",
  "APA001_25": "% HM",
  "APA001_26": "Kỳ",
  "APA001_27": "DSO",
  "APA001_28": "Δ",
  "APA001_29": "YoY",
  "APA001_30": "Đã chứng thực",
  "APA001_31": "Xuất Excel",
  "APA001_32": "Lọc quá hạn",
  "APA001_33": "Mở nguồn dữ liệu",
  "APA001_34": "Đưa vào kế hoạch dòng tiền",
  "APA001_35": "Đang tải dữ liệu phải thu...",
  "APA001_36": "Không thể tải dữ liệu. Thử lại.",
  "APA001_37": "Chưa nạp phải thu mở.",
  "APA001_38": "Trong hạn",
  "APA001_39": "1–30 ngày",
  "APA001_40": "31–60 ngày",
  "APA001_41": "61–90 ngày",
  "APA001_42": ">90 ngày",
  "APA001_43": "Cơ cấu tuổi nợ 5 bucket + DSO 24 tháng",
  "APA001_44": "DSO thực tế",
  "APA001_45": "Số ngày phải thu bình quân (DSO) là gì?",
  "APA001_46": "Cập nhật ngày",
  "APA001_47": "Lọc",
  "APA001_48": "Đưa vào CF-02 thu",
  "APA001_49": "Dữ liệu mới",
  "APA001_50": "Cùng kỳ năm ngoái",
  "APA001_51": "DSO (ngày)",
  "APA001_52": "Số ngày phải thu bình quân"
}
```

**§13 total: 52 keys. Format: `APA001_{N}`. vi/en parity: PASS. Status: PASS (2026-01-14 audit fix).**

## §14 Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- DATA-04: [MAIN-DATA-04](../MAIN-DATA-04/)
- SET-APAR-01: [SET-APAR-01](../SET-APAR-01/)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)
- APA-003 (Receipt Recording): [APA/003/a/SPEC.md](../APA/003/a/SPEC.md) — publishes PaymentReceived events consumed here
- APA-101 (Partner config): [APA/101/a/SPEC.md](../APA/101/a/SPEC.md) — provides credit limits for over-limit highlighting
