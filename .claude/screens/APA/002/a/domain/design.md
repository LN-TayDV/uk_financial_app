# APA-002 — Domain Design

**Screen:** APA-002 — AP Aging + DPO + Payment Schedule (Phân tích phải trả)
**Bounded Context:** Accounts Payable Analysis (APAR)
**Source:** `APA-002-AP-Aging-DPO-Payment-Schedule-Research-and-Domain-Decisions.md` (2026-09-27)
**VAS Domain Trace:** VAS §B-5 — APAR aligns with VAS TT 133/2016 payable accounting (VAS 01, VAS 10). DPO = Days Payable Outstanding per Damodaran BC-14.

---

## §1. Bounded Context & Sub-domain

| Thuộc tính | Giá trị |
|---|---|
| **Domain** | Financial Decision Support |
| **Bounded Context** | Accounts Payable Analysis (APAR) |
| **Sub-domain** | Strategic Finance · Cash Flow & Liquidity Management |
| **Subdomain Type** | Core |
| **Business Logic Pattern** | Domain Model |
| **Architecture** | Layered |
| **Grain** | `APOpenItem` / Invoice — entity chính của AP Aging, không phải Supplier |
| **Screen Type** | S2-S3 — Analytical + Schedule |
| **Pattern** | R-fin-L-06 (AP Aging) + R-fin-L-13 (Payment Schedule) |
| **Parent Screen** | PFL-001 (Portfolio List) |
| **Screen Mapping** | PFL-001 → APA-002 (AP aging) |

---

## §2. Domain Events

| Event | Description | Published By | Consumed By |
|---|---|---|---|
| `PortfolioSelected` | User selects a company/portfolio context for AP analysis | APA-002 | APA-002 (triggers load) |
| `APSnapshotLoaded` | AP aging snapshot has been computed and is ready | APA-002 (BE) | APA-002 (FE triggers UI update) |
| `ScheduleLoaded` | Weekly payment schedule has been loaded | APA-002 (BE) | APA-002 (FE updates schedule table) |
| `BucketFiltered` | User changed the bucket chip filter | APA-002 (FE) | APA-002 (FE re-filters grid/schedule) |
| `FeedCFRequested` | User triggered feed to Cash Flow Forecast | APA-002 (FE) | CF-02 (receives payment schedule) |
| `ExportTriggered` | User requested Excel/PDF export | APA-002 (FE) | — |

---

## §3. Core Domain Concepts

| Concept | Description | Consistent with Parent |
|---|---|---|
| `APOpenItem` | Một dòng AP — grain của AP Aging, không phải Supplier. Mỗi dòng = một hóa đơn chưa thanh toán. | Consistent with PFL-001 grain definition |
| `AccountsPayable` | Tập hợp phải trả tại một thời điểm. Aggregate chứa tất cả APOpenItem đang mở. | Consistent |
| `TotalPayables` | Tổng dư nợ phải trả — derived: Σ(5 buckets). Đơn vị: tỷ VND. | Consistent |
| `DPO` | Days Payable Outstanding = avg_AP / cost_of_sales × days_in_period. Đơn vị: ngày. | Consistent — Damodaran BC-14 convention |
| `DPO_series` | Chuỗi DPO theo tháng (12M/24M). Mỗi data point = một tháng với DPO tương ứng. | Consistent |
| `EarlyPaymentSavings` | Tiết kiệm nếu trả trước hạn với chiết khấu thanh toán sớm. = Σ(amount × discount% × days_saved / 365). | Consistent |
| `PaymentSchedule` | Lịch thanh toán tuần — tập hợp các khoản phải trả đến hạn trong 1 tuần. | Consistent |
| `ScheduleItem` | Một khoản phải trả cụ thể trong PaymentSchedule. | Consistent |
| `Supplier` | Nhà cung cấp — dimension để group APOpenItem, không phải grain. | Consistent with PFL-001 |
| `Contract` | Hợp đồng mua — thỏa thuận thanh toán với NCC, xác định early discount. | Consistent — consumed from parent |

