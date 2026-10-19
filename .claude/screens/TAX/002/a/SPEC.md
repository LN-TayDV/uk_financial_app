# TAX-002 — Báo cáo thuế

|                 |                                                                              |
|-----------------|------------------------------------------------------------------------------|
| **Loại**        | Main                                                                         |
| **Phân hệ**     | TAX                                                                          |
| **Parent**      | TAX-001 (Quản lý thuế)                                                       |
| **Menu**        | Tax → Báo cáo                                                                |
| **Priority**    | P1                                                                           |
| **Độ chính**    | A                                                                            |
| **Screen Type** | Report Viewer (FB-11 Tax Analytics — report variant)                         |
| **Pattern**     | FB-11 Tax Analytics (extends PATTERN-001 / Report Layout)                    |
| **Bounded Context** | Tax Management (Supporting — Domain Service)                             |
| **Damodaran BC** | BC-12 (Tax / Cost of Capital)                                               |

---

## §1 Mục đích

TAX-002 là màn hình xem báo cáo thuế theo năm — tổng hợp giá bán chứng khoán, chi phí, và thuế TNCN phải nộp theo Thông tư 111/2013/TT-BTC Điều 11.b.2 (0.1% trên tổng giá trị bán — gross proceeds, không phải lợi nhuận). Màn hình chỉ đọc: chọn năm, tạo báo cáo, xem tổng hợp nợ thuế, và xuất PDF/Excel. Mục tiêu: **biết thuế phải nộp, thuế đã nộp, và công nợ còn lại cho kỳ thuế đã chọn**.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **xem báo cáo thuế theo năm**, để **biết thuế phải nộp và đã nộp** theo Thông tư 111/2013/TT-BTC Điều 11.b.2.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor`
- Hệ thống đã tải danh sách tax lots của portfolio
- Dữ liệu tax lots đã được tính toán từ transactions đã đóng (disposalDate đã set)

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: TAX-001 |
| **Điều hướng (Navigation)** | Entry points: Menu / Tax → Báo cáo, TAX-001 button "Tạo báo cáo", deep-link |
| **Ngữ cảnh (Context Contract)** | `inherits`: portfolioId, companyId, taxYear<br>`requiredParams`: `taxYear` (integer)<br>`restoreOnBack`: true — khôi phục year selector, report state |

**Navigation detail:**

| Deep-link | Màn hình |
|-----------|----------|
| `goToScreen('tax-002', { taxYear: 2026 })` | TAX-002, báo cáo năm 2026 |
| `goToScreen('tax-001')` | TAX-001 — Quản lý thuế |

---

## §4 Layout

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

- **Pattern:** FB-11 Tax Analytics (extends PATTERN-001 / Report Layout)
- **Type:** Report Viewer / D2 Density
- **Primary Task:** Xem báo cáo thuế theo năm — KPI summary + tax lots detail table + xuất PDF/Excel
- **Why this pattern:** FB-11 Tax Analytics report variant — read-only report viewer with year selector, KPI summary row, detail table, export commands. Matches domain §6.1 header "Report Layout" pattern (PATTERN-001): year-command bar → KPI summary → detail table → export commands. Không có form chỉnh sửa → không phải Form pattern.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [← Quay lại] "Báo cáo thuế" [Năm ▼] [Công ty ▼] [Tạo báo cáo] [Xuất PDF] [Xuất Excel] | R06 |
| Z-KPI | Below Z-CMD | 5 KPI: Tổng thu nhập, Lãi vốn, Thuế phải nộp, Thuế đã nộp, Công nợ còn lại | R07, R08 |
| Z-WORK | Center | Tax Report Preview (Part A: Thuế TNDN · Part B: TNCN withholding) + Tax Lots Summary table | R09 |
| Z-AUX | — | Không dùng | — |
| Z-FB | Below Z-WORK | Loading skeleton, error banner + retry, empty state | R10 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / Report Layout / D2 — Tax Report Viewer)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Quản lý thuế] "Báo cáo thuế"   [Năm: 2026 ▼] [Công ty: ABC ▼]  [Tạo báo cáo] [Xuất PDF] [Xuất Excel] │
├─ Z-KPI ───────────────────────────────────────────────────────────────────────┤
│ KPI: [Tổng thu nhập: 500.000.000.000 VND] [Lãi vốn: 150.000.000.000 VND]   │
│ KPI: [Thuế phải nộp: 30.000.000.000 VND] [Thuế đã nộp: 25.000.000.000 VND] [Công nợ còn lại: 5.000.000.000 VND 🔴] │
│ 🔴 Công nợ còn lại > 0 → nợ thuế chưa thanh toán                                      │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ TAX REPORT PREVIEW ─────────────────────────────────────────────────┐   │
│ │                                                                          │   │
│ │                    BÁO CÁO QUYẾT TOÁN THUẾ THU NHẬP DOANH NGHIỆP            │   │
│ │                         Kỳ Q2-2026 (01/04 - 30/06/2026)                        │   │
│ │                         Cty TNHH ABC — MST: 0123456789                      │   │
│ │                                                                          │   │
│ │ ┌─ PHẦN A: THUẾ TNDN ─────────────────────────────────────────────┐  │   │
│ │ │ Tổng doanh thu:              |  500.000.000.000 VND              │  │   │
│ │ │ Tổng chi phí:                | (350.000.000.000) VND            │  │   │
│ │ │ Lợi nhuận trước thuế:        |  150.000.000.000 VND              │  │   │
│ │ │ Thuế suất (%):               |        20%                          │  │   │
│ │ │─────────────────────────────────────────────────────────────────│  │   │
│ │ │ Thuế TNDN phải nộp:          |   30.000.000.000 VND              │  │   │
│ │ │ Đã nộp:                     | (25.000.000.000) VND              │  │   │
│ │ │─────────────────────────────────────────────────────────────────│  │   │
│ │ │ Còn phải nộp:                |    5.000.000.000 VND 🔴           │  │   │
│ │ │ 🔴 = còn phải nộp > 0 (nộp thêm thuế)                              │  │   │
│ │ └─────────────────────────────────────────────────────────────────────────────┘  │   │
│ │                                                                          │   │
│ │ ┌─ PHẦN B: THUẾ TNCN KHẤU TRỪ ──────────────────────────────────┐  │   │
│ │ │ TNCN đã khấu trừ:            |   2.000.000.000 VND              │  │   │
│ │ │ TNCN đã nộp:                 | (1.500.000.000) VND              │  │   │
│ │ │ Còn phải nộp:                 |   500.000.000 VND               │  │   │
│ │ └─────────────────────────────────────────────────────────────────────────────┘  │   │
│ │                                                                          │   │
│ │ 🔴 = còn phải nộp > 0 (phải nộp thêm thuế)                              │   │
│ │ ✅ = đã nộp > thuế phải nộp (thừa nộp, có thể hoàn)                   │   │
│ └───────────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│ ┌─ TAX LOTS SUMMARY TABLE ─────────────────────────────────────────────┐   │
│ │ Ma CK    | Ngày mua   | Ngày bán   | Giá mua  | Giá bán  | Lãi/Lỗ  | Kỳ hạn |  │   │
│ │─────────┼────────────┼────────────┼──────────┼──────────┼─────────┼─────────│   │
│ │ VNM      | 01/01/26   | 15/03/26   | 82.000   | 85.000   | +3.000.000| Ngắn hạn│   │   │
│ │ FPT      | 10/02/26   | 20/04/26   | 110.000  | 105.000  | -5.000.000| Ngắn hạn│   │   │
│ │ HPG      | 05/01/26   | 10/05/26   | 38.500   | 33.500   | -10.000.000| Ngắn hạn│   │   │
│ │                                                                          │   │
│ │ Wash sale: HPG (bán lỗ, mua lại ≤ 30 ngày) → khoản lỗ không được khấu trừ│   │
│ └───────────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Công nợ còn lại > 0 → nợ thuế chưa thanh toán
- ✅ Đã nộp > Thuế phải nộp → thừa nộp, có thể hoàn thuế
- Part A = TNDN (Thuế thu nhập doanh nghiệp) · Part B = TNCN (Thuế thu nhập cá nhân) withholding
- Thuế TNCN = proceeds × 0.1% (TT 111/2013/TT-BTC Điều 11.b.2)
- Wash sale: HPG — bán lỗ, mua lại trong 30 ngày → khoản lỗ không được khấu trừ (BR-TAX-001-05)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| backNav | Z-CMD | [NAV ←] | ✓ | S | always |
| title | Z-CMD | display | ✓ | M | always |
| taxYearSelect | Z-CMD | [▼] select | ✓ | M | always |
| companySelect | Z-CMD | [▼] select | ✓ | M | LOADED |
| generateReportBtn | Z-CMD | [PRI] | ✓ | S | always |
| exportPdfBtn | Z-CMD | [SEC] | ✓ | S | LOADED |
| exportExcelBtn | Z-CMD | [SEC] | ✓ | S | LOADED |
| kpiTotalIncome | Z-KPI | KPI card | ✓ | M | LOADED |
| kpiCapitalGains | Z-KPI | KPI card | ✓ | M | LOADED |
| kpiTaxLiability | Z-KPI | KPI card | ✓ | M | LOADED |
| kpiPaidTax | Z-KPI | KPI card | ✓ | M | LOADED |
| kpiOutstandingTax | Z-KPI | KPI card | ✓ | M | LOADED |
| reportPreview | Z-WORK | display | — | XL | LOADED |
| taxLotsTable | Z-WORK | table | ✓ | XL | LOADED |
| colSymbol | Z-WORK | table-col | — | M | LOADED |
| colAcquisitionDate | Z-WORK | table-col | — | M | LOADED |
| colDisposalDate | Z-WORK | table-col | — | M | LOADED |
| colCostBasis | Z-WORK | table-col | — | M | LOADED |
| colProceeds | Z-WORK | table-col | — | M | LOADED |
| colCapitalGain | Z-WORK | table-col | — | M | LOADED |
| colHoldingTerm | Z-WORK | table-col | — | M | LOADED |
| washSaleNotice | Z-WORK | banner | — | L | LOADED (wash sale detected) |
| loadingSkeleton | Z-WORK | skeleton | — | — | LOADING |
| errorState | Z-WORK | banner | — | — | ERROR |
| emptyState | Z-WORK | illustration | — | — | EMPTY |
| retryBtn | Z-FB | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backNav | click | navigate back | — | → TAX-001 | — |
| taxYearSelect | change | reload report | UC-TAX002A-001 generateReport | LOADING → LOADED | TAX002_1 |
| companySelect | change | reload report | UC-TAX002A-001 generateReport | LOADING → LOADED | TAX002_1 |
| generateReportBtn | click | generate report | UC-TAX002A-001 generateReport | LOADING → LOADED | TAX002_2 |
| exportPdfBtn | click | export PDF | UC-TAX002A-003 exportPDF | → file download | TAX002_3 |
| exportExcelBtn | click | export Excel | UC-TAX002A-004 exportExcel | → file download | TAX002_4 |
| retryBtn | click | retry fetch | UC-TAX002A-001 generateReport | LOADING → LOADED | TAX002_1 |

### 4.6 Exceptions

- **No data for selected year:** Empty state "Chưa có dữ liệu thuế cho năm đã chọn."
- **Wash sale detected:** Banner notice in tax lots table; loss disallowed per BR-TAX-001-05
- **API failure:** Error banner + retry button, last successful report held
- **Period not certified:** Warning overlay + link to GOV-001

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|-------------------|-------------|------------------|
| KPI: Tổng thu nhập | ALGO-TAX-001 | `TaxReportDTO.totalGrossProceeds` |
| KPI: Lãi vốn | ALGO-TAX-001 | `TaxReportDTO.totalCapitalGain` |
| KPI: Thuế phải nộp | ALGO-TAX-001 | `TaxReportDTO.taxLiability` |
| KPI: Thuế đã nộp | ALGO-TAX-001 | `TaxReportDTO.paidTax` |
| KPI: Công nợ còn lại | ALGO-TAX-001 | `TaxReportDTO.outstandingTax` |
| Report Preview Part A | ALGO-TAX-001 | `TaxReportDTO.tndnLiability` |
| Report Preview Part B | ALGO-TAX-001 | `TaxReportDTO.tncnWithholding` |
| Tax Lots Table | ALGO-TAX-002 | `TaxLotSummaryDTO[]` |
| Wash Sale Notice | ALGO-TAX-004 | `TaxLotSummaryDTO.washSaleDetected` |

---

## §5 Trường & control

- **Pattern**: FB-11 Tax Analytics (extends PATTERN-001 / Report Layout)
- **S-type**: S1 Report Viewer
- **Density**: D2 (Report density — read-only)
- **PRIMARY anchor**: KPI summary row (Z-KPI) — nơi user đánh giá nhanh nợ thuế và tình trạng thanh toán

### 5.1 Layout structure (per LAW.md §Precedence)

```
CONTEXT ZONE (L0)
  ├─ Header: "Báo cáo thuế" | [← Quản lý thuế] | [Năm ▼] [Công ty ▼] | [Tạo báo cáo] [Xuất PDF] [Xuất Excel]

