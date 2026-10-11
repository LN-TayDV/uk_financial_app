# TAX-002 — Báo cáo thuế

> ⚠️ CORRECTION 2026-10-06 (giữ nguyên làm lịch sử): Previous "VAS 08/2006-BTC" and "0.2%/5%" rates were WRONG.
> - VAS 08/2006-BTC does NOT apply to TNCN securities tax
> - TNCN securities tax = Thông tư 111/2013/TT-BTC Điều 11.b.2: **0.1% on GROSS PROCEEDS** (not realized gains)
> - Income classification (short-term/long-term) is separate from the tax rate calculation

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                        |
| **Phân hệ**  | TAX                         |
| **Menu**     | Tax → Báo cáo              |
| **Priority**  | P1                          |
| **Độ chín**  | A                           |
| **Screen Type** | Main — Report Viewer       |
| **Pattern**   | PATTERN-001 (Report Layout) — xem 4.1 re: mismatch với domain §6.1 header (PATTERN-006) |
| **Bounded Context** | Tax Management (Supporting — Domain Service) |
| **Damodaran BC** | BC-12 (Tax / Cost of Capital) |

---

## 1. Mục đích (1–2 câu)

Xem báo cáo thuế theo năm — tổng hợp giá bán chứng khoán và thuế TNCN phải nộp theo Thông tư 111/2013/TT-BTC Điều 11.b.2 (0.1% trên tổng giá trị bán — gross proceeds, không phải lợi nhuận).

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem báo cáo thuế theo năm**, để **biết thuế phải nộp và đã nộp**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện        | Đến tiếp |
|-----------|-------------------|----------|
| Menu       | Có quyền          | TAX-002 |
| TAX-001  | Click "Tạo báo cáo" (createReportBtn)  | TAX-002 |
| Deep-link  | `/tax/report?year=` | TAX-002 |

## 4. Bố cục (wire) — SDL

> **SDL:** `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `PATTERN-001 (Report Layout)`.

### 4.1 Pattern Decision

**PATTERN-001 — Report Layout** (year-command bar → KPI summary → detail table → export commands).
- Read-only report viewer: 1 input (taxYearSelect) + 1 generate command + 2 export commands + 5 KPI displays + 8-col detail table. Không có editable form field → không phải Form.
- Transaction Script: generate (UC-TAX002A-001) + export (UC-TAX002A-003/004). Không có stateful editing, không có dirty tracking.
- **Pattern mismatch flagged cho step-2**: domain §6.1 header khai báo "Pattern: PATTERN-006 (Form with Sections)" nhưng screen không có section form nào để edit (taxReportForm anchor là cụm year-select + generate, không phải form nhập liệu). SPEC giữ PATTERN-001 làm SoT đến khi step-2 xác nhận.
- Density: D2 (domain §6.1). Anchor: taxReportForm.

### 4.2 Zone Allocation

| Zone | Content | Items |
|---|---|---|
| Z-CMD | Year select + Tạo báo cáo + Xuất PDF + Xuất Excel | taxYearSelect, generateReportBtn, exportPdfBtn, exportXlsxBtn |
| Z-KPI | Report summary — 5 KPI + formula hint | reportSummary, totalGrossProceeds, totalCostBasis, taxLiability, taxLiabilityFormula, paidTax, outstandingTax |
| Z-WORK | Tax Lots Summary table (8 cột) | taxLotsTable + lotSymbol…lotHoldingTerm |
| Z-FB | Loading / error feedback | loadingState, errorState |

### 4.3 ASCII wireframe

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ Header: "Báo cáo thuế"   Năm: [2026 ▼] [Tạo báo cáo] [Xuất PDF] [Xuất Excel] │
├──────────────────────────────────────────────────────────────────────────────┤
│ KPI Summary (TT 111/2013 Điều 11.b.2 — 0.1% on gross proceeds)             │
│ ┌────────────────┬────────────────┬──────────────┬────────────┬────────────┐ │
│ │ Tổng giá bán   │ Tổng giá mua   │ Thuế TNCN    │ Thuế đã nộp│ Còn phải  │ │
│ │ 10.000.000.000 │ 9.500.000.000  │  10.000.000  │  5.000.000 │ 5.000.000 │ │
│ └────────────────┴────────────────┴──────────────┴────────────┴────────────┘ │
│ Công thức: TNCN = Σ(Giá bán) × 0.1% — TT 111/2013 Điều 11.b.2              │
├──────────────────────────────────────────────────────────────────────────────┤
│ Tax Lots Summary (TT 111/2013 Điều 10 — holding term classification)        │
│ ┌────────┬────────────┬────────────┬─────────┬────────────┬────────────┬───────────┬──────────┐ │
│ │ Mã CK  │ Ngày mua   │ Ngày bán   │ Số lượng│ Giá vốn   │ Giá bán    │ Lãi/Lỗ    │ Kỳ hạn   │ │
│ ├────────┼────────────┼────────────┼─────────┼────────────┼────────────┼───────────┼──────────┤ │
│ │ VNM    │ 15/01/2026 │ 10/03/2026 │ 1.000   │ 95.000.000 │100.000.000 │ +5.000.000│ Ngắn hạn │ │
│ └────────┴────────────┴────────────┴─────────┴────────────┴────────────┴───────────┴──────────┘ │
│ (empty state: "Chưa có dữ liệu" khi không có lot nào đã bán trong năm)        │
├──────────────────────────────────────────────────────────────────────────────┤
│ [loadingState: Đang tải...] / [errorState: Đã xảy ra lỗi + Thử lại]          │
└──────────────────────────────────────────────────────────────────────────────┘
```