---

## §4. Value Objects

### APBucket (Enum)

| Value | Label VN | Min DPD | Max DPD |
|---|---|---|---|
| `CURRENT` | Trong hạn | −∞ | 0 |
| `PD1_30` | 1–30 ngày quá hạn | 1 | 30 |
| `PD31_60` | 31–60 ngày quá hạn | 31 | 60 |
| `PD61_90` | 61–90 ngày quá hạn | 61 | 90 |
| `PD90P` | Trên 90 ngày quá hạn | 91 | +∞ |

### DataFreshness (Enum)

| Value | Label VN | Condition |
|---|---|---|
| `FRESH` | Dữ liệu tươi | snapshot ≤ 1 business day after as_of |
| `WARNING` | Dữ liệu cũ | snapshot > 1 business day after as_of |
| `STALE` | Dữ liệu lỗi thời | snapshot > 2 business days after as_of |
| `FAILED` | Snapshot thất bại | snapshot generation thất bại |
| `NO_DATA` | Không có dữ liệu | chưa có snapshot |

### CertStatus (Enum — ASSUMPTION)

> Research §5: CERT không phải metric chuẩn AP. **Để TBD. Không mock data.**

| Value | Label VN | Notes |
|---|---|---|
| `UNVERIFIED` | Chưa xác minh | Default TBD |
| `VERIFIED` | Đã xác minh | TBD |
| `PARTIALLY_VERIFIED` | Xác minh một phần | TBD |
| `REJECTED` | Bị từ chối | TBD |
| `TBD` | Cần xác định | Not implemented — do not mock |

---

## §5. Entity & Aggregate Root

### APOpenItem (Grain — Entity)

Mỗi dòng AP trong Aging Grid tương ứng một APOpenItem.

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `id` | UUID | PK | |
| `supplierId` | UUID | FK → Partner.id (SUPPLIER) | from APA-101 |
| `supplierName` | String | NOT NULL | Denormalized from Partner |
| `invoiceId` | UUID | FK | Internal reference |
| `invoiceNumber` | String | NOT NULL | External invoice number |
| `issueDate` | LocalDate | NOT NULL | Ngày phát hành hóa đơn |
| `dueDate` | LocalDate | NOT NULL | Hạn thanh toán |
| `asOfDate` | LocalDate | NOT NULL | Ngày snapshot |
| `openAmount` | MonetaryAmount | NOT NULL | Số tiền còn nợ (VND) |
| `daysPastDue` | number \| null | nullable | null nếu CURRENT |
| `bucket` | APBucket | NOT NULL | Derived from daysPastDue |
| `earlyDiscountPct` | number \| null | nullable | % chiết khấu sớm (từ contract) |
| `earlyDiscountAmount` | MonetaryAmount \| null | nullable | Tiền chiết khấu sớm |
| `paymentTerms` | String | NOT NULL | E.g., "Net 30", "2/10 Net 30" |
| `contractId` | UUID \| null | nullable | FK → Contract |
| `snapshotAt` | Timestamp | NOT NULL | |
| `dataFreshness` | DataFreshness | NOT NULL | |

### PaymentSchedule (Entity)

Lịch thanh toán tuần — tập hợp các ScheduleItem đến hạn trong một tuần.

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `week` | String | ISO week "2026-W26" | |
| `companyId` | UUID | NOT NULL | |
| `items` | ScheduleItem[] | NOT NULL | Các khoản phải trả trong tuần |
| `totalDue` | MonetaryAmount | NOT NULL | Σ(items.amount) |
| `totalEarlyPaymentSavings` | MonetaryAmount | NOT NULL | Σ(items.savingAmount) |
| `pastDueCount` | number | NOT NULL | items where isPastDue = true |

