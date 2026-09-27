# APA-002 — Domain Design

> **Bounded Context**: Accounts Payable Analysis (APAR)
> **Screen Type**: S2-S3 — Analytical + Schedule
> **Pattern**: R-fin-L-06 (AP Aging) + R-fin-L-13 (Payment Schedule)
> **Research**: `APA-002-AP-Aging-DPO-Payment-Schedule-Research-and-Domain-Decisions.md` (2026-09-27)

---

## 1. Domain Classification

| Thuộc tính          | Giá trị                                                      |
|---------------------|---------------------------------------------------------------|
| **Domain**          | Financial Decision Support                                      |
| **Bounded Context** | Accounts Payable Analysis (APAR)                              |
| **Sub-domain**     | Strategic Finance · Cash Flow & Liquidity Management           |
| **Grain**           | `APOpenItem` / Invoice — entity chính của AP Aging           |
| **Dimension**       | `Supplier` — grouping, không phải grain                       |

---

## 2. Ubiquitous Language

| Term                     | Loại        | Mô tả                                                         |
|--------------------------|-------------|----------------------------------------------------------------|
| **APOpenItem**          | Entity (grain) | Một dòng AP — grain của AP Aging, không phải Supplier     |
| **AccountsPayable**       | Entity       | Tập hợp phải trả tại một thời điểm                     |
| **TotalPayables**        | VO           | Tổng dư nợ phải trả — derived: Σ(buckets)               |
| **DPO**                 | VO           | Số ngày trả nợ BQ = avg_AP / cost_of_sales × days         |
| **DPOSeries**           | VO           | Chuỗi DPO theo tháng (12M/24M)                            |
| **EarlyPaymentSavings**  | VO           | Tiết kiệm nếu trả trước hạn với chiết khấu              |
| **PaymentSchedule**       | Entity       | Lịch thanh toán tuần                                       |
| **ScheduleItem**          | VO           | Một khoản phải trả cụ thể                                 |
| **APBucket**            | Enum         | CURRENT / PD1_30 / PD31_60 / PD61_90 / PD90P              |
| **DataFreshness**       | Enum         | FRESH / WARNING / STALE / FAILED / NO_DATA                  |
| **CertStatus**          | ASSUMPTION   | Không phải metric chuẩn AP — TBD, không mock data        |
| **Supplier**            | Entity       | Dimension / grouping                                         |
| **Contract**            | Entity       | Hợp đồng mua — thỏa thuận với NCC                        |

---

## 3. Business Rules / Invariants

### 3.1 Core Rules

| ID           | Rule                                                                       | Severity |
|--------------|----------------------------------------------------------------------------|----------|
| BR-001       | Σ(5 buckets) = totalPayables (±1₫)                                        | CRITICAL |
| BR-002       | days_past_due = as_of_date − due_date (giữ âm cho CURRENT)                | CRITICAL |
| BR-003       | Bucket CURRENT khi dpd ≤ 0; PD1_30: 1–30; PD31_60: 31–60; PD61_90: 61–90; PD90P: ≥91 | CRITICAL |
| BR-004       | early_payment_savings = Σ(amount × discount% × days_saved / 365)           | BUSINESS |
| BR-005       | due_in_7_days = Σ(amount) WHERE due_date ∈ [as_of, as_of + 7]             | BUSINESS |
| BR-006       | DPO = average_ap / cost_of_sales × days_in_period                          | BUSINESS |
| BR-007       | DPO target ≤ 30 ngày; >45 → cảnh báo                                      | WARNING  |
| BR-008       | CK sớm chỉ áp dụng với khoản có contract/payment_terms quy định %         | BUSINESS |
| BR-009       | "Lọc quá hạn" = multi-select PD* buckets, bỏ CURRENT                      | BUSINESS |

### 3.2 Stale Snapshot Rules

| ID           | Rule                                                                    | Severity |
|--------------|-------------------------------------------------------------------------|----------|
| BR-010       | FRESH: snapshot ≤ 1 business day after as_of                              | BUSINESS |
| BR-011       | WARNING: snapshot > 1 business day                                        | BUSINESS |
| BR-012       | STALE: snapshot > 2 business days                                        | BUSINESS |
| BR-013       | FAILED: snapshot generation thất bại                                      | BUSINESS |
| BR-014       | NO_DATA: chưa có snapshot                                                 | BUSINESS |

### 3.3 Feed Rules

| ID           | Rule                                                                    | Severity |
|--------------|-------------------------------------------------------------------------|----------|
| BR-015       | Feed CF-02: gửi schedule data, không tạo lệnh chi                      | CRITICAL |
| BR-016       | CCC = DSO + DIO − DPO (DPO là negative term)                           | BUSINESS |

### 3.4 CERT — ASSUMPTION

> Research §5: CERT không phải metric chuẩn AP. **Để TBD. Không mock data.**

---

## 4. API Contract

### 4.1 Request DTO