**KPI nguồn (per domain §4 TaxReportVO + BR-TAX002A-01):**
- `Tổng giá bán` (totalGrossProceeds): Σ(gia trị bán) — gross proceeds
- `Tổng giá mua` (totalCostBasis): Σ(giá trị mua) — cost basis
- `Thuế TNCN` (taxLiability): Σ(proceeds) × 0.1% — TT 111/2013 Điều 11.b.2 (on gross proceeds, NOT gains)
- `Thuế đã nộp` (paidTax): từ TaxPayment
- `Còn phải nộp` (outstandingTax): taxLiability − paidTax

### 4.4 Slot Sheet (23 slots — matches domain §6.1)

| # | Slot | Type | Zone | Label vi |
|---|---|---|---|---|
| 1 | taxReportForm | FORM | Z-CMD | Form báo cáo (cụm year + generate) |
| 2 | taxYearSelect | SELECT | Z-CMD | Năm thuế |
| 3 | generateReportBtn | COMMAND | Z-CMD | Tạo báo cáo |
| 4 | reportSummary | DISPLAY | Z-KPI | Tổng hợp báo cáo |
| 5 | totalGrossProceeds | DISPLAY | Z-KPI | Tổng giá bán |
| 6 | totalCostBasis | DISPLAY | Z-KPI | Tổng giá mua |
| 7 | taxLiability | DISPLAY | Z-KPI | Thuế phải nộp |
| 8 | taxLiabilityFormula | DISPLAY | Z-KPI | Công thức thuế |
| 9 | paidTax | DISPLAY | Z-KPI | Thuế đã nộp |
| 10 | outstandingTax | DISPLAY | Z-KPI | Thuế còn phải nộp |
| 11 | taxLotsTable | TABLE | Z-WORK | Bảng lô thuế |
| 12 | lotSymbol | TABLE-COL | Z-WORK | Mã CK |
| 13 | lotAcquisitionDate | TABLE-COL | Z-WORK | Ngày mua |
| 14 | lotDisposalDate | TABLE-COL | Z-WORK | Ngày bán |
| 15 | lotQuantity | TABLE-COL | Z-WORK | Số lượng |
| 16 | lotCostBasis | TABLE-COL | Z-WORK | Giá vốn |
| 17 | lotProceeds | TABLE-COL | Z-WORK | Giá bán |
| 18 | lotCapitalGain | TABLE-COL | Z-WORK | Lãi/Lỗ |
| 19 | lotHoldingTerm | TABLE-COL | Z-WORK | Kỳ hạn (Badge) |
| 20 | exportPdfBtn | COMMAND | Z-CMD | Xuất PDF |
| 21 | exportXlsxBtn | COMMAND | Z-CMD | Xuất Excel |
| 22 | loadingState | FEEDBACK | Z-FB | Đang tải |
| 23 | errorState | FEEDBACK | Z-FB | Lỗi + retry |

### 4.5 Binding Sheet

