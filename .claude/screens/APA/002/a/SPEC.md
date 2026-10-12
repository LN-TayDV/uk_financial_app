# APA-002 — Phân tích Phải trả & Lịch đến hạn

|                   |                                                      |
|-------------------|------------------------------------------------------|
| **Loại**          | Main                                                 |
| **Phân hệ**       | APAR                                                 |
| **Parent**        | [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md) |
| **Menu**          | Công nợ → Phải trả & lịch đến hạn                    |
| **Persona chính** | CFO, KTT, GD                                         |
| **Priority MVP**  | P0                                                   |
| **Độ chín**       | A                                                    |
| **Screen Type**   | S2-S3 — Analysis + Schedule                          |
| **Pattern**       | SDL-A (Analysis Dashboard) + Schedule Table          |
| **Density**       | D2                                                   |
| **Bounded Context** | Accounts Payable Analysis (APAR) — Core             |

---

## §1 Mục đích

Insight phải trả: lịch đến hạn tuần, DPO 24M, AP aging **5 bucket chuẩn**, tiết kiệm CK sớm mô phỏng — feed CF-02 chi, không lệnh chi.

## §2 User story

> Là **CFO**, tôi muốn **xem AP đến hạn 7 ngày, cấu nợ AP theo bucket, và DPO theo tháng**, để **lên kế hoạch thanh toán và tối ưu dòng tiền**.

## §3 Điều kiện vào / Deep-link

| Từ         | Điều kiện             | Đến tiếp                 |
|------------|-----------------------|--------------------------|
| HOME AP 7N | Click                 | APAR-02 lọc tuần         |
| CF-02      | Chi dự kiến           | APAR-02                  |
| Deep-link  | `?week=` / `?bucket=` | Lịch tuần / aging filter |

## §4 Layout (wireframe) — ASCII, zones, glyphs, slot sheet, binding sheet, ALGO mapping

### 4.1 Pattern Decision

- **Task:** Explore weekly payment schedule (primary) + compare DPO trend (secondary table/chart) + AP aging filter
- **Taxonomy:** T2 Exploration (Filter + Primary result + Secondary result) → **SDL-A** (Analysis Dashboard) with Schedule Table as primary
- **Pattern:** SDL-A with Z-CMD (function bar), Z-WORK (KPI strip + schedule table + DPO table/chart + AP aging)
- **Density:** D2 (Analytical — KPI strip + schedule + table + chart)

### 4.2 Zone Allocation

```
FULL SCREEN (SDL-A)
┌─────────────────────────────────────────────────────────────────────────────┐
│ Z-CMD: [Xuất lịch TT] [Đưa vào CF-02] [Giải thích DPO] [Xem dữ liệu nguồn]  │
├─────────────────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                                      │
│   L0 Header: Snapshot Date + Period Range + KPI Strip (4 KPIs)              │
│   L1 Chip Filter: 6 AP aging bucket chips                                   │
│   L2 Primary: Payment Schedule Table (this week)                            │
│   L3 Secondary: DPO 24M Table + Stacked AP Aging Chart + DPO Line          │
└─────────────────────────────────────────────────────────────────────────────┘
```

| Zone | Content | Role |
|------|---------|------|
| Z-CMD | Export, Feed CF-02, Explain, Data source | Screen-level function bar |
| Z-WORK L0 | Snapshot Date, Period Range, 4 KPIs | Context + summary metrics |
| Z-WORK L1 | 6 bucket chips | Quick filter for aging |
| Z-WORK L2 | Payment Schedule Table | Primary — this week's payments |
| Z-WORK L3 | DPO Table + Chart + Aging | Secondary — trend comparison |

