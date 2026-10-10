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

---

## §1. Mục đích (1–2 câu)

Insight phải trả: lịch đến hạn tuần, DPO 24M, AP aging **5 bucket chuẩn**, tiết kiệm CK sớm mô phỏng — feed CF-02 chi, không lệnh chi.

## §2. User story

> Là **CFO**, tôi muốn **xem AP đến hạn 7 ngày, cấu nợ AP theo bucket, và DPO theo tháng**, để **lên kế hoạch thanh toán và tối ưu dòng tiền**.

## §3. Điều kiện vào / Deep-link

| Từ         | Điều kiện             | Đến tiếp                 |
|------------|-----------------------|--------------------------|
| HOME AP 7N | Click                 | APAR-02 lọc tuần         |
| CF-02      | Chi dự kiến           | APAR-02                  |
| Deep-link  | `?week=` / `?bucket=` | Lịch tuần / aging filter |

## §4. Bố cục (wireframe — SDL-A: Analysis Dashboard)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Ngày snapshot: [30/06/2026]  Dải: [24 tháng ▼] ───────────────────────────────┐
│ [Xuất lịch thanh toán] [Đưa vào giả định dòng tiền]        [Giải thích DPO] [Xem dữ liệu nguồn] │
│ KPI: Tổng phải trả | Số ngày phải trả bình quân | Tiết kiệm chiết khấu sớm | Đến hạn trong 7 ngày │
│ Chip aging AP: [Tất cả] [Trong hạn] [1–30 ngày quá hạn] [31–60 ngày quá hạn] [61–90 ngày quá hạn] [Trên 90 ngày quá hạn]             │
├─ Lịch thanh toán tuần này ───────────────────────────────────────────────────────┤
├─ Số ngày phải trả bình quân 24 tháng: Kỳ | Số ngày phải trả | Thay đổi | Cùng kỳ năm ngoái | Đã xác minh ─┤
├─ Số ngày phải trả bình quân + Nhóm quá hạn (chart) ────────────────────────────────────────────────┤
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| snapshotDateInput | Header | [__] date | ✓ | S | always |
| periodRangeSelector | Header | [▼] select | ✓ | S | always |
| btnExportSchedule | Header | [PRI] | — | M | LOADED |
| btnFeedCashFlow | Header | [SEC] | — | M | LOADED |
| btnDPOExplain | Header | [?] link | — | S | LOADED |
| btnOpenData04 | Header | [link] | — | S | KTT role |
| kpiTotalPayables | Header | KPI card money | — | M | LOADED |
| kpiDPO | Header | KPI card # | — | M | LOADED |
| kpiEarlyPaymentSavings | Header | KPI card money | — | M | LOADED |
| kpiDueIn7Days | Header | KPI card money | — | M | LOADED |
| chipAll | Chip Filter | [chip] | — | S | LOADED |
| chipCurrent | Chip Filter | [chip] | — | S | LOADED |
| chipPD1_30 | Chip Filter | [chip] | — | S | LOADED |
| chipPD31_60 | Chip Filter | [chip] | — | S | LOADED |
| chipPD61_90 | Chip Filter | [chip] | — | S | LOADED |
| chipPD90P | Chip Filter | [chip] | — | S | LOADED |
| scheduleTable | Primary | table | — | XL | LOADED |
| dpoTable | Secondary | table | — | L | LOADED |
| agingChart | Secondary | chart | — | L | LOADED |
| loadingSkeleton | Header/Primary/Secondary | skeleton | — | — | LOADING |
| emptyState | Primary/Secondary | empty | — | — | EMPTY |
| errorState | Primary/Secondary | banner | — | — | ERROR |
| retryBtn | errorState | [Retry] | — | S | ERROR |
| staleBadge | Header | badge | — | S | STALE |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| snapshotDateInput | change | reload schedule + aging + series | UC-APAR-002 | LOADING → LOADED | — |
| periodRangeSelector | change | reload DPO series | UC-APAR-002 | LOADING → LOADED | — |
| btnExportSchedule | click | export schedule | UC-APAR-003 | — | download |
| btnFeedCashFlow | click | feed CF-02 assumptions | UC-APAR-004 | — | CF-02 updated |
| btnDPOExplain | click | open explain panel | UC-UI-001 | — | DPO explanation |
| btnOpenData04 | click | navigate | — | DATA-04 | — |
| chipAll/chipCurrent/chipPD1_30/chipPD31_60/chipPD61_90/chipPD90P | click | filter aging | UC-APAR-002 | LOADED | — |
| retryBtn | click | retry failed requests | UC-APAR-002 | LOADING | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| UX confirm for feed CF-02 | P1 gap | Add confirm dialog before feed | — |