### ScheduleItem (Value Object / Embedded Entity)

| Field | Type | Notes |
|---|---|---|
| `id` | UUID | |
| `supplierId` | UUID | from APA-101 |
| `supplierName` | String | Denormalized |
| `contractId` | UUID \| null | Nullable |
| `dueDate` | LocalDate | |
| `asOfDate` | LocalDate | |
| `amount` | MonetaryAmount | |
| `paymentTerms` | String | |
| `earlyDiscountPct` | number \| null | |
| `earlyDiscountAvailable` | boolean | Còn trong window chiết khấu? |
| `savingAmount` | MonetaryAmount \| null | Tiết kiệm nếu trả sớm |
| `daysToEarlyDiscount` | number \| null | Số ngày còn lại để được CK |
| `isPastDue` | boolean | Quá hạn? |
| `bucket` | APBucket | |

---

## §6. Business Rules & Invariants

### §6.1 Core Rules

| ID | Rule | Type |
|---|---|---|
| BR-001 | Σ(5 buckets) = totalPayables (±1₫) | CRITICAL Invariant |
| BR-002 | days_past_due = as_of_date − due_date (giữ giá trị âm cho CURRENT bucket) | CRITICAL Invariant |
| BR-003 | Bucket CURRENT khi dpd ≤ 0; PD1_30: 1–30; PD31_60: 31–60; PD61_90: 61–90; PD90P: ≥91 | CRITICAL Bucket Assignment |
| BR-004 | early_payment_savings = Σ(amount × discount% × days_saved / 365) | BUSINESS Calculation |
| BR-005 | due_in_7_days = Σ(amount) WHERE due_date ∈ [as_of, as_of + 7] | BUSINESS Calculation |
| BR-006 | DPO = average_ap / cost_of_sales × days_in_period | BUSINESS Calculation |
| BR-007 | DPO target ≤ 30 ngày; >45 → cảnh báo | WARNING Threshold |
| BR-008 | CK sớm chỉ áp dụng với khoản có contract/payment_terms quy định % | BUSINESS Rule |
| BR-009 | "Lọc quá hạn" = multi-select PD* buckets, bỏ CURRENT | BUSINESS Filter |
| BR-010 | Past-due schedule items rendered with visual indicator | CRITICAL Rendering |

### §6.2 Stale Snapshot Rules

| ID | Rule | Type |
|---|---|---|
| BR-011 | FRESH: snapshot ≤ 1 business day after as_of | BUSINESS Data Quality |
| BR-012 | WARNING: snapshot > 1 business day after as_of | BUSINESS Data Quality |
| BR-013 | STALE: snapshot > 2 business days after as_of | BUSINESS Data Quality |
| BR-014 | FAILED: snapshot generation thất bại | BUSINESS Data Quality |
| BR-015 | NO_DATA: chưa có snapshot | BUSINESS Data Quality |

### §6.3 Feed Rules

| ID | Rule | Type |
|---|---|---|
| BR-016 | Feed CF-02: gửi schedule data, không tạo lệnh chi | CRITICAL Cross-Domain |
| BR-017 | CCC = DSO + DIO − DPO (DPO là negative term; consume Inventory + AR domains) | BUSINESS Calculation |

### §6.4 CERT — ASSUMPTION

> Research §5: CERT không phải metric chuẩn AP. **Để TBD. Không mock data.**

---

## §7. Domain State (LOCKED Scenario)

| State | Trigger | UI Effect |
|---|---|---|
| `INITIAL` | Screen load — before any data request | Skeleton loaders for KPI strip + grid |
| `LOADING` | After first render — data request in-flight | KPI + schedule table + chart skeletons |
| `LOADED` | Data received successfully | Full content: KPIs, payment schedule, aging, chart |
| `EMPTY` | No payment items for selected company/period | Empty state: "Không có khoản đến hạn tuần này" |
| `ERROR` | API failure (network, server error) | Error banner + retry button |
| `STALE` | snapshot > 2 business days after as_of_date | Stale badge on snapshot indicator |

