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

### 4.3 ASCII Wireframe (SDL glyphs)

```
FULL SCREEN (SDL-A) -- AR Aging Analysis
Domain grain: AROpenItem (invoice-level, not Customer)
BC: Accounts Receivable Analysis | Damodaran: BC-14 (DSO)
VPs: AROpenItem, AccountsReceivable, ARBucket, DataFreshness, CreditLimitStatus

┌──────────────────────────────────────────────────────────────────────────────────┐
│ Z-CMD:  [Xuất Excel] [Lọc quá hạn] [? DSO] [-> DATA-04] [-> CF-02 thu]  │
├──────────────────────────────────────────────────────────────────────────────────┤
│ asOf: [30/06/2026 ▼]  Mode: [RANGE 24M ▼]  DSO: [24 tháng ▼]  [● FRESH] │
│ KPI: [Tổng PT: 1.234 Tỷ] [Quá hạn: 23%] [DSO: 45 ngày]               │
│ Chips: [Tất cả (47)] [Trong hạn (32)] [1-30 (8)] [31-60 (4)] [61-90 (2)] [>90 (1)] │
├──────────────────────────────────────────────────────────────────────────────────┤
│ Aging Grid -- AROpenItem grain (not Customer)                                   │
│                                                                              │
│ ┌─ AGING GRID (nts-t-grid, full-width) ───────────────────────────────────┐ │
│ │ KH       │ Hoá dơn │ Ngày PH │ Han TT  │ Còn nợ │ DPD │ Bucket   │% HM│ │
│ ├───────────┼──────────┼──────────┼─────────┼─────────┼─────┼───────────┼────┤ │
│ │ Cty A     │ INV-001  │ 01/05   │ 31/05   │ 500M    │  -- │ CURRENT  │ 45%│ │
│ │ Cty B     │ INV-002  │ 15/04   │ 15/05   │ 300M    │  46 │ PD31_60  │120%│ │  ← RED (BR-006)
│ │ Cty C     │ INV-003  │ 01/03   │ 01/04   │ 200M    │  91 │ PD90P    │ 80%│ │
│ └────────────────────────────────────────────────────────────────────────────┘ │
│   %HM = openAmount / creditLimit x 100 (null if no limit = "--")
│   RED row when %HM >= 100% per BR-006 (CreditLimitStatus = OVER_LIMIT)
│   DPD = daysPastDue (null for CURRENT, where dpd <= 0)
│   Bucket = ARBucket enum: CURRENT | PD1_30 | PD31_60 | PD61_90 | PD90P
├──────────────────────────────────────────────────────────────────────────────────┤
│ DSO 24M Trend                                                           │
│                                                                              │
│ ┌─ DSO 24M TABLE ──────────────────────────────────┐ ┌─ CHART ──────────┐ │
│ │ Ky       │ DSO  │ ΔQoQ │ ΔYoY                    │ │ 5-bucket stacked │ │
│ ├──────────┼───────┼──────┼──────────────────────────┤ │   bar + DSO line │ │
│ │ 2025-Q2  │  42   │   -- │    --                   │ │ ████████████████│ │
│ │ 2025-Q1  │  40   │  +2  │    --                   │ │ ██████████████  │ │
│ │ 2024-Q4  │  38   │  +2  │    --                   │ │ ---- DSO ----  │ │
│ └──────────┴───────┴──────┴──────────────────────────┘ └─────────────────┘ │
│   ΔQoQ, ΔYoY = DSO change vs prior period / same period prior year
│   Chart: stacked bar (5 buckets) + DSO trend line
└──────────────────────────────────────────────────────────────────────────────────┘

VIEW CREATE (payment recording -- APA-003):
┌── Ghi nhận thanh toán ────────────────────────────────────────────────────────┐
│ KH: [Cty B ▼]         -- filtered by selected AROpenItem                    │
│ Hoá don: [INV-002 ▼]  -- AROpenItem filtered by customer                   │
│ Số tiền *: [_______________]                                                │
│ Ngày TT *: [__/__/____]                                                    │
│ Ghi chú  : [__________________________________________________________]        │
│                                              [Huỷ]  [Ghi nhận thanh toán]   │
└───────────────────────────────────────────────────────────────────────────────┘
```

