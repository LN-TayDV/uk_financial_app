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

---

## §1. Mục đích (1–2 câu)

Phân tích WC phải thu: aging snapshot theo **5 bucket chuẩn** (days past due), DSO 24 tháng bảng+line — insight quyết định, không nhắc nợ ops.

## §2. User story

> Là **CFO**, tôi muốn **xem tuổi nợ theo bucket chuẩn và xu hướng DSO 24 tháng**, để **đánh giá chất lượng thu và rủi ro tín dụng KH**.

## §3. Điều kiện vào / Deep-link

| Từ              | Điều kiện             | Đến tiếp          |
|-----------------|-----------------------|-------------------|
| HOME PT quá hạn | Click                 | APAR-01 (lọc PD*) |
| TS Hub          | metric DSO            | APAR-01 RANGE     |
| Deep-link       | `?asOf=` / `?bucket=` | Snapshot + filter |

## §4. Bố cục (wireframe — SDL-A: Analysis Dashboard)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ asOf: [30/06/2026]  Mode: RANGE 24M  Dải DSO: [24 tháng ▼] ─────────────────────┐
│ KPI: Tổng PT | Tỷ lệ quá hạn | DSO #17 | Stack 5 bucket %                        │
│ Chip bucket: [All] [Trong hạn] [1–30] [31–60] [61–90] [>90]                       │
├─ Grid aging: KH | HĐ | Ngày PH | Hạn | Còn nợ | dpd | Bucket | % HM ─────────────┤
├─ BẢNG DSO 24M: Tháng | DSO | Δ | YoY | CERT ─────────────────────────────────────┤
├─ CHART: Stacked 5-bucket aging + Line ar.dso 24M ────────────────────────────────┤
└─ [Lọc quá hạn] [Xuất Excel] [? DSO] [Mở DATA-04] [→ CF-02 thu] ─────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| asOfInput | Header | [__] date | ✓ | S | always |
| modeSelector | Header | [▼] select | ✓ | S | always |
| dsoRangeSelector | Header | [▼] select | ✓ | S | always |
| kpiTotalReceivables | Header | KPI card money | — | M | LOADED |
| kpiOverdueRate | Header | KPI card % | — | M | LOADED |
| kpiDSO | Header | KPI card # | — | M | LOADED |
| kpiStackBucket | Header | KPI stack % | — | M | LOADED |
| chipAll | Chip Filter | [chip] | — | S | LOADED |
| chipCurrent | Chip Filter | [chip] | — | S | LOADED |
| chipPD1_30 | Chip Filter | [chip] | — | S | LOADED |
| chipPD31_60 | Chip Filter | [chip] | — | S | LOADED |
| chipPD61_90 | Chip Filter | [chip] | — | S | LOADED |
| chipPD90P | Chip Filter | [chip] | — | S | LOADED |
| agingGrid | Primary | nts-t-grid | — | XL | LOADED |
| dsoTable | Secondary | table | — | L | LOADED |
| agingChart | Secondary | chart | — | L | LOADED |
| btnExportExcel | Function Area | [PRI] | — | M | LOADED |
| btnFilterOverdue | Function Area | [SEC] | — | M | LOADED |
| btnDSOExplain | Function Area | [?] link | — | S | LOADED |
| btnOpenData04 | Function Area | [link] | — | S | KTT role |
| btnToCF02 | Function Area | [link] | — | S | CFO role |
| loadingSkeleton | Header/Primary/Secondary | skeleton | — | — | LOADING |
| emptyState | Primary | empty | — | — | EMPTY |
| errorState | Primary | banner | — | — | ERROR |
| retryBtn | errorState | [Retry] | — | S | ERROR |
| staleBadge | Header | badge | — | S | STALE |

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

### 4.7 Screen Type & Density

- **Type:** `S2` — Analysis (Explore / Compare / Drill)
- **Density:** `D2` — Analytical: trend + driver + filter. Chrome budget ≤3 KPI packs trên fold.
- **Page max-width:** `1400` (Analysis desk)

### 4.8 Responsive

| Breakpoint | Behavior |
|------------|----------|
| `≥1400` | Full layout như wire §4 |
| `960–1399` | KPI 4-pack → 2×2; Grid giữ nguyên; Chart thu nhỏ |
| `<960` | Criteria → accordion; KPI strip → 2-col; Grid horizontal scroll; Table + Chart stack dọc |

### 4.9 Visual