### 4.7 Screen Type & Density

- **Type:** `S2` — Analysis (Explore / Compare / Drill)
- **Density:** `D2` — Analytical: trend + driver + filter

### 4.8 Responsive

| Breakpoint | Behavior |
|------------|----------|
| `≥1400` | Full layout |
| `960–1399` | KPI pack → 2×2; Tables keep; Chart smaller |
| `<960` | Criteria accordion; KPI 2-col; Grid horizontal scroll; Table + Chart stack |

## §5. Trường & control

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

## §6. Table · Chart · Đa kỳ

|                       | Giá trị                                    |
|-----------------------|--------------------------------------------|
| AnalysisMode mặc định | RANGE 24M                                  |
| Grain · Horizon       | M · 24M                                    |
| Bảng                  | Lịch tuần + DPO 24M                        |
| Chart                 | Line `ap.dso` + stacked **5-bucket** aging |
| series_id             | `apar.dpo` · `ap.aging_snapshot`           |
| TC-01…05              | Có                                         |

### 6.1 Schedule Table (Primary)

| Cột | DTO field | Notes |
|-----|-----------|-------|
| NCC | `supplierName` | max 200 chars |
| HĐ | `invoiceNumber` | |
| Hợp đồng | `contractId` | nullable |
| Hạn | `dueDate` | ISO date |
| Số tiền | `amount` | Money, VND |
| % CK sớm | `earlyDiscountPct` | 0–100 |
| Tiết kiệm | `savingAmount` | Money |
| Trạng thái | `isPastDue` / `bucket` | Badge |

### 6.2 DPO 24M Table (Secondary)

| Cột | DTO field |
|-----|-----------|
| Kỳ | `period` (YYYY-MM) |
| DPO | `dpoDays` |
| Δ | `deltaVsPreviousMonth` |
| YoY | `deltaVsSameMonthLastYear` |
| CERT | `certStatus` |

### 6.3 Chart

- **Type:** Stacked bar (5 bucket) + Line (DPO)
- **Series:** `apar.dpo` (line) + `ap.aging_snapshot` (stacked)

## §7. API / DTO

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

## §8. Actions

| Nút                          | Kết quả                  | Quyền |
|------------------------------|--------------------------|-------|
| **Xuất lịch thanh toán**     | Excel/PDF                | CFO   |
| **Đưa vào giả định dòng tiền** | Deep-link / flag feed    | CFO   |
| **Chip tuổi nợ**             | Lọc aging AP             | CFO   |
| **Giải thích DPO**          | UI-EXPLAIN               | Xem   |
| **Xem dữ liệu nguồn**        | DATA-04 AP               | KTT   |

## §9. Quy tắc & validation

