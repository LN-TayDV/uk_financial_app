# APA-001 — Domain Design

> **Bounded Context**: Accounts Receivable Analysis (APAR)
> **Screen Type**: S2 — Analytical
> **Pattern**: R-fin-L-06 (AR Aging)
>
> Domain source: SPEC.md §1–14 + G3 bucket standard (APAR parent)

---

## 1. Domain Classification

| Thuộc tính          | Giá trị                                                      |
|---------------------|---------------------------------------------------------------|
| **Domain**          | Financial Decision Support                                      |
| **Bounded Context** | Accounts Receivable Analysis (APAR)                            |
| **Sub-domain**      | Strategic Finance · Cash Flow & Liquidity Management           |
| **Primary Entity**  | `Company` (root), `AccountsReceivable`, `Customer`, `Invoice` |
| **Purpose**         | Phân tích phải thu, đánh giá chất lượng thu, rủi ro tín dụng KH |

---

## 2. Ubiquitous Language

| Term                     | Loại         | Mô tả                                                          |
|--------------------------|--------------|----------------------------------------------------------------|
| **Phải thu**             | Entity       | Tổng số tiền khách hàng còn nợ công ty                   |
| **Tổng phải thu**       | Value Object | Tổng dư nợ phải thu tại một thời điểm (snapshot)       |
| **Kỳ thu tiền BQ (DSO)**| Value Object | Số ngày trung bình công ty thu được tiền từ KH           |
| **Chu kỳ tiền mặt (CCC)**| Value Object | Thời gian chuyển tiền thành tiền mặt: DSO + DIO − DPO   |
| **Tỷ lệ quá hạn**      | Value Object | Tỷ lệ nợ quá hạn trên tổng phải thu                   |
| **Tuổi nợ**             | Enum         | Thời gian tính từ ngày đến hạn đến hiện tại           |
| **Bucket AR**            | Enum         | Nhóm phân loại tuổi nợ: Trong hạn / 1-30 / 31-60 / 61-90 / >90 |
| **Khách hàng (KH)**      | Entity       | Đối tác mua hàng / dịch vụ của công ty                  |
| **Hóa đơn (HĐ)**        | Entity       | Chứng từ ghi nhận nợ của KH                              |
| **Ngày snapshot**        | Value Object | Thời điểm tính toán (as-of date)                        |
| **Kỳ báo cáo**          | Value Object | Kỳ tài chính (tháng/quý/năm)                              |
| **Chứng thực**          | Value Object | Trạng thái kỳ đã được chốt số hay chưa                  |
| **Hạn mức tín dụng**    | Value Object | Mức tín dụng tối đa được phép cho mỗi KH               |
| **DSO series**           | Value Object | Chuỗi DSO theo tháng (24 tháng)                          |

---

## 3. Business Rules / Invariants

### 3.1 Quy tắc nghiệp vụ chính

| ID            | Rule                                                                    | Severity  |
|---------------|-------------------------------------------------------------------------|-----------|
| BR-APA-001  | Tổng AR theo bucket = Tổng phải thu (±1 đồng).                    | CRITICAL  |
| BR-APA-002  | Bucket AR: Trong hạn + 1-30 + 31-60 + 61-90 + >90 = Tổng phải thu. | CRITICAL  |
| BR-APA-003  | DSO target ≤ 30 ngày; >45 → cảnh báo; >60 → nghiêm trọng.          | WARNING   |
| BR-APA-004  | CCC = DSO + DIO − DPO. Cần DIO từ inventory screen.                | BUSINESS  |
| BR-APA-005  | DSO chỉ tính trên các khoản trong hạn (CURRENT bucket).              | CRITICAL  |
| BR-APA-006  | KH vượt hạn mức (≥ CanhBaoDatPhanTram) → hàng đỏ trong grid.      | WARNING   |
| BR-APA-007  | asOf bucket = max(0, asOf − HanThanhToan). NULL nếu CURRENT → "—".   | BUSINESS  |
| BR-APA-008  | Kỳ phải được chứng thực mới hiển thị trên màn APAR.               | CRITICAL  |

### 3.2 DSO Formula

```text
DSO = (Tổng phải thu / Doanh thu trung bình ngày)
    = Σ(Tài khoản phải thu) / (Doanh thu 12 tháng / 365)
```

### 3.3 Overdue Rate Formula

```text
Tỷ lệ quá hạn = (PD1_30 + PD31_60 + PD61_90 + PD90P) / Tổng phải thu × 100%
```

### 3.4 CCC Formula

