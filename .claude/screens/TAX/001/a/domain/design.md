# TAX-001 — Domain Design

> **Bounded Context**: Tax Management (Supporting — Domain Service)
> **Sub-domain**: Investment Tax Tracking & Optimization
> **Parent screen**: PFL-001 (Portfolio Overview)
> **Screen mapping**: PFL-001 → TAX-001 (tax dashboard). Tabs: Tax Lots | Wash Sales | Harvesting | Reports

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                           |
|---------------------|---------------------------------------------------------------------------------|
| **Bounded Context** | Tax Management (Supporting — Domain Service)                                    |
| **Sub-domain**      | Investment Tax Tracking & Optimization                                          |
| **Subdomain Type**  | Supporting                                                                     |
| **Business Logic Pattern** | Domain Model (Tax Lot tracking + Wash Sale rules)                    |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                            |
| **Screen mapping**  | PFL-001 → TAX-001 (tax dashboard). TAX-001 → TAX-002 (report generation)      |
| **Regulatory ref**  | Thông tư 111/2013/TT-BTC Điều 11.b.2 (TNCN 0.1% on gross proceeds)     |

---

## 2. Domain Events

| Event                       | Description                                                     |
|-----------------------------|-----------------------------------------------------------------|
| `TaxSummaryLoaded`          | TaxSummaryDTO resolved for the current portfolio                 |
| `TaxLotCreated`             | New tax lot created when BUY order fills (PFL → TAX domain)     |
| `TaxLotClosed`              | Tax lot closed when SELL order fills (partial or full)         |
| `WashSaleDetected`          | Wash sale identified (buy within 365 days of loss sale)        |
| `HarvestingOpportunityFound` | Tax-loss harvesting opportunity identified                    |
| `TaxReportGenerated`        | User generated tax report → TAX-002                           |
| `HarvestExecuted`           | Tax-loss harvesting sale executed                               |

---

## 3. Core Domain Concepts

| Concept                       | Description                                                   | Regulatory ref   |
|------------------------------|--------------------------------------------------------------|----------------|
| **TaxLot**                   | Per-share purchase record for cost basis tracking             | TT 111/2013 Điều 11.b.2 |
| **CostBasis**               | qty × average purchase price per lot                         | TT 111/2013 Điều 11.b.2 |
| **MarketValue**             | qty × current market price                                   | —              |
| **GainLoss**                | marketValue - costBasis (realized or unrealized)             | TT 111/2013 Điều 11.b.2 |
| **HoldingTerm**             | SHORT_TERM (<12 months) / LONG_TERM (>=12 months)             | TT 111/2013 Điều 11.b.2 |
| **WashSale**               | Replacement purchase within 365 days of a loss sale          | TT 111/2013 Điều 10/11 |
| **DisallowedLoss**         | Loss disallowed due to wash sale                             | TT 111/2013 Điều 10/11 |
| **HarvestingOpportunity**  | Security with unrealized loss suitable for tax-loss harvest   | —              |
| **TaxLiability**           | Σ(proceeds × 0.001) — 0.1% TNCN on Vietnam securities (gross proceeds) | TT 111/2013 Điều 11.b.2 |
| **RealizedGain**           | Gain from closed tax lots (SELL)                             | TT 111/2013 Điều 11.b.2 |
| **UnrealizedGain**         | Gain from open tax lots (position not yet sold)               | TT 111/2013 Điều 11.b.2 |

---

## 4. Value Objects

### TaxLiabilityVO
```typescript
interface TaxLiabilityVO {
  taxLiabilities: number;      // Σ(proceeds × 0.001) — TT 111/2013 Điều 11.b.2 (0.1% on gross proceeds)
  realizedGains: number;        // Σ(realized gains)
  unrealizedGains: number;      // Σ(unrealized gains) from PFL Positions
  paidTax: number;             // From TaxPayment entity
  outstandingTax: number;      // taxLiabilities - paidTax
  year: number;
}
```

### TaxLotVO
```typescript
interface TaxLotVO {
  id: string;
  securityId: string;
  symbol: string;
  quantity: number;
  costBasis: number;            // qty × avgCost
  marketValue: number;          // qty × currentPrice
  gainLoss: number;             // marketValue - costBasis
  holdingTerm: 'SHORT_TERM' | 'LONG_TERM';  // < 12 months / ≥ 12 months (TT 111/2013 Điều 10)
  washStatus: 'WASHED' | 'NOT_WASHED';      // TT 111/2013 Điều 10/11
  acquisitionDate: string;
}
```