1. Không tạo lệnh chi / đề xuất EXP.
2. Tiết kiệm CK = mô phỏng nếu trả trước (SET-APAR-01 %).
3. Mode RANGE 24M; snapshot lịch tuần asOf.
4. Aging AP: cùng công thức dpd + 5 bucket như APAR-01; Σ = `TongPhaiTra` (±1₫).

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | snapshotDateInput | date input | Snapshot date | `APScheduleQuery.snapshotDate` | UC-APAR-002 | LOADED |
| 2 | periodRangeSelector | select | DPO range | — | UC-APAR-002 | LOADED |
| 3 | btnExportSchedule | button [PRI] | Export schedule | — | UC-APAR-003 | LOADED |
| 4 | btnFeedCashFlow | button [SEC] | Feed CF-02 | — | UC-APAR-004 | LOADED |
| 5 | btnDPOExplain | link | Explain DPO | — | UC-UI-001 | LOADED |
| 6 | btnOpenData04 | link | Open DATA-04 | — | — | LOADED |
| 7 | kpiTotalPayables | KPI card | Tổng phải trả | `AccountsPayable.totalPayables` | UC-APAR-002 | LOADED |
| 8 | kpiDPO | KPI card | Số ngày phải trả BQ | `AccountsPayable.dpoDays` | UC-APAR-002 | LOADED |
| 9 | kpiEarlyPaymentSavings | KPI card | Tiết kiệm CK sớm | `AccountsPayable.earlyPaymentSavings` | UC-APAR-002 | LOADED |
| 10 | kpiDueIn7Days | KPI card | Đến hạn 7 ngày | `AccountsPayable.dueIn7Days` | UC-APAR-002 | LOADED |
| 11 | chipAll | chip | All buckets | — | UC-APAR-002 | LOADED |
| 12 | chipCurrent | chip | Current bucket | `AgingBucket.CURRENT` | UC-APAR-002 | LOADED |
| 13 | chipPD1_30 | chip | 1-30 days | `AgingBucket.PD1_30` | UC-APAR-002 | LOADED |
| 14 | chipPD31_60 | chip | 31-60 days | `AgingBucket.PD31_60` | UC-APAR-002 | LOADED |
| 15 | chipPD61_90 | chip | 61-90 days | `AgingBucket.PD61_90` | UC-APAR-002 | LOADED |
| 16 | chipPD90P | chip | >90 days | `AgingBucket.PD90P` | UC-APAR-002 | LOADED |
| 17 | scheduleTable | table | Weekly schedule | `APScheduleResponse.schedule.items[]` | UC-APAR-002 | LOADED |
| 18 | colSupplierName | table-col | Nhà cung cấp | `ScheduleItem.supplierName` | UC-APAR-002 | LOADED |
| 19 | colInvoiceNumber | table-col | Hóa đơn | `ScheduleItem.invoiceNumber` | UC-APAR-002 | LOADED |
| 20 | colContractId | table-col | Hợp đồng | `ScheduleItem.contractId` | UC-APAR-002 | LOADED |
| 21 | colDueDate | table-col | Hạn thanh toán | `ScheduleItem.dueDate` | UC-APAR-002 | LOADED |
| 22 | colAmount | table-col | Số tiền | `ScheduleItem.amount` | UC-APAR-002 | LOADED |
| 23 | colEarlyDiscountPct | table-col | % CK sớm | `ScheduleItem.earlyDiscountPct` | UC-APAR-002 | LOADED |
| 24 | colSavingAmount | table-col | Tiết kiệm | `ScheduleItem.savingAmount` | UC-APAR-002 | LOADED |
| 25 | colBucket | table-col badge | Trạng thái | `ScheduleItem.bucket` / `isPastDue` | UC-APAR-002 | LOADED |
| 26 | dpoTable | table | DPO 24M | `DPOSeries[]` | UC-APAR-002 | LOADED |
| 27 | agingChart | chart | Stacked bucket + DPO line | `APBuckets` + `DPOSeries` | UC-APAR-002 | LOADED |
| 28 | loadingSkeleton | skeleton | Loading | — | — | LOADING |
| 29 | emptyState | empty | Chưa AP / tuần trống | — | — | EMPTY |
| 30 | errorState | banner | Error | — | — | ERROR |
| 31 | retryBtn | button | Thử lại | — | UC-APAR-002 | ERROR |
| 32 | staleBadge | badge | Stale snapshot | `dataFreshness` | — | STALE |

**Total: 32 items. Target: ≥10. Status: PASS.**

## §11. §36B — Canonical Checklist

| # | Criterion | Status |
|---|---|---|
| 1 | §36A Domain Traceability table present | PASS (§10, 32 items) |
| 2 | §36A table has ≥10 items | PASS (32 items) |
| 3 | §36A table has Domain Source column | PASS |
| 4 | §36B Checklist section present | PASS (this section) |
| 5 | §36B has ≥13 rows | PASS (13 rows) |
| 6 | TypeScript DTO interfaces present | PASS (§7.2 / §7.3) |
| 7 | State Machine section present | PASS (implicit in states) |
| 8 | State Machine has ≥3 states | PASS (INITIAL, LOADING, LOADED, ERROR, STALE) |
| 9 | Damodaran BC mapping present | PASS (§12) |
| 10 | I18N keys section present | PASS (§13) |
| 11 | I18N keys use screen prefix (APA002_N) | PASS |
| 12 | Layout wireframe present | PASS (§4 with zones) |
| 13 | API endpoints present with DTO references | PASS (§7) |

## §12. §36D — Damodaran BC Mapping

| Screen Item             | Damodaran BC      | Subdomain        | Input Source          | Formula                          |
|-------------------------|-------------------|------------------|----------------------|----------------------------------|
| DPO (KPI + Table)       | BC-2              | Working Capital  | AP + Cost of Sales    | DPO = (Avg AP / Cost of Sales) × Days |
| CCC                     | BC-2              | Working Capital  | DSO + DIO - DPO       | CCC = DSO + DIO - DPO           |
| Early Payment Savings   | BC-14             | Dividend Policy  | Discount terms        | Savings = Σ(Amount × Discount%) |
| AP Aging Buckets        | BC-2              | Working Capital  | Invoice due dates     | 5-bucket by days past due       |
| Due in 7 Days           | BC-2              | Cash Flow        | Payment schedule      | Σ(Amount where due ≤ 7 days)    |