| Slot | Binds to | Direction | Source |
|---|---|---|---|
| taxYearSelect | TaxReportDTO.taxYear | ↕ | year param — ReportPeriodSelected event |
| generateReportBtn | POST /api/tax/report/generate | → | UC-TAX002A-001 → TaxReportGenerated |
| reportSummary | TaxReportDTO | ← | GET /api/tax/report?year= |
| totalGrossProceeds | TaxReportDTO.totalGrossProceeds | ← | Σ(proceeds) |
| totalCostBasis | TaxReportDTO.totalCostBasis | ← | Σ(cost basis) |
| taxLiability | TaxReportDTO.taxLiability | ← | totalProceeds × 0.001 (BR-TAX002A-01) |
| taxLiabilityFormula | — (static display) | — | "TNCN = Σ(Giá bán) × 0.1%" |
| paidTax | TaxReportDTO.paidTax | ← | TaxPayment |
| outstandingTax | TaxReportDTO.outstandingTax | ← | taxLiability − paidTax |
| taxLotsTable | TaxLotSummaryDTO[] | ← | GET /api/tax/lots?year= (UC-TAX002A-002) |
| lotSymbol…lotHoldingTerm | TaxLotSummaryDTO.{symbol,acquisitionDate,disposalDate,quantity,costBasis,proceeds,capitalGain,holdingTerm} | ← | 8 cột |
| exportPdfBtn | GET /api/tax/report/{reportId}/export/pdf | → | UC-TAX002A-003 → TaxReportExported |
| exportXlsxBtn | GET /api/tax/report/{reportId}/export/xlsx | → | UC-TAX002A-004 → TaxReportExported |

### 4.6 Exceptions + ALGO Mapping

| Exception | Trigger | Handling | Rule |
|---|---|---|---|
| No data for year | Không có lot nào có disposalDate trong năm | Empty table + messages.noData | BR-TAX002A-03/07 |
| Non-listed security | Lot thuộc chứng khoán chưa niêm yết | Excluded khỏi report (taxLotsExcluded++) | BR-TAX002A-02 |
| Wash sale disallowance | Mua lại trong 365 ngày sau bán lỗ | Loss disallowed (washSaleDisallowances) | BR-TAX002A-04 |
| Export failure | PDF/XLSX generation error | errorState + retry | — |

| ALGO | Mapping | UC |
|---|---|---|
| ALGO-TAX002A-001 | generateTaxReport — aggregate closed lots → TaxReport | UC-TAX002A-001 |
| ALGO-TAX002A-002 | getTaxLotsForYear — filter closed lots by year | UC-TAX002A-002 |
| ALGO-TAX002A-003 | exportToPDF — render report to PDF file | UC-TAX002A-003 |
| ALGO-TAX002A-004 | exportToXLSX — render report to XLSX file | UC-TAX002A-004 |

> **ALGO index**: domain §8 TaxReportService defines 4 service methods (UC-TAX002A-001..004). **No ALGO files exist** (no domain/service/ directory for TAX-002) — pending step-5 generation.

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|---|---|---|:--:|---|
| `taxYearSelect` | Năm thuế | Select (year) | ✓ | TaxYear — BR-TAX002A-05 (Jan 1 – Dec 31) |
| `totalGrossProceeds` | Tổng giá bán | Money (readonly) | | TaxReport.totalGrossProceeds — BR-TAX002A-01 |
| `totalCostBasis` | Tổng giá mua | Money (readonly) | | TaxReport.totalCostBasis |
| `taxLiability` | Thuế TNCN phải nộp | Money (readonly) | | TaxReport.taxLiability = totalProceeds × 0.001 — BR-TAX002A-01 |
| `taxLiabilityFormula` | Công thức thuế | Display (readonly) | | "TNCN = Σ(Giá bán) × 0.1%" — TT 111/2013 Điều 11.b.2 |
| `paidTax` | Thuế đã nộp | Money (readonly) | | TaxReport.paidTax (TaxPayment) |
| `outstandingTax` | Thuế còn phải nộp | Money (readonly) | | TaxReport.outstandingTax = taxLiability − paidTax |

> **Removed from old SPEC (invented — no domain backing)**: `totalIncome`, `totalTax`, `netIncome`, Income Summary table (incomeType/amount/taxAmount) — **no TaxIncome entity exists** in domain §3/§4/§5; TNCN tax base is gross proceeds, not income. Old SPEC's "Thu nhập ròng" concept removed.

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case |
|---|---|---|---|
| **Tạo báo cáo** | Generate report for selected year → TaxReportGenerated | View | UC-TAX002A-001 |
| **Xuất PDF** | Export report to PDF → TaxReportExported | View | UC-TAX002A-003 |
| **Xuất Excel** | Export report to XLSX → TaxReportExported | View | UC-TAX002A-004 |

