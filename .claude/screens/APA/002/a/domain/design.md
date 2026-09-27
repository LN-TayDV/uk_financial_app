# APA-002 — Domain Design

> **Bounded Context**: Accounts Payable Analysis (APAR)
> **Screen Type**: S2 — Analytical
> **Pattern**: R-fin-L-06 (AP Aging) + R-fin-L-13 (Payment Schedule)
>
> Template: investment-architecture SKILL.md §39.

---

## 1. Domain Classification

| Thuộc tính          | Giá trị                                                   |
|---------------------|-----------------------------------------------------------|
| **Domain**          | Financial Decision Support                                |
| **Bounded Context** | Accounts Payable Analysis (APAR)                          |
| **Sub-domain**     | Strategic Finance · Cash Flow & Liquidity Management       |
| **Primary Entity**  | `Company` (root), `AccountsPayable`, `PaymentSchedule`     |
| **Purpose**         | Phân tích phải trả, tối ưu thanh toán, lên kế hoạch dòng tiền |

---

## 2. Ubiquitous Language

| Term                  | Loại         | Mô tả                                                          |
|-----------------------|--------------|----------------------------------------------------------------|
| **Phải trả**          | Entity       | Tổng số tiền công ty còn nợ nhà cung cấp                   |
| **Tổng phải trả**    | Value Object | Tổng dư nợ phải trả tại một thời điểm (snapshot)         |
| **Kỳ trả nợ**        | Value Object | Số ngày trung bình công ty mất để thanh toán nhà cung cấp  |
| **Tiết kiệm CK sớm** | Value Object | Số tiền tiết kiệm được nếu trả trước hạn với chiết khấu   |
| **Lịch thanh toán**   | Value Object | Danh sách các khoản phải trả đến hạn trong khoảng thời gian |
| **Chiết khấu sớm**   | Value Object | % giảm giá khi thanh toán trước hạn                          |
| **Tuổi nợ**          | Enum         | Thời gian tính từ ngày đến hạn đến hiện tại               |
| **Bucket AP**         | Enum         | Nhóm phân loại tuổi nợ: Trong hạn / 1-30 / 31-60 / 61-90 / >90 |
| **Nhà cung cấp**     | Entity       | Đối tác bán hàng / dịch vụ cho công ty                     |
| **Hợp đồng mua**     | Entity       | Thỏa thuận mua hàng / dịch vụ giữa công ty và NCC         |
| **Kỳ báo cáo**       | Value Object | Kỳ tài chính (tháng/quý/năm)                                |
| **Ngày snapshot**     | Value Object | Thời điểm tính toán (as-of date)                            |
| **Chứng thực**        | Value Object | Trạng thái kỳ đã được chốt số hay chưa                     |
| **Vai trò APAR**      | Enum         | Phân loại phải trả: Mua hàng / Dịch vụ / Bảo hiểm / Logistics |

---

## 3. Business Rules / Invariants

### 3.1 Quy tắc nghiệp vụ chính

| ID           | Rule                                                                    | Severity  |
|--------------|-------------------------------------------------------------------------|-----------|
| BR-APA-001  | Tổng AP theo bucket phải bằng Tổng phải trả (±1 đồng).             | CRITICAL  |
| BR-APA-002  | Bucket AP: Trong hạn + 1-30 + 31-60 + 61-90 + >90 = Tổng phải trả.  | CRITICAL  |
| BR-APA-003  | Kỳ trả nợ (DPO) target ≤ 30 ngày; >45 → cảnh báo.                 | WARNING   |
| BR-APA-004  | CK sớm chỉ tính với các khoản có hợp đồng quy định %.               | BUSINESS  |
| BR-APA-005  | Lịch thanh toán tuần = các khoản có dueDate trong 7 ngày tới.        | BUSINESS  |
| BR-APA-006  | DPO chỉ tính trên các khoản trong hạn (CURRENT bucket).              | CRITICAL  |
| BR-APA-007  | Kỳ phải được chứng thực mới hiển thị trên màn APAR.                | CRITICAL  |

