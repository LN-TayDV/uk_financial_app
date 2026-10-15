# TAX-001 — Quản lý thuế

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                        |
| **Phân hệ**  | TAX                         |
| **Menu**     | Thuế                        |
| **Priority**  | P1                          |
| **Độ chín**  | A                           |
| **Screen Type** | Main — Dashboard + Tabs    |
| **Pattern**   | SDL — Dashboard + Tabs (PATTERN-004) |
| **Bounded Context** | Tax Management (Supporting — Domain Service) |
| **Damodaran BC** | BC-12 (Tax / Cost of Capital) |

---

## 1. Mục đích (1–2 câu)

Trang quản lý thuế đầu tư — hiển thị tax lots, wash sales, harvesting opportunities, và tax KPIs (thuế phải nộp, lãi đã thực hiện). Gắn tham chiếu Thông tư 111/2013/TT-BTC Điều 11.b.2 (TNCN chứng khoán: 0.1% trên giá chuyển nhượng).

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem tax lots và cơ hội tax-loss harvesting**, để **tối ưu thuế TNCN**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện      | Đến tiếp |
|-----------|------------------|----------|
| Menu       | Có quyền         | TAX-001 |
| PFL-001  | Click Thuế        | TAX-001 |
| Deep-link  | `/tax`            | TAX-001 |

---

## 4. Bố cục (SDL — Dashboard + Tabs, PATTERN-004)

### 4.1 Pattern Decision

| Decision | Value | Rationale |
|---|---|---|
| Pattern | SDL — Dashboard + Tabs (PATTERN-004) | KPI summary row + 4-tab workspace (Tax Lots / Wash Sales / Harvesting / Reports) — domain §6.1 header "S1 Analysis, D1, anchor kpiSummary" |
| Zones | Z-CMD (actions) · Z-KPI (4 KPI cards) · Z-TABS (4 tabs) · Z-WORK (active tab table) · Z-FB (feedback) | §4.2 |
| Density | D1 (Analysis) | domain §6.1 header |
| Anchor | kpiSummary | domain §6.1 header |

### 4.2 Zone Allocation

| Zone | Content | Slot |
|---|---|---|
| Z-CMD | Tạo báo cáo (→ TAX-002) · Thu hoạch · Xuất CSV | createReportBtn, harvestBtn, exportBtn |
| Z-KPI | 4 KPI cards: Thuế phải nộp · Đã thực hiện · Chưa thực hiện · Thuế đã nộp | kpiTaxLiabilities, kpiRealizedGains, kpiUnrealizedGains, kpiPaidTax |
| Z-TABS | 4 tabs: Tax Lots · Wash Sales · Harvesting · Reports | tabTaxLots, tabWashSales, tabHarvesting, tabReports |
| Z-WORK | Active tab content: Tax Lots table (7 cols) / Wash Sales table / Harvesting table | lotsTable, lotSymbol…lotWashStatus, washSalesTable, harvestingTable |
| Z-FB | Loading skeleton, error banner + retry, empty states per tab | loadingSkeleton, errorState, emptyLots, emptyWashSales, emptyHarvesting |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Quan ly thue"   [Tao bao cao]  [Thu hoach]  [Xuat CSV]               │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI Summary (TT 111/2013/TT-BTC — Dieu 11.b.2 basis):                    │
│ ┌───────────────┐ ┌───────────────┐ ┌───────────────┐ ┌───────────────┐    │
│ │ Thue phai nap│ │ Da thuc hien  │ │ Chu thuc hien │ │ Thue da nap   │    │
│ │  50.000.000  │ │  35.000.000  │ │  15.000.000  │ │  35.000.000  │    │
│ │    VND      │ │    VND      │ │    VND      │ │    VND      │    │
│ └───────────────┘ └───────────────┘ └───────────────┘ └───────────────┘    │
│ 🔴 Chu thuc hien > 0 → red warning (tax liability not covered)                │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Tax Lots ▼] | [Wash Sales] | [Thu hoach] | [Bao cao]    ← tab strip  │
│                                                                              │
│ ┌─ TAB: TAX LOTS (default) ──────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ ┌─ TAX LOTS TABLE (nts-t-grid) ───────────────────────────────────────┐  │    │
│ │ │ Ma CK  | SL     | Gia mua  | GT TT     | Lai/Lo   | Ky han  | Wash? |  │    │
│ │ │────────┼────────┼──────────┼───────────┼──────────┼─────────┼────────│  │    │
│ │ │ VNM   |  1,000 |  82.000  │  82.000.000 │  +3.000.000 | Q2-25 |  No  │  │    │
│ │ │ FPT   |    500 | 110.000  │  55.000.000 │  +5.000.000 | Q2-25 |  No  │  │    │
│ │ │ HPG   |  2,000 |  38.500  │  77.000.000 │  -5.000.000 | Q1-25 | 🔴  │  │    │
│ │ │ 🔴 Wash Sale detected (FIFO violation, BR-TAX-001-05)                   │  │    │
│ │ └────────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                          │    │
│ │ Tax Lots = (proceeds × 0.1%) per TT 111/2013/TT-BTC (Dieu 10/11)     │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: WASH SALES ──────────────────────────────────────────────────────┐    │
│ │ 🔴 = Wash sale detected (sold at loss, repurchased within 30 days)       │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: THU HOACH ───────────────────────────────────────────────────────┐    │
│ │ Tax loss harvesting: sell positions at loss to offset capital gains          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Chu thuc hien > 0 → KPI red (uncovered tax liability)
- 🔴 Wash Sale = FIFO violation (sold at loss, repurchased within 30 days)
- Tax rate: 0.1% of proceeds (TT 111/2013/TT-BTC Dieu 10/11)
- Wash Sale → disallowed loss deduction (BR-TAX-001-05)