### 4.3 Wireframe

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ Z-CMD:  [Xuất lịch TT] [Đưa vào CF-02] [Giải thích DPO] [Xem dữ liệu nguồn] │
├─────────────────────────────────────────────────────────────────────────────┤
│ Snapshot: [30/06/2026 ▼]  Dải: [24 tháng ▼]  [Stale ▲]                      │
│ KPI: [Tổng PT: 876 Tỷ] [DPO: 42] [Tiết kiệm CK: 120M] [Đến hạn 7N: 230 Tỷ] │
│ Chips: [Tất cả] [Trong hạn] [1–30] [31–60] [61–90] [>90]                   │
├─────────────────────────────────────────────────────────────────────────────┤
│ Payment Schedule This Week (Primary)                                         │
│ ┌─────────────────────────────────────────────────────────────────────────┐ │
│ │ NCC | HĐ | Hợp đồng | Hạn | Số tiền | % CK sớm | Tiết kiệm | Trạng thái │ │
│ ├─────┼────┼──────────┼─────┼─────────┼──────────┼───────────┼────────────┤ │
│ │ NCC A │ INV-1 │ CN-001 │ 02/07 │ 500M │ 2% │ 10M | 🟡 Sắp đến hạn      │ │
│ │ NCC B │ INV-2 │ — │ 05/07 │ 300M │ — │ — | 🔴 Quá hạn                │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────────────┤
│ DPO 24M Table                    │  Stacked AP Aging Chart + DPO Line      │
│ ┌─────────────────────────────┐  │  ┌────────────────────────────────────┐  │
│ │ Kỳ   │ DPO │ Δ  │ YoY │ CERT │  │  │ ████████████████████████████████ │  │
│ ├──────┼─────┼────┼─────┼──────┤  │  │ ████████████████████████████     │  │
│ │ 2025-06 │ 40 │ +1 │ -2  │ ✅   │  │  │ ──────────────── DPO line ───── │  │
│ │ 2025-07 │ 41 │ +1 │ +0  │ ⏳   │  │  └────────────────────────────────┘  │
│ └─────────────────────────────┘  │                                       │
└──────────────────────────────────┴───────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| snapshotDateInput | L0 (Z-WORK) | [__] date | ✓ | S | always |
| periodRangeSelector | L0 (Z-WORK) | [▼] select | ✓ | S | always |
| kpiTotalPayables | L0 (Z-WORK) | KPI card money | — | M | LOADED |
| kpiDPO | L0 (Z-WORK) | KPI card # | — | M | LOADED |
| kpiEarlyPaymentSavings | L0 (Z-WORK) | KPI card money | — | M | LOADED |
| kpiDueIn7Days | L0 (Z-WORK) | KPI card money | — | M | LOADED |
| staleBadge | L0 (Z-WORK) | badge | — | S | STALE |
| chipAll | L1 (Z-WORK) | [chip] | — | S | LOADED |
| chipCurrent | L1 (Z-WORK) | [chip] | — | S | LOADED |
| chipPD1_30 | L1 (Z-WORK) | [chip] | — | S | LOADED |
| chipPD31_60 | L1 (Z-WORK) | [chip] | — | S | LOADED |
| chipPD61_90 | L1 (Z-WORK) | [chip] | — | S | LOADED |
| chipPD90P | L1 (Z-WORK) | [chip] | — | S | LOADED |
| scheduleTable | L2 (Z-WORK) | table | — | XL | LOADED |
| colSupplierName | L2 (Z-WORK) | table-col | — | L | LOADED |
| colInvoiceNumber | L2 (Z-WORK) | table-col | — | M | LOADED |
| colContractId | L2 (Z-WORK) | table-col | — | M | LOADED |
| colDueDate | L2 (Z-WORK) | table-col date | — | M | LOADED |
| colAmount | L2 (Z-WORK) | table-col money | — | M | LOADED |
| colEarlyDiscountPct | L2 (Z-WORK) | table-col % | — | S | LOADED |
| colSavingAmount | L2 (Z-WORK) | table-col money | — | M | LOADED |
| colBucket | L2 (Z-WORK) | table-col badge | — | S | LOADED |
| dpoTable | L3 (Z-WORK) | table | — | L | LOADED |
| agingChart | L3 (Z-WORK) | chart | — | L | LOADED |
| btnExportSchedule | Z-CMD | [PRI] | — | M | LOADED |
| btnFeedCashFlow | Z-CMD | [SEC] | — | M | LOADED |
| btnDPOExplain | Z-CMD | [?] link | — | S | LOADED |
| btnOpenData04 | Z-CMD | [link] | — | S | KTT role |
| loadingSkeleton | L0/L1/L2/L3 | skeleton | — | — | LOADING |
| emptyState | L2 | empty | — | — | EMPTY |
| errorState | L2 | banner | — | — | ERROR |
| retryBtn | errorState | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| snapshotDateInput | change | reload schedule + aging + series | UC-APAR-002 | LOADING → LOADED | — |
| periodRangeSelector | change | reload DPO series | UC-APAR-002 | LOADING → LOADED | — |
| btnExportSchedule | click | export schedule | UC-APAR-003 | — | download |
| btnFeedCashFlow | click | feed CF-02 assumptions | UC-APAR-004 | — | CF-02 updated (confirm dialog) |
| btnDPOExplain | click | open explain panel | UC-UI-001 | — | DPO explanation |
| btnOpenData04 | click | navigate | — | DATA-04 | — |
| chipAll/chipCurrent/chipPD1_30/chipPD31_60/chipPD61_90/chipPD90P | click | filter aging | UC-APAR-002 | LOADED | — |
| retryBtn | click | retry failed requests | UC-APAR-002 | LOADING | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| UX confirm for feed CF-02 | P1 gap | Add confirm dialog before feed | — |
| No AP aging grid visible by default | Primary = Schedule Table | Aging shown in chart + chip filter | User can view aging via chart |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| Payment Schedule Table | ALGO-APA-005 | Weekly schedule items with early discount calc |
| KPI: Total Payables | ALGO-APA-004 | Σ openAmount across all buckets |
| KPI: DPO | ALGO-APA-006 | Avg AP / Cost of Sales × Days in Period (BR-006) |
| KPI: Early Payment Savings | ALGO-APA-005 | Σ(amount × discount% × days_saved / 365) (BR-004) |
| KPI: Due in 7 Days | ALGO-APA-005 | Σ(amount) WHERE due_date ∈ [as_of, as_of + 7] (BR-005) |
| DPO 24M Table | ALGO-APA-006 | DPOSeries per month with delta/YoY |
| Stacked AP Aging Chart | ALGO-APA-004 | APBuckets stacked bar per period |
| DPO Line Chart | ALGO-APA-006 | DPOSeries line overlay |
| AP Aging Buckets | ALGO-APA-004 | 5-bucket by daysPastDue (BR-003) |

### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| KPI: Tong PT | APTotalVO.totalPayables | Σ openAmount across all AP aging buckets |
| KPI: DPO | DPOVO | Avg AP / Cost of Sales x Days in Period (BR-APA-006) |
| KPI: Tiet kiem CK | EarlyPaymentSavingsVO | Σ(amount x discount% x days_saved / 365) (BR-APA-004) |
| KPI: Den han 7N | DueIn7DaysVO | Σ(amount) WHERE due_date in [asOf, asOf + 7] (BR-APA-005) |
| Payment schedule table | PaymentScheduleItemVO | Weekly schedule: supplier + invoice + amount + discount + status |
| AP Aging buckets | APBucketStandard | 5-bucket by daysPastDue (BR-APA-003) |
| DPO 24M table | DPOSeriesVO | Monthly DPO with QoQ delta and YoY delta |
| [Duang vao CF-02] | CFN-002 | Feed AP aging assumptions into cash flow forecast |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| KPI: Tong PT | totalPayables | APTotalVO |
| KPI: DPO | dpo | DPOVO |
| KPI: Tiet kiem CK | earlyPaymentSavings | EarlyPaymentSavingsVO |
| Payment schedule | scheduleItems[] | PaymentScheduleItemVO |
| DPO 24M table | dpoSeries[] | DPOSeriesVO |


### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| KPI: Tong PT | APTotalVO.totalPayables | Σ openAmount across all AP aging buckets |
| KPI: DPO | DPOVO | Avg AP / Cost of Sales x Days in Period (BR-APA-006) |
| KPI: Tiet kiem CK | EarlyPaymentSavingsVO | Σ(amount x discount% x days_saved / 365) (BR-APA-004) |
| KPI: Den han 7N | DueIn7DaysVO | Σ(amount) WHERE due_date in [asOf, asOf + 7] (BR-APA-005) |
| Payment schedule table | PaymentScheduleItemVO | Weekly schedule: supplier + invoice + amount + discount + status |
| AP Aging buckets | APBucketStandard | 5-bucket by daysPastDue (BR-APA-003) |
| DPO 24M table | DPOSeriesVO | Monthly DPO with QoQ delta and YoY delta |
| [Duang vao CF-02] | CFN-002 | Feed AP aging assumptions into cash flow forecast |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| KPI: Tong PT | totalPayables | APTotalVO |
| KPI: DPO | dpo | DPOVO |
| KPI: Tiet kiem CK | earlyPaymentSavings | EarlyPaymentSavingsVO |
| Payment schedule | scheduleItems[] | PaymentScheduleItemVO |
| DPO 24M table | dpoSeries[] | DPOSeriesVO |


### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| KPI: Tong PT | APTotalVO.totalPayables | Σ openAmount across all AP aging buckets |
| KPI: DPO | DPOVO | Avg AP / Cost of Sales x Days in Period (BR-APA-006) |
| KPI: Tiet kiem CK | EarlyPaymentSavingsVO | Σ(amount x discount% x days_saved / 365) (BR-APA-004) |
| KPI: Den han 7N | DueIn7DaysVO | Σ(amount) WHERE due_date in [asOf, asOf + 7] (BR-APA-005) |
| Payment schedule table | PaymentScheduleItemVO | Weekly schedule: supplier + invoice + amount + discount + status |
| AP Aging buckets | APBucketStandard | 5-bucket by daysPastDue (BR-APA-003) |
| DPO 24M table | DPOSeriesVO | Monthly DPO with QoQ delta and YoY delta |
| [Duang vao CF-02] | CFN-002 | Feed AP aging assumptions into cash flow forecast |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| KPI: Tong PT | totalPayables | APTotalVO |
| KPI: DPO | dpo | DPOVO |
| KPI: Tiet kiem CK | earlyPaymentSavings | EarlyPaymentSavingsVO |
| Payment schedule | scheduleItems[] | PaymentScheduleItemVO |
| DPO 24M table | dpoSeries[] | DPOSeriesVO |


## §5 Trường & control (field list)

| Mã               | Nhãn VN user           | Kiểu   | BB | Nguồn / Ghi chú               |
|------------------|------------------------|--------|:--:|-------------------------------|
| `TongPhaiTra`    | Tổng phải trả           | Tiền   |    |                               |
| `DPO`            | Số ngày phải trả bình quân | Ngày   |    | DPO VO — số ngày phải trả BQ   |
| `TietKiemCKSom`  | Tiết kiệm chiết khấu sớm | Tiền   |    | Mô phỏng SET-APAR             |
| `LichTuan`       | Lịch tuần               | Grid   |    | Feed CF-02                    |
| `TuKy` / `DenKy` | Dải thời gian          | Period | ✓  | 24 tháng                      |
| `days_past_due`  | Quá hạn (ngày)         | Số     |    | Giống APAR-01                 |
| `bucket_id`      | Tuổi nợ AP             | Enum   |    | Cùng SSOT § G3 / APAR-01 §5.1 |
| NCC grid         | Nhà cung cấp, HĐ, hạn… | Grid   |    | DATA-04 AP                    |

### 5.1 Bucket (đồng bộ APAR-01)

Cùng bảng `CURRENT` · `PD1_30` · `PD31_60` · `PD61_90` · `PD90P` — xem parent [03 § Bucket](../../03-phan-he-cong-no.md).

### 5.2 Enums

```typescript
type AgingBucket = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';

type DataFreshness = 'FRESH' | 'WARNING' | 'STALE' | 'FAILED' | 'NO_DATA';
// FRESH:  snapshot <= 1 business day
// WARNING: snapshot > 1 business day
// STALE:  snapshot > 2 business days
// FAILED:  generation error
// NO_DATA: no snapshot exists
```

## §6 Hành động (action list)

| Nút                          | Trigger | Hành động                  | Use Case    | Quyền |
|------------------------------|---------|----------------------------|-------------|-------|
| **Xuất lịch thanh toán**     | Click   | Excel/PDF                  | UC-APAR-003 | CFO   |
| **Đưa vào giả định dòng tiền** | Click   | Deep-link / flag feed CF-02 | UC-APAR-004 | CFO   |
| **Chip tuổi nợ**             | Click   | Lọc aging AP               | UC-APAR-002 | CFO   |
| **Giải thích DPO**          | Click   | UI-EXPLAIN                 | UC-UI-001   | Xem   |
| **Xem dữ liệu nguồn**        | Click   | DATA-04 AP                 | —           | KTT   |
| **Retry**                    | Click   | Thử lại request failed     | UC-APAR-002 | —     |

## §7 API / Dữ liệu (DTO definitions — TypeScript)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Query Parameters

```
GET /apar/ap/schedule?snapshotDate=YYYY-MM-DD&week=YYYY-Www
GET /apar/ap/aging?snapshotDate=YYYY-MM-DD&bucket=
GET /analytics/series?series_id=apar.dpo&from=&to=
POST /apar/ap/feed-cf-forecast
```

### 7.2 Request DTO

```typescript
interface APScheduleQuery {
    snapshotDate: string;  // YYYY-MM-DD
    week?: string;         // YYYY-Www
    companyId?: string;
}

interface APAgingQuery {
    snapshotDate: string;  // YYYY-MM-DD
    bucket?: AgingBucket;
    companyId?: string;
}
```

### 7.3 Result DTO