Domain events (domain §2): TaxReportGenerated, TaxReportExported, TaxLotIncluded, TaxLotExcluded, ReportPeriodSelected.

> Old SPEC's UC-TAX-004/UC-TAX-005 numbering fixed → canonical UC-TAX002A-003/004 (domain §8). generateReportBtn action was missing from old §6 — added.

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

| Method | Resource | DTO | UC |
|---|---|---|---|
| POST | `/api/tax/report/generate` | GenerateTaxReportDTO → TaxReportDTO | UC-TAX002A-001 |
| GET | `/api/tax/report?year=` | TaxReportDTO | UC-TAX002A-001 (read-back) |
| GET | `/api/tax/lots?year=` | TaxLotSummaryDTO[] | UC-TAX002A-002 |
| GET | `/api/tax/report/{reportId}/export/pdf` | File (PDF) | UC-TAX002A-003 |
| GET | `/api/tax/report/{reportId}/export/xlsx` | File (XLSX) | UC-TAX002A-004 |

> **Removed**: `GET /api/tax/income?year=` → `TaxIncomeDTO[]` — no TaxIncome entity in domain (Income Summary concept removed).

### 7.1 Result DTO — TaxReportDTO (from TaxReportVO, domain §4)

```typescript
interface TaxReportDTO {
    reportId: string;
    taxYear: number;                    // BR-TAX002A-05: Jan 1 – Dec 31
    status: 'DRAFT' | 'GENERATED' | 'EXPORTED';
    generatedAt: string;
    generatedBy: string;

    // Summary (TT 111/2013 Điều 11.b.2)
    totalGrossProceeds: number;        // Σ(gia trị bán)
    totalCostBasis: number;            // Σ(giá trị mua)
    totalProceeds: number;             // Σ(proceeds) — tax base
    taxLiability: number;              // totalProceeds × 0.001 — BR-TAX002A-01
    paidTax: number;                   // TaxPayment
    outstandingTax: number;            // taxLiability − paidTax

    // By holding term (TT 111/2013 Điều 10) — không áp dụng cho VN CK (domain §4 note)
    shortTermGains: number;            // < 12 tháng
    longTermGains: number;             // ≥ 12 tháng

    // Wash sale
    washSaleDisallowances: number;     // BR-TAX002A-04

    // Scope counters
    taxLotsIncluded: number;           // BR-TAX002A-02/03/07
    taxLotsExcluded: number;

    taxLots: TaxLotSummaryDTO[];
}
```

### 7.2 Result DTO — TaxLotSummaryDTO (from TaxLotSummaryVO, domain §4)

```typescript
interface TaxLotSummaryDTO {
    id: string;
    securityId: string;
    symbol: string;
    acquisitionDate: string;          // TT 111/2013 Điều 10
    disposalDate: string;             // BR-TAX002A-03: must be set (closed lot)
    quantity: number;
    costBasis: number;                // giá mua vốn
    proceeds: number;                 // giá trị bán
    capitalGain: number;              // proceeds − costBasis
    holdingTerm: 'SHORT_TERM' | 'LONG_TERM';  // TT 111/2013 Điều 10
    taxApplicable: boolean;           // proceeds > 0
}
```

### 7.3 Request DTO — GenerateTaxReportDTO

```typescript
interface GenerateTaxReportDTO {
    userId: string;
    year: number;                     // BR-TAX002A-05
}
```

## 8. Empty / Error / Loading states

| State | Trigger | UI | Rule |
|---|---|---|---|
| Empty | Không có lot nào có disposalDate trong năm đã chọn | Table rỗng + "Chưa có dữ liệu" (messages.noData) | BR-TAX002A-03/07 |
| Excluded | Lot không niêm yết (HOSE/HNX/UPCOM) | taxLotsExcluded counter tăng, lot không hiện trong table | BR-TAX002A-02 |
| Loading | Đang generate / export | loadingState "Đang tải..." | — |
| Error | API error (generate/get/export) | errorState "Đã xảy ra lỗi" + retry | — |
| Wash sale | Mua lại trong 365 ngày sau bán lỗ | washSaleDisallowances trong summary | BR-TAX002A-04 |

## 9. State Machine (domain §7 — 7 states)

