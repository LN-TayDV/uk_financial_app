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

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Bao cao thue"   [Tai]  [In]  [Xuat PDF]                                │
│ Ky: [Q2-2026 ▼]   DN: [Cty TNHH ABC ▼]                                  │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ TAX REPORT PREVIEW ──────────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │                    BAO CAO QUYET TOAN THUE THU NHAP DOANH NGHIEP          │    │
│ │                         Ky Q2-2026 (01/04 - 30/06/2026)                   │    │
│ │                         Cty TNHH ABC — MST: 0123456789                    │    │
│ │                                                                          │    │
│ │ ┌─ PART A: TAX LIABILITY ─────────────────────────────────────────────┐  │    │
│ │ │ Tong doanh thu:              |  500.000.000.000 VND                 │  │    │
│ │ │ Tong chi phi:               | (350.000.000.000) VND                │  │    │
│ │ │ Loi nhuan truoc thue:       |  150.000.000.000 VND                │  │    │
│ │ │ Thue suat (%):             |       20%                            │  │    │
│ │ │───────────────────────────────────────────────────────────────────│  │    │
│ │ │ Thue TNDN phai nap:        |   30.000.000.000 VND                │  │    │
│ │ │ Da nop:                   |  (25.000.000.000) VND                │  │    │
│ │ │───────────────────────────────────────────────────────────────────│  │    │
│ │ │ Con phai nap:               |    5.000.000.000 VND 🔴             │  │    │
│ │ │ 🔴 = con phai nap > 0 (must pay additional tax)                   │  │    │
│ │ └────────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                          │    │
│ │ ┌─ PART B: TAX WITHHOLDING ────────────────────────────────────────┐  │    │
│ │ │ TNCN da khau tru:          |   2.000.000.000 VND                │  │    │
│ │ │ TNCN da nop:               |  (1.500.000.000) VND               │  │    │
│ │ │ Con phai nap:               |     500.000.000 VND                │  │    │
│ │ └────────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ 🔴 = con phai nap > 0 (additional tax due)                                  │
│ ✅ = da nop > thue phai nap (overpaid, refund possible)                     │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Con phai nap > 0 = additional tax due
- ✅ Da nop > Thue phai nap = overpaid, refund possible
- Part A = TNDN · Part B = TNCN withholding
- Thue TNDN = (Doanh thu - Chi phi) × 20% (or model rate from SYS-102)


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

---

## §36B Canonical Checklist (§11)

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | FAIL | §36A: 0 rows |
| 2 | §36A DTO Field column filled | FAIL | Missing |
| 3 | §36A Use Case column filled | PASS | UC rows present |
| 4 | §4 SDL Pattern Decision | FAIL | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) | PASS | §4 contains Z- zones |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | FAIL | §4 |
| 8 | §4 Binding Sheet | FAIL | §4 |
| 9 | TypeScript DTO interfaces present | FAIL | §7 |
| 10 | State Machine present (≥3 states) | FAIL | §9: 0 states |
| 11 | I18N keys ≥15 with screen prefix | FAIL | §13: 0 keys `TAX002_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

**Total: 13 items.**