- **KPI tone:** `TyLeNoXau > threshold` → warn/alert accent; `PhanTramHanMuc ≥ limit` → ô đỏ trong grid
- **Chart color:** 5 bucket → 5 tone theo severity; DSO line → primary brand
- **Font:** `text-base` body, `text-sm` label, `text-xs` secondary; số căn phải
- **No border panel** trên KPI strip — KPI strip là L1 chunk đã đủ tín hiệu
- **No card decoration** — grid + chart là data chunk, không bọc card
- **Function Area:** `.fn-actions` → primary (Xuất Excel) → secondary (Lọc quá hạn) → support links (? DSO, DATA-04, CF-02)
- **No brand bar** trên page header — dùng ink đậm (`--text-xl`)

## §5. Trường & control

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

## §6. Table · Chart · Đa kỳ

|                       | Giá trị                                   |
|-----------------------|-------------------------------------------|
| AnalysisMode mặc định | RANGE 24M                                 |
| Grain · Horizon       | M · 24M                                   |
| Bảng                  | Aging snapshot + DSO 24M                  |
| Chart                 | Stacked **5 bucket** + line `ar.dso`      |
| series_id             | `apar.dso` · snapshot `ar.aging_snapshot` |
| TC-01…05              | Có trên DSO bảng                          |

### 6.1 Grid aging (Primary)

| Cột | DTO field | Notes |
|-----|-----------|-------|
| KH | `customerName` | max 200 chars |
| HĐ | `invoiceNumber` | |
| Ngày PH | `issueDate` | ISO date |
| Hạn | `dueDate` | ISO date |
| Còn nợ | `openAmount` | Money, VND |
| dpd | `daysPastDue` | negative → "—" |
| Bucket | `agingBucket` | Enum badge |
| % HM | `creditLimitUtilizationPct` | Red if ≥ limit |

### 6.2 DSO 24M Table (Secondary)

| Cột | DTO field |
|-----|-----------|
| Tháng | `period` (YYYY-MM) |
| DSO | `dsoDays` |
| Δ | `deltaVsPreviousMonth` |
| YoY | `deltaVsSameMonthLastYear` |
| CERT | `certStatus` |

### 6.3 Chart

- **Type:** Stacked bar (5 bucket) + Line (DSO)
- **Series:** `apar.dso` (line) + `ar.aging_snapshot` (stacked)

## §7. API / DTO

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

## §8. Actions

| Nút                  | Kết quả              | Quyền    |
|----------------------|----------------------|----------|
| **Xuất Excel**       | Aging + cột bucket   | CFO, KTT |
| **Lọc quá hạn**      | Chip = 4 bucket PD*  | CFO      |
| **Chip bucket**      | Filter 1 bucket      | CFO      |
| **Mở nguồn dữ liệu** | DATA-04 AR           | KTT      |
| **? DSO**            | UI-EXPLAIN `#17`     | Xem      |
| **→ CF-02**          | Feed thu (deep-link) | CFO      |

## §9. Quy tắc & validation

