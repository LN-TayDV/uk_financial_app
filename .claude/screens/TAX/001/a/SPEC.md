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

### 4.3 ASCII Wireframe

```
┌─────────────────────────────────────────────────────────────────┐
│ Quản lý thuế                    [Tạo báo cáo] [Thu hoạch] [Xuất CSV] │
├─────────────────────────────────────────────────────────────────┤
│ KPI Summary (TT 111/2013/TT-BTC Điều 11.b.2 basis)                │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐│
│ │ Thuế phải nộp │ │ Đã thực hiện │ │ Chưa thực hiện│ │ Thuế đã nộp  ││
│ │ Σ(proceeds×0.1%)│ │ Σ(realized)  │ │ Σ(unrealized) │ │ (TaxPayment) ││
│ └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Tabs: [Tax Lots] [Wash Sales] [Harvesting] [Báo cáo]                │
├─────────────────────────────────────────────────────────────────┤
│ Tax Lots Table (TT 111/2013/TT-BTC — Điều 10/11)                    │
│ ┌─────────┬──────┬──────────┬──────────┬──────────┬────────┬────────┐│
│ │ Mã CK   │ SL   │ Giá mua  │ GT TT    │ Lãi/Lỗ   │ Kỳ hạn │ Wash?  ││
│ ├─────────┼──────┼──────────┼──────────┼──────────┼────────┼────────┤│
│ │ VNM     │ 100  │ 80.000   │ 85.000   │ +5.000   │ Dài hạn│ Chưa   ││
│ └─────────┴──────┴──────────┴──────────┴──────────┴────────┴────────┘│
│ (trạng thái rỗng: "Chưa có tax lots nào")                              │
└─────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Type | §36A # |
|---|---|---|---|
| headerTitle | Z-TITLE | DISPLAY | #1 |
| createReportBtn | Z-CMD | COMMAND | #2 |
| kpiTaxLiabilities | Z-KPI | KPI | #3 |
| kpiRealizedGains | Z-KPI | KPI | #4 |
| kpiUnrealizedGains | Z-KPI | KPI | #5 |
| kpiPaidTax | Z-KPI | KPI | #6 |
| tabTaxLots | Z-TABS | NAVIGATION | #7 |
| tabWashSales | Z-TABS | NAVIGATION | #8 |
| tabHarvesting | Z-TABS | NAVIGATION | #9 |
| tabReports | Z-TABS | NAVIGATION | #10 |
| lotsTable | Z-WORK | TABLE | #11 |
| lotSymbol | Z-WORK | TABLE-COL | #12 |
| lotQuantity | Z-WORK | TABLE-COL | #13 |
| lotCostBasis | Z-WORK | TABLE-COL | #14 |
| lotMarketValue | Z-WORK | TABLE-COL | #15 |
| lotGainLoss | Z-WORK | TABLE-COL | #16 |
| lotHoldingTerm | Z-WORK | TABLE-COL | #17 |
| lotWashStatus | Z-WORK | TABLE-COL | #18 |
| washSalesTable | Z-WORK | TABLE | #19 |
| harvestingTable | Z-WORK | TABLE | #20 |
| harvestBtn | Z-CMD | COMMAND | #21 |
| exportBtn | Z-CMD | COMMAND | #22 |
| loadingSkeleton | Z-FB | FEEDBACK | #23 |
| errorState | Z-FB | FEEDBACK | #24 |
| emptyLots | Z-FB | FEEDBACK | #25 |
| emptyWashSales | Z-FB | FEEDBACK | #26 |
| emptyHarvesting | Z-FB | FEEDBACK | #27 |

### 4.5 Binding Sheet

| Slot | Bind | Source | API |
|---|---|---|---|
| kpiTaxLiabilities | `TaxSummaryDTO.taxLiabilities` = Σ(proceeds × 0.001) | TaxSummary | GET `/api/tax/summary` |
| kpiRealizedGains | `TaxSummaryDTO.realizedGains` = Σ(realized gains from closed lots) | TaxSummary (PFL Transactions) | GET `/api/tax/summary` |
| kpiUnrealizedGains | `TaxSummaryDTO.unrealizedGains` = Σ(unrealized from open lots) | TaxSummary (PFL Positions) | GET `/api/tax/summary` |
| kpiPaidTax | `TaxSummaryDTO.paidTax` | TaxSummary (TaxPayment entity) | GET `/api/tax/summary` |
| lotsTable | `TaxLotDTO[]` | TaxLot AR | GET `/api/tax/lots` |
| washSalesTable | `WashSaleDTO[]` | WashSale entity | GET `/api/tax/wash-sales` |
| harvestingTable | `HarvestingOpportunityDTO[]` | HarvestingOpportunityVO | GET `/api/tax/harvesting` |
| createReportBtn | navigate → TAX-002 | — | — |
| harvestBtn | executeHarvest(lotId, replacementSecurityId) | — | UC-TAX-006 |
| exportBtn | export CSV | — | UC-TAX-003 |

### 4.6 Exceptions


### 4.7 ALGO Mapping

| Damodaran BC | §36A Item | Formula / Source | Regulation | Notes |
|---|---|---|---|---|
| BC-12 (Tax / Cost of Capital) | #3 `kpiTaxLiabilities` | Σ(proceeds) × 0.001 (TNCN securities, gross proceeds) | TT 111/2013/TT-BTC Điều 11.b.2 | Tax liability = 0.1% on gross proceeds — không phải trên lãi (BR-TAX-004) |
| BC-12 (Tax / Cost of Capital) | #14 `lotCostBasis`, #16 `lotGainLoss` | Per-lot acquisition cost; gainLoss = marketValue − costBasis | TT 111/2013/TT-BTC Điều 11.b.2 | Cost basis tracking per acquisition lot |
| BC-12 (Tax / Cost of Capital) | #17 `lotHoldingTerm` | acquisitionDate + 365 days vs today | TT 111/2013/TT-BTC Điều 10 | SHORT_TERM < 12 months / LONG_TERM ≥ 12 months (BR-TAX-001/001b) |
| BC-12 (Tax / Cost of Capital) | #18 `lotWashStatus`, #19 `washSalesTable` | Disallowed loss = loss × (replaced qty / sold qty) | TT 111/2013/TT-BTC Điều 10/11 | Wash sale detection + disallowed loss (BR-TAX-002/003) |
| Internal policy | #20 `harvestingTable`, #21 `harvestBtn` | Unrealized loss positions with tax benefit estimate | Internal policy | Tax-loss harvesting optimization (BR-TAX-010) |
| Internal policy | #11 `lotsTable` | FIFO close unless specific ID | Internal policy | BR-TAX-005 — lot closing order |
| Internal policy | #4 `kpiRealizedGains`, #5 `kpiUnrealizedGains` | Short-term losses offset short-term gains first; long-term offsets long-term | Internal policy | BR-TAX-006 — offset ordering |
| Internal policy | #6 `kpiPaidTax` | outstandingTax = taxLiabilities − paidTax | Internal policy | Tax payment tracking (TaxPayment entity) |




> **Domain inconsistency flagged (for step-2 resolution):** wash sale window stated as **61 days** (BR-TAX-002: "BUY within 61 days before/after SELL at loss") vs **365 days** (domain §2 `WashSaleDetected` event, §3 `WashSale` concept, BR-TAX-008: "365 days (61 days × 6)"). SPEC mirrors domain §6.1 as SoT; the 61-vs-365 contradiction must be resolved in domain/design.md before step-5 implementation.

---


### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| KPI: Thue phai nop | TaxLiabilityVO | Σ(proceeds) × 0.001 -- TNCN 0.1% on gross proceeds (TT 111/2013 Đieu 11.b.2) |
| KPI: Da thuc hien | realizedGains | Σ(realized capital gains) from closed tax lots |
| KPI: Chua thuc hien | unrealizedGains | Σ(unrealized gains) from open tax lots |
| KPI: Thue da nop | paidTax | From TaxPayment entity |
| Tax Lots tab | TaxLot aggregate root | FIFO lot closing per BR-TAX-005; sourced from PFL transactions |
| Lot: Wash? column | WashSale entity | Wash sale detected = disallowed loss per BR-TAX-002/003 |
| Wash Sales tab | WashSale aggregate | BUY within 61 days before/after SELL at loss; disallowed = loss × (replaced qty / sold qty) |
| Harvesting tab | HarvestingOpportunityVO | Unrealized loss positions with estimated tax benefit |
| [Thu hoach] button | UC-TAX-006 | Execute tax-loss harvesting -- replace sold security with similar one |
| Holding term: Ngan han / Dai han | HoldingTerm enum | < 12 months = SHORT_TERM; >= 12 months = LONG_TERM per BR-TAX-001/001b |
| Wash sale window | BR-TAX-002/008 | NOTE: domain inconsistency -- BR says 61 days; WashSale concept says 365 days |
| Lot closing order | BR-TAX-005 | FIFO unless specific lot ID specified |
| Offset ordering | BR-TAX-006 | Short-term losses offset short-term gains first; long-term offsets long-term |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| KPI: Thue phai nop | taxLiabilities | TaxSummaryDTO.taxLiabilities |
| KPI: Da thuc hien | realizedGains | TaxSummaryDTO.realizedGains |
| KPI: Chua thuc hien | unrealizedGains | TaxSummaryDTO.unrealizedGains |
| KPI: Thue da nop | paidTax | TaxSummaryDTO.paidTax |
| Tax Lots table | TaxLotDTO[] | TaxLot AR |
| Lot: Wash? | washStatus | WashSale.detected |
| Wash Sales table | WashSaleDTO[] | WashSale entity |
| Harvesting table | HarvestingOpportunityDTO[] | HarvestingOpportunityVO |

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