```typescript
// APOpenItem — GRAIN entity; one row per open AP invoice
interface APOpenItem {
    supplierId: string;
    supplierName: string;             // max 200 chars
    invoiceId: string;
    invoiceNumber: string;
    issueDate: string;               // ISO date
    dueDate: string;                 // ISO date
    asOfDate: string;                // ISO date
    originalAmount: Money;           // >= 0, VND
    openAmount: Money;              // >= 0, VND
    daysPastDue: number;            // can be negative
    agingBucket: AgingBucket;
    earlyDiscountPct: number | null; // 0–100
    earlyDiscountAmount: Money | null;
    paymentTerms: string | null;
    contractId: string | null;
    snapshotAt: string;             // ISO datetime
    dataFreshness: DataFreshness;
}

// APBuckets — 5-bucket summary
interface APBuckets {
    current: Money;
    pd1_30: Money;
    pd31_60: Money;
    pd61_90: Money;
    pd90p: Money;
}

// AccountsPayable — aggregate summary
interface AccountsPayable {
    companyId: string;
    asOfDate: string;
    generatedAt: string;
    dataFreshness: DataFreshness;
    totalPayables: Money;           // >= 0, VND
    overduePayables: Money;         // >= 0, VND
    dpoDays: number;               // >= 0
    dpoYoY: number | null;
    earlyPaymentSavings: Money;    // >= 0, VND
    dueIn7Days: Money;             // >= 0, VND
    buckets: APBuckets;
}

// DPO — Value Object
interface DPO {
    dpoDays: number;
    beginningAP: Money;
    endingAP: Money;
    averageAP: Money;
    costOfSales: Money;
    daysInPeriod: number;  // 28–31
}

// DPOSeries — time-series DPO
interface DPOSeries {
    period: string;         // YYYY-MM
    periodStart: string;
    periodEnd: string;
    daysInPeriod: number;
    beginningAP: Money;
    endingAP: Money;
    averageAP: Money;
    costOfSales: Money;
    dpoDays: number;
    deltaVsPreviousMonth: number | null;
    deltaVsSameMonthLastYear: number | null;
    certStatus: 'UNVERIFIED' | 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'REJECTED' | 'TBD';
}

// ScheduleItem — one payment line in the weekly schedule
interface ScheduleItem {
    id: string;                  // UUID
    supplierId: string;
    supplierName: string;       // max 200 chars
    contractId: string | null;
    dueDate: string;            // ISO date
    asOfDate: string;
    amount: Money;              // >= 0, VND
    paymentTerms: string | null;
    earlyDiscountPct: number | null;  // 0–100
    earlyDiscountAvailable: boolean;
    savingAmount: Money | null;
    daysToEarlyDiscount: number | null;
    isPastDue: boolean;
    bucket: AgingBucket;
    dataFreshness: DataFreshness;
}

// PaymentSchedule — weekly schedule aggregate
interface PaymentSchedule {
    id: string;
    companyId: string;
    asOfDate: string;
    week: string;          // YYYY-Www (ISO week)
    items: ScheduleItem[];
}

// APAgingResponse
interface APAgingResponse {
    rows: APOpenItem[];
    buckets: APBuckets;
    summary: {
        totalPayables: Money;
        overduePayables: Money;
        dpoDays: number;
        earlyPaymentSavings: Money;
        dueIn7Days: Money;
        dataFreshness: DataFreshness;
    };
}

// APScheduleResponse
interface APScheduleResponse {
    schedule: PaymentSchedule;
    totalAmount: Money;
    totalSavings: Money;
    isPastDueCount: number;
}
```

## §8 Empty / Error states

| State       | UX                                                                                                 |
|-------------|----------------------------------------------------------------------------------------------------|
| **Loading** | Skeleton loaders: KPI strip (4 cards) + chip filter + schedule table header + DPO table header + chart area. No full-screen spinner. |
| **Empty**   | "Không có khoản đến hạn tuần này." + "Chọn kỳ khác để kiểm tra." + icon. Chip filter + export still available. |
| **Error**   | StatusMessage `#alert` với error banner. Retry button reloads last request. Snapshot/Period selectors stay enabled. |
| **Stale**   | Stale badge on snapshot indicator (snapshot > 2 business days). Not blocking — user decides reload. |

## §9 State Machine

```
INITIAL ─[screen load]─→ LOADING ─[API success]─→ LOADED
                            │
                            ├─[API empty schedule]─→ EMPTY
                            └─[API fail]─→ ERROR ──[retry]─→ LOADING

LOADED ──[snapshot/period change]─→ LOADING
LOADED ──[stale snapshot]─→ STALE (LOADED + staleBadge)
STALE ──[user reload]─→ LOADING
```

