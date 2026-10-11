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

### 4.6 Exceptions


### 4.7 ALGO Mapping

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





### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Tong gia ban (totalGrossProceeds) | TaxReportVO.totalGrossProceeds | Σ(gia tri ban) -- gross proceeds per TT 111/2013 |
| Tong gia mua (totalCostBasis) | TaxReportVO.totalCostBasis | Σ(gia tri mua) -- cost basis |
| Thue TNCN | TaxLiabilityVO | Σ(proceeds) × 0.001 -- 0.1% on gross proceeds (NOT gains), TT 111/2013 Đieu 11.b.2 |
| Thue da nop | paidTax | From TaxPayment entity |
| Con phai nop | outstandingTax | taxLiability - paidTax |
| Lot holding term | HoldingTerm enum | SHORT_TERM < 12 months; LONG_TERM >= 12 months |
| Export PDF / Excel | TaxReport aggregate | Generate from closed tax lots for selected year |
| Wash sale disallowed | BR-TAX002A-04 | Losses on wash sale positions are disallowed |
| Scope: listed securities only | BR-TAX002A-02 | Only listed securities subject to TNCN |
| Scope: closed lots only | BR-TAX002A-03/07 | Only lots disposed in the selected year |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Tong gia ban | totalGrossProceeds | TaxReportDTO.totalGrossProceeds |
| Tong gia mua | totalCostBasis | TaxReportDTO.totalCostBasis |
| Thue TNCN | taxLiability | TaxReportDTO.taxLiability = totalProceeds × 0.001 |
| Thue da nop | paidTax | TaxReportDTO.paidTax |
| Con phai nop | outstandingTax | TaxReportDTO.outstandingTax = taxLiability - paidTax |
| Lot: Ky han | holdingTerm | TaxLotSummaryDTO.holdingTerm |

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
