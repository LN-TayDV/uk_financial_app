# APA-001 — Domain Design

> **Bounded Context**: Accounts Receivable Analysis (APAR)
> **Screen Type**: S2 — Analytical
> **Pattern**: R-fin-L-06 (AR Aging)
> **Research**: `APA-001-AR-Aging-DSO-Research-and-Domain-Decisions.md` (2026-09-27)

---

## 1. Domain Classification

| Thuộc tính          | Giá trị                                                      |
|---------------------|---------------------------------------------------------------|
| **Domain**          | Financial Decision Support                                      |
| **Bounded Context** | Accounts Receivable Analysis (APAR)                            |
| **Sub-domain**      | Strategic Finance · Cash Flow & Liquidity Management           |
| **Grain**           | `AROpenItem` / Invoice — entity chính của AR Aging Grid       |
| **Dimension**       | `Customer` — grouping, không phải grain                        |

---

## 2. Ubiquitous Language

| Term                     | Loại        | Mô tả                                                          |
|--------------------------|-------------|----------------------------------------------------------------|
| **AROpenItem**          | Entity (grain) | Một dòng AR — grain của AR Aging Grid, không phải Customer |
| **AccountsReceivable**   | Entity       | Tập hợp phải thu tại một thời điểm                      |
| **TotalReceivables**     | VO           | Tổng dư nợ phải thu — derived: Σ(buckets)               |
| **DSO**                 | VO           | Số ngày thu tiền BQ = avg_AR / credit_sales × days      |
| **DSOSeries**           | VO           | Chuỗi DSO theo tháng (12M/24M)                            |
| **CCC**                 | VO           | CCC = DSO + DIO − DPO (consume external domains)           |
| **OverdueRate**         | VO           | Tỷ lệ quá hạn = overdue_receivables / total × 100         |
| **DaysPastDue**         | VO           | days_past_due = as_of − due_date (giữ âm)              |
| **ARBucket**            | Enum         | CURRENT / PD1_30 / PD31_60 / PD61_90 / PD90P              |
| **CreditLimitStatus**   | Enum         | WITHIN_LIMIT / NEAR_LIMIT / OVER_LIMIT / UNKNOWN            |
| **DataFreshness**       | Enum         | FRESH / WARNING / STALE / FAILED / NO_DATA                  |
| **CertStatus**          | ASSUMPTION   | Không phải metric chuẩn — TBD, không mock data            |
| **Customer**            | Entity       | Dimension / grouping                                         |
| **Invoice**             | Entity       | Chứng từ ghi nhận nợ KH                                  |

---

## 3. Business Rules / Invariants

### 3.1 Core Rules

| ID           | Rule                                                                    | Severity |
|--------------|-------------------------------------------------------------------------|----------|
| BR-001       | Σ(5 buckets) = totalReceivables (±1₫)                                  | CRITICAL |
| BR-002       | days_past_due = as_of_date − due_date (giữ giá trị âm cho CURRENT)      | CRITICAL |
| BR-003       | Bucket CURRENT khi days_past_due ≤ 0; PD1_30: 1–30; PD31_60: 31–60; PD61_90: 61–90; PD90P: ≥91 | CRITICAL |
| BR-004       | credit_limit_status = OVER_LIMIT khi utilization ≥ 100%                    | CRITICAL |
| BR-005       | utilization = open_amount / effective_credit_limit × 100                    | BUSINESS |
| BR-006       | Row đỏ khi credit_limit_status = OVER_LIMIT (NOT khi overdue)           | CRITICAL |
| BR-007       | overdue_rate = Σ(PD* buckets) / totalReceivables × 100                    | BUSINESS |
| BR-008       | dso = average_ar / net_credit_sales × days_in_period                     | BUSINESS |
| BR-009       | ccc = dso + external_dio − external_dpo (consume Inventory + AP domains) | BUSINESS |
| BR-010       | "Lọc quá hạn" = multi-select PD* buckets, bỏ CURRENT                  | BUSINESS |

### 3.2 Stale Snapshot Rules

| ID           | Rule                                                                    | Severity |
|--------------|-------------------------------------------------------------------------|----------|
| BR-011       | FRESH: snapshot ≤ 1 business day after as_of                              | BUSINESS |
| BR-012       | WARNING: snapshot > 1 business day                                        | BUSINESS |
| BR-013       | STALE: snapshot > 2 business days                                        | BUSINESS |
| BR-014       | FAILED: snapshot generation thất bại                                     | BUSINESS |
| BR-015       | NO_DATA: chưa có snapshot                                               | BUSINESS |

### 3.3 CERT — ASSUMPTION

> Research §6: CERT không phải metric chuẩn AR/DSO. **Để TBD. Không mock data.**

---

## 4. API Contract

### 4.1 Request DTO