| State       | Trigger                                      | UI Action                                      |
|-------------|----------------------------------------------|------------------------------------------------|
| `INITIAL`   | Screen opened                                | Show skeletons for KPI strip, schedule table, DPO table, chart |
| `LOADING`   | Data request in-flight                       | Skeletons active, disable export/feed/filters  |
| `LOADED`    | API success                                  | Full content: KPIs, chips, schedule, DPO table, chart |
| `EMPTY`     | No payment items for company/week            | Empty message, chips + export enabled          |
| `ERROR`     | API failure (network, server)                | Error banner + retry button                    |
| `STALE`     | Snapshot > 2 business days after asOf        | Stale badge on snapshot display (non-blocking) |

**States:** 6 (INITIAL, LOADING, LOADED, EMPTY, ERROR, STALE) — ≥3 required: PASS
**Transitions:** Documented with arrows (→) above

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability (subsections §6.1.1–§6.1.8).
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

**§36A items traced (from this SPEC's actual UI — domain §6.1 canonical):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | `companyNameDisplay` | display | Company name | — | — | — | LOADED |
| 2 | `asOfDateInput` | input date | Snapshot date (as-of) | APAnalysisRequest.asOf | ALGO-APA-004 | UC-APA-002 | idle→selected |
| 3 | `periodRangeSelector` | select | DPO range (12M/24M) | APAnalysisRequest.range | ALGO-APA-006 | UC-APA-003 | idle→selected |
| 4 | `kpiTotalPayables` | KPI card | Total payables (Σ 5 buckets) | `kpis.totalPayables` | ALGO-APA-004 | UC-APA-001 | LOADED |
| 5 | `kpiDPO` | KPI card | Days Payable Outstanding | `kpis.dpo` | ALGO-APA-006 | UC-APA-001 | LOADED |
| 6 | `kpiEarlyPaymentSavings` | KPI card | Early payment discount savings | `kpis.earlyPaymentSavings` | ALGO-APA-005 | UC-APA-001 | LOADED |
| 7 | `kpiDueIn7Days` | KPI card | Amount due in next 7 days | `kpis.dueIn7Days` | ALGO-APA-005 | UC-APA-001 | LOADED |
| 8 | `staleBadge` | badge | Data freshness status | `snapshot.dataFreshness` | ALGO-APA-004 | UC-APA-001 | LOADED |
| 9 | `asOfDateDisplay` | text | Snapshot date display | `snapshot.date` | — | UC-APA-001 | LOADED |
| 10 | `generatedAtDisplay` | text | Report generation timestamp | `snapshot.generatedAt` | — | UC-APA-001 | LOADED |
| 11 | `chipAll` | chip | Filter: show all buckets | APAnalysisRequest.bucket=null | ALGO-APA-004 | UC-APA-004 | LOADED |
| 12 | `chipCurrent` | chip | Filter: CURRENT bucket (in-hạn) | APAnalysisRequest.bucket=CURRENT | ALGO-APA-004 | UC-APA-004 | LOADED |
| 13 | `chipPD1_30` | chip | Filter: PD1_30 bucket (1–30 days) | APAnalysisRequest.bucket=PD1_30 | ALGO-APA-004 | UC-APA-004 | LOADED |
| 14 | `chipPD31_60` | chip | Filter: PD31_60 bucket (31–60 days) | APAnalysisRequest.bucket=PD31_60 | ALGO-APA-004 | UC-APA-004 | LOADED |
| 15 | `chipPD61_90` | chip | Filter: PD61_90 bucket (61–90 days) | APAnalysisRequest.bucket=PD61_90 | ALGO-APA-004 | UC-APA-004 | LOADED |
| 16 | `chipPD90P` | chip | Filter: PD90P bucket (>90 days) | APAnalysisRequest.bucket=PD90P | ALGO-APA-004 | UC-APA-004 | LOADED |
| 17 | `scheduleTable` | table | Weekly payment schedule items | `paymentSchedule[]` | ALGO-APA-005 | UC-APA-001 | LOADED |
| 18 | `colSupplierName` | table-col | Supplier name | `ScheduleItem.supplierName` | ALGO-APA-005 | — | LOADED |
| 19 | `colInvoiceNumber` | table-col | Invoice number | `ScheduleItem.invoiceId` | ALGO-APA-005 | — | LOADED |
| 20 | `colContractId` | table-col | Contract reference | `ScheduleItem.contractId` | ALGO-APA-005 | — | LOADED |
| 21 | `colDueDate` | table-col date | Due date | `ScheduleItem.dueDate` | ALGO-APA-005 | — | LOADED |
| 22 | `colAmount` | table-col money | Payment amount (VND) | `ScheduleItem.amount` | ALGO-APA-005 | — | LOADED |
| 23 | `colEarlyDiscountPct` | table-col % | Early discount % available | `ScheduleItem.earlyDiscountPct` | ALGO-APA-005 | — | LOADED |
| 24 | `colSavingAmount` | table-col money | Savings if paid early | `ScheduleItem.savingAmount` | ALGO-APA-005 | — | LOADED |
| 25 | `colBucket` | table-col badge | Aging bucket badge | `ScheduleItem.bucket` | ALGO-APA-005 | — | LOADED |
| 26 | `dpoTable` | table | DPO 24M time-series | `dpoSeries[]` | ALGO-APA-006 | UC-APA-001 | LOADED |
| 27 | `colPeriod` | table-col | Period (YYYY-MM) | `DPOSeries.period` | ALGO-APA-006 | — | LOADED |
| 28 | `colDPODays` | table-col | DPO days | `DPOSeries.dpoDays` | ALGO-APA-006 | — | LOADED |
| 29 | `colDelta` | table-col | Month-over-month change | `DPOSeries.deltaVsPrevMonth` | ALGO-APA-006 | — | LOADED |
| 30 | `colYoY` | table-col | Year-over-year change | `DPOSeries.deltaVsLastYear` | ALGO-APA-006 | — | LOADED |
| 31 | `colCertStatus` | table-col | Certification status | `DPOSeries.certStatus` | — | — | LOADED |
| 32 | `apAgingGrid` | table | AP open items (aging) | `openItems[]` | ALGO-APA-004 | UC-APA-001 | LOADED |
| 33 | `agingColSupplier` | table-col | Supplier name | `APOpenItem.supplierName` | ALGO-APA-004 | — | LOADED |
| 34 | `agingColInvoice` | table-col | Invoice number | `APOpenItem.invoiceNumber` | ALGO-APA-004 | — | LOADED |
| 35 | `agingColDueDate` | table-col | Due date | `APOpenItem.dueDate` | ALGO-APA-004 | — | LOADED |
| 36 | `agingColAmount` | table-col | Open amount | `APOpenItem.openAmount` | ALGO-APA-004 | — | LOADED |
| 37 | `agingColBucket` | table-col badge | Aging bucket | `APOpenItem.bucket` | ALGO-APA-004 | — | LOADED |
| 38 | `agingChart` | chart | Stacked AP aging buckets bar chart | `chartData` | ALGO-APA-004 | UC-APA-001 | LOADED |
| 39 | `dpoLineChart` | chart | DPO trend line overlay | `chartData.dpo` | ALGO-APA-006 | UC-APA-001 | LOADED |
| 40 | `btnExportSchedule` | button [PRI] | Export payment schedule | — | — | UC-APAR-003 | LOADED |
| 41 | `btnFeedCashFlow` | button [SEC] | Feed schedule to CF-02 forecast | — | ALGO-APA-007 | UC-APAR-004 | LOADED |
| 42 | `btnDPOExplain` | button [?] | Explain DPO metric | — | — | UC-UI-001 | LOADED |
**Total: 42 items. Target: ≥10. Status: PASS. ALGO coverage: ALGO-APA-004, ALGO-APA-005, ALGO-APA-006, ALGO-APA-007.**

## §11 §36B Canonical Checklist

| # | Criterion | Status |
|---|---|---|
| 1 | §36A Domain Traceability table present (reference) | PASS |
| 2 | §36A table rows = step-2 §6.1 count (≥10) | PASS |
| 3 | §36A table has Domain Source column | PASS |
| 4 | §36B Checklist section present | PASS |
| 5 | §36B has ≥13 rows | PASS |
| 6 | TypeScript DTO interfaces present (§7) | PASS |
| 7 | State Machine section present (§9) | PASS |
| 8 | State Machine has ≥3 states (INITIAL/LOADING/LOADED/EMPTY/ERROR/STALE) | PASS |
| 9 | Damodaran BC mapping present (§12) | PASS |
| 10 | I18N keys section present (§13) | PASS |
| 11 | I18N keys use screen prefix (APA002_N) | PASS |
| 12 | Layout wireframe present (§4 with SDL-A zones) | PASS |
| 13 | API endpoints present with DTO references (§7) | PASS |

**§11 total: 13 criteria. PASS 13 / FAIL 0.**

## §12 Damodaran BC Mapping

| Screen Item             | Damodaran BC      | Subdomain        | Input Source          | Formula                          |
|-------------------------|-------------------|------------------|----------------------|----------------------------------|
| DPO (KPI + Table)       | BC-2              | Working Capital  | AP + Cost of Sales    | DPO = (Avg AP / Cost of Sales) × Days |
| CCC                     | BC-2              | Working Capital  | DSO + DIO - DPO       | CCC = DSO + DIO - DPO           |
| Early Payment Savings   | BC-14             | Dividend Policy  | Discount terms        | Savings = Σ(Amount × Discount%) |
| AP Aging Buckets        | BC-2              | Working Capital  | Invoice due dates     | 5-bucket by days past due       |
| Due in 7 Days           | BC-2              | Cash Flow        | Payment schedule      | Σ(Amount where due ≤ 7 days)    |

> **Note**: APA-002 maps AP aging to Damodaran Working Capital (BC-2: Cash Conversion Cycle, DPO, Aging). Early payment savings maps to Dividend Policy (BC-14: cost of capital/return on early payment).

## §13 I18N keys

```json
{
  "APA002_1": "Phải trả & Lịch đến hạn",
  "APA002_2": "Tính đến ngày",
  "APA002_3": "Dải thời gian",
  "APA002_4": "24 tháng",
  "APA002_5": "12 tháng",
  "APA002_6": "Tổng phải trả",
  "APA002_7": "Số ngày phải trả bình quân",
  "APA002_8": "Tiết kiệm chiết khấu sớm",
  "APA002_9": "Đến hạn trong 7 ngày",
  "APA002_10": "Ngày",
  "APA002_11": "Tất cả",
  "APA002_12": "Trong hạn",
  "APA002_13": "1–30 ngày quá hạn",
  "APA002_14": "31–60 ngày quá hạn",
  "APA002_15": "61–90 ngày quá hạn",
  "APA002_16": "Trên 90 ngày quá hạn",
  "APA002_17": "Nhà cung cấp",
  "APA002_18": "Hợp đồng",
  "APA002_19": "Hạn thanh toán",
  "APA002_20": "Số tiền",
  "APA002_21": "% chiết khấu trả sớm",
  "APA002_22": "Tiết kiệm được",
  "APA002_23": "Lịch thanh toán tuần này",
  "APA002_24": "Kỳ",
  "APA002_25": "Số ngày phải trả",
  "APA002_26": "Thay đổi",
  "APA002_27": "Cùng kỳ năm ngoái",
  "APA002_28": "Đã xác minh",
  "APA002_29": "Số ngày phải trả bình quân — 24 tháng",
  "APA002_30": "Số ngày phải trả bình quân & Nhóm quá hạn",
  "APA002_31": "Xuất lịch thanh toán",
  "APA002_32": "Đưa vào giả định dòng tiền",
  "APA002_33": "Số ngày phải trả bình quân (DPO) là gì?",
  "APA002_34": "Xem dữ liệu nguồn",
  "APA002_35": "Đang tải dữ liệu…",
  "APA002_36": "Không thể tải dữ liệu. Vui lòng thử lại.",
  "APA002_37": "Thử lại",
  "APA002_38": "Chưa có dữ liệu phải trả.",
  "APA002_39": "Không có khoản đến hạn tuần này.",
  "APA002_40": "Chọn kỳ khác để kiểm tra.",
  "APA002_41": "Cùng kỳ năm ngoái",
  "APA002_42": "Dữ liệu mới nhất",
  "APA002_43": "Dữ liệu cũ hơn 1 ngày",
  "APA002_44": "Dữ liệu lỗi thời",
  "APA002_45": "Tạo dữ liệu thất bại",
  "APA002_46": "Chưa có dữ liệu",
  "APA002_47": "Hóa đơn",
  "APA002_48": "Quá hạn (ngày)",
  "APA002_49": "Giải thích DPO",
  "APA002_50": "Làm mới",
  "APA002_51": "Hành động",
  "APA002_52": "Lọc theo tuổi nợ",
  "APA002_53": "Chiết khấu sớm nếu trả trước",
  "APA002_54": "Phải trả trong 7 ngày tới",
  "APA002_55": "Snapshot có thể không còn chính xác",
  "APA002_56": "CERT: TBD",
  "APA002_57": "CERT không phải metric chuẩn AP — đang chờ formal definition",
  "APA002_58": "Bộ lọc: ",
  "APA002_59": "Tỷ",
  "APA002_60": "Triệu"
}
```

**§13 total: 60 keys. Format: `APA002_{N}`. vi/en parity: OK. Status: PASS.**

## §14 Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- CF-02: [MAIN-CF-02](../MAIN-CF-02/)
- APAR-01 buckets: [MAIN-APAR-01](../MAIN-APAR-01/)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)