### 3.2 DPO Formula

```text
DPO = (Tổng phải trả / Doanh thu trung bình ngày)
    = Σ(Tài khoản phải trả) / (Doanh thu 12 tháng / 365)
```

### 3.3 Early Payment Savings Formula

```text
Tiết kiệm CK sớm = Σ(Tiền CK sớm cho từng khoản)
Tiền CK sớm(khoản i) = Số tiền(i) × %CK(i) × Số ngày trả sớm / 365
```

### 3.4 AP Aging Bucket Rules

```text
Bucket CURRENT: days_past_due = 0
Bucket PD1_30:  1 ≤ days_past_due ≤ 30
Bucket PD31_60: 31 ≤ days_past_due ≤ 60
Bucket PD61_90: 61 ≤ days_past_due ≤ 90
Bucket PD90P:   days_past_due > 90
```

---

## 4. Use Cases

| UC-ID       | Use Case                              | Actor          | Entry Point                 | Screen Effect                              |
|-------------|---------------------------------------|----------------|-----------------------------|--------------------------------------------|
| UC-APA-001  | Xem phân tích phải trả               | CFO / KTT      | Nav → APA-002              | Hiển thị KPI, lịch, aging, chart         |
| UC-APA-002  | Đổi ngày snapshot                    | CFO             | Date picker                | Reload KPI + chart theo ngày mới           |
| UC-APA-003  | Đổi dải thời gian (12M / 24M)       | CFO             | Range selector             | Reload chart + DPO table theo dải mới      |
| UC-APA-004  | Lọc AP theo bucket                   | CFO             | Chip filter                | Filter lịch thanh toán theo bucket         |
| UC-APA-005  | Xuất lịch thanh toán                  | CFO             | Export button              | Download Excel/PDF lịch thanh toán         |
| UC-APA-006  | Đưa lịch vào kế hoạch dòng tiền     | CFO             | Feed CF button             | Navigate → CF-02, gửi schedule data        |
| UC-APA-007  | Xem giải thích DPO                   | CFO / KTT       | Explain button             | Dialog giải thích DPO + cách tính          |
| UC-APA-008  | Xem dữ liệu nguồn                   | KTT             | Source data link           | Navigate → DATA-04 (AP source)             |

---

## 5. API Contract (Screen Mapping)

### 5.1 Request DTO

```typescript
interface APAnalysisRequest {
    companyId: string       // "ABC"
    snapshotDate: string    // ISO date "2026-06-30"
    range: '12m' | '24m'  // Time range for DPO series
}
```

### 5.2 Result DTO / View Model

```typescript
interface APAnalysisResponse {
    company: {
        companyId: string
        name: string
    }
    snapshot: {
        date: string              // ISO date
        isCertified: boolean
        certificationDate?: string
    }
    kpis: {
        totalPayables: number      // in billion VND
        dpo: number               // in days
        dpoYoy: number            // year-over-year change
        earlyPaymentSavings: number // in million VND
        dueIn7Days: number        // in billion VND
    }
    apBuckets: {
        current: number
        pd1_30: number
        pd31_60: number
        pd61_90: number
        pd90p: number
    }
    dpoSeries: Array<{
        period: string         // "2026-06"
        dpo: number
        delta: number         // change vs previous
        yoy: number           // year-over-year
        isCertified: boolean
    }>
    paymentSchedule: Array<{
        id: string
        supplierId: string
        supplierName: string
        contractId: string
        dueDate: string       // ISO date
        amount: number        // in million VND
        earlyDiscountPct: number
        savingAmount: number  // in million VND
        isPastDue: boolean
        bucket: 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P'
    }>
    chartData: {
        months: string[]
        dpo: number[]
        current: number[]
        pd1_30: number[]
        pd31_60: number[]
        pd61_90: number[]
        pd90p: number[]
    }
}
```

### 5.3 API Endpoints