| State | Description |
|---|---|
| `INITIAL` | Page mounted, no year selected |
| `LOADING` | Initial data fetch (tax years, cached reports) |
| `SELECTING` | Year selection in progress |
| `GENERATING` | Report generation in progress |
| `LOADED` | Report displayed |
| `EXPORTING` | Export (PDF/XLSX) in progress |
| `ERROR` | API error |

```
INITIAL ──(mount)──► LOADING ──(fetch tax years/cached reports)──► SELECTING
    │                    │
    │                    └─(fetch error)──► ERROR ──(retry)──► LOADING
    │
    └─(not interactive)──────────────────────────────────────────► (waiting for user)

SELECTING ──(year change)──► SELECTING ──(generate)──► GENERATING ──(success)──► LOADED ──(export)──► EXPORTING ──(success)──► LOADED
    │                                    │                              │
    │                                    │                              └─(export success)──► LOADED
    │                                    │
    │                                    └─(failure)──► ERROR ──(retry)──► GENERATING
    │
    └─(year change)──► SELECTING

LOADED ──(year change)──► SELECTING
LOADED ──(export)──► EXPORTING
EXPORTING ──(success)──► LOADED
EXPORTING ──(failure)──► ERROR
ERROR ──(retry)──► GENERATING
ERROR ──(year change)──► SELECTING
```

**States:** 7 (INITIAL, LOADING, SELECTING, GENERATING, LOADED, EXPORTING, ERROR) — ≥4 required: PASS

**Transitions:**

| From | Event | To | Side Effects |
|------|-------|----|--------------|
| INITIAL | Component mount | LOADING | Fetch available tax years, cached reports |
| LOADING | Fetch success | SELECTING | Populate year selector |
| LOADING | Fetch error | ERROR | Show error, allow retry |
| SELECTING | Year change | SELECTING | Update selected year |
| SELECTING | Click [Tạo báo cáo] | GENERATING | POST /api/tax/report/generate |
| GENERATING | API success | LOADED | Display TaxReportDTO |
| GENERATING | API failure | ERROR | Show error banner |
| LOADED | Year change | SELECTING | Clear report, update year |
| LOADED | Click [Xuất PDF/XLSX] | EXPORTING | GET /api/tax/report/{id}/export/{format} |
| EXPORTING | API success | LOADED | Trigger file download |
| EXPORTING | API failure | ERROR | Show error banner |
| ERROR | Retry | GENERATING | Re-fire last API call |
| ERROR | Year change | SELECTING | Clear error, update year |

## 10. §36A — Domain Traceability (mirror domain §6.1 — 23 items)