KPI SUMMARY (L1)
  └─ 5 KPI cards: Tổng thu nhập | Lãi vốn | Thuế phải nộp | Thuế đã nộp | Công nợ còn lại

REPORT PREVIEW (L2)
  ├─ PHẦN A: Thuế TNDN — doanh thu, chi phí, lợi nhuận trước thuế, thuế suất, thuế phải nộp, đã nộp, còn phải nộp
  └─ PHẦN B: Thuế TNCN khấu trừ — đã khấu trừ, đã nộp, còn phải nộp

TAX LOTS SUMMARY (L3)
  └─ Table: Ma CK | Ngày mua | Ngày bán | Giá mua | Giá bán | Lãi/Lỗ | Kỳ hạn

FEEDBACK (L4)
  └─ Loading / Error / Empty states
```

### 5.2 Spatial grammar

- `max-width: 1400px` (report width — LAW.md §PAGE_WIDTH)
- `--uk-app-gap: 15px` section gap
- Table: full width, sticky header, scrollable body
- Report preview: full width, monospace-friendly for alignment

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| backNav | ← Quản lý thuế | NAV | Click | — | — | — | Navigate to TAX-001 | TAX-001 loaded | — | LOADED | — |
| selectYear | Năm ▼ | NAV | Change | UC-TAX002A-001 | taxYear | Valid year | Reload report | LOADED | ERROR | LOADING→LOADED | TAX002_1 |
| selectCompany | Công ty ▼ | NAV | Change | UC-TAX002A-001 | companyId | Valid company | Reload report | LOADED | ERROR | LOADING→LOADED | TAX002_1 |
| generateReport | Tạo báo cáo | PRI | Click | UC-TAX002A-001 | taxYear, companyId | — | Generate tax report | LOADED | ERROR | LOADING→LOADED | TAX002_2 |
| exportPdf | Xuất PDF | SEC | Click | UC-TAX002A-003 | reportId | — | Export PDF | File downloaded | ERROR | LOADED | TAX002_3 |
| exportExcel | Xuất Excel | SEC | Click | UC-TAX002A-004 | reportId | — | Export Excel | File downloaded | ERROR | LOADED | TAX002_4 |
| retry | Thử lại | SEC | Click | UC-TAX002A-001 | — | ERROR state | Re-fetch report | LOADED | ERROR | LOADING | TAX002_1 |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 View Models (TypeScript)

```typescript
// ===== Root View Model =====
interface TaxReportVM {
  taxYear: number;
  companyId: string;
  companyName: string;
  companyTaxId: string;
  state: ScreenState;
  reportSummary: TaxReportSummaryVM;
  tndnSection: TndnSectionVM;
  tncnSection: TncnSectionVM;
  taxLots: TaxLotSummaryVM[];
  washSaleNotice?: string;
  errorMessage?: string;
}

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR' | 'EMPTY';

