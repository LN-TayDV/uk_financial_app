# APA-001 — Domain Design

**Screen:** APA-001 — AR Aging (Phân tích phải thu)
**Bounded Context:** Accounts Receivable Analysis (APAR)
**Source:** `APA-001-AR-Aging-DSO-Research-and-Domain-Decisions.md` (2026-09-27)
**VAS Domain Trace:** VAS §B-5 — APAR aligns with VAS TT 133/2016 receivable accounting (VAS 01, VAS 10, VAS 23). DSO = Days Sales Outstanding per Damodaran BC-14.

---

## §1. Bounded Context & Sub-domain

| Thuộc tính | Giá trị |
|---|---|
| **Domain** | Financial Decision Support |
| **Bounded Context** | Accounts Receivable Analysis (APAR) |
| **Sub-domain** | Strategic Finance · Cash Flow & Liquidity Management |
| **Subdomain Type** | Core |
| **Business Logic Pattern** | Domain Model |
| **Architecture** | Layered |
| **Grain** | `AROpenItem` / Invoice — entity chính của AR Aging Grid, không phải Customer |
| **Screen Type** | S2 — Analytical |
| **Pattern** | R-fin-L-06 (AR Aging) |
| **Parent Screen** | PFL-001 (Portfolio List) |
| **Screen Mapping** | PFL-001 → APA-001 (AR aging) |

---

## §2. Domain Events

| Event | Description | Published By | Consumed By |
|---|---|---|---|
| `PortfolioSelected` | User selects a company/portfolio context for AR analysis | APA-001 | APA-001 (triggers load) |
| `AgingSnapshotLoaded` | AR aging snapshot has been computed and is ready | APA-001 (BE) | APA-001 (FE triggers UI update) |
| `BucketFiltered` | User changed the bucket chip filter | APA-001 (FE) | APA-001 (FE re-filters grid) |
| `PeriodChanged` | User changed the DSO range (12M/24M) or asOf date | APA-001 (FE) | APA-001 (BE reloads series) |
| `ExportTriggered` | User requested Excel export of AR aging data | APA-001 (FE) | — |
| `PaymentReceived` | Receipt recorded for a customer (from APA-003) | APA-003 | APA-001 (recalculate aging, close open items) |
| `ARItemFullySettled` | An invoice is fully paid and closed | APA-003 | APA-001 (remove from grid) |
| `ARItemPartiallySettled` | A partial payment was applied to an invoice | APA-003 | APA-001 (update openAmount, recalculate bucket) |

---

## §3. Core Domain Concepts

| Concept | Description | Consistent with Parent |
|---|---|---|
| `AROpenItem` | Một dòng AR — grain của AR Aging Grid, không phải Customer. Mỗi dòng = một hóa đơn chưa thanh toán hoặc còn dư nợ. | Consistent — aligns with PFL-001 grain definition |
| `AccountsReceivable` | Tập hợp phải thu tại một thời điểm. Aggregate chứa tất cả AROpenItem đang mở. | Consistent |
| `TotalReceivables` | Tổng dư nợ phải thu — derived: Σ(5 buckets). Đơn vị: tỷ VND. | Consistent |
| `DSO` | Days Sales Outstanding = avg_AR / credit_sales × days_in_period. Đơn vị: ngày. | Consistent — Damodaran BC-14 convention |
| `DSOSeries` | Chuỗi DSO theo tháng (12M/24M). Mỗi data point = một tháng với DSO tương ứng. | Consistent |
| `CCC` | Cash Conversion Cycle = DSO + DIO − DPO (DPO là negative term). Đơn vị: ngày. | Consistent — Damodaran BC-14 |
| `OverdueRate` | Tỷ lệ quá hạn = Σ(PD* buckets) / totalReceivables × 100. Đơn vị: %. | Consistent |
| `DaysPastDue` | days_past_due = as_of_date − due_date. Giữ giá trị âm cho CURRENT bucket (dpd ≤ 0). | Consistent |
| `Customer` | Khách hàng — dimension để group AROpenItem, không phải grain. | Consistent with PFL-001 |
| `Invoice` | Chứng từ ghi nhận nợ của khách hàng. Entity trong PFL-001 context. | Consistent — consumed from parent |