> Canonical traceability table = `domain/design.md` §6.1. Mirror nguyên trạng, không thêm/bớt item.

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | taxReportForm | FORM | TaxReportVO — form tạo báo cáo | TaxReportDTO | UC-TAX002A-001 | LOADED | — | TT 111/2013 Điều 11.b.2 |
| 2 | taxYearSelect | SELECT | TaxYearVO — năm thuế | TaxReportDTO.taxYear | UC-TAX002A-001 | LOADED | Change → selecting | — |
| 3 | generateReportBtn | COMMAND | GenerateTaxReport command — tạo báo cáo | — | UC-TAX002A-001 | LOADED | Click → generating | TT 111/2013 Điều 11.b.2 |
| 4 | reportSummary | DISPLAY | TaxReportVO — tóm tắt báo cáo | TaxReportDTO | UC-TAX002A-001 | LOADED | — | TT 111/2013 Điều 11.b.2 |
| 5 | totalGrossProceeds | DISPLAY | TaxReport.totalGrossProceeds — tổng giá bán | TaxReportDTO.totalGrossProceeds | UC-TAX002A-001 | LOADED | — | TT 111/2013 Điều 11.b.2 |
| 6 | totalCostBasis | DISPLAY | TaxReport.totalCostBasis — tổng giá mua | TaxReportDTO.totalCostBasis | UC-TAX002A-001 | LOADED | — | TT 111/2013 Điều 11.b.2 |
| 7 | taxLiability | DISPLAY | TaxReport.taxLiability — thuế phải nộp | TaxReportDTO.taxLiability | UC-TAX002A-001 | LOADED | — | TT 111/2013 Điều 11.b.2 |
| 8 | taxLiabilityFormula | DISPLAY | TNCN = Σ(proceeds) × 0.001 — công thức thuế | — | UC-TAX002A-001 | LOADED | — | TT 111/2013 Điều 11.b.2 |
| 9 | paidTax | DISPLAY | TaxReport.paidTax — thuế đã nộp | TaxReportDTO.paidTax | UC-TAX002A-001 | LOADED | — | TT 111/2013 Điều 11.b.2 |
| 10 | outstandingTax | DISPLAY | TaxReport.outstandingTax — còn phải nộp | TaxReportDTO.outstandingTax | UC-TAX002A-001 | LOADED | — | TT 111/2013 Điều 11.b.2 |
| 11 | taxLotsTable | TABLE | TaxLotSummaryVO[] — bảng lô thuế | TaxLotSummaryDTO[] | UC-TAX002A-002 | LOADED | — | TT 111/2013 Điều 11.b.2 |
| 12 | lotSymbol | TABLE-COL | TaxLotSummary.symbol — mã CK | TaxLotSummaryDTO.symbol | UC-TAX002A-002 | LOADED | — | — |
| 13 | lotAcquisitionDate | TABLE-COL | TaxLotSummary.acquisitionDate — ngày mua | TaxLotSummaryDTO.acquisitionDate | UC-TAX002A-002 | LOADED | — | TT 111/2013 Điều 10 |
| 14 | lotDisposalDate | TABLE-COL | TaxLotSummary.disposalDate — ngày bán | TaxLotSummaryDTO.disposalDate | UC-TAX002A-002 | LOADED | — | TT 111/2013 Điều 11.b.2 |
| 15 | lotQuantity | TABLE-COL | TaxLotSummary.quantity — số lượng | TaxLotSummaryDTO.quantity | UC-TAX002A-002 | LOADED | — | — |
| 16 | lotCostBasis | TABLE-COL | TaxLotSummary.costBasis — giá vốn | TaxLotSummaryDTO.costBasis | UC-TAX002A-002 | LOADED | — | TT 111/2013 Điều 11.b.2 |
| 17 | lotProceeds | TABLE-COL | TaxLotSummary.proceeds — giá trị bán | TaxLotSummaryDTO.proceeds | UC-TAX002A-002 | LOADED | — | TT 111/2013 Điều 11.b.2 |
| 18 | lotCapitalGain | TABLE-COL | TaxLotSummary.capitalGain — lãi/lỗ vốn | TaxLotSummaryDTO.capitalGain | UC-TAX002A-002 | LOADED | — | TT 111/2013 Điều 11.b.2 |
| 19 | lotHoldingTerm | TABLE-COL | TaxLotSummary.holdingTerm — kỳ hạn | TaxLotSummaryDTO.holdingTerm | UC-TAX002A-002 | LOADED | Badge | TT 111/2013 Điều 10 |
| 20 | exportPdfBtn | COMMAND | ExportToPDF command — xuất PDF | — | UC-TAX002A-003 | LOADED | Click → exporting | TT 111/2013 Điều 11.b.2 |
| 21 | exportXlsxBtn | COMMAND | ExportToXLSX command — xuất Excel | — | UC-TAX002A-004 | LOADED | Click → exporting | TT 111/2013 Điều 11.b.2 |
| 22 | loadingState | FEEDBACK | Report generation loading | — | UC-TAX002A-001 | LOADING/GENERATING | — | — |
| 23 | errorState | FEEDBACK | Error message | — | UC-TAX002A-001 | ERROR | — + retry | — |

**Total: 23 screen items. Target: ≥ 10. Status: PASS.**

## 11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích + User story present | PASS | §1–§2 |
| 2 | §3 Entry conditions / deep-link | PASS | §3 (Menu, TAX-001, /tax/report?year=) |
| 3 | §4 SDL wireframe with zones | PASS | §4.1–4.6 (Z-CMD/Z-KPI/Z-WORK/Z-FB, 23 slots, binding sheet) |
| 4 | §5 Fields bound to domain | PASS | 7 fields → TaxReportVO/TaxYear |
| 5 | §6 Actions mapped to UC | PASS | 3 actions → UC-TAX002A-001/003/004 |
| 6 | §7 API + DTOs defined | PASS | 5 endpoints, TaxReportDTO + TaxLotSummaryDTO + GenerateTaxReportDTO |
| 7 | §8 Empty/Error states | PASS | 5 states |
| 8 | §9 State machine | PASS | 6 states (domain §7) + ASCII |
| 9 | §36A traceability ≥10 items | PASS | 23 items (domain §6.1 mirror) |
| 10 | §36B checklist itself | PASS | This section |
| 11 | §36D Damodaran BC mapping | PASS | §12 — BC-12 ×7 + regulation ×1 |
| 12 | §13 I18N keys match files | PASS | 33 actual keys side-by-side + defects flagged |
| 13 | §14 Liên kết verified | PASS | Parent TAX-001 + entity + domain + i18n verified |
| 14 | Pattern consistency | FLAG | SPEC PATTERN-001 vs domain §6.1 header PATTERN-006 — pending step-2 |