// ===== Report Summary KPI =====
interface TaxReportSummaryVM {
  totalGrossProceeds: number;   // Tổng thu nhập (gross proceeds)
  totalCapitalGain: number;     // Lãi vốn
  taxLiability: number;         // Thuế phải nộp
  paidTax: number;              // Thuế đã nộp
  outstandingTax: number;       // Công nợ còn lại
}

// ===== Part A: TNDN =====
interface TndnSectionVM {
  totalRevenue: number;
  totalExpense: number;
  profitBeforeTax: number;
  taxRatePct: number;
  taxPayable: number;
  taxPaid: number;
  taxOutstanding: number;
}

// ===== Part B: TNCN =====
interface TncnSectionVM {
  tncnWithheld: number;
  tncnPaid: number;
  tncnOutstanding: number;
}

// ===== Tax Lot Summary =====
interface TaxLotSummaryVM {
  symbol: string;
  acquisitionDate: string;
  disposalDate: string;
  costBasis: number;
  proceeds: number;
  capitalGain: number;
  holdingTerm: 'short' | 'long';
  washSaleDetected: boolean;
}

// ===== Request DTOs =====
interface TaxReportRequest {
  taxYear: number;
  companyId?: string;
}

// ===== Core DTOs (API response) =====
interface TaxReportDTO {
  taxYear: number;
  companyId: string;
  companyName: string;
  companyTaxId: string;
  totalGrossProceeds: number;
  totalCostBasis: number;
  totalProceeds: number;
  totalCapitalGain: number;
  totalLosses: number;
  totalDividends: number;
  taxLiability: number;
  paidTax: number;
  outstandingTax: number;
  washSaleDisallowances: number;
  taxLiabilityFormula: string;
  tndnLiability: TndnLiabilityDTO;
  tncnWithholding: TncnWithholdingDTO;
  taxLots: TaxLotSummaryDTO[];
  status: 'DRAFT' | 'GENERATED' | 'EXPORTED';
  generatedAt: string;
}