```http
GET /api/apar/ap/analysis?companyId=ABC&snapshotDate=2026-06-30&range=24m
→ APAnalysisResponse

GET /api/apar/ap/schedule?companyId=ABC&snapshotDate=2026-06-30&week=2026-W26
→ PaymentScheduleResponse

GET /api/analytics/series?companyId=ABC&seriesId=apar.dpo&range=24m
→ DPOSeriesResponse

POST /api/apar/ap/feed-cf-forecast
Body: { companyId, paymentSchedule[] }
→ FeedResponse
```

---

## 6. Screen Mapping (Domain → Screen)

```text
DOMAIN (Financial Decision Support / APAR)
  ↓
Company Entity
  ↓
AccountsPayable Entity
  ├── TotalPayables VO (Tổng phải trả)
  ├── APBuckets VO (5 bucket AP aging)
  ├── DPO VO (Kỳ trả nợ)
  └── EarlyPaymentSavings VO (Tiết kiệm CK sớm)
  ↓
PaymentSchedule Entity
  ├── Supplier Entity (Nhà cung cấp)
  ├── Contract Entity (Hợp đồng)
  └── ScheduleItem VO (Khoản thanh toán)
  ↓
APAnalysisResponse (View Model)
  ↓
APA-002 Screen
  ├── Header: Company name → Company.name
  ├── Criteria: Snapshot date → snapshot.date
  │           Range selector → range
  ├── Function area: Export → UC-APA-005
  │               Feed CF → UC-APA-006
  │               Explain → UC-APA-007
  │               Source → UC-APA-008
  ├── KPI Strip: → kpis{} (TotalPayables / DPO / Savings / Due7Days)
  ├── Chip filter: → APBuckets filter
  ├── Payment Schedule table: → paymentSchedule[] (PaymentScheduleVO)
  ├── DPO Table: → dpoSeries[] (DPO series VO)
  └── AP Aging Chart: → chartData{} (AP Aging VO)
```

### 6.1 Screen Item Traceability

#### 6.1.1 Header Zone

| Screen Item       | Type      | Domain Meaning      | DTO Field        | Request DTO               | Use Case  | State    | Interaction | Trace               |
|------------------|-----------|---------------------|------------------|---------------------------|-----------|----------|-------------|---------------------|
| Company name     | text      | Tên công ty        | company.name     | —                         | UC-APA-001 | loaded   | —          | Entity → Display    |
| Snapshot date    | **input** | Chọn ngày tính toán | snapshot.date   | APAnalysisRequest.snapshotDate | UC-APA-002 | idle → selected | Change → reload | Query DTO → Reload |
| Range selector   | **select**| Chọn dải 12M/24M   | —               | APAnalysisRequest.range   | UC-APA-003 | idle → selected | Change → reload | Query DTO → Reload |

#### 6.1.2 Function Area

| Screen Item              | Type         | Domain Meaning                  | DTO Field        | Use Case  | State    | Interaction | Trace               |
|-------------------------|--------------|---------------------------------|------------------|-----------|----------|-------------|---------------------|
| Xuất lịch thanh toán    | **button**   | Export payment schedule         | paymentSchedule[] | UC-APA-005 | loaded   | Click → download | Export Use Case    |
| Đưa vào kế hoạch CF     | **button**   | Feed schedule to cash forecast | paymentSchedule[] | UC-APA-006 | loaded   | Click → navigate | CF-02 Feed UC     |
| Giải thích DPO          | **button**   | Explain DPO calculation        | DPO VO           | UC-APA-007 | loaded   | Click → dialog   | Explain UC        |
| Xem dữ liệu nguồn      | **link**     | Navigate to source data        | —                | UC-APA-008 | loaded   | Click → navigate | Source link       |

#### 6.1.3 KPI Strip