## 12. §36D — Damodaran BC Mapping

| # | §36A item | Damodaran BC / Source | Mapping |
|---|---|---|---|
| 1 | totalGrossProceeds #5 | BC-12 Tax / Cost of Capital | Gross proceeds base — TT 111/2013 Điều 11.b.2 tax base (Σ proceeds), BR-TAX002A-01 |
| 2 | taxLiability #7 + taxLiabilityFormula #8 | BC-12 + TT 111/2013/TT-BTC Điều 11.b.2 | taxLiability = totalProceeds × 0.001 — 0.1% securities tax on gross proceeds (NOT gains) |
| 3 | paidTax #9 + outstandingTax #10 | BC-12 / internal policy | Tax payment tracking; outstandingTax = taxLiability − paidTax |
| 4 | lotCostBasis #16 + lotProceeds #17 + lotCapitalGain #18 | BC-12 | Per-lot capital gain = proceeds − cost basis (TT 111/2013 Điều 11.b.2 lineage) |
| 5 | lotHoldingTerm #19 | BC-12 + TT 111/2013 Điều 10 | SHORT_TERM < 12 tháng / LONG_TERM ≥ 12 tháng (classification — domain §4 note: không áp dụng cho VN CK) |
| 6 | taxLotsTable #11 | BC-12 / internal policy | Scope filters: listed-only (BR-TAX002A-02), closed-only (BR-TAX002A-03/07); wash sale disallowance (BR-TAX002A-04) |
| 7 | exportPdfBtn #20 + exportXlsxBtn #21 | BC-12 / internal policy | Export artifacts for tax filing submission |
| 8 | — (regulation row) | TT 111/2013/TT-BTC | Điều 11.b.2: TNCN 0.1% trên tổng giá trị bán chứng khoán (verified via CORRECTION 2026-10-06); Điều 10: holding term classification |

## 13. §13 I18N Keys — actual ./i18n/vi.json + en.json (33 keys per file)

| Key | vi | en |
|---|---|---|
| screenId | TAX-002 | TAX-002 |
| screenName | Báo cáo thuế | Tax Report |
| fields.taxYear | Năm thuế | Tax Year |
| fields.totalIncome | Tổng thu nhập | Total Income |
| fields.shortTermGains | Lãi ngắn hạn | Short-term Gains |
| fields.longTermGains | Lãi dài hạn | Long-term Gains |
| fields.totalGains | Tổng lãi | Total Gains |
| fields.totalLosses | Tổng lỗ | Total Losses |
| fields.netGainLoss | Lãi/Lỗ ròng | Net Gain/Loss |
| fields.totalDividends | Tổng cổ tức | Total Dividends |
| fields.taxLiability | Thuế phải nộp | Tax Liability |
| fields.paidTax | Thuế đã nộp | Tax Paid |
| fields.outstandingTax | Thuế còn phải nộp | Outstanding Tax |
| fields.capitalGain | Lãi vốn | Capital Gain |
| fields.holdingPeriod | Thời gian nắm giữ | Holding Period |
| fields.costBasis | Giá mua | Cost Basis |
| fields.proceeds | Giá bán | Proceeds |
| messages.exportPdf | Xuất PDF | Export PDF |
| messages.exportExcel | Xuất Excel | Export Excel |
| messages.generate | Tạo báo cáo | Generate Report |
| messages.loading | Đang tải... | Loading... |
| messages.error | Đã xảy ra lỗi | An error occurred |
| messages.noData | Chưa có dữ liệu | No data |
| sections.summary | Tổng hợp | Summary |
| sections.incomeSummary | Tổng hợp thu nhập | Income Summary |
| sections.taxLots | Chi tiết lô chứng khoán | Tax Lots Detail |
| sections.dividends | Cổ tức | Dividends |
| ENUM.TAX_STATUS.OPEN | Mở | Open |
| ENUM.TAX_STATUS.SOLD | Đã bán | Sold |
| ENUM.TAX_STATUS.WASH_SALE | Wash Sale | Wash Sale |
| ENUM.TAX_STATUS.EXEMPT | Miễn thuế | Exempt |
| ENUM.REPORT_STATUS.DRAFT | Nháp | Draft |
| ENUM.REPORT_STATUS.CALCULATED | Đã tính | Calculated |
| ENUM.REPORT_STATUS.SUBMITTED | Đã nộp | Submitted |
| ENUM.REPORT_STATUS.APPROVED | Đã duyệt | Approved |