---

## §4. Value Objects

### ARBucket (Enum)

| Value | Label VN | Min DPD | Max DPD |
|---|---|---|---|
| `CURRENT` | Trong hạn | −∞ | 0 |
| `PD1_30` | 1–30 ngày quá hạn | 1 | 30 |
| `PD31_60` | 31–60 ngày quá hạn | 31 | 60 |
| `PD61_90` | 61–90 ngày quá hạn | 61 | 90 |
| `PD90P` | Trên 90 ngày quá hạn | 91 | +∞ |

### CreditLimitStatus (Enum)

| Value | Label VN | Condition |
|---|---|---|
| `WITHIN_LIMIT` | Trong hạn mức | utilization < warningPct |
| `NEAR_LIMIT` | Gần hạn mức | utilization ≥ warningPct && < 100% |
| `OVER_LIMIT` | Vượt hạn mức | utilization ≥ 100% |
| `UNKNOWN` | Không rõ | creditLimit is null |

### DataFreshness (Enum)

| Value | Label VN | Condition |
|---|---|---|
| `FRESH` | Dữ liệu tươi | snapshot ≤ 1 business day after as_of |
| `WARNING` | Dữ liệu cũ | snapshot > 1 business day after as_of |
| `STALE` | Dữ liệu lỗi thời | snapshot > 2 business days after as_of |
| `FAILED` | Snapshot thất bại | snapshot generation thất bại |
| `NO_DATA` | Không có dữ liệu | chưa có snapshot |

### CertStatus (Enum — ASSUMPTION)

> Research §6: CERT không phải metric chuẩn AR/DSO. **Để TBD. Không mock data.**

| Value | Label VN | Notes |
|---|---|---|
| `UNVERIFIED` | Chưa xác minh | Default TBD |
| `VERIFIED` | Đã xác minh | TBD |
| `PARTIALLY_VERIFIED` | Xác minh một phần | TBD |
| `REJECTED` | Bị từ chối | TBD |
| `TBD` | Cần xác định | Not implemented — do not mock |

---

## §5. Entity & Aggregate Root

### AROpenItem (Grain — Entity)

Mỗi dòng AR trong Aging Grid tương ứng một AROpenItem.

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `id` | UUID | PK | |
| `customerId` | UUID | FK → Partner.id (CUSTOMER) | from APA-101 |
| `customerName` | String | NOT NULL | Denormalized from Partner |
| `invoiceId` | UUID | FK | Internal reference |
| `invoiceNumber` | String | NOT NULL | External invoice number |
| `issueDate` | LocalDate | NOT NULL | Ngày phát hành hóa đơn |
| `dueDate` | LocalDate | NOT NULL | Hạn thanh toán |
| `asOfDate` | LocalDate | NOT NULL | Ngày snapshot (as_of_date) |
| `openAmount` | MonetaryAmount | NOT NULL | Số tiền còn nợ (VND) |
| `daysPastDue` | number \| null | nullable | null nếu CURRENT (dpd ≤ 0) |
| `bucket` | ARBucket | NOT NULL | Derived from daysPastDue |
| `creditLimit` | MonetaryAmount \| null | nullable | From APA-101 Partner |
| `creditLimitUtilizationPct` | number \| null | nullable | openAmount / creditLimit × 100 |
| `creditLimitStatus` | CreditLimitStatus | NOT NULL | OVER_LIMIT rows rendered red (BR-006) |
| `snapshotAt` | Timestamp | NOT NULL | Khi snapshot được tạo |
| `dataFreshness` | DataFreshness | NOT NULL | |

### AccountsReceivable (Aggregate Root)

Tập hợp tất cả AROpenItem mở tại một thời điểm cho một công ty.

| Field | Type | Notes |
|---|---|---|
| `companyId` | UUID | FK → Company |
| `asOfDate` | LocalDate | Ngày phân tích |
| `openItems` | AROpenItem[] | Tất cả dòng mở |
| `totalReceivables` | MonetaryAmount | Σ(openItems.openAmount) = Σ(buckets) |
| `kpis` | ARAgingKPIs | Computed from openItems |
| `snapshotAt` | Timestamp | |
| `dataFreshness` | DataFreshness | |