```text
CCC = DSO + DIO − DPO
DIO = Inventory / (Doanh thu / 365)
DPO = Phải trả / (Doanh thu / 365)
```

### 3.5 AR Aging Bucket Rules

```text
Bucket CURRENT:   days_past_due ≤ 0
Bucket PD1_30:    1 ≤ days_past_due ≤ 30
Bucket PD31_60:  31 ≤ days_past_due ≤ 60
Bucket PD61_90:  61 ≤ days_past_due ≤ 90
Bucket PD90P:     days_past_due > 90
```

---

## 4. Use Cases

| UC-ID        | Use Case                      | Actor          | Entry Point          | Screen Effect                           |
|--------------|-------------------------------|----------------|----------------------|----------------------------------------|
| UC-APA-001  | Xem phân tích phải thu      | CFO / KTT      | Nav → APA-001       | Hiển thị KPI, grid, bảng, chart      |
| UC-APA-002  | Đổi ngày snapshot            | CFO             | Date picker          | Reload KPI + grid theo ngày mới        |
| UC-APA-003  | Đổi dải thời gian (12M/24M)| CFO             | Range selector       | Reload chart DSO theo dải mới         |
| UC-APA-004  | Lọc AR theo bucket           | CFO             | Chip filter          | Filter grid + chart theo bucket        |
| UC-APA-005  | Lọc quá hạn (bỏ CURRENT)   | CFO             | Filter overdue btn   | Chip = PD* buckets                     |
| UC-APA-006  | Xuất Excel AR aging          | CFO / KTT       | Export button        | Download Excel AR aging                |
| UC-APA-007  | Xem giải thích DSO          | CFO / KTT       | Explain DSO btn      | Dialog giải thích DSO + cách tính     |
| UC-APA-008  | Xem dữ liệu nguồn          | KTT             | Source data link    | Navigate → DATA-04 (AR source)        |
| UC-APA-009  | Đưa AR vào kế hoạch CF     | CFO             | Feed CF button       | Navigate → CF-02, gửi AR projection  |

---

## 5. API Contract (Screen Mapping)

### 5.1 Request DTO

```typescript
interface ARAnalysisRequest {
    companyId: string
    asOf: string          // ISO date "2026-06-30"
    range: '12m' | '24m'
    bucket?: ARBucketType // filter
}
```

### 5.2 Result DTO / View Model

```typescript
interface ARAnalysisResponse {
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
        totalReceivables: number  // tỷ VND
        overdueRate: number      // %
        dso: number            // ngày
        dsoYoy: number        // ngày
        ccc: number           // ngày
    }
    arBuckets: {
        current: number
        pd1_30: number
        pd31_60: number
        pd61_90: number
        pd90p: number
    }
    agingGrid: Array<{
        id: string
        customerId: string
        customerName: string
        invoiceId: string
        issueDate: string     // ISO date
        dueDate: string      // ISO date
        outstanding: number  // triệu VND
        daysPastDue: number  // null if CURRENT
        bucket: ARBucketType
        creditLimit: number
        pctOfLimit: number   // outstanding / creditLimit × 100
        isOverLimit: boolean
    }>
    dsoSeries: Array<{
        period: string         // "2026-06"
        dso: number
        delta: number        // change vs previous
        yoy: number         // year-over-year
        isCertified: boolean
    }>
    chartData: {
        months: string[]
        dso: number[]
        current: number[]
        pd1_30: number[]
        pd31_60: number[]
        pd61_90: number[]
        pd90p: number[]
    }
}

type ARBucketType = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P'
```

### 5.3 API Endpoints

```http
GET /api/apar/ar/aging?companyId=ABC&asOf=2026-06-30&bucket=
→ ARAnalysisResponse

GET /api/analytics/series?companyId=ABC&seriesId=apar.dso&range=24m
→ DsoSeriesResponse

GET /api/analytics/matrix?companyId=ABC&metrics=DSO&grain=M&from=&to=
→ MetricsMatrixResponse

POST /api/apar/ar/feed-cf-forecast
Body: { companyId, agingProjection[] }
→ FeedResponse
```

---

## 6. Screen Mapping (Domain → Screen)