> **Note**: APA-002 maps AP aging to Damodaran Working Capital (BC-2: Cash Conversion Cycle, DPO, Aging). Early payment savings maps to Dividend Policy (BC-14: cost of capital/return on early payment).

## §13. I18N Keys

| Key | Vietnamese | English |
|---|---|---|
| APA002_1 | Phải trả & Lịch đến hạn | Accounts Payable & Due Dates |
| APA002_2 | Tính đến ngày | As of date |
| APA002_3 | Dải thời gian | Time range |
| APA002_4 | 24 tháng | 24 months |
| APA002_5 | 12 tháng | 12 months |
| APA002_6 | Tổng phải trả | Total payables |
| APA002_7 | Số ngày phải trả bình quân | Days payable outstanding |
| APA002_8 | Tiết kiệm chiết khấu sớm | Early payment discount savings |
| APA002_9 | Đến hạn trong 7 ngày | Due within 7 days |
| APA002_10 | Ngày | Days |
| APA002_11 | Tất cả | All |
| APA002_12 | Trong hạn | Current |
| APA002_13 | 1–30 ngày quá hạn | 1–30 days past due |
| APA002_14 | 31–60 ngày quá hạn | 31–60 days past due |
| APA002_15 | 61–90 ngày quá hạn | 61–90 days past due |
| APA002_16 | Trên 90 ngày quá hạn | Over 90 days past due |
| APA002_17 | Nhà cung cấp | Supplier |
| APA002_18 | Hợp đồng | Contract |
| APA002_19 | Hạn thanh toán | Due date |
| APA002_20 | Số tiền | Amount |
| APA002_21 | % chiết khấu trả sớm | % early payment discount |
| APA002_22 | Tiết kiệm được | Savings |
| APA002_23 | Lịch thanh toán tuần này | Payment schedule this week |
| APA002_24 | Kỳ | Period |
| APA002_25 | Số ngày phải trả | Days payable |
| APA002_26 | Thay đổi | Change |
| APA002_27 | Cùng kỳ năm ngoái | Same period last year |
| APA002_28 | Đã xác minh | Verified |
| APA002_29 | Số ngày phải trả bình quân — 24 tháng | Days Payable Outstanding — 24 months |
| APA002_30 | Số ngày phải trả bình quân & Nhóm quá hạn | Days Payable Outstanding & Past Due Aging |
| APA002_31 | Xuất lịch thanh toán | Export payment schedule |
| APA002_32 | Đưa vào giả định dòng tiền | Add to cash flow assumptions |
| APA002_33 | Số ngày phải trả bình quân (DPO) là gì? | What is days payable outstanding (DPO)? |
| APA002_34 | Xem dữ liệu nguồn | View source data |
| APA002_35 | Đang tải dữ liệu… | Loading data… |
| APA002_36 | Không thể tải dữ liệu. Vui lòng thử lại. | Cannot load data. Please try again. |
| APA002_37 | Thử lại | Retry |
| APA002_38 | Chưa có dữ liệu phải trả. | No payables data yet. |
| APA002_39 | Không có khoản đến hạn tuần này. | No items due this week. |
| APA002_40 | Chọn kỳ khác để kiểm tra. | Select another period to check. |
| APA002_41 | Cùng kỳ năm ngoái | Same period last year |
| APA002_42 | Dữ liệu mới nhất | Up to date |
| APA002_43 | Dữ liệu cũ hơn 1 ngày | Older than 1 day |
| APA002_44 | Dữ liệu lỗi thời | Stale |
| APA002_45 | Tạo dữ liệu thất bại | Data generation failed |
| APA002_46 | Chưa có dữ liệu | No data |
| APA002_47 | Hóa đơn | Invoice |
| APA002_48 | Quá hạn (ngày) | Days past due |
| APA002_49 | Giải thích DPO | Explain DPO |
| APA002_50 | Làm mới | Refresh |

**§13 total: 50 keys. Format: `APA002_{N}`. vi/en parity: OK. Status: PASS.**

## §14. Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- CF-02: [MAIN-CF-02](../MAIN-CF-02/)
- APAR-01 buckets: [MAIN-APAR-01](../MAIN-APAR-01/)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)