| Screen Item       | Type           | Domain Meaning            | DTO Field         | Use Case  | State              | Interaction | Trace                    |
|------------------|----------------|--------------------------|-------------------|-----------|--------------------|-------------|--------------------------|
| Tổng phải trả   | **KPI/card**   | Tổng dư nợ phải trả     | kpis.totalPayables | UC-APA-001 | loading→loaded→error | —         | TotalPayables VO        |
| Kỳ trả nợ       | **KPI/card**   | Số ngày trả nợ bình quân | kpis.dpo          | UC-APA-001 | loading→loaded→error | —         | DPO VO (days)           |
| Tiết kiệm CK sớm | **KPI/card**   | Tiết kiệm nếu trả sớm   | kpis.earlyPaymentSavings | UC-APA-001 | loading→loaded→error | — | EarlyPaymentSavings VO |
| Đến hạn 7 ngày  | **KPI/card**   | Phải trả trong 7 ngày   | kpis.dueIn7Days   | UC-APA-001 | loading→loaded→error | —         | PaymentSchedule VO     |

#### 6.1.4 Chip Filter (Bucket)

| Screen Item    | Type        | Domain Meaning        | DTO Field   | Use Case  | State    | Interaction | Trace           |
|---------------|-------------|-----------------------|-------------|-----------|----------|-------------|-----------------|
| Chip Tất cả   | **chip**    | Hiển thị tất cả       | bucket=null | UC-APA-004 | active   | Click → filter | APBuckets VO |
| Chip Trong hạn | **chip**   | Bucket CURRENT         | bucket=CURRENT | UC-APA-004 | —     | Click → filter | APBuckets VO |
| Chip 1–30     | **chip**    | Bucket PD1_30         | bucket=PD1_30 | UC-APA-004 | —     | Click → filter | APBuckets VO |
| Chip 31–60     | **chip**   | Bucket PD31_60        | bucket=PD31_60 | UC-APA-004 | —     | Click → filter | APBuckets VO |
| Chip 61–90     | **chip**   | Bucket PD61_90        | bucket=PD61_90 | UC-APA-004 | —     | Click → filter | APBuckets VO |
| Chip >90       | **chip**   | Bucket PD90P          | bucket=PD90P   | UC-APA-004 | —     | Click → filter | APBuckets VO |

#### 6.1.5 Payment Schedule Table

| Screen Item         | Type         | Domain Meaning             | DTO Field                    | Use Case  | State    | Interaction | Trace                |
|--------------------|--------------|---------------------------|------------------------------|-----------|----------|-------------|----------------------|
| Table              | **table**    | Danh sách thanh toán tuần  | paymentSchedule[]            | UC-APA-001 | loading→loaded→empty | — | PaymentSchedule VO |
| Nhà cung cấp      | table column | Tên nhà cung cấp          | paymentSchedule.supplierName  | —         | loaded   | —           | Supplier Entity     |
| Hợp đồng          | table column | Mã hợp đồng mua          | paymentSchedule.contractId    | —         | loaded   | —           | Contract Entity     |
| Hạn thanh toán     | table column | Ngày đến hạn              | paymentSchedule.dueDate       | —         | loaded   | —           | ScheduleItem VO     |
| Số tiền            | table column | Số tiền phải trả          | paymentSchedule.amount        | —         | loaded   | —           | Money VO            |
| % Trả sớm         | table column | % chiết khấu thanh toán   | paymentSchedule.earlyDiscountPct | —    | loaded   | —           | EarlyPayment VO    |
| Tiết kiệm được     | table column | Tiết kiệm nếu trả sớm     | paymentSchedule.savingAmount  | —         | loaded   | —           | EarlyPaymentSavings VO |
| Past-due row       | decoration   | Đánh dấu quá hạn          | paymentSchedule.isPastDue     | —         | loaded   | —           | Status decoration  |

#### 6.1.6 DPO Table

