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

### 4.6 Exceptions & ALGO Mapping

| Exception | Trigger | Handling | Rule |
|---|---|---|---|
| Không có tax lots | GET /api/tax/lots trả `[]` | emptyLots state | — |
| Không có wash sales | GET /api/tax/wash-sales trả `[]` | emptyWashSales state | — |
| Không có cơ hội harvest | GET /api/tax/harvesting trả `[]` | emptyHarvesting state | BR-TAX-010 (requires unrealized loss > threshold) |
| API lỗi | Bất kỳ GET thất bại | errorState + Retry | — |

| ALGO-ID | Service Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-TAX-001 | getTaxSummary | portfolioId, year | TaxSummary | domain/service/ (file pending — see §14) |
| ALGO-TAX-002 | getTaxLots | portfolioId | TaxLot[] | domain/service/ALGO-001_get-tax-lots.md |
| ALGO-TAX-003 | calculateTaxSummary | portfolioId, year | TaxSummary | domain/service/ALGO-002_calculate-tax-summary.md |
| ALGO-TAX-004 | getWashSales | portfolioId | WashSale[] | domain/service/ALGO-003_get-wash-sales.md |
| ALGO-TAX-005 | getHarvestingOpportunities | portfolioId | HarvestingOpportunity[] | domain/service/ALGO-004_get-harvesting-opportunities.md |
| ALGO-TAX-006 | executeHarvest | lotId, replacementSecurityId | void | domain/service/ (file pending — see §14) |

---

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|---|---|---|:--:|---|
| `kpiTaxLiabilities` | Thuế phải nộp | Money | | Σ(proceeds × 0.1%) — TT 111/2013/TT-BTC Điều 11.b.2 (khấu trừ 0.1% trên giá chuyển nhượng, không phải lãi) |
| `kpiRealizedGains` | Đã thực hiện | Money | | Σ(transaction.gain_loss) — PFL Transaction |
| `kpiUnrealizedGains` | Chưa thực hiện | Money | | Σ(position.unrealized_gain) — PFL Position |
| `kpiPaidTax` | Thuế đã nộp | Money | | From TaxPayment entity |
| `lotsTable` | Tax Lots | Table | | TaxLot entity |
| `washSalesTable` | Wash Sales | Table | | WashSale entity |
| `harvestingTable` | Harvesting | Table | | HarvestingOpportunity VO |

### Tax Lots table columns

| Mã | Nhãn VN | Kiểu | Nguồn / Domain |
|---|---|---|---|
| `lotSymbol` | Mã CK | Text | Security.symbol |
| `lotQuantity` | Số lượng | Number | TaxLot.quantity |
| `lotCostBasis` | Giá mua | Money | TaxLot.costBasis |
| `lotMarketValue` | Giá trị thị trường | Money | TaxLot.marketValue |
| `lotGainLoss` | Lãi/Lỗ | Money | TaxLot.gainLoss — color-coded +/- |
| `lotHoldingTerm` | Kỳ hạn | Enum badge | TaxLot.holdingTerm — SHORT_TERM/LONG_TERM |
| `lotWashStatus` | Wash? | Enum badge | TaxLot.washStatus — WASHED/NOT_WASHED |

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case | Domain Event |
|---|---|---|---|---|
| **Tạo Report** | Navigate TAX-002 | Edit | UC-TAX-001 | `TaxReportGenerated` |
| **Thu hoạch** | Execute harvest (SELL at loss + replacement) | Edit | UC-TAX-006 | `HarvestExecuted` |
| **Xuất CSV** | Export CSV | View | UC-TAX-003 | — |
| *(auto)* | Load tax summary + lots + wash + harvest | View | UC-TAX-001/002/004/005 | `TaxSummaryLoaded`, `HarvestingOpportunityFound` |
| *(domain)* | BUY fill → TaxLot created; SELL fill → TaxLot closed | — | — | `TaxLotCreated`, `TaxLotClosed`, `WashSaleDetected` |

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO

| Method | Resource | DTO |
|---|---|---|
| GET | `/api/tax/summary` | `TaxSummaryDTO` |
| GET | `/api/tax/lots` | `TaxLotDTO[]` |
| GET | `/api/tax/wash-sales` | `WashSaleDTO[]` |
| GET | `/api/tax/harvesting` | `HarvestingOpportunityDTO[]` |

### 7.1 Result DTO — `TaxSummaryDTO` (TaxLiabilityVO, domain §4)

```typescript
interface TaxSummaryDTO {
    taxLiabilities: number;    // Σ(proceeds × 0.001) — TT 111/2013/TT-BTC Điều 11.b.2 (BR-TAX-004)
    realizedGains: number;     // Σ(realized gains) — closed TaxLots
    unrealizedGains: number;  // Σ(unrealized gains) — open TaxLots (BR-TAX-007)
    paidTax: number;          // From TaxPayment entity
    outstandingTax: number;    // taxLiabilities − paidTax
    year: number;
}
```

### 7.2 Result DTO — `TaxLotDTO` (TaxLotVO, domain §4)