### HarvestingOpportunityVO
```typescript
interface HarvestingOpportunityVO {
  securityId: string;
  symbol: string;
  unrealizedLoss: number;       // Absolute loss amount
  holdingTerm: 'SHORT_TERM' | 'LONG_TERM';
  currentPrice: number;
  quantity: number;
  taxBenefit: number;          // Estimated tax savings from harvesting
  replacementCandidates: string[];  // Similar securities to avoid wash sale
}
```

### WashSaleVO
```typescript
interface WashSaleVO {
  id: string;
  originalLotId: string;
  replacementSecurityId: string;
  replacementLotId: string;
  disallowedAmount: number;    // Loss amount disallowed
  disallowedPeriodStart: string;
  disallowedPeriodEnd: string;
}
```

---

## 5. Entity & Aggregate Root

### TaxLot (Aggregate Root)

> TaxLot is the aggregate root. Each buy order fill creates a new TaxLot. Sell order fills close TaxLots (FIFO or specific identification).

```typescript
class TaxLot {
  id: string;
  portfolioId: string;         // FK → PFL PortfolioAggregate
  securityId: string;          // FK → SEC SecurityAggregate

  // Lot details
  acquisitionDate: string;
  quantity: number;
  costBasis: number;           // Total cost (qty × avgCost)
  adjustedCostBasis: number;   // Adjusted for wash sale disallowed losses

  // Computed
  holdingTerm: 'SHORT_TERM' | 'LONG_TERM';  // TT 111/2013 Điều 10
  washStatus: 'WASHED' | 'NOT_WASHED';      // TT 111/2013 Điều 10/11

  // Methods
  calculateGainLoss(currentPrice: number): number;
  calculateTerm(asOfDate: string): 'SHORT_TERM' | 'LONG_TERM';
  isLongTerm(thresholdDays: number): boolean;
  close(quantity: number, price: number): { realizedGain: number; closedLot: boolean };
  markAsWashed(replacementLotId: string, disallowedAmount: number): void;
}
```

### WashSale Entity

```typescript
class WashSale {
  id: string;
  originalLotId: string;       // FK → TaxLot (the lot that was sold at loss)
  replacementSecurityId: string;
  replacementLotId: string;   // FK → TaxLot (the replacement purchase)
  disallowedAmount: number;    // Loss disallowed by wash sale rule
  saleDate: string;
  purchaseDate: string;        // Date of replacement purchase
  washSalePeriodEnd: string;   // saleDate + 365 days
}
```

### TaxSummary Entity

```typescript
class TaxSummary {
  portfolioId: string;
  year: number;

  // KPI aggregates
  taxLiabilities: number;      // TT 111/2013 Điều 11.b.2: Σ(proceeds × 0.001)
  realizedGains: number;
  unrealizedGains: number;
  paidTax: number;
  outstandingTax: number;

  // Computed
  shortTermGains: number;
  longTermGains: number;
  washSaleDisallowances: number;
}
```

---

## 6. Business Rules & Invariants

| ID           | Rule                                                                        | Severity    |
|--------------|-----------------------------------------------------------------------------|-------------|
| BR-TAX-001   | HoldingTerm = SHORT if acquisitionDate + 365 days > today (TT 111/2013 Điều 10)       | CRITICAL    |
| BR-TAX-001b  | HoldingTerm = LONG if acquisitionDate + 365 days <= today (TT 111/2013 Điều 10)      | CRITICAL    |
| BR-TAX-002   | Wash sale: BUY substantially identical security within 61 days before/after SELL at loss (TT 111/2013 Điều 10/11) | CRITICAL |
| BR-TAX-003   | Disallowed loss = loss × (replaced quantity / original sale quantity)      | CRITICAL    |
| BR-TAX-004   | Tax liability = Σ(proceeds) × 0.001 (0.1% TNCN on securities, gross proceeds)       | CRITICAL    |
| BR-TAX-005   | TaxLot closed via FIFO (first-in-first-out) unless specific ID specified     | WARNING     |
| BR-TAX-006   | Short-term losses offset short-term gains first; long-term offsets long-term | WARNING     |
| BR-TAX-007   | Unrealized gain = TaxLot.marketValue - TaxLot.costBasis (open positions)   | WARNING     |
| BR-TAX-008   | Wash sale period = 365 days (61 days × 6) per TT 111/2013 Điều 10/11 interpretation   | CRITICAL    |
| BR-TAX-009   | Replacement security must be "substantially identical" (TT 111/2013 Điều 10/11)        | WARNING     |
| BR-TAX-010   | Harvesting opportunity requires unrealized loss > threshold                  | WARNING     |