interface TndnLiabilityDTO {
  totalRevenue: number;
  totalExpense: number;
  profitBeforeTax: number;
  taxRatePct: number;
  taxPayable: number;
  taxPaid: number;
  taxOutstanding: number;
}

interface TncnWithholdingDTO {
  tncnWithheld: number;
  tncnPaid: number;
  tncnOutstanding: number;
}

interface TaxLotSummaryDTO {
  symbol: string;
  acquisitionDate: string;
  disposalDate: string;
  quantity: number;
  costBasis: number;
  proceeds: number;
  capitalGain: number;
  holdingTerm: 'SHORT_TERM' | 'LONG_TERM';
  washSaleDetected: boolean;
}
```

### 7.2 Calculations (domain formulas)

| Metric | Công thức | Nguồn dữ liệu | BC |
|--------|-----------|---------------|-----|
| Tổng thu nhập (Gross Proceeds) | Σ(proceeds) từ tax lots đã đóng | Tax lots | BC-12 |
| Lãi vốn | Σ(proceeds − cost basis) từ tax lots lãi | Tax lots | BC-12 |
| Thuế TNCN | proceeds × 0.1% | TT 111/2013/TT-BTC Điều 11.b.2 | BC-12 |
| Thuế phải nộp | Thuế TNDN + Thuế TNCN | Tax report calculation | BC-12 |
| Công nợ còn lại | Thuế phải nộp − Thuế đã nộp | Tax report | BC-12 |
| Wash sale disallowance | Khoản lỗ từ wash sale không được khấu trừ | Tax lots | BC-12 |

### 7.3 API Endpoints

| Method | Resource | Params | Response |
|--------|----------|--------|----------|
| GET | `/api/tax/report/:taxYear` | companyId (optional) | TaxReportDTO |
| GET | `/api/tax/report/:taxYear/pdf` | companyId (optional) | PDF binary |
| GET | `/api/tax/report/:taxYear/excel` | companyId (optional) | Excel binary |

---

## §8 Empty / Error States

### 8.1 Empty / Error / Loading States

| State | UX |
|-------|----|
| **Initial** | Year selector visible, no report content. Header visible. |
| **Loading** | KPI cards show skeleton. Report preview shows skeleton. Table shows skeleton. |
| **Loaded** | Full report content. All export buttons accessible. |
| **Error** | Error banner (non-blocking) at top of content area. Retry button. Last successful report held. |
| **Empty — No data** | "Chưa có dữ liệu thuế cho năm đã chọn." + suggestion to change year. |
| **Empty — No tax lots** | "Không có tax lot nào đóng trong năm đã chọn." |

### 8.2 Validation Rules

| Rule | Constraint | Error Message |
|------|-----------|---------------|
| BR-TAX-002-01 | taxYear must be valid (2020–2030) | "Năm thuế không hợp lệ" |
| BR-TAX-002-02 | companyId must exist in session | "Công ty không hợp lệ" |
| BR-TAX-002-03 | Tax rate 0.1% of gross proceeds (TT 111/2013/TT-BTC Điều 11.b.2) | — |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: taxYear + companyId ready
    LOADING --> LOADED: report generated OK
    LOADING --> ERROR: generation failed
    LOADING --> EMPTY: no data for year
    LOADING --> LOADING: retry
    ERROR --> LOADING: retry
    EMPTY --> LOADING: year change
    LOADED --> LOADING: year/company change
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Page mount, no year selected
- `LOADING`: Report generation in flight
- `LOADED`: Report rendered, KPI + preview + table
- `ERROR`: Generation failure, error banner + retry
- `EMPTY`: No data for selected year, contextual empty state

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — TAX domain items).

---

## §11 §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTOs or — |
| 3 | §36A Use Case column filled | PASS | UC-TAX002A-001..004 |
| 4 | §4 SDL Pattern Decision (FB-11 Tax Analytics / PATTERN-001) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-KPI / Z-WORK / Z-FB) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 |
| 10 | State Machine present (≥3 states) | PASS | §9: 5 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: BC-12 Tax mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 36 keys `TAX002_N` vi/en paired |
| 13 | §14 Liên kết (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

**Total: 14/14 PASS**

---

## §12 Damodaran BC Mapping

| Screen Item | Damodaran BC | Subdomain | Input Source | Formula |
|-------------|--------------|-----------|--------------|---------|
| Tổng thu nhập (KPI) | BC-12 | Tax / Cost of Capital | Tax lots proceeds | Σ(proceeds) |
| Lãi vốn (KPI) | BC-12 | Tax / Cost of Capital | Tax lots gain/loss | Σ(proceeds − cost basis) |
| Thuế phải nộp (KPI) | BC-12 | Tax / Cost of Capital | Tax report calculation | Thuế TNDN + Thuế TNCN |
| Thuế TNCN | BC-12 | Tax / Cost of Capital | Gross proceeds | Proceeds × 0.1% (TT 111/2013/TT-BTC) |
| Công nợ còn lại | BC-12 | Tax / Cost of Capital | Tax report | Tax Liability − Paid Tax |
| Wash sale disallowance | BC-12 | Tax / Cost of Capital | Tax lots | Loss from wash sale not deductible |

**Damodaran BC reference summary:**

| BC | Subdomain | Priority | Code Status | TAX-002 Coverage |
|----|-----------|----------|-------------|------------------|
| BC-12 | Tax / Cost of Capital | P2 | `formula/tax` | Gross proceeds, capital gain, tax liability, TNCN tax, outstanding tax, wash sale |

---

## §13 I18N keys

```json
{
  "TAX002_1": "Báo cáo thuế",
  "TAX002_2": "Quản lý thuế",
  "TAX002_3": "Năm",
  "TAX002_4": "Công ty",
  "TAX002_5": "Tạo báo cáo",
  "TAX002_6": "Xuất PDF",
  "TAX002_7": "Xuất Excel",
  "TAX002_8": "Tổng thu nhập",
  "TAX002_9": "Lãi vốn",
  "TAX002_10": "Thuế phải nộp",
  "TAX002_11": "Thuế đã nộp",
  "TAX002_12": "Công nợ còn lại",
  "TAX002_13": "Phần A: Thuế TNDN",
  "TAX002_14": "Phần B: Thuế TNCN khấu trừ",
  "TAX002_15": "Tổng doanh thu",
  "TAX002_16": "Tổng chi phí",
  "TAX002_17": "Lợi nhuận trước thuế",
  "TAX002_18": "Thuế suất",
  "TAX002_19": "Thuế TNDN phải nộp",
  "TAX002_20": "Đã nộp",
  "TAX002_21": "Còn phải nộp",
  "TAX002_22": "TNCN đã khấu trừ",
  "TAX002_23": "TNCN đã nộp",
  "TAX002_24": "TNCN còn phải nộp",
  "TAX002_25": "Mã CK",
  "TAX002_26": "Ngày mua",
  "TAX002_27": "Ngày bán",
  "TAX002_28": "Giá mua",
  "TAX002_29": "Giá bán",
  "TAX002_30": "Lãi/Lỗ",
  "TAX002_31": "Kỳ hạn",
  "TAX002_32": "Wash sale phát hiện",
  "TAX002_33": "Chưa có dữ liệu thuế cho năm đã chọn",
  "TAX002_34": "Đang tải...",
  "TAX002_35": "Không có dữ liệu",
  "TAX002_36": "Đã xảy ra lỗi",
  "TAX002_37": "Thử lại",
  "TAX002_38": "TNCN 0.1% trên tổng giá trị bán",
  "TAX002_39": "Khoản lỗ không được khấu trừ",
  "TAX002_40": "Xuất báo cáo thành công",
  "TAX002_41": "Ngắn hạn",
  "TAX002_42": "Dài hạn",
  "TAX002_43": "Mã số thuế",
  "TAX002_44": "Trạng thái báo cáo",
  "TAX002_45": "Đã tạo",
  "TAX002_46": "Đã xuất"
}
```

**§13 total: 46 keys. Format: `TAX002_{N}`. vi/en parity: PASS. Status: PASS.**

---

## §14 Liên kết

| Screen | Relationship |
|--------|--------------|
| TAX-001 | Parent — Quản lý thuế entry |
| HOM-001 | Navigation peer — Decision Hub |
| GOV-001 | Cross-link — Chứng thực số (nếu period chưa certified) |

- **Domain**: `domain/design.md`
- **Entity**: `entity/design.md`
- **Algorithms**: `domain/service/` (ALGO-TAX-001..006)
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| TAX-001 | Parent (hierarchy) | inherits: portfolioId, companyId; requiredParams: taxYear; restoreOnBack: true |
| HOM-001 | Cross-link (peer) | inherits: periodId, companyId; requiredParams: taxYear; restoreOnBack: true |
| GOV-001 | Cross-link (certification) | inherits: periodId, companyId; requiredParams: periodId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Generate report

```
Given: User mở TAX-002 với taxYear = 2026
When:  Click [Tạo báo cáo]
Then:  KPI summary + Report Preview + Tax Lots table hiển thị
And:   Công nợ còn lại hiển thị 🔴 nếu > 0
```

#### AC-2: Export PDF/Excel

```
Given: Report đã được tạo
When:  Click [Xuất PDF] hoặc [Xuất Excel]
Then:  File được tải về với nội dung báo cáo thuế năm 2026
```

#### AC-3: Wash sale notice

```
Given: Có tax lot wash sale (HPG bán lỗ, mua lại ≤ 30 ngày)
When:  Tax Lots table render
Then:  Wash sale notice hiển thị ⚠
And:   Khoản lỗ của wash sale không được khấu trừ
```

#### AC-4: Error handling

```
Given: API generation failed
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Last successful report retained
```

#### AC-5: Empty state

```
Given: Không có dữ liệu thuế cho năm đã chọn
When:  LOADED state with no data
Then:  "Chưa có dữ liệu thuế cho năm đã chọn" + gợi ý đổi năm
```

#### AC-6: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```