---

## §8. Domain Service

### APAnalysisService

```typescript
class APAnalysisService {
    /** UC-APA-001: Get full AP analysis for a company */
    getAPAnalysis(request: APAnalysisRequest): APAnalysisResponse;

    /** UC-APA-003: Get DPO series (12M/24M) */
    getDPO(companyId: string, range: '12m' | '24m'): DPOSeries[];

    /** UC-APA-001: Calculate CCC = DSO + DIO − DPO (consume Inventory + AR domains) */
    getCCC(companyId: string, asOf: string): number;
}

interface APAnalysisRequest {
    companyId: string;
    asOf: string;                 // ISO date "2026-06-30"
    range: '12m' | '24m';
    bucket?: APBucketType[];     // multi-select filter
    week?: string;               // ISO week "2026-W26"
}

interface APAnalysisResponse {
    company: { companyId: string; name: string };
    snapshot: {
        date: string;
        generatedAt: string;
        dataFreshness: DataFreshnessType;
    };
    kpis: {
        totalPayables: number;               // tỷ VND
        dpo: number;                          // ngày
        dpoYoy: number;                       // ngày
        earlyPaymentSavings: number;          // triệu VND
        dueIn7Days: number;                  // tỷ VND
    };
    buckets: {
        current: number;
        pd1_30: number;
        pd31_60: number;
        pd61_90: number;
        pd90p: number;
    };
    openItems: APOpenItem[];
    paymentSchedule: ScheduleItem[];
    dpoSeries: DPOSeries[];
    chartData: ChartData;
}
```

### PaymentScheduleService

```typescript
class PaymentScheduleService {
    /** UC-APA-001: Get weekly payment schedule */
    getSchedule(companyId: string, asOf: string, week: string): ScheduleItem[];

    /** UC-APA-001: Calculate early payment savings */
    calculateSavings(items: ScheduleItem[]): EarlyPaymentSavings;

    /** UC-APA-006: Feed payment schedule to Cash Flow Forecast (CF-02) */
    feedCF(companyId: string, paymentSchedule: ScheduleItem[]): FeedResponse;
}
```

### API Endpoints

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

## §9. Data Lineage

### §6.1 Screen Item Traceability

#### §6.1.1 Header Zone

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Company name | text | Company.name | — | UC-APA-001 | — | — |
| asOf date | input | snapshot.date | APAnalysisRequest.asOf | UC-APA-002 | idle→selected | Change → reload |
| DPO range | select | — | APAnalysisRequest.range | UC-APA-003 | idle→selected | Change → reload |

#### §6.1.2 KPI Strip

| Screen Item | Type | Domain | DTO Field | Use Case | State |
|---|---|---|---|---|---|
| Tổng phải trả | KPI/card | TotalPayables | kpis.totalPayables | UC-APA-001 | loaded |
| Kỳ trả nợ | KPI/card | DPO | kpis.dpo | UC-APA-001 | loaded |
| Tiết kiệm CK sớm | KPI/card | EarlyPaymentSavings | kpis.earlyPaymentSavings | UC-APA-001 | loaded |
| Đến hạn 7 ngày | KPI/card | PaymentSchedule | kpis.dueIn7Days | UC-APA-001 | loaded |

#### §6.1.3 Stale Indicator

| Screen Item | Type | Domain | DTO Field | Use Case | State |
|---|---|---|---|---|---|
| Stale badge | badge | DataFreshness | snapshot.dataFreshness | UC-APA-001 | loaded |
| asOf display | text | snapshot.date | snapshot.date | UC-APA-001 | loaded |
| Generated at | text | snapshot.generatedAt | snapshot.generatedAt | UC-APA-001 | loaded |

#### §6.1.4 Chip Filter