```typescript
interface TaxLotDTO {
    id: string;
    securityId: string;
    symbol: string;
    quantity: number;
    costBasis: number;      // qty × avgCost
    marketValue: number;    // qty × currentPrice
    gainLoss: number;      // marketValue − costBasis
    holdingTerm: 'SHORT_TERM' | 'LONG_TERM';
    // SHORT_TERM: acquisitionDate + 365 days > today; LONG_TERM: ≤ today (BR-TAX-001/001b, TT 111/2013 Điều 10)
    washStatus: 'WASHED' | 'NOT_WASHED';
    acquisitionDate: string;
}
```

### 7.3 Result DTO — `WashSaleDTO` (WashSaleVO, domain §4)

```typescript
interface WashSaleDTO {
    id: string;
    originalLotId: string;          // FK → TaxLot (lot sold at loss)
    replacementSecurityId: string;
    replacementLotId: string;
    disallowedAmount: number;    // Loss amount disallowed (BR-TAX-003)
    disallowedPeriodStart: string;
    disallowedPeriodEnd: string;
}
```

### 7.4 Result DTO — `HarvestingOpportunityDTO` (HarvestingOpportunityVO, domain §4)

```typescript
interface HarvestingOpportunityDTO {
    securityId: string;
    symbol: string;
    unrealizedLoss: number;       // Absolute loss amount
    holdingTerm: 'SHORT_TERM' | 'LONG_TERM';
    currentPrice: number;
    quantity: number;
    taxBenefit: number;          // Estimated tax savings from harvesting
    replacementCandidates: string[];  // Similar securities to avoid wash sale (BR-TAX-009)
}
```

## 8. Enums

| Field | Values | Notes |
|---|---|---|
| `HOLDING_TERM` | `SHORT_TERM`, `LONG_TERM` | < 12 months / ≥ 12 months (TT 111/2013 Điều 10) |
| `WASH_STATUS` | `WASHED`, `NOT_WASHED` | TT 111/2013 Điều 10/11 |

## 9. State Machine

> Canonical — mirror `domain/design.md` §7 Domain State (4 states).