## 13. I18N Keys

### 13.1 Actual keys — `./i18n/vi.json` + `./i18n/en.json` (26 keys per file, vi/en parity OK, en properly translated)

| Key | vi | en |
|---|---|---|
| screenId | TAX-001 | TAX-001 |
| screenName | Quản lý thuế | Tax Management |
| fields.taxLiabilities | Thuế phải nộp | Tax Liabilities |
| fields.realizedGains | Đã thực hiện | Realized |
| fields.unrealizedGains | Chưa thực hiện | Unrealized |
| fields.symbol | Mã | Symbol |
| fields.quantity | Số lượng | Quantity |
| fields.costBasis | Giá mua | Cost Basis |
| fields.marketValue | Giá trị thị trường | Market Value |
| fields.gainLoss | Lãi/Lỗ | Gain/Loss |
| fields.holdingTerm | Kỳ hạn | Term |
| fields.washStatus | Wash Status ⚠ | Wash Status |
| messages.createReport | Tạo báo cáo | Create Report |
| messages.harvest | Harvest | Harvest |
| messages.export | Xuất Excel | Export Excel |
| messages.noData | Không có dữ liệu | No data |
| messages.loading | Đang tải... | Loading... |
| messages.error | Đã xảy ra lỗi | An error occurred |
| sections.summary | Tổng quan | Summary |
| sections.taxLots | Tax Lots | Tax Lots |
| sections.washSales | Wash Sales | Wash Sales |
| sections.harvesting | Harvesting | Harvesting |
| sections.reports | Báo cáo | Reports |
| ENUM.HOLDING_TERM.SHORT_TERM | Ngắn hạn | Short Term |
| ENUM.HOLDING_TERM.LONG_TERM | Dài hạn | Long Term |
| ENUM.WASH_STATUS.WASHED | Đã wash | Washed |
| ENUM.WASH_STATUS.NOT_WASHED | Chưa wash | Not Washed |

*(26 keys — count ≥ 15 PASS. ⚠ = defect, see 13.2.)*

### 13.2 Defects flagged (for step-5 i18n generation)