```typescript
interface APAnalysisRequest {
    companyId: string
    asOf: string              // ISO date "2026-06-30"
    range: '12m' | '24m'
    bucket?: APBucketType[]    // multi-select filter
    week?: string              // ISO week "2026-W26"
}
```

### 4.2 Result DTO

```typescript
interface APAnalysisResponse {
    company: { companyId: string; name: string }
    snapshot: {
        date: string           // as_of_date
        generatedAt: string    // generated_at (DateTime)
        dataFreshness: DataFreshnessType
    }
    kpis: {
        totalPayables: number       // tỷ VND
        dpo: number             // ngày
        dpoYoy: number          // ngày
        earlyPaymentSavings: number // triệu VND
        dueIn7Days: number     // tỷ VND
    }
    buckets: {
        current: number
        pd1_30: number
        pd31_60: number
        pd61_90: number
        pd90p: number
    }
    openItems: APOpenItem[]
    paymentSchedule: PaymentScheduleItem[]
    dpoSeries: DPOSeries[]
    chartData: ChartData
}

interface APOpenItem {
    id: string
    supplierId: string
    supplierName: string
    invoiceId: string
    invoiceNumber: string
    issueDate: string
    dueDate: string
    asOfDate: string
    openAmount: number
    daysPastDue: number | null
    bucket: APBucketType
    earlyDiscountPct: number | null
    earlyDiscountAmount: number | null
    paymentTerms: string
    contractId: string | null
    snapshotAt: string
    dataFreshness: DataFreshnessType
}

interface PaymentScheduleItem {
    id: string
    supplierId: string
    supplierName: string
    contractId: string | null
    dueDate: string
    asOfDate: string
    amount: number
    paymentTerms: string
    earlyDiscountPct: number | null
    earlyDiscountAvailable: boolean
    savingAmount: number | null
    daysToEarlyDiscount: number | null
    isPastDue: boolean
    bucket: APBucketType
    dataFreshness: DataFreshnessType
}

interface DPOSeries {
    period: string
    periodStart: string
    periodEnd: string
    daysInPeriod: number
    beginningAp: number
    endingAp: number
    averageAp: number
    costOfSales: number
    dpoDays: number
    deltaVsPreviousMonth: number | null
    deltaVsSameMonthLastYear: number | null
    certStatus: CertStatusType   // TBD default
}

type APBucketType = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P'
type DataFreshnessType = 'FRESH' | 'WARNING' | 'STALE' | 'FAILED' | 'NO_DATA'
type CertStatusType = 'UNVERIFIED' | 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'REJECTED' | 'TBD'
```

### 4.3 API Endpoints

```http
GET /api/apar/ap/analysis?companyId=&asOf=&range=&bucket[]=
→ APAnalysisResponse

GET /api/apar/ap/schedule?companyId=&asOf=&week=
→ PaymentScheduleResponse

GET /api/analytics/series?seriesId=apar.dpo&companyId=&range=
→ DPOSeriesResponse

POST /api/apar/ap/feed-cf-forecast
Body: { companyId, paymentSchedule[] }
→ FeedResponse
```

---

## 5. Screen Item Traceability

### 5.1 Header Zone

| Screen Item   | Type      | Domain           | DTO Field          | Use Case | State | Interaction |
|--------------|-----------|------------------|--------------------|---------|-------|-------------|
| Company name | text      | Company.name     | —                  | UC-APA-001 | —     | —           |
| asOf date    | input     | snapshot.date     | APAnalysisRequest.asOf | UC-APA-002 | idle→selected | Change → reload |
| DSO range    | select    | —                | APAnalysisRequest.range | UC-APA-003 | idle→selected | Change → reload |

### 5.2 KPI Strip

| Screen Item           | Type        | Domain               | DTO Field          | Use Case |
|---------------------|-------------|---------------------|--------------------|---------|
| Tổng phải trả      | KPI/card    | TotalPayables         | kpis.totalPayables | UC-APA-001 |
| Kỳ trả nợ         | KPI/card    | DPO                 | kpis.dpo           | UC-APA-001 |
| Tiết kiệm CK sớm   | KPI/card    | EarlyPaymentSavings | kpis.earlyPaymentSavings | UC-APA-001 |
| Đến hạn 7 ngày    | KPI/card    | PaymentSchedule     | kpis.dueIn7Days    | UC-APA-001 |

### 5.3 Stale Indicator

| Screen Item      | Type        | Domain          | DTO Field              | Use Case |
|----------------|-------------|-----------------|------------------------|---------|
| Stale badge    | badge       | DataFreshness   | snapshot.dataFreshness  | UC-APA-001 |
| asOf display   | text        | snapshot.date   | snapshot.date          | UC-APA-001 |
| Generated at   | text        | snapshot.generatedAt | snapshot.generatedAt | UC-APA-001 |

### 5.4 Chip Filter