---

## §6. Business Rules & Invariants

### §6.1 Core Rules

| ID | Rule | Type |
|---|---|---|
| BR-001 | Σ(5 buckets) = totalReceivables (±1₫) | CRITICAL Invariant |
| BR-002 | days_past_due = as_of_date − due_date (giữ giá trị âm cho CURRENT bucket) | CRITICAL Invariant |
| BR-003 | Bucket CURRENT khi dpd ≤ 0; PD1_30: 1–30; PD31_60: 31–60; PD61_90: 61–90; PD90P: ≥91 | CRITICAL Bucket Assignment |
| BR-004 | credit_limit_status = OVER_LIMIT khi utilization ≥ 100% | CRITICAL Status |
| BR-005 | utilization = open_amount / effective_credit_limit × 100 | BUSINESS Calculation |
| BR-006 | Row đỏ khi credit_limit_status = OVER_LIMIT (NOT khi overdue) | CRITICAL Rendering |
| BR-007 | overdue_rate = Σ(PD* buckets) / totalReceivables × 100 | BUSINESS Calculation |
| BR-008 | dso = average_ar / net_credit_sales × days_in_period | BUSINESS Calculation |
| BR-009 | ccc = dso + external_dio − external_dpo (DPO là negative term; consume Inventory + AP domains) | BUSINESS Calculation |
| BR-010 | "Lọc quá hạn" = multi-select PD* buckets, bỏ CURRENT | BUSINESS Filter |

### §6.2 Stale Snapshot Rules

| ID | Rule | Type |
|---|---|---|
| BR-011 | FRESH: snapshot ≤ 1 business day after as_of | BUSINESS Data Quality |
| BR-012 | WARNING: snapshot > 1 business day after as_of | BUSINESS Data Quality |
| BR-013 | STALE: snapshot > 2 business days after as_of | BUSINESS Data Quality |
| BR-014 | FAILED: snapshot generation thất bại | BUSINESS Data Quality |
| BR-015 | NO_DATA: chưa có snapshot | BUSINESS Data Quality |

### §6.3 CERT — ASSUMPTION

> Research §6: CERT không phải metric chuẩn AR/DSO. **Để TBD. Không mock data.**

---

## §7. Domain State (LOCKED Scenario)

| State | Trigger | UI Effect |
|---|---|---|
| `INITIAL` | Screen load — before any data request | Skeleton loaders for KPI strip + grid |
| `LOADING` | After first render — data request in-flight | KPI + grid + chart skeletons |
| `LOADED` | Data received successfully | Full content: KPIs, aging grid, DSO table, chart |
| `EMPTY` | No AROpenItem data for selected company/period | Empty state: "Chưa nạp phải thu mở" |
| `ERROR` | API failure (network, server error) | Error banner + retry button |
| `STALE` | snapshot > 2 business days after as_of_date | Stale badge on snapshot indicator |

---

## §8. Domain Service

### ARAgingService

```typescript
class ARAgingService {
    /** UC-01: Get full AR aging analysis for a company */
    getARAging(request: ARAgingRequest): ARAgingResponse;

    /** UC-03: Get DSO series (12M/24M) */
    getDSOSeries(companyId: string, range: '12m' | '24m'): DSOSeries[];

    /** UC-01: Calculate CCC = DSO + DIO − DPO (consume Inventory + AP domains) */
    getCCC(companyId: string, asOf: string): number;

    /** UC-02: Reload aging when asOf date changes */
    reloadAging(request: ARAgingRequest): ARAgingResponse;
}

interface ARAgingRequest {
    companyId: string;
    asOf: string;                 // ISO date "2026-09-27"
    range: '12m' | '24m';
    bucket?: ARBucketType[];     // multi-select filter
}

interface ARAgingResponse {
    company: { companyId: string; name: string };
    snapshot: {
        date: string;
        generatedAt: string;
        dataFreshness: DataFreshnessType;
    };
    kpis: {
        totalReceivables: number;     // tỷ VND
        overdueRate: number;          // %
        dso: number;                  // ngày
        dsoYoy: number;               // ngày
        ccc: number;                  // ngày
    };
    buckets: {
        current: number;
        pd1_30: number;
        pd31_60: number;
        pd61_90: number;
        pd90p: number;
    };
    openItems: AROpenItem[];
    dsoSeries: DSOSeries[];
    chartData: ChartData;
}
```