**vi/en key parity: OK** (both files 33 keys, identical structure).

**Defects flagged (pending step-5 correction):**
1. `fields.*` contains 6 non-domain concepts: totalIncome, totalGains, totalLosses, netGainLoss, totalDividends, holdingPeriod — domain §6.1 has totalGrossProceeds/totalCostBasis/totalProceeds/washSaleDisallowances/taxLiabilityFormula instead; no TaxIncome/Dividend entity in domain §3/§4/§5.
2. `ENUM.TAX_STATUS` (OPEN/SOLD/WASH_SALE/EXEMPT) — not in domain. Domain has lot-level `holdingTerm: SHORT_TERM|LONG_TERM` (TaxLotSummaryVO) and report-level `status: DRAFT|GENERATED|EXPORTED` (TaxReportVO).
3. `ENUM.REPORT_STATUS` values (DRAFT/CALCULATED/SUBMITTED/APPROVED) ≠ domain TaxReportVO.status (DRAFT/GENERATED/EXPORTED) — CALCULATED/SUBMITTED/APPROVED are invented states.
4. Missing keys for §36A items: totalGrossProceeds, totalCostBasis, totalProceeds, washSaleDisallowances, taxLiabilityFormula, lotAcquisitionDate, lotDisposalDate, lotQuantity, lotProceeds, lotCapitalGain, lotHoldingTerm, errorState-retry — 12 planned keys (design SoT below).
5. `sections.incomeSummary` + `sections.dividends` — not domain-backed (Income Summary table removed from §4; no TaxIncome entity).

**Planned keys (12, design SoT for step-5):** fields.totalGrossProceeds, fields.totalCostBasis, fields.totalProceeds, fields.washSaleDisallowances, fields.taxLiabilityFormula, fields.lotAcquisitionDate, fields.lotDisposalDate, fields.lotQuantity, fields.lotProceeds, fields.lotCapitalGain, fields.lotHoldingTerm, messages.retry.

**§13 total: 33 actual keys + 12 planned = 45 keys.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của TAX-002A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 liệt kê keys legacy dot. Migration sang registry numeric `{TAX002}_{N}` sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- **Parent navigation**: [TAX-001/a Quản lý thuế](../001/a/SPEC.md) — button "Tạo báo cáo" (createReportBtn)
- **Domain**: [./domain/design.md](./domain/design.md) — BC Tax Management (Supporting — Domain Service), sub-domain Tax Report Generation
- **Entity**: [./entity/design.md](./entity/design.md) — TaxReport AR, TaxLotSummaryVO
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json)
- **Upstream**: TAX-001 tax lots — closed TaxLots (disposalDate set) → TaxReport.taxLots (domain §9 Data Lineage); PFL domain SELL orders → closed TaxLots
- **Downstream**: PDF / XLSX export → tax filing submission
- **Regulation**: TT 111/2013/TT-BTC Điều 10 (holding term classification) + Điều 11.b.2 (TNCN 0.1% trên tổng giá trị bán — gross proceeds)
- **Stale usecase note**: `domain/usecase/` contains only `UC-TAX-005.md` (ViewIncomeClassification) — pre-canonical income-classification concept under BC "Data Governance — Income Classification" that domain does NOT support (no TaxIncome entity, no incomeByType field; Income Summary removed from §4). Canonical UCs: UC-TAX002A-001..004 per domain §8 — **UC files for UC-TAX002A-001..004 do not exist** — pending step-2 backfill.
- **ALGO index note**: domain §8 TaxReportService defines 4 methods (UC-TAX002A-001..004). No domain/service/ directory exists for TAX-002 — ALGO files pending step-5.
- **Pattern mismatch note**: SPEC header PATTERN-001 (Report Layout) vs domain §6.1 header PATTERN-006 (Form with Sections) — pending step-2 confirmation (screen is a read-only report viewer, no editable form sections).