| Screen Item | Type | Domain | DTO Field | Use Case | Interaction |
|---|---|---|---|---|---|
| Chip Tất cả | chip | APBucket[]=null | — | UC-APA-004 | Click → filter |
| Chip Trong hạn | chip | APBucket=CURRENT | — | UC-APA-004 | Click → filter |
| Chip 1–30 | chip | APBucket=PD1_30 | — | UC-APA-004 | Click → filter |
| Chip 31–60 | chip | APBucket=PD31_60 | — | UC-APA-004 | Click → filter |
| Chip 61–90 | chip | APBucket=PD61_90 | — | UC-APA-004 | Click → filter |
| Chip >90 | chip | APBucket=PD90P | — | UC-APA-004 | Click → filter |

#### §6.1.5 Payment Schedule Table

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Table | table | PaymentSchedule[] | paymentSchedule[] | UC-APA-001 | loaded | — |
| Nhà cung cấp | col | Supplier.name | paymentSchedule.supplierName | — | loaded | — |
| Hợp đồng | col | Contract.id | paymentSchedule.contractId | — | loaded | — |
| Hạn thanh toán | col | ScheduleItem.dueDate | paymentSchedule.dueDate | — | loaded | — |
| Số tiền | col | Money | paymentSchedule.amount | — | loaded | — |
| % Trả sớm | col | EarlyDiscount | paymentSchedule.earlyDiscountPct | — | loaded | — |
| Tiết kiệm được | col | EarlyPaymentSavings | paymentSchedule.savingAmount | — | loaded | — |
| Past-due row | decoration | isPastDue | paymentSchedule.isPastDue | — | loaded | Visual indicator |

#### §6.1.6 DPO Table

| Screen Item | Type | Domain | DTO Field | Use Case | State |
|---|---|---|---|---|---|
| Table | table | DPOSeries[] | dpoSeries[] | UC-APA-001 | loaded |
| Kỳ | col | period | dpoSeries.period | — | loaded |
| Kỳ trả nợ | col | dpo_days | dpoSeries.dpoDays | — | loaded |
| Δ | col | deltaVsPrevMonth | dpoSeries.deltaVsPrevMonth | — | loaded |
| YoY | col | deltaVsLastYear | dpoSeries.deltaVsLastYear | — | loaded |
| CERT | col | CertStatus (TBD) | dpoSeries.certStatus | — | loaded |

#### §6.1.7 AP Aging Grid

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Grid | table | APOpenItem[] | openItems[] | UC-APA-001 | loaded | — |
| Nhà cung cấp | col | Supplier.name | openItems.supplierName | — | loaded | — |
| Hóa đơn | col | Invoice.id | openItems.invoiceId | — | loaded | — |
| Hạn thanh toán | col | Invoice.dueDate | openItems.dueDate | — | loaded | — |
| Số tiền | col | Money | openItems.openAmount | — | loaded | — |
| Bucket | col | APBucket | openItems.bucket | — | loaded | Badge |
| Past-due row | decoration | isPastDue | openItems.daysPastDue > 0 | — | loaded | Visual indicator |

#### §6.1.8 Chart

| Screen Item | Type | Domain | DTO Field | Use Case |
|---|---|---|---|---|
| Stacked bar | chart | APBuckets[] | chartData | UC-APA-001 |
| DPO line | chart | DPOSeries[] | chartData.dpo | UC-APA-001 |

## §36B Canonical Checklist