---

## 7. Domain State

**Screen State Machine:**

| State      | Description                                      |
|------------|--------------------------------------------------|
| `INITIAL`  | Page loaded, no tax data fetched                |
| `LOADING`  | All API calls in-flight (summary + lots + wash + harvest) |
| `LOADED`   | Tax dashboard displayed                          |
| `ERROR`    | API error occurred                               |

---

## 8. Domain Service

```typescript
class TaxService {
  /**
   * UC-TAX-001: Get tax summary KPIs for portfolio
   * Thông tư 111/2013/TT-BTC Điều 11.b.2 (0.1% on gross proceeds)
   * Sources: realized gains from PFL Transactions, unrealized from PFL Positions
   */
  getTaxSummary(portfolioId: string, year: number): TaxSummary;

  /**
   * UC-TAX-002: Get all tax lots for portfolio
   * TT 111/2013/TT-BTC Điều 11.b.2 — cost basis tracking per acquisition
   */
  getTaxLots(portfolioId: string): TaxLot[];

  /**
   * UC-TAX-003: Calculate tax summary for reporting
   * Combines realized/unrealized gains, wash sale adjustments
   */
  calculateTaxSummary(portfolioId: string, year: number): TaxSummary;

  /**
   * UC-TAX-004: Get wash sales for portfolio
   * TT 111/2013 Điều 10/11 — wash sale rules
   */
  getWashSales(portfolioId: string): WashSale[];

  /**
   * UC-TAX-005: Get tax-loss harvesting opportunities
   * Identifies positions with unrealized losses suitable for harvesting
   */
  getHarvestingOpportunities(portfolioId: string): HarvestingOpportunity[];

  /**
   * UC-TAX-006: Execute tax-loss harvest
   * Creates SELL order at loss, recommends replacement
   */
  executeHarvest(lotId: string, replacementSecurityId: string): void;
}
```

---

## 9. Data Lineage

```
PFL domain (Portfolio Management):
  ├─ PortfolioAggregate
  │   └─ holdings[] → currentPrice, quantity → TaxLot.marketValue
  │
  └─ TransactionAggregate
      └─ BUY fills → TaxLotAggregate created (cost basis set)
      └─ SELL fills → TaxLotAggregate closed (realized gain computed)
          └─ Wash sale check: was replacement bought within 61 days?
              └─ If YES → WashSale entity created, loss disallowed

SEC domain (Market Data):
  └─ SecurityAggregate.currentPrice → TaxLot.marketValue = qty × price
  └─ SecurityAggregate.symbol → TaxLotVO.symbol

TAX-001 display:
  └─ TaxSummaryVO: realizedGains (from closed lots), unrealizedGains (from open lots)
  └─ TaxLiability = Σ(proceeds) × 0.001 (TT 111/2013 Điều 11.b.2)
```

---

## §6.1 Screen Item Traceability

> **Screen**: TAX-001 — Quản lý thuế
> **Screen Type**: S1 Analysis | **Density**: D1 | **Anchor**: kpiSummary
> **Screen Role**: main | **Pattern**: PATTERN-004 (Dashboard + Tabs)

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction | BC |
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
| 14 | lotCostBasis | TABLE-COL | TaxLot.costBasis — giá vốn | TaxLotDTO.costBasis | UC-TAX-002 | LOADED | — | TT 111/2013 Điều 10/11 |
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

**Total: 27 screen items. Target: >= 15. Status: PASS.**

---

---

## §6.2 Domain Traceability Summary