```typescript
interface ARAgingRequest {
    companyId: string
    asOf: string              // ISO date "2026-09-27"
    range: '12m' | '24m'
    bucket?: ARBucketType[]    // multi-select filter
}
```

### 4.2 Result DTO

```typescript
interface ARAgingResponse {
    company: { companyId: string; name: string }
    snapshot: {
        date: string           // as_of_date
        generatedAt: string    // generated_at (DateTime)
        dataFreshness: DataFreshnessType
    }
    kpis: {
        totalReceivables: number    // tỷ VND
        overdueRate: number         // %
        dso: number              // ngày
        dsoYoy: number           // ngày
        ccc: number             // ngày
    }
    buckets: {
        current: number
        pd1_30: number
        pd31_60: number
        pd61_90: number
        pd90p: number
    }
    openItems: AROpenItem[]
    dsoSeries: DSOSeries[]
    chartData: ChartData
}

interface AROpenItem {
    id: string
    customerId: string
    customerName: string
    invoiceId: string
    invoiceNumber: string
    issueDate: string
    dueDate: string
    asOfDate: string
    openAmount: number       // VND
    daysPastDue: number | null  // null if CURRENT
    bucket: ARBucketType
    creditLimit: number | null
    creditLimitUtilizationPct: number | null
    creditLimitStatus: CreditLimitStatusType
    snapshotAt: string
    dataFreshness: DataFreshnessType
}

interface DSOSeries {
    period: string
    periodStart: string
    periodEnd: string
    daysInPeriod: number
    beginningAr: number
    endingAr: number
    averageAr: number
    netCreditSales: number
    dsoDays: number
    deltaVsPreviousMonth: number | null
    deltaVsSameMonthLastYear: number | null
    certStatus: CertStatusType   // TBD default
}

type ARBucketType = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P'
type CreditLimitStatusType = 'WITHIN_LIMIT' | 'NEAR_LIMIT' | 'OVER_LIMIT' | 'UNKNOWN'
type DataFreshnessType = 'FRESH' | 'WARNING' | 'STALE' | 'FAILED' | 'NO_DATA'
type CertStatusType = 'UNVERIFIED' | 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'REJECTED' | 'TBD'
```

### 4.3 API Endpoints

```http
GET /api/apar/ar/aging?companyId=&asOf=&range=&bucket[]=
→ ARAgingResponse
```

---

## 5. Screen Item Traceability

### 5.1 Header Zone

| Screen Item   | Type      | Domain           | DTO Field          | Use Case | State | Interaction |
|--------------|-----------|------------------|--------------------|---------|-------|-------------|
| Company name | text      | Company.name     | —                  | UC-01   | —     | —           |
| asOf date    | input     | snapshot.date     | ARAgingRequest.asOf | UC-02   | idle→selected | Change → reload |
| DSO range    | select    | —                | ARAgingRequest.range | UC-03 | idle→selected | Change → reload |

### 5.2 KPI Strip

| Screen Item      | Type        | Domain              | DTO Field          | Use Case | State |
|----------------|-------------|---------------------|--------------------|---------|-------|
| Tổng phải thu | KPI/card    | TotalReceivables     | kpis.totalReceivables | UC-01  | loaded |
| Tỷ lệ quá hạn | KPI/card    | OverdueRate         | kpis.overdueRate    | UC-01  | loaded |
| DSO            | KPI/card    | DSO                 | kpis.dso           | UC-01  | loaded |
| CCC            | KPI/card    | CCC                 | kpis.ccc           | UC-01  | loaded |

### 5.3 Stale Indicator

| Screen Item      | Type        | Domain          | DTO Field              | Use Case | State |
|----------------|-------------|-----------------|------------------------|---------|-------|
| Stale badge    | badge       | DataFreshness   | snapshot.dataFreshness  | UC-01   | loaded |
| asOf display   | text        | snapshot.date   | snapshot.date          | UC-01   | loaded |
| Generated at   | text        | snapshot.generatedAt | snapshot.generatedAt | UC-01 | loaded |

### 5.4 Chip Filter

| Screen Item   | Type  | Domain       | DTO Field       | Use Case | Interaction |
|--------------|-------|--------------|-----------------|---------|-------------|
| Chip Tất cả  | chip  | ARBucket[]=null | —          | UC-04   | Click → filter |
| Chip Trong hạn | chip | ARBucket=CURRENT | —        | UC-04   | Click → filter |
| Chip 1–30    | chip  | ARBucket=PD1_30 | —        | UC-04   | Click → filter |
| Chip 31–60    | chip  | ARBucket=PD31_60 | —       | UC-04   | Click → filter |
| Chip 61–90    | chip  | ARBucket=PD61_90 | —       | UC-04   | Click → filter |
| Chip >90      | chip  | ARBucket=PD90P   | —       | UC-04   | Click → filter |

### 5.5 AR Aging Grid