### API Endpoints

```http
GET /api/apar/ar/aging?companyId=&asOf=&range=&bucket[]=
→ ARAgingResponse
```

---

## §9. Data Lineage

### §6.1 Screen Item Traceability

#### §6.1.1 Header Zone

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Company name | text | Company.name | — | UC-01 | — | — |
| asOf date | input | snapshot.date | ARAgingRequest.asOf | UC-02 | idle→selected | Change → reload |
| DSO range | select | — | ARAgingRequest.range | UC-03 | idle→selected | Change → reload |

#### §6.1.2 KPI Strip

| Screen Item | Type | Domain | DTO Field | Use Case | State |
|---|---|---|---|---|---|
| Tổng phải thu | KPI/card | TotalReceivables | kpis.totalReceivables | UC-01 | loaded |
| Tỷ lệ quá hạn | KPI/card | OverdueRate | kpis.overdueRate | UC-01 | loaded |
| DSO | KPI/card | DSO | kpis.dso | UC-01 | loaded |
| CCC | KPI/card | CCC | kpis.ccc | UC-01 | loaded |

#### §6.1.3 Stale Indicator

| Screen Item | Type | Domain | DTO Field | Use Case | State |
|---|---|---|---|---|---|
| Stale badge | badge | DataFreshness | snapshot.dataFreshness | UC-01 | loaded |
| asOf display | text | snapshot.date | snapshot.date | UC-01 | loaded |
| Generated at | text | snapshot.generatedAt | snapshot.generatedAt | UC-01 | loaded |

#### §6.1.4 Chip Filter

| Screen Item | Type | Domain | DTO Field | Use Case | Interaction |
|---|---|---|---|---|---|
| Chip Tất cả | chip | ARBucket[]=null | — | UC-04 | Click → filter |
| Chip Trong hạn | chip | ARBucket=CURRENT | — | UC-04 | Click → filter |
| Chip 1–30 | chip | ARBucket=PD1_30 | — | UC-04 | Click → filter |
| Chip 31–60 | chip | ARBucket=PD31_60 | — | UC-04 | Click → filter |
| Chip 61–90 | chip | ARBucket=PD61_90 | — | UC-04 | Click → filter |
| Chip >90 | chip | ARBucket=PD90P | — | UC-04 | Click → filter |

#### §6.1.5 AR Aging Grid

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Grid | table | AROpenItem[] | openItems[] | UC-01 | loaded | — |
| Khách hàng | col | Customer.name | openItems.customerName | — | loaded | — |
| Hóa đơn | col | Invoice.id | openItems.invoiceId | — | loaded | — |
| Ngày PH | col | Invoice.issueDate | openItems.issueDate | — | loaded | — |
| Hạn TT | col | Invoice.dueDate | openItems.dueDate | — | loaded | — |
| Còn nợ | col | Money | openItems.openAmount | — | loaded | — |
| Quá hạn | col | DaysPastDue | openItems.daysPastDue | — | loaded | Hiển thị "—" nếu CURRENT |
| Bucket | col | ARBucket | openItems.bucket | — | loaded | Badge |
| % HM | col | utilization% | openItems.creditLimitUtilizationPct | — | loaded | — |
| Trạng thái | col | DataFreshness | openItems.dataFreshness | — | loaded | Badge |
| Over-limit row | decoration | BR-006 | creditLimitStatus=OVER_LIMIT | — | loaded | Row đỏ |
| Row click | NAVIGATION | AROpenItem | openItems[id] | UC-09 | loaded | Drill → Invoice Detail |

#### §6.1.6 DSO Table