| # | Checklist Item | Status |
|---|---|---|
| 1 | Bounded Context — Accounts Payable Analysis (APAR) | PASS |
| 2 | Sub-domain — Strategic Finance · Cash Flow & Liquidity Management (Core) | PASS |
| 3 | Business Logic Pattern — Domain Model | PASS |
| 4 | Entity & Aggregate Root — APOpenItem, AccountsPayable, PaymentSchedule | PASS |
| 5 | Value Objects — APBucket, DataFreshness, CertStatus, ScheduleItem | PASS |
| 6 | Domain Services — APAnalysisService, PaymentScheduleService | PASS |
| 7 | Domain Events — 6 events defined (PortfolioSelected, APSnapshotLoaded, ScheduleLoaded, BucketFiltered, FeedCFRequested, ExportTriggered) | PASS |
| 8 | Business Rules — BR-001 through BR-017 (bucket invariant, DPO, early payment savings, CCC) | PASS |
| 9 | Domain State — State machine (INITIAL/LOADING/LOADED/EMPTY/ERROR/STALE) | PASS |
| 10 | Data Lineage — consumes APA-001, Inventory, APA-101; feeds CF-02, HOM-001 | PASS |
| 11 | Screen Traceability — §6.1 with subsections §6.1.1 through §6.1.8 | PASS |
| 12 | Algorithm Index — §10 with ALGO-APA-004 through ALGO-APA-007 | PASS |
| 13 | I18N — 60 keys `APA002_N`, vi/en parity, matches i18n/*.json | PASS |

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | APA-101 | Partner, Contract | — | Inventory (DIO) |
| Same | APA-002 | APOpenItem, PaymentSchedule | Partner | — |
| Downstream | CAS-002 | PaymentSchedule (feed CF) | — | — |

## §6.3 I18N Key Coverage

> **Convention (verified against `i18n/vi.json` + `i18n/en.json`):** flat registry, prefix `APA002_`, numeric suffix `_{N}` — NOT `apa_002_` snake_case.

| Range | Keys | Content | Count |
|---|---|---|---|
| `APA002_1`–`APA002_5` | title, asOf, time range, 24m/12m options | 5 |
| `APA002_6`–`APA002_10` | KPI labels (total AP, DPO, early savings, due in 7 days) + day unit | 5 |
| `APA002_11`–`APA002_16` | aging bucket filter chips (all/current/1–30/31–60/61–90/90+) | 6 |
| `APA002_17`–`APA002_22` | payment schedule table columns (supplier, contract, due date, amount, discount %, savings) | 6 |
| `APA002_23`–`APA002_28` | schedule title + DPO table columns (period, DPO days, change, YoY, verified) | 6 |
| `APA002_29`–`APA002_34` | DPO table title, chart title, export/feed buttons, DPO explain link, source data link | 6 |
| `APA002_35`–`APA002_40` | loading, error, retry, empty states + empty-state link | 6 |
| `APA002_41`–`APA002_46` | KPI YoY detail + data freshness labels (fresh/1-day/stale/failed/no-data) | 6 |
| `APA002_47`–`APA002_50` | invoice, past-due-days column, DPO explanation, refresh | 4 |
| `APA002_51`–`APA002_60` | toolbar/filter aria-labels, KPI details, stale note, CERT badge + title, filter prefix, billion/million units | 10 |
| **Total** | | **60 keys** |

---

## §10. Service Algorithm Index

| ALGO-ID | Algorithm | Input | Output | Provenance |
|---|---|---|---|---|
| `ALGO-APA-004` | getAPAnalysis | APAnalysisRequest (companyId, asOf, range, bucket[]) | APAnalysisResponse (KPIs, buckets, openItems, paymentSchedule, chartData) | Damodaran BC-14 AP aging |
| `ALGO-APA-005` | getPaymentSchedule | companyId, asOf, week (ISO) | ScheduleItem[] (supplier, amount, earlyDiscount, savingAmount) | Damodaran BC-14 payment schedule |
| `ALGO-APA-006` | getDPO | companyId, range (12m/24m) | DPOSeries[] (period, dpoDays, deltaVsPrevMonth, deltaVsLastYear) | Damodaran BC-14 DPO |
| `ALGO-APA-007` | feedCF | companyId, paymentSchedule[] | FeedResponse (CF-02 confirmation) | Internal cross-domain contract |