```
INITIAL → LOADING → LOADED
                      ↓
                    ERROR (retry → LOADING)
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Page mount | Skeleton KPIs + tabs |
| `LOADING` | All API calls in-flight (summary + lots + wash + harvest) | Skeleton loaders for KPIs + tables |
| `LOADED` | TaxSummaryDTO + lists received | Dashboard displayed, tabs enabled |
| `ERROR` | API error | Error banner + Retry |

---

## 10. §36A Screen Items

> Canonical mirror of `domain/design.md` §6.1 (27 items) — item IDs aligned to domain §6.1.

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | headerTitle | DISPLAY | Page title - Quản lý thuế | — | — | Static | — | — |
| 2 | createReportBtn | COMMAND | GenerateTaxReport command — tạo báo cáo | — | UC-TAX-001 | LOADED | Click → TAX-002 | — |
| 3 | kpiTaxLiabilities | KPI | TaxLiabilityVO — thuế phải nộp | TaxSummaryDTO.taxLiabilities | UC-TAX-001 | LOADING/LOADED | — | TT 111/2013 Điều 11.b.2 |
| 4 | kpiRealizedGains | KPI | RealizedGainVO — đã thực hiện | TaxSummaryDTO.realizedGains | UC-TAX-001 | LOADING/LOADED | — | — |
| 5 | kpiUnrealizedGains | KPI | UnrealizedGainVO — chưa thực hiện | TaxSummaryDTO.unrealizedGains | UC-TAX-001 | LOADING/LOADED | — | — |
| 6 | kpiPaidTax | KPI | TaxPaymentVO — thuế đã nộp | TaxSummaryDTO.paidTax | UC-TAX-001 | LOADING/LOADED | — | — |
| 7 | tabTaxLots | NAVIGATION | TabNavItemVO — Tax Lots | — | UC-TAX-002 | LOADED | Click → Tax Lots tab | TT 111/2013 Điều 10/11 |
| 8 | tabWashSales | NAVIGATION | TabNavItemVO — Wash Sales | — | UC-TAX-004 | LOADED | Click → Wash Sales tab | TT 111/2013 Điều 10/11 |
| 9 | tabHarvesting | NAVIGATION | TabNavItemVO — Harvesting | — | UC-TAX-005 | LOADED | Click → Harvesting tab | — |
| 10 | tabReports | NAVIGATION | TabNavItemVO — Reports | — | UC-TAX-001 | LOADED | Click → Reports tab | — |
| 11 | lotsTable | TABLE | TaxLotAggregate list | TaxLotDTO[] | UC-TAX-002 | LOADING/LOADED | — | TT 111/2013 Điều 10/11 |
| 12 | lotSymbol | TABLE-COL | Security.symbol — mã CK | TaxLotDTO.symbol | UC-TAX-002 | LOADED | — | — |
| 13 | lotQuantity | TABLE-COL | TaxLot.quantity — số lượng | TaxLotDTO.quantity | UC-TAX-002 | LOADED | — | — |
| 14 | lotCostBasis | TABLE-COL | TaxLot.costBasis — giá mua | TaxLotDTO.costBasis | UC-TAX-002 | LOADED | — | TT 111/2013 Điều 10/11 |
| 15 | lotMarketValue | TABLE-COL | TaxLot.marketValue — giá trị thị trường | TaxLotDTO.marketValue | UC-TAX-002 | LOADED | — | TT 111/2013 Điều 10/11 |
| 16 | lotGainLoss | TABLE-COL | GainLossVO — lãi/lỗ | TaxLotDTO.gainLoss | UC-TAX-002 | LOADED | Color-coded +/- | TT 111/2013 Điều 10/11 |
| 17 | lotHoldingTerm | TABLE-COL | HoldingTermVO — kỳ hạn | TaxLotDTO.holdingTerm | UC-TAX-002 | LOADED | Badge: SHORT/LONG | TT 111/2013 Điều 10/11 |
| 18 | lotWashStatus | TABLE-COL | WashStatusVO — wash? | TaxLotDTO.washStatus | UC-TAX-002 | LOADED | Badge: WASHED/NOT_WASHED | TT 111/2013 Điều 10/11 |
| 19 | washSalesTable | TABLE | WashSale entity list | WashSaleDTO[] | UC-TAX-004 | LOADED | — | TT 111/2013 Điều 10/11 |
| 20 | harvestingTable | TABLE | HarvestingOpportunityVO list | HarvestingOpportunityDTO[] | UC-TAX-005 | LOADED | — | — |
| 21 | harvestBtn | COMMAND | ExecuteHarvest command — thực hiện harvest | — | UC-TAX-006 | LOADED | Click → execute harvest | — |
| 22 | exportBtn | COMMAND | ExportTaxData command — xuất CSV | — | UC-TAX-003 | LOADED | Click → export | — |
| 23 | loadingSkeleton | FEEDBACK | Skeleton cho KPI + tables | — | UC-TAX-001 | LOADING | — | — |
| 24 | errorState | FEEDBACK | ErrorMessageVO — lỗi API | — | UC-TAX-001 | ERROR | — + retry | — |
| 25 | emptyLots | FEEDBACK | EmptyDataVO — không có tax lots | — | UC-TAX-002 | LOADED | — | — |
| 26 | emptyWashSales | FEEDBACK | EmptyDataVO — không có wash sales | — | UC-TAX-004 | LOADED | — | TT 111/2013 Điều 10/11 |
| 27 | emptyHarvesting | FEEDBACK | EmptyDataVO — không có cơ hội harvest | — | UC-TAX-005 | LOADED | — | — |

**Total: 27 items. Target: >= 15. Status: PASS.**

---

## 11. §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích (1–2 câu) | PASS | §1: tax dashboard + tax lots/wash/harvest + TT 111/2013 Điều 11.b.2 |
| 2 | §2 User story (Actor + hành động + giá trị) | PASS | §2: nhà đầu tư + xem tax lots/harvesting + tối ưu TNCN |
| 3 | §3 Điều kiện vào / Deep-link | PASS | §3: Menu + PFL-001 "Thuế" + `/tax` |
| 4 | §4 SDL pattern + zones + wireframe + slot/binding sheet | PASS | §4.1–4.6 Dashboard + Tabs canonical (PATTERN-004) |
| 5 | §5 Trường & control (DTO mapping + table columns) | PASS | §5: 7 fields + 7 table columns with domain sources |
| 6 | §6 Hành động (Use Case IDs + domain events) | PASS | §6: UC-TAX-001/002/003/004/005/006 + 7 domain events |
| 7 | §7 API + DTO definitions | PASS | §7.1–7.4: TaxSummaryDTO, TaxLotDTO, WashSaleDTO, HarvestingOpportunityDTO |
| 8 | §8 Enums | PASS | §8: HOLDING_TERM, WASH_STATUS |
| 9 | §9 State Machine (canonical domain §7) | PASS | §9: 4 states INITIAL/LOADING/LOADED/ERROR + ASCII diagram |
| 10 | §10 §36A traceability (mirror domain §6.1) | PASS | §10: 27 items with canonical IDs, all DTO/UC/state/BC filled |
| 11 | §11 §36B Canonical Checklist | PASS | This section (14 rows) |
| 12 | §12 §36D Damodaran BC Mapping (≥5 rows, real §36A items) | PASS | §12: 8 rows (BC-12 ×4 + internal policy BR-TAX ×4) |
| 13 | §13 I18N keys (≥15, vi/en parity) | PASS | §13: 26 actual keys side-by-side (fields×9, messages×6, sections×5, ENUM×4); washStatus-vi defect + 3 planned keys flagged |
| 14 | §14 Liên kết (parent/sibling/upstream/domain/UC/ALGO) | PASS | §14: parent PFL-001a + sibling TAX-002a + upstream PFL/SEC + domain + entity + UC links (UC-TAX-005/006 files pending) + ALGO index note (4/6 files exist) |

**Checklist: 14 PASS / 0 FAIL**

---

## 12. §36D Damodaran BC Mapping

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