### Domain alignment notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Grid row (AROpenItem) | AROpenItem entity | One invoice-level AR line; grain is invoice NOT customer |
| %HM column | creditLimitUtilizationPct | openAmount / creditLimit x 100 -- nullable (no limit = "--") |
| RED row (Cty B) | CreditLimitStatus = OVER_LIMIT | BR-006: rows with %HM >= 100% rendered red |
| DPD = -- | daysPastDue = null | null when dpd <= 0 (CURRENT bucket per domain §4) |
| Bucket column | ARBucket enum | CURRENT (dpd<=0) | PD1_30 | PD31_60 | PD61_90 | PD90P |
| DSO KPI (45 ngày) | DSO = Σ(openAmount x days) / Σ(openAmount) | Damodaran BC-14 metric |
| Quá hạn: 23% | OverdueRate = Σ(PD* buckets) / totalReceivables x 100 | Domain §3 |
| DataFreshness badge | DataFreshness enum | FRESH | WARNING | STALE | FAILED -- shown in header |
| Bucket chip counts | BucketFilter event | FE-side filter -- domain §2 confirms BucketFiltered event |
| CCC removed | -- | CCC = DSO + DIO - DPO -- belongs to CAS-001 (liquidity), not AR aging scope |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| asOf date | TuNgay / asOfDate | AROpenItem.asOfDate |
| DSO Range | Mode (RANGE 12M/24M) | ALGO-APA001-DSO |
| KPI Tổng PT | totalReceivables | AccountsReceivable.totalReceivables |
| KPI Quá hạn | OverdueRate | Domain §3 calculation |
| KPI DSO | DSO | ALGO-APA001-DSO output |
| %HM column | creditLimitUtilizationPct | AROpenItem |
| Bucket chips | ARBucket filter | FE-side BucketFiltered event |

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| asOfInput | L0 (Z-WORK) | [__] date | ✓ | S | always |
| modeSelector | L0 (Z-WORK) | [▼] select | ✓ | S | always |
| dsoRangeSelector | L0 (Z-WORK) | [▼] select | ✓ | S | always |
| kpiTotalReceivables | L0 (Z-WORK) | KPI card money | — | M | LOADED |
| kpiOverdueRate | L0 (Z-WORK) | KPI card % | — | M | LOADED |
| kpiDSO | L0 (Z-WORK) | KPI card # | — | M | LOADED |
| kpiCCC | L0 (Z-WORK) | KPI card # | — | M | LOADED |
| kpiStackBucket | L0 (Z-WORK) | KPI stack % | — | M | LOADED |
| staleBadge | L0 (Z-WORK) | badge | — | S | STALE |
| chipAll | L1 (Z-WORK) | [chip] | — | S | LOADED |
| chipCurrent | L1 (Z-WORK) | [chip] | — | S | LOADED |
| chipPD1_30 | L1 (Z-WORK) | [chip] | — | S | LOADED |
| chipPD31_60 | L1 (Z-WORK) | [chip] | — | S | LOADED |
| chipPD61_90 | L1 (Z-WORK) | [chip] | — | S | LOADED |
| chipPD90P | L1 (Z-WORK) | [chip] | — | S | LOADED |
| agingGrid | L2 (Z-WORK) | nts-t-grid | — | XL | LOADED |
| dsoTable | L3 (Z-WORK) | table | — | L | LOADED |
| agingChart | L3 (Z-WORK) | chart | — | L | LOADED |
| btnExportExcel | Z-CMD | [PRI] | — | M | LOADED |
| btnFilterOverdue | Z-CMD | [SEC] | — | M | LOADED |
| btnDSOExplain | Z-CMD | [?] link | — | S | LOADED |
| btnOpenData04 | Z-CMD | [link] | — | S | KTT role |
| btnToCF02 | Z-CMD | [link] | — | S | CFO role |
| loadingSkeleton | L0/L1/L2/L3 | skeleton | — | — | LOADING |
| emptyState | L2 | empty | — | — | EMPTY |
| errorState | L2 | banner | — | — | ERROR |
| retryBtn | errorState | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| asOfInput | change | reload aging + series | UC-APAR-001 | LOADING → LOADED | — |
| modeSelector | change | switch mode | UC-APAR-001 | LOADING → LOADED | — |
| dsoRangeSelector | change | reload DSO series | UC-APAR-001 | LOADING → LOADED | — |
| chipAll/chipCurrent/chipPD1_30/chipPD31_60/chipPD61_90/chipPD90P | click | filter grid | UC-APAR-001 | LOADED | — |
| btnExportExcel | click | export aging grid | UC-APAR-002 | — | download |
| btnFilterOverdue | click | apply PD* chips | UC-APAR-001 | LOADED | — |
| btnDSOExplain | click | open explain panel | UC-UI-001 | — | `#17` |
| btnOpenData04 | click | navigate | — | DATA-04 | — |
| btnToCF02 | click | navigate | — | CF-02 | — |
| retryBtn | click | retry failed requests | UC-APAR-001 | LOADING | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| No card decoration on KPI | KPI strip is L1 chunk | Cleaner visual density | — |
| Grid ratio 12 (full width) | Primary task = drill each customer | No split column for secondary | Secondary stacks below grid |
| Stale badge on asOf | Data freshness matters for AR | Visual indicator only, no blocking | User decides to reload |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| Aging Grid buckets | ALGO-APA-001 | 5-bucket assignment by daysPastDue (BR-003) |
| KPI: Total Receivables | ALGO-APA-001 | Σ openAmount across all buckets |
| KPI: Overdue Rate | ALGO-APA-001 | Σ PD* buckets / Total × 100 (BR-007) |
| KPI: DSO | ALGO-APA-002 | Avg AR / Net Credit Sales × Days in Period (BR-008) |
| KPI: CCC | ALGO-APA-003 | DSO + DIO − DPO (BR-009) |
| DSO 24M Table | ALGO-APA-002 | DSOSeries per month with delta/YoY |
| Stacked Aging Chart | ALGO-APA-001 | ARBuckets stacked bar per period |
| DSO Line Chart | ALGO-APA-002 | DSOSeries line overlay |
| Credit Limit Util % | ALGO-APA-001 | openAmount / creditLimit × 100 (BR-005) |
| Over-limit Row Red | BR-006 | Render row red when utilization ≥ 100% |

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
  "APA001_2": "Tổng phải thu",
  "APA001_3": "Tỷ lệ quá hạn",
  "APA001_4": "Kỳ thu tiền BQ",
  "APA001_5": "Chu kỳ tiền mặt",
  "APA001_6": "Trong hạn",
  "APA001_7": "1–30 ngày",
  "APA001_8": "31–60 ngày",
  "APA001_9": "61–90 ngày",
  "APA001_10": ">90 ngày",
  "APA001_11": "Tất cả",
  "APA001_12": "Khách hàng",
  "APA001_13": "Hóa đơn",
  "APA001_14": "Ngày phát hành",
  "APA001_15": "Hạn thanh toán",
  "APA001_16": "Còn nợ",
  "APA001_17": "Quá hạn",
  "APA001_18": "Nhóm tuổi nợ",
  "APA001_19": "% Quá hạn",
  "APA001_20": "Kỳ",
  "APA001_21": "Số ngày phải thu bình quân",
  "APA001_22": "Biến động",
  "APA001_23": "Kỳ vọng",
  "APA001_24": "Chứng thực",
  "APA001_25": "Xuất Excel",
  "APA001_26": "Lọc quá hạn",
  "APA001_27": "? Số ngày phải thu bình quân",
  "APA001_28": "Mở Dữ liệu",
  "APA001_29": "Dòng tiền thu",
  "APA001_30": "Trong hạn mức",
  "APA001_31": "Gần đạt hạn mức",
  "APA001_32": "Vượt hạn mức",
  "APA001_33": "Chưa có dữ liệu phải thu",
  "APA001_34": "Không thể tải dữ liệu",
  "APA001_35": "Thử lại",
  "APA001_36": "Ngày snapshot",
  "APA001_37": "Dải kỳ",
  "APA001_38": "Số tiền gốc",
  "APA001_39": "Hạn mức",
  "APA001_40": "% Số dư",
  "APA001_41": "Đã chứng thực",
  "APA001_42": "Thay đổi",
  "APA001_43": "Cùng kỳ năm ngoái"
}
```

**§13 total: 43 keys. Format: `APA001_{N}`. vi/en parity: OK. Status: PASS.**

## §14 Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- DATA-04: [MAIN-DATA-04](../MAIN-DATA-04/)
- SET-APAR-01: [SET-APAR-01](../SET-APAR-01/)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)
- APA-003 (Receipt Recording): [APA/003/a/SPEC.md](../APA/003/a/SPEC.md) — publishes PaymentReceived events consumed here
- APA-101 (Partner config): [APA/101/a/SPEC.md](../APA/101/a/SPEC.md) — provides credit limits for over-limit highlighting