```text
DOMAIN (Financial Decision Support / APAR)
  ↓
Company Entity
  ↓
AccountsReceivable Entity
  ├── TotalReceivables VO (Tổng phải thu)
  ├── ARBuckets VO (5 bucket AR aging)
  ├── DSO VO (Kỳ thu tiền BQ)
  ├── OverdueRate VO (Tỷ lệ quá hạn)
  ├── CCC VO (Chu kỳ tiền mặt)
  └── DSOSeries VO (chuỗi DSO 24 tháng)
  ↓
Invoice Entity
  └── Customer Entity (Khách hàng)
  ↓
ARAnalysisResponse (View Model)
  ↓
APA-001 Screen
  ├── Header: Company name → Company.name
  ├── Criteria: asOf date → snapshot.date
  │           Range selector → range
  │           DSO range → range
  ├── KPI Strip: → kpis{} (Total / OverdueRate / DSO / CCC)
  ├── Chip filter: → ARBuckets filter
  ├── Aging Grid: → agingGrid[] (Invoice + Customer VO)
  ├── DSO Table: → dsoSeries[] (DSO series VO)
  └── AR Aging Chart: → chartData{} (AR Aging VO)
```

### 6.1 Screen Item Traceability

#### 6.1.1 Header Zone

| Screen Item   | Type      | Domain Meaning      | DTO Field        | Request DTO         | Use Case  | State    | Interaction | Trace              |
|--------------|-----------|---------------------|------------------|--------------------|-----------|----------|-------------|--------------------|
| Company name | text      | Tên công ty        | company.name     | —                  | UC-APA-001 | loaded   | —         | Entity → Display   |
| asOf date    | **input** | Chọn ngày tính toán | snapshot.date   | ARAnalysisRequest.asOf | UC-APA-002 | idle → selected | Change → reload | Query DTO → Reload |
| Range select  | **select**| Chọn dải 12M/24M  | —               | ARAnalysisRequest.range | UC-APA-003 | idle → selected | Change → reload | Query DTO → Reload |

#### 6.1.2 KPI Strip

| Screen Item      | Type         | Domain Meaning          | DTO Field           | Use Case  | State              | Interaction | Trace                    |
|----------------|--------------|------------------------|---------------------|-----------|--------------------|-------------|--------------------------|
| Tổng phải thu | **KPI/card** | Tổng dư nợ phải thu  | kpis.totalReceivables | UC-APA-001 | loading→loaded→error | —        | TotalReceivables VO     |
| Tỷ lệ quá hạn | **KPI/card** | Tỷ lệ nợ quá hạn    | kpis.overdueRate     | UC-APA-001 | loading→loaded→error | —        | OverdueRate VO          |
| DSO            | **KPI/card** | Số ngày thu tiền BQ   | kpis.dso            | UC-APA-001 | loading→loaded→error | —        | DSO VO                  |
| CCC            | **KPI/card** | Chu kỳ tiền mặt        | kpis.ccc            | UC-APA-001 | loading→loaded→error | —        | CCC VO (DSO+DIO−DPO)   |

#### 6.1.3 Chip Filter (Bucket)

| Screen Item   | Type     | Domain Meaning      | DTO Field          | Use Case  | State | Interaction      | Trace       |
|--------------|----------|--------------------|--------------------|-----------|-------|-----------------|-------------|
| Chip Tất cả  | **chip** | Hiển thị tất cả   | bucket=null        | UC-APA-004 | active | Click → filter | ARBuckets VO |
| Chip Trong hạn | **chip**| Bucket CURRENT      | bucket=CURRENT    | UC-APA-004 | —     | Click → filter | ARBuckets VO |
| Chip 1–30    | **chip** | Bucket PD1_30     | bucket=PD1_30     | UC-APA-004 | —     | Click → filter | ARBuckets VO |
| Chip 31–60    | **chip** | Bucket PD31_60    | bucket=PD31_60    | UC-APA-004 | —     | Click → filter | ARBuckets VO |
| Chip 61–90    | **chip** | Bucket PD61_90    | bucket=PD61_90    | UC-APA-004 | —     | Click → filter | ARBuckets VO |
| Chip >90      | **chip** | Bucket PD90P      | bucket=PD90P      | UC-APA-004 | —     | Click → filter | ARBuckets VO |

#### 6.1.4 Aging Grid