| Screen Item   | Type  | Domain       | DTO Field       | Use Case | Interaction |
|--------------|-------|--------------|-----------------|---------|-------------|
| Chip Tất cả  | chip  | APBucket[]=null | —          | UC-APA-004 | Click → filter |
| Chip Trong hạn | chip | APBucket=CURRENT | —        | UC-APA-004 | Click → filter |
| Chip 1–30    | chip  | APBucket=PD1_30 | —        | UC-APA-004 | Click → filter |
| Chip 31–60    | chip | APBucket=PD31_60 | —       | UC-APA-004 | Click → filter |
| Chip 61–90    | chip | APBucket=PD61_90 | —       | UC-APA-004 | Click → filter |
| Chip >90      | chip  | APBucket=PD90P   | —       | UC-APA-004 | Click → filter |

### 5.5 Payment Schedule Table

| Screen Item         | Type         | Domain             | DTO Field                    | Use Case |
|--------------------|--------------|--------------------|------------------------------|---------|
| Table              | table        | PaymentSchedule[]   | paymentSchedule[]             | UC-APA-001 |
| Nhà cung cấp     | col          | Supplier.name      | paymentSchedule.supplierName   | —         |
| Hợp đồng         | col          | Contract.id        | paymentSchedule.contractId     | —         |
| Hạn thanh toán    | col          | ScheduleItem.dueDate | paymentSchedule.dueDate      | —         |
| Số tiền           | col          | Money             | paymentSchedule.amount         | —         |
| % Trả sớm         | col          | EarlyDiscount      | paymentSchedule.earlyDiscountPct | —      |
| Tiết kiệm được    | col          | EarlyPaymentSavings | paymentSchedule.savingAmount  | —         |
| Past-due row      | decoration   | isPastDue          | paymentSchedule.isPastDue     | —         |

### 5.6 DPO Table

| Screen Item    | Type         | Domain           | DTO Field                  | Use Case |
|--------------|--------------|------------------|---------------------------|---------|
| Table        | table        | DPOSeries[]      | dpoSeries[]              | UC-APA-001 |
| Kỳ          | col          | period           | dpoSeries.period          | —         |
| Kỳ trả nợ  | col          | dpo_days        | dpoSeries.dpoDays         | —         |
| Δ            | col          | deltaVsPrevMonth | dpoSeries.deltaVsPrevMonth | —       |
| YoY          | col          | deltaVsLastYear  | dpoSeries.deltaVsLastYear | —         |
| CERT         | col          | CertStatus (TBD) | dpoSeries.certStatus      | —         |

### 5.7 Chart

| Screen Item     | Type    | Domain       | DTO Field      | Use Case |
|---------------|---------|--------------|----------------|---------|
| Stacked bar   | chart   | APBuckets[]  | chartData      | UC-APA-001 |
| DPO line     | chart   | DPOSeries[]  | chartData.dpo  | UC-APA-001 |

---

## 6. Use Cases

| UC-ID       | Use Case                              | Actor    | Trigger            | Screen Effect                    |
|-------------|---------------------------------------|----------|--------------------|----------------------------------|
| UC-APA-001 | Xem phân tích phải trả              | CFO/KTT  | Nav → APA-002      | KPI, lịch, aging, chart         |
| UC-APA-002 | Đổi ngày snapshot                   | CFO      | Date picker        | Reload KPIs + grid              |
| UC-APA-003 | Đổi dải (12M/24M)                | CFO      | Range selector     | Reload DPO series + chart      |
| UC-APA-004 | Lọc theo bucket                    | CFO      | Chip filter        | Filter payment schedule          |
| UC-APA-005 | Xuất lịch thanh toán               | CFO      | Export button      | Download Excel/PDF              |
| UC-APA-006 | Đưa vào kế hoạch dòng tiền (CF-02)| CFO      | Feed CF button     | POST /feed-cf-forecast         |
| UC-APA-007 | Xem giải thích DPO                 | CFO/KTT  | Explain button     | Dialog: DPO formula + source   |
| UC-APA-008 | Xem nguồn dữ liệu                 | KTT      | Source data link   | Navigate → DATA-04             |

---

## 7. State Design

| State      | Trigger           | UI Effect                                  |
|------------|-------------------|-------------------------------------------|
| INITIAL    | Screen load       | Skeleton loaders                          |
| LOADING    | After render      | KPI + grid + chart skeletons             |
| LOADED     | Data received     | Full content                              |
| EMPTY      | No payment this week | Empty state: "Không có khoản đến hạn tuần này" |
| ERROR      | API failure       | Error + retry                             |
| STALE      | snapshot > 2 biz days | Stale badge on snapshot               |

---

## 8. Relationship with Other Domains

```
APA-002
  ├── consume ──→ APA-001 / AR domain
  │     └── DSO → CCC calculation
  ├── consume ──→ Inventory domain
  │     └── DIO → CCC calculation
  └── feed ──→ CF-02 / Cash Flow Forecast
        └── paymentSchedule data → outflow forecast

APA-002 ── feed ──→ CF-02 / Cash Flow
APA-002 ── feed ──→ HOM-001 / KPIs
```