| Screen Item          | Type         | Domain Meaning               | DTO Field             | Use Case  | State    | Interaction | Trace            |
|---------------------|--------------|------------------------------|-----------------------|-----------|----------|-------------|------------------|
| Table               | **table**    | Chuỗi DPO theo tháng        | dpoSeries[]           | UC-APA-001 | loading→loaded | — | DPO VO series |
| Kỳ                 | table column | Tháng/kỳ báo cáo           | dpoSeries.period      | —         | loaded   | —           | ReportingPeriod VO |
| Kỳ trả nợ          | table column | Số ngày DPO                | dpoSeries.dpo         | —         | loaded   | —           | DPO VO          |
| Thay đổi           | table column | Thay đổi vs tháng trước    | dpoSeries.delta       | —         | loaded   | —           | Delta VO        |
| Cùng kỳ năm ngoái  | table column | DPO cùng kỳ năm trước      | dpoSeries.yoy        | —         | loaded   | —           | YoY VO          |
| Đã chứng thực      | table column | Trạng thái chứng thực kỳ   | dpoSeries.isCertified | —         | loaded   | —           | Certification VO |

#### 6.1.7 AP Aging Chart

| Screen Item          | Type      | Domain Meaning                   | DTO Field   | Use Case  | State    | Interaction   | Trace            |
|---------------------|-----------|---------------------------------|-------------|-----------|----------|---------------|------------------|
| Chart area          | **chart** | DPO line + AP aging stacked bar | chartData{} | UC-APA-001 | loading→loaded→error | Hover → tooltip | AP Aging VO    |
| Line: Kỳ trả nợ    | series    | DPO trend theo tháng            | chartData.dpo | —        | loaded   | Hover → value | DPO VO          |
| Bar: Trong hạn      | series    | AP trong hạn                   | chartData.current | —    | loaded   | Hover → value | APBuckets VO   |
| Bar: 1–30 ngày      | series    | AP quá hạn 1-30 ngày          | chartData.pd1_30 | —    | loaded   | Hover → value | APBuckets VO   |
| Bar: 31–60 ngày     | series    | AP quá hạn 31-60 ngày         | chartData.pd31_60 | —    | loaded   | Hover → value | APBuckets VO   |
| Bar: 61–90 ngày     | series    | AP quá hạn 61-90 ngày         | chartData.pd61_90 | —    | loaded   | Hover → value | APBuckets VO   |
| Bar: >90 ngày       | series    | AP quá hạn >90 ngày            | chartData.pd90p  | —    | loaded   | Hover → value | APBuckets VO   |

---

## 7. State Design

| State      | Trigger                        | UI Effect                                   |
|------------|--------------------------------|---------------------------------------------|
| INITIAL    | Screen load                    | Skeleton loaders                            |
| LOADING    | After initial render           | KPI strip skeleton, table skeleton, chart skeleton |
| LOADED     | Data received                  | Full content display                       |
| EMPTY      | No payment schedule this week  | Empty state: "Không có khoản đến hạn tuần này" |
| ERROR      | API failure                    | Error state: "Không thể tải dữ liệu" + retry |

---

## 8. Mock Data Consistency

- Company: `ABC` (cùng với HOM-001)
- Snapshot: `2026-06-30`
- Total AP: 8.2 tỷ VND
- DPO: 25 ngày
- DPO YoY: +3 ngày
- Early payment savings: 15 triệu VND
- Due in 7 days: 2.1 tỷ VND
- Buckets: current=6.2, pd1_30=0.8, pd31_60=0.5, pd61_90=0.3, pd90p=0.4 (tỷ VND)

---

## 9. Relationship Diagram

```
Company (root)
  └── AccountsPayable
        ├── TotalPayables (VO)
        ├── APBuckets (5 × VO)
        ├── DPO (VO)
        ├── EarlyPaymentSavings (VO)
        └── PaymentSchedule
              ├── Supplier (Entity)
              ├── Contract (Entity)
              └── ScheduleItem (VO)

Relationships:
  Company → AccountsPayable: 1:1
  AccountsPayable → PaymentSchedule: 1:N
  PaymentSchedule → Supplier: N:1
  PaymentSchedule → Contract: N:1
```