| Screen Item        | Type         | Domain             | DTO Field                   | Use Case | State | Interaction |
|------------------|--------------|--------------------|----------------------------|---------|-------|-------------|
| Grid             | table        | AROpenItem[]       | openItems[]                | UC-01   | loaded | —           |
| Khách hàng       | col          | Customer.name      | openItems.customerName     | —       | loaded | —           |
| Hóa đơn         | col          | Invoice.id         | openItems.invoiceId        | —       | loaded | —           |
| Ngày PH          | col          | Invoice.issueDate  | openItems.issueDate       | —       | loaded | —           |
| Hạn TT          | col          | Invoice.dueDate    | openItems.dueDate         | —       | loaded | —           |
| Còn nợ          | col          | Money             | openItems.openAmount      | —       | loaded | —           |
| Quá hạn         | col          | DaysPastDue       | openItems.daysPastDue     | —       | loaded | Hiển thị "—" nếu CURRENT |
| Bucket           | col          | ARBucket          | openItems.bucket          | —       | loaded | Badge |
| % HM             | col          | utilization%      | openItems.creditLimitUtilizationPct | — | loaded | —       |
| Trạng thái       | col          | DataFreshness    | openItems.dataFreshness   | —       | loaded | Badge |
| Over-limit row   | decoration   | BR-006           | creditLimitStatus=OVER_LIMIT | —     | loaded | Row đỏ |
| Row click        | NAVIGATION   | AROpenItem       | openItems[id]             | UC-09   | loaded | Drill → Invoice Detail |

### 5.6 DSO Table

| Screen Item    | Type         | Domain           | DTO Field                  | Use Case |
|--------------|--------------|------------------|---------------------------|---------|
| Table        | table        | DSOSeries[]      | dsoSeries[]              | UC-01   |
| Kỳ          | col          | period           | dsoSeries.period          | —       |
| DSO          | col          | dso_days        | dsoSeries.dsoDays         | —       |
| Δ            | col          | deltaVsPrevMonth | dsoSeries.deltaVsPrevMonth | —     |
| YoY          | col          | deltaVsLastYear  | dsoSeries.deltaVsLastYear | —     |
| CERT         | col          | CertStatus (TBD) | dsoSeries.certStatus      | —       |

### 5.7 Chart

| Screen Item     | Type    | Domain       | DTO Field      | Use Case |
|---------------|---------|--------------|----------------|---------|
| Stacked bar   | chart   | ARBuckets[]  | chartData      | UC-01   |
| DSO line      | chart   | DSOSeries[]  | chartData.dso  | UC-01   |

---

## 6. Use Cases

| UC-ID    | Use Case                     | Actor    | Trigger            | Screen Effect                    |
|----------|------------------------------|----------|--------------------|----------------------------------|
| UC-01   | Xem phân tích phải thu      | CFO/KTT  | Nav → APA-001      | KPI, grid, bảng, chart         |
| UC-02   | Đổi ngày snapshot           | CFO      | Date picker        | Reload KPIs + grid              |
| UC-03   | Đổi dải (12M/24M)          | CFO      | Range selector     | Reload DSO series + chart      |
| UC-04   | Lọc theo bucket             | CFO      | Chip filter        | Filter grid                     |
| UC-05   | Lọc quá hạn (multi-select) | CFO      | Filter overdue btn | Set chips = PD* buckets        |
| UC-06   | Xuất Excel                  | CFO/KTT  | Export button      | Download AR aging Excel         |
| UC-07   | Xem giải thích DSO          | CFO/KTT  | Explain DSO btn    | Dialog: DSO formula + source   |
| UC-08   | Xem nguồn dữ liệu          | KTT      | Source data link  | Navigate → DATA-04             |
| UC-09   | Drill row                   | CFO      | Click row         | Navigate → Invoice Detail       |
| UC-10   | Đưa vào kế hoạch dòng tiền | CFO      | → CF-02 button   | Navigate → CF-02, send AR      |

---

## 7. State Design

| State      | Trigger           | UI Effect                                  |
|------------|-------------------|-------------------------------------------|
| INITIAL    | Screen load       | Skeleton loaders                          |
| LOADING    | After render      | KPI + grid + chart skeletons             |
| LOADED     | Data received     | Full content                              |
| EMPTY      | No data           | Empty state: "Chưa nạp phải thu mở"   |
| ERROR      | API failure       | Error + retry                             |
| STALE      | snapshot > 2 biz days | Stale badge on snapshot               |

---

## 8. Relationship with Other Domains

```
APA-001
  ├── consume ──→ APA-101 / Credit Limit domain
  │     └── credit_limit, effective_limit
  ├── consume ──→ Inventory domain
  │     └── DIO (Days Inventory Outstanding)
  └── consume ──→ AP domain
        └── DPO (Days Payable Outstanding)

APA-001 ── feed ──→ CF-02 / Cash Flow
APA-001 ── feed ──→ HOM-001 / KPIs
```