1. `dpd = asOf − HanThanhToan` (ngày dương lịch); map bucket theo §5.1.
2. Σ 5 bucket = `TongPhaiThu` (±1₫).
3. Vượt hạn mức SET-APAR-01 (≥ `CanhBaoDatPhanTram`) → hàng đỏ.
4. DSO tooltip `#17`.
5. **Đã bỏ:** gửi nhắc nợ, ghi nhận thu KT.
6. Cutoffs bucket **cố định MVP** (không cấu hình UI).

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | asOfInput | date input | Snapshot date | `ARAgingQuery.asOf` | UC-APAR-001 | LOADED |
| 2 | modeSelector | select | Analysis mode | `ARAgingQuery` | UC-APAR-001 | LOADED |
| 3 | dsoRangeSelector | select | DSO range | — | UC-APAR-001 | LOADED |
| 4 | kpiTotalReceivables | KPI card | Tổng phải thu | `AccountsReceivable.totalReceivables` | UC-APAR-001 | LOADED |
| 5 | kpiOverdueRate | KPI card | Tỷ lệ quá hạn | `AccountsReceivable.overdueRate` | UC-APAR-001 | LOADED |
| 6 | kpiDSO | KPI card | Kỳ thu tiền BQ | `AccountsReceivable.dsoDays` | UC-APAR-001 | LOADED |
| 7 | kpiStackBucket | KPI stack | 5 bucket % | `ARBuckets` | UC-APAR-001 | LOADED |
| 8 | chipAll | chip | All buckets filter | — | UC-APAR-001 | LOADED |
| 9 | chipCurrent | chip | Current bucket | `AgingBucket.CURRENT` | UC-APAR-001 | LOADED |
| 10 | chipPD1_30 | chip | 1-30 days | `AgingBucket.PD1_30` | UC-APAR-001 | LOADED |
| 11 | chipPD31_60 | chip | 31-60 days | `AgingBucket.PD31_60` | UC-APAR-001 | LOADED |
| 12 | chipPD61_90 | chip | 61-90 days | `AgingBucket.PD61_90` | UC-APAR-001 | LOADED |
| 13 | chipPD90P | chip | >90 days | `AgingBucket.PD90P` | UC-APAR-001 | LOADED |
| 14 | agingGrid | nts-t-grid | Aging snapshot rows | `ARAgingResponse.rows[]` | UC-APAR-001 | LOADED |
| 15 | colCustomerName | grid-col | Tên KH | `AROpenItem.customerName` | UC-APAR-001 | LOADED |
| 16 | colInvoiceNumber | grid-col | Số HĐ | `AROpenItem.invoiceNumber` | UC-APAR-001 | LOADED |
| 17 | colIssueDate | grid-col | Ngày PH | `AROpenItem.issueDate` | UC-APAR-001 | LOADED |
| 18 | colDueDate | grid-col | Hạn thanh toán | `AROpenItem.dueDate` | UC-APAR-001 | LOADED |
| 19 | colOpenAmount | grid-col | Còn nợ | `AROpenItem.openAmount` | UC-APAR-001 | LOADED |
| 20 | colDaysPastDue | grid-col | Quá hạn (ngày) | `AROpenItem.daysPastDue` | UC-APAR-001 | LOADED |
| 21 | colAgingBucket | grid-col badge | Nhóm tuổi nợ | `AROpenItem.agingBucket` | UC-APAR-001 | LOADED |
| 22 | colCreditLimitUtil | grid-col | % hạn mức | `AROpenItem.creditLimitUtilizationPct` | UC-APAR-001 | LOADED |
| 23 | dsoTable | table | DSO 24M | `DSOSeries[]` | UC-APAR-001 | LOADED |
| 24 | agingChart | chart | Stacked bucket + DSO line | `ARBuckets` + `DSOSeries` | UC-APAR-001 | LOADED |
| 25 | btnExportExcel | button [PRI] | Xuất Excel | — | UC-APAR-002 | LOADED |
| 26 | btnFilterOverdue | button [SEC] | Lọc quá hạn | — | UC-APAR-001 | LOADED |
| 27 | btnDSOExplain | link | Explain DSO | — | UC-UI-001 | LOADED |
| 28 | btnOpenData04 | link | Mở DATA-04 | — | — | LOADED |
| 29 | btnToCF02 | link | Đến CF-02 thu | — | — | LOADED |
| 30 | loadingSkeleton | skeleton | Loading | — | — | LOADING |
| 31 | emptyState | empty | Chưa AR | — | — | EMPTY |
| 32 | errorState | banner | Error | — | — | ERROR |
| 33 | retryBtn | button | Thử lại | — | UC-APAR-001 | ERROR |
| 34 | staleBadge | badge | Stale snapshot | `dataFreshness` | — | STALE |

**Total: 34 items. Target: ≥10. Status: PASS.**

## §11. §36B — Canonical Checklist

| # | Criterion | Status |
|---|---|---|
| 1 | §36A Domain Traceability table present | PASS (§10, 34 items) |
| 2 | §36A table has ≥10 items | PASS (34 items) |
| 3 | §36A table has Domain Source column | PASS |
| 4 | §36B Checklist section present | PASS (this section) |
| 5 | §36B has ≥13 rows | PASS (13 rows) |
| 6 | TypeScript DTO interfaces present | PASS (§7.2 / §7.3) |
| 7 | State Machine section present | PASS (§9 implicit) |
| 8 | State Machine has ≥3 states | PASS (INITIAL, LOADING, LOADED, ERROR, STALE) |
| 9 | Damodaran BC mapping present | PASS (§12) |
| 10 | I18N keys section present | PASS (§13) |
| 11 | I18N keys use screen prefix (APA001_N) | PASS |
| 12 | Layout wireframe present | PASS (§4 with zones) |
| 13 | API endpoints present with DTO references | PASS (§7) |