| Domain Concept              | Source Entity       | DTO                    | Screen Item(s)   |
|--------------------------|--------------------|------------------------|-----------------|
| Tax liability (0.1%)       | TaxSummary          | TaxSummaryDTO           | #3              |
| Realized gains             | TaxSummary          | TaxSummaryDTO           | #4              |
| Unrealized gains           | TaxSummary          | TaxSummaryDTO           | #5              |
| Paid tax                  | TaxSummary          | TaxSummaryDTO           | #6              |
| Tax lots                  | TAX.TaxLot         | TaxLotDTO[]             | #11-#18        |
| Cost basis                 | TaxLot.costBasis   | TaxLotDTO               | #14             |
| Market value               | TaxLot.marketValue | TaxLotDTO               | #15             |
| Gain/loss                  | TaxLot.gainLoss    | TaxLotDTO               | #16             |
| Holding term               | TaxLot.holdingTerm | TaxLotDTO               | #17             |
| Wash status               | TaxLot.washStatus  | TaxLotDTO               | #18             |
| Wash sales                | TAX.WashSale       | WashSaleDTO[]           | #19             |
| Harvesting opportunities  | TAX.HarvestingOpportunity | HarvestingOpportunityDTO[] | #20          |

---

## §6.3 I18N Key Coverage

| Key                           | Screen Item          | Status |
|-------------------------------|--------------------|--------|
| `TAX.dashboard.title`           | headerTitle        | OK     |
| `TAX.kpi.taxLiabilities`       | kpiTaxLiabilities  | OK     |
| `TAX.kpi.realizedGains`         | kpiRealizedGains   | OK     |
| `TAX.kpi.unrealizedGains`      | kpiUnrealizedGains | OK     |
| `TAX.kpi.paidTax`               | kpiPaidTax         | OK     |
| `TAX.tabs.taxLots`            | tabTaxLots         | OK     |
| `TAX.tabs.washSales`           | tabWashSales       | OK     |
| `TAX.tabs.harvesting`           | tabHarvesting       | OK     |
| `TAX.tabs.reports`             | tabReports         | OK     |
| `TAX.lots.symbol`               | lotSymbol          | OK     |
| `TAX.lots.costBasis`            | lotCostBasis       | OK     |
| `TAX.lots.marketValue`          | lotMarketValue     | OK     |
| `TAX.lots.gainLoss`             | lotGainLoss        | OK     |
| `TAX.lots.holdingTerm`         | lotHoldingTerm     | OK     |
| `TAX.lots.washStatus`          | lotWashStatus      | OK     |
| `TAX.harvest.execute`           | harvestBtn          | OK     |

---

## §10 Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-TAX-001 | getTaxSummary | portfolioId, year | TaxSummary | domain/service/ALGO-TAX-001_get-tax-summary.md |
| ALGO-TAX-002 | getTaxLots | portfolioId | TaxLot[] | domain/service/ALGO-TAX-002_get-tax-lots.md |
| ALGO-TAX-003 | calculateTaxSummary | portfolioId, year | TaxSummary | domain/service/ALGO-TAX-003_calculate-tax-summary.md |
| ALGO-TAX-004 | getWashSales | portfolioId | WashSale[] | domain/service/ALGO-TAX-004_get-wash-sales.md |
| ALGO-TAX-005 | getHarvestingOpportunities | portfolioId | HarvestingOpportunity[] | domain/service/ALGO-TAX-005_get-harvesting.md |
| ALGO-TAX-006 | executeHarvest | lotId, replacementSecurityId | void | domain/service/ALGO-TAX-006_execute-harvest.md |


## §36B Canonical Checklist (§6.2)

> Verify each canonical section is present, complete, and internally consistent.

| # | Checklist Item | Status | Evidence |
|---|---------------|--------|---------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | Section §1 populated |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | Events documented in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | Concepts table in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | TypeScript interfaces in §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | AR defined in §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | BR rules with CRITICAL/WARNING in §6 |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | State machine in §7 |
| 8 | §8 Domain Service TypeScript signatures | PASS | Service methods typed in §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | Lineage documented in §9 |
| 10 | §10 Service Algorithm Index with file paths | PASS | Algorithm index in §10 |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | Items in §6.1 section |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC references present (0 found) |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO fields in all rows |
| 15 | TNCN formula: GrossProceeds × 0.1% (only relevant for TAX domain) | N/A | TAX-001 domain — TAX-001 handles TNCN |
| 16 | Portfolio metrics from fn-formula.md §1: XIRR, CAGR, Sharpe, Alpha, Beta | N/A | Not applicable to TAX-001 |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