| Screen Item       | Type         | Domain Meaning              | DTO Field                 | Use Case  | State    | Interaction | Trace           |
|-----------------|--------------|---------------------------|---------------------------|-----------|----------|-------------|-----------------|
| Grid            | **table**    | Chi tiết nợ theo KH/HĐ   | agingGrid[]               | UC-APA-001 | loading→loaded | — | Invoice VO    |
| Khách hàng      | table column | Tên KH                    | agingGrid.customerName     | —         | loaded   | —          | Customer Entity |
| Hóa đơn        | table column | Mã hóa đơn              | agingGrid.invoiceId        | —         | loaded   | —          | Invoice Entity  |
| Ngày phát hành | table column | Ngày phát hành HĐ       | agingGrid.issueDate        | —         | loaded   | —          | Invoice VO      |
| Hạn thanh toán  | table column | Ngày đến hạn            | agingGrid.dueDate          | —         | loaded   | —          | Invoice VO      |
| Còn nợ          | table column | Số tiền còn nợ           | agingGrid.outstanding       | —         | loaded   | —          | Money VO        |
| Quá hạn         | table column | Số ngày quá hạn         | agingGrid.daysPastDue      | —         | loaded   | —          | DaysPastDue VO  |
| Bucket          | table column | Nhóm tuổi nợ            | agingGrid.bucket           | —         | loaded   | —          | ARBuckets VO    |
| % Hạn mức       | table column | % sử dụng hạn mức       | agingGrid.pctOfLimit       | —         | loaded   | —          | CreditLimit VO  |
| Over-limit row  | decoration   | Đánh dấu vượt hạn mức   | agingGrid.isOverLimit      | —         | loaded   | —          | BR-APA-006      |

#### 6.1.5 DSO Table

| Screen Item         | Type         | Domain Meaning             | DTO Field            | Use Case  | State    | Interaction | Trace          |
|-------------------|--------------|--------------------------|-----------------------|-----------|----------|-------------|----------------|
| Table             | **table**    | Chuỗi DSO theo tháng    | dsoSeries[]           | UC-APA-001 | loading→loaded | — | DSO VO series |
| Kỳ               | table column | Tháng/kỳ báo cáo        | dsoSeries.period      | —         | loaded   | —          | ReportingPeriod VO |
| DSO               | table column | Số ngày DSO            | dsoSeries.dso         | —         | loaded   | —          | DSO VO        |
| Δ                 | table column | Thay đổi vs tháng trước | dsoSeries.delta       | —         | loaded   | —          | Delta VO      |
| YoY               | table column | DSO cùng kỳ năm trước  | dsoSeries.yoy        | —         | loaded   | —          | YoY VO       |
| Đã chứng thực    | table column | Trạng thái chứng thực   | dsoSeries.isCertified | —         | loaded   | —          | Certification VO |

#### 6.1.6 AR Aging Chart

| Screen Item     | Type      | Domain Meaning                | DTO Field   | Use Case  | State    | Interaction   | Trace         |
|---------------|-----------|------------------------------|-------------|-----------|----------|---------------|---------------|
| Chart area    | **chart** | DSO line + AR aging stacked bar | chartData{} | UC-APA-001 | loading→loaded→error | Hover → tooltip | AR Aging VO |
| Line: DSO     | series    | DSO trend theo tháng        | chartData.dso | —        | loaded   | Hover → value | DSO VO       |
| Bar: Trong hạn | series   | AR trong hạn               | chartData.current | —    | loaded   | Hover → value | ARBuckets VO |
| Bar: 1–30 ngày | series   | AR quá hạn 1-30 ngày       | chartData.pd1_30 | —    | loaded   | Hover → value | ARBuckets VO |
| Bar: 31–60 ngày | series  | AR quá hạn 31-60 ngày      | chartData.pd31_60 | —    | loaded   | Hover → value | ARBuckets VO |
| Bar: 61–90 ngày | series  | AR quá hạn 61-90 ngày      | chartData.pd61_90 | —    | loaded   | Hover → value | ARBuckets VO |
| Bar: >90 ngày   | series  | AR quá hạn >90 ngày         | chartData.pd90p  | —    | loaded   | Hover → value | ARBuckets VO |

---

## 7. State Design

| State      | Trigger           | UI Effect                               |
|------------|-------------------|-----------------------------------------|
| INITIAL    | Screen load       | Skeleton loaders                        |
| LOADING    | After initial render | KPI skeleton, grid skeleton, chart skeleton |
| LOADED     | Data received     | Full content display                    |
| EMPTY      | No AR data        | Empty state: "Chưa nạp phải thu mở"   |
| ERROR      | API failure       | Error state + retry button              |
| STALE      | Snapshot >3 ngày | Stale badge on snapshot               |

---

## 8. Mock Data Consistency

- Company: `ABC` (cùng với HOM-001, APA-002)
- Snapshot: `2026-06-30`
- Total AR: 10.5 tỷ VND
- Overdue Rate: 28.6%
- DSO: 32 ngày, YoY: +4 ngày
- CCC: 58 ngày (DSO 32 + DIO 45 − DPO 19)
- Buckets: current=7.5, pd1_30=1.2, pd31_60=0.8, pd61_90=0.5, pd90p=0.5 (tỷ VND)