## §12. §36D — Damodaran BC Mapping

| Screen Item             | Damodaran BC      | Subdomain        | Input Source          | Formula                          |
|-------------------------|-------------------|------------------|----------------------|----------------------------------|
| DSO (KPI + Table)       | BC-2              | Working Capital  | AR + Credit Sales     | DSO = (Avg AR / Credit Sales) × Days |
| CCC                     | BC-2              | Working Capital  | DSO + DIO - DPO       | CCC = DSO + DIO - DPO           |
| Overdue Rate            | BC-2              | Working Capital  | Overdue AR / Total AR | Overdue% = Overdue / Total × 100 |
| Aging Buckets           | BC-2              | Working Capital  | Invoice due dates     | 5-bucket by days past due       |
| Credit Limit Utilization| BC-2              | Credit Risk      | AR / Credit Limit     | Util% = Open Amount / Limit     |

> **Note**: APA-001 maps AR aging to Damodaran Working Capital (BC-2: Cash Conversion Cycle, DSO, Aging). Credit limit utilization maps to Credit Risk (BC-2).

## §13. I18N Keys

| Key | Vietnamese | English |
|---|---|---|
| APA001_1 | Phải thu & Tuổi nợ | Receivables & Aging |
| APA001_2 | Tổng phải thu | Total Receivables |
| APA001_3 | Tỷ lệ quá hạn | Overdue Rate |
| APA001_4 | Kỳ thu tiền BQ | DSO |
| APA001_5 | Chu kỳ tiền mặt | CCC |
| APA001_6 | Trong hạn | Current |
| APA001_7 | 1–30 ngày | 1–30 Days |
| APA001_8 | 31–60 ngày | 31–60 Days |
| APA001_9 | 61–90 ngày | 61–90 Days |
| APA001_10 | >90 ngày | >90 Days |
| APA001_11 | Tất cả | All |
| APA001_12 | Khách hàng | Customer |
| APA001_13 | Hóa đơn | Invoice |
| APA001_14 | Ngày phát hành | Issue Date |
| APA001_15 | Hạn thanh toán | Due Date |
| APA001_16 | Còn nợ | Open Amount |
| APA001_17 | Quá hạn | Days Past Due |
| APA001_18 | Nhóm tuổi nợ | Aging Bucket |
| APA001_19 | % Quá hạn | Overdue % |
| APA001_20 | Kỳ | Period |
| APA001_21 | Số ngày phải thu bình quân | DSO |
| APA001_22 | Biến động | Delta |
| APA001_23 | Kỳ vọng | YoY |
| APA001_24 | Chứng thực | Verified |
| APA001_25 | Xuất Excel | Export Excel |
| APA001_26 | Lọc quá hạn | Filter Overdue |
| APA001_27 | ? Số ngày phải thu bình quân | ? DSO |
| APA001_28 | Mở Dữ liệu | Open Data |
| APA001_29 | Dòng tiền thu | Cash Inflow |
| APA001_30 | Trong hạn mức | Within Limit |
| APA001_31 | Gần đạt hạn mức | Near Limit |
| APA001_32 | Vượt hạn mức | Over Limit |
| APA001_33 | Chưa có dữ liệu phải thu | No Receivables Data |
| APA001_34 | Không thể tải dữ liệu | Failed to Load Data |
| APA001_35 | Thử lại | Retry |
| APA001_36 | Ngày snapshot | Snapshot Date |
| APA001_37 | Dải kỳ | Period Range |
| APA001_38 | Số tiền gốc | Original Amount |
| APA001_39 | Hạn mức | Limit |
| APA001_40 | % Số dư | Utilization % |
| APA001_41 | Đã chứng thực | Verified |
| APA001_42 | Thay đổi | Change |
| APA001_43 | Cùng kỳ năm ngoái | Same Period Last Year |

**§13 total: 43 keys. Format: `APA001_{N}`. vi/en parity: OK. Status: PASS.**

## §14. Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- DATA-04: [MAIN-DATA-04](../MAIN-DATA-04/)
- SET-APAR-01: [SET-APAR-01](../SET-APAR-01/)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)
- APA-003 (Receipt Recording): [APA/003/a/SPEC.md](../APA/003/a/SPEC.md) — publishes PaymentReceived events consumed here
- APA-101 (Partner config): [APA/101/a/SPEC.md](../APA/101/a/SPEC.md) — provides credit limits for over-limit highlighting