| Screen Item | Type | Domain | DTO Field | Use Case |
|---|---|---|---|---|
| Table | table | DSOSeries[] | dsoSeries[] | UC-01 |
| Kỳ | col | period | dsoSeries.period | — |
| DSO | col | dso_days | dsoSeries.dsoDays | — |
| Δ | col | deltaVsPrevMonth | dsoSeries.deltaVsPrevMonth | — |
| YoY | col | deltaVsLastYear | dsoSeries.deltaVsLastYear | — |
| CERT | col | CertStatus (TBD) | dsoSeries.certStatus | — |

#### §6.1.7 Chart

| Screen Item | Type | Domain | DTO Field | Use Case |
|---|---|---|---|---|
| Stacked bar | chart | ARBuckets[] | chartData | UC-01 |
| DSO line | chart | DSOSeries[] | chartData.dso | UC-01 |

## §36B Canonical Checklist

| # | Checklist Item | Status |
|---|---|---|
| 1 | Bounded Context — Accounts Receivable Analysis (APAR) | PASS |
| 2 | Sub-domain — Strategic Finance · Cash Flow & Liquidity Management (Core) | PASS |
| 3 | Business Logic Pattern — Domain Model | PASS |
| 4 | Entity & Aggregate Root — AROpenItem, AccountsReceivable | PASS |
| 5 | Value Objects — ARBucket, CreditLimitStatus, DataFreshness, CertStatus | PASS |
| 6 | Domain Services — ARAgingService.getARAging, getDSOSeries, getCCC | PASS |
| 7 | Domain Events — 8 events defined (PortfolioSelected, AgingSnapshotLoaded, BucketFiltered, PeriodChanged, ExportTriggered, PaymentReceived, ARItemFullySettled, ARItemPartiallySettled) | PASS |
| 8 | Business Rules — BR-001 through BR-015 (bucket invariant, DSO, CCC, stale thresholds) | PASS |
| 9 | Domain State — State machine (INITIAL/LOADING/LOADED/EMPTY/ERROR/STALE) | PASS |
| 10 | Data Lineage — consumes APA-101, Inventory, AP, APA-003; feeds CF-02, HOM-001 | PASS |
| 11 | Screen Traceability — §6.1 with subsections §6.1.1 through §6.1.7 | PASS |
| 12 | Algorithm Index — §10 with ALGO-APA-001 through ALGO-APA-003 | PASS |

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | APA-101 | Partner, CreditLimit | — | Inventory (DIO) |
| Same | APA-001 | AROpenItem, AccountsReceivable | Partner | — |
| Downstream | APA-003 | — | AROpenItem | CAS (cash inflow) |

## §6.3 I18N Key Coverage

| Prefix | Keys | Count |
|---|---|---|
| `apa_001_` | header, title, asOf, DSO range | 4 |
| `apa_001_kpi_` | totalReceivables, overdueRate, dso, ccc, dsoYoy | 5 |
| `apa_001_bucket_` | current, pd1_30, pd31_60, pd61_90, pd90p, all | 6 |
| `apa_001_column_` | customer, invoice, issueDate, dueDate, openAmount, daysPastDue, bucket, creditUtil, status | 9 |
| `apa_001_filter_` | all, overdue, within term | 3 |
| `apa_001_dso_` | period, dsoDays, delta, yoy, cert | 5 |
| `apa_001_error_` | empty, error, retry, stale | 4 |
| `apa_001_btn_` | export, refresh | 2 |
| `apa.bucket._` | current, pd1_30, pd31_60, pd61_90, pd90p (shared) | 5 |
| `apa.freshness._` | fresh, warning, stale, failed, noData (shared) | 5 |
| **Total** | | **48 keys** |

---

## §10. Service Algorithm Index

| ALGO-ID | Algorithm | Input | Output | Provenance |
|---|---|---|---|---|
| `ALGO-APA-001` | getARAging | ARAgingRequest (companyId, asOf, range, bucket[]) | ARAgingResponse (KPIs, buckets, openItems, chartData) | Damodaran BC-14 AR aging |
| `ALGO-APA-002` | getDSOSeries | companyId, range (12m/24m) | DSOSeries[] (period, dsoDays, deltaVsPrevMonth, deltaVsLastYear) | Damodaran BC-14 DSO |
| `ALGO-APA-003` | getCCC | companyId, asOf | number (days) | Damodaran BC-14: CCC = DSO + DIO − DPO |