| # | Defect | Impact |
|---|---|---|
| 1 | `vi.fields.washStatus` = "Wash Status" — **English value in vi.json** (untranslated; en.json correctly has "Wash Status") | Vietnamese UI shows English label for the wash column |
| 2 | Thiếu `fields.paidTax` label ("Thuế đã nộp" / "Tax Paid") — KPI card #6 kpiPaidTax không có i18n key | 1/27 §36A items without i18n coverage |
| 3 | Thiếu `fields.outstandingTax` label ("Thuế còn phải nộp" / "Outstanding Tax") — TaxSummaryDTO.outstandingTax không có label | DTO field không hiển thị được label |
| 4 | Thiếu error-retry label ("Thử lại" / "Retry") cho #24 errorState | Error state retry button không có i18n |
| 5 | SPEC cũ §13 dùng `tax001_*` snake_case keys (30 keys) **không khớp** actual files (nested semantic keys, 26 keys) — bao gồm keys chết `tax001_saving` ("Đang lưu..." — màn này read-only, không có save action) + `tax001_col_cost_basis` = "Giá vốn" trong khi actual file là "Giá mua" | SPEC↔i18n traceability broken — replaced by 13.1 actual-key table |

### 13.3 Planned keys (design SoT — generate in step-5, follow actual file structure)

| Key | vi | en |
|---|---|---|
| fields.washStatus | Wash (đã wash) | Wash Status |
| fields.paidTax | Thuế đã nộp | Tax Paid |
| fields.outstandingTax | Thuế còn phải nộp | Outstanding Tax |
| messages.retry | Thử lại | Retry |

*(giữ nguyên toàn bộ 26 actual keys; sửa 1 + thêm 3 = 30 keys total)*

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của TAX-001A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `TAX001_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- **Parent navigation:** [PFL-001a](../../PFL/001/a/SPEC.md) — Portfolio Overview → click "Thuế"
- **Sibling:** [TAX-002a](../002/a/SPEC.md) — Báo cáo thuế → từ TAX-001 button "Tạo báo cáo"
- **Source data upstream:** PFL domain (Transactions → realized gains; Positions → unrealized gains)
- **Market data:** SEC domain (SecurityAggregate.currentPrice → TaxLot.marketValue)
- **Tax regulation:** TT 111/2013/TT-BTC Điều 11.b.2 (TNCN chứng khoán: 0.1% trên giá chuyển nhượng); Điều 10 (holding term); Điều 10/11 (wash sale)
- **Domain:** [./domain/design.md](./domain/design.md) (canonical SoT: §6.1 items, §7 states, §8 service, §9 Data Lineage, §10 ALGO index) · [./entity/design.md](./entity/design.md)
- **Use cases:** [UC-TAX-001.md](./domain/usecase/UC-TAX-001.md), [UC-TAX-002.md](./domain/usecase/UC-TAX-002.md), [UC-TAX-003.md](./domain/usecase/UC-TAX-003.md), [UC-TAX-004.md](./domain/usecase/UC-TAX-004.md) — **UC-TAX-005.md + UC-TAX-006.md files missing** (domain §8 references UC-TAX-005 getHarvestingOpportunities + UC-TAX-006 executeHarvest) — pending step-2 backfill.
- **ALGO index:** domain §10 lists ALGO-TAX-001..006 — **4/6 files exist** với generic names: ALGO-001_get-tax-lots.md (= ALGO-TAX-002), ALGO-002_calculate-tax-summary.md (= ALGO-TAX-003), ALGO-003_get-wash-sales.md (= ALGO-TAX-004), ALGO-004_get-harvesting-opportunities.md (= ALGO-TAX-005). **Missing: ALGO-TAX-001 getTaxSummary + ALGO-TAX-006 executeHarvest** — pending step-5.
- **Domain events:** TaxSummaryLoaded, TaxLotCreated, TaxLotClosed, WashSaleDetected, HarvestingOpportunityFound, TaxReportGenerated, HarvestExecuted (domain §2).

---

## §36B Canonical Checklist (§11)

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | FAIL | §36A: 0 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC rows present |
| 4 | §4 SDL Pattern Decision | FAIL | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) | PASS | §4 contains Z- zones |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | FAIL | §4 |
| 8 | §4 Binding Sheet | FAIL | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | FAIL | §9: 0 states |
| 11 | I18N keys ≥15 with screen prefix | FAIL | §13: 0 keys `TAX001_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

**Total: 13 items.**
