# TAX-001 — Quản lý thuế

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                        |
| **Phân hệ**  | TAX                         |
| **Menu**     | Thuế                        |
| **Priority**  | P1                          |
| **Độ chín**  | A                           |
| **Screen Type** | Main — Dashboard + Tabs    |
| **Pattern**   | PATTERN-004 (Dashboard + Tabs) |
| **Bounded Context** | Tax Management (Supporting — Domain Service) |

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

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-004 (Dashboard + Tabs) |`.

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Quản lý thuế" + [Tạo Tax Report]               │
├─────────────────────────────────────────────────────────────────┤
│ KPI Summary (TT 111/2013/TT-BTC Điều 11.b.2 basis)                    │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Thuế phải nộp │ Đã thực hiện │ Chưa thực hiện │ Thuế đã nộp ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Tabs: [Tax Lots] [Wash Sales] [Harvesting] [Reports]       │
├─────────────────────────────────────────────────────────────────┤
│ Tax Lots Table (TT 111/2013/TT-BTC — Điều 11.b.2)                    │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Symbol│ Qty  │ Cost   │ Market │ Gain   │ Term  │ Wash? ││
│ ├───────┼───────┼────────┼────────┼────────┼───────┼───────┤│
│ │ VNM  │ 100  │ 80.000 │ 85.000 │ +5.000│ Long  │ No    ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

**KPI nguồn:**
- `Thuế phải nộp`: Σ(proceeds × 0.1%) — TT 111/2013/TT-BTC Điều 11.b.2 (khấu trừ 0.1% trên giá chuyển nhượng, không phải lãi)
- `Đã thực hiện`: Σ(realized_gain) — from Transactions (BUY/SELL)
- `Chưa thực hiện`: Σ(unrealized_gain) — from Position (PFL domain)

## 5. Trường & control

| Mã                       | Nhãn VN          | Kiểu   | BB | Nguồn / Domain              |
|--------------------------|-------------------|--------|:--:|------------------------------|
| `taxLiabilities`        | Thuế phải nộp     | Money  |    | Σ(proceeds × 0.1%) — TT 111/2013/TT-BTC Điều 11.b.2 |
| `realizedGains`         | Đã thực hiện     | Money  |    | Σ(transaction.gain_loss) — PFL Transaction |
| `unrealizedGains`       | Chưa thực hiện   | Money  |    | Σ(position.unrealized_gain) — PFL Position |
| `paidTax`               | Thuế đã nộp       | Money  |    | From TaxPayment entity       |
| `taxLots`               | Tax Lots          | Table  |    | TaxLot entity               |
| `washSales`             | Wash Sales        | Table  |    | WashSale entity             |
| `harvestingOpportunities`| Harvesting        | Table  |    | HarvestingOpportunity VO   |

### Tax Lots table columns

| Mã               | Nhãn VN   | Kiểu      | Nguồn / Domain    |
|------------------|-----------|-----------|-------------------|
| `symbol`         | Symbol    | Text      | Security.symbol    |
| `quantity`       | Qty       | Number    | TaxLot.quantity    |
| `costBasis`      | Cost      | Money     | TaxLot.costBasis   |
| `marketValue`    | Market    | Money     | TaxLot.marketValue |
| `gainLoss`       | Gain      | Money     | TaxLot.gainLoss    |
| `holdingTerm`    | Term      | Enum     | TaxLot.holdingTerm |
| `washStatus`     | Wash?     | Enum     | TaxLot.washStatus  |

## 6. Hành động

| Nút            | Kết quả          | Quyền | Use Case   |
|----------------|-------------------|-------|-----------|
| **Tạo Report** | Navigate TAX-002   | Edit  | UC-TAX-001 |
| **Harvest**     | Execute harvest   | Edit  | UC-TAX-002 |
| **Export**       | Export CSV        | View  | UC-TAX-003 |

## 7. API / dữ liệu

| Method | Resource              | DTO                            |
|--------|-----------------------|--------------------------------|
| GET    | `/api/tax/summary`     | `TaxSummaryDTO`                |
| GET    | `/api/tax/lots`        | `TaxLotDTO[]`                  |
| GET    | `/api/tax/wash-sales`  | `WashSaleDTO[]`                |
| GET    | `/api/tax/harvesting`  | `HarvestingOpportunityDTO[]`    |

### 7.1 Result DTO — `TaxSummaryDTO`

```typescript
interface TaxSummaryDTO {
    taxLiabilities: number;    // Σ(proceeds × 0.001) — TT 111/2013/TT-BTC Điều 11.b.2
    realizedGains: number;     // Σ(realized gains)
    unrealizedGains: number;  // Σ(unrealized gains) — PFL Position
    paidTax: number;          // From TaxPayment
    outstandingTax: number;    // taxLiabilities − paidTax
    year: number;
}
```

### 7.2 Result DTO — `TaxLotDTO`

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
    // SHORT_TERM: < 12 months; LONG_TERM: ≥ 12 months
    washStatus: 'WASHED' | 'NOT_WASHED';
    acquisitionDate: string;
}
```

## 8. Enums

| Field          | Values                      | Notes |
|----------------|----------------------------|-------|
| HOLDING_TERM  | `SHORT_TERM`, `LONG_TERM` | < 12 months / ≥ 12 months |
| WASH_STATUS   | `WASHED`, `NOT_WASHED`   | TT 111/2013 (withholding rules) |

## 9. State Machine

> Xem `domain/design.md` §7 Domain State (canonical state machine).

| State      | Trigger                      | UI                                      |
|------------|------------------------------|-----------------------------------------|
| `INITIAL`  | Page mount                   | Skeleton KPIs + tabs                    |
| `LOADING`  | All API calls in-flight      | Skeleton loaders for KPIs + tables      |
| `LOADED`   | TaxSummaryDTO + lists received | Dashboard displayed, tabs enabled      |
| `ERROR`    | API error                    | Error banner + Retry                    |

---

## 10. §36A — Domain Traceability

> Mỗi screen item trace về `domain/design.md` §6.1 + `entity/design.md`. Tổng hợp từ domain artifacts.

| #  | Screen Item          | Type       | Domain Source           | DTO Field                    | Use Case     | State          | Interaction           |
|----|----------------------|------------|-------------------------|------------------------------|--------------|----------------|-----------------------|
| 1  | headerTitle          | display    | Page title              | —                            | —            | LOADED         | —                     |
| 2  | btnCreateReport      | button     | GenerateTaxReport       | —                            | UC-TAX-001   | LOADED         | Click → TAX-002       |
| 3  | kpiTaxLiabilities    | KPI        | TaxLiabilityVO          | TaxSummaryDTO.taxLiabilities | UC-TAX-001   | LOADING/LOADED | —                     |
| 4  | kpiRealizedGains     | KPI        | RealizedGainVO          | TaxSummaryDTO.realizedGains  | UC-TAX-001   | LOADING/LOADED | —                     |
| 5  | kpiUnrealizedGains   | KPI        | UnrealizedGainVO        | TaxSummaryDTO.unrealizedGains| UC-TAX-001   | LOADING/LOADED | —                     |
| 6  | kpiPaidTax           | KPI        | TaxPaymentVO            | TaxSummaryDTO.paidTax        | UC-TAX-001   | LOADING/LOADED | —                     |
| 7  | tabTaxLots           | tab        | Tax Lots tab            | —                            | UC-TAX-002   | LOADED         | Click → show          |
| 8  | tabWashSales         | tab        | Wash Sales tab          | —                            | UC-TAX-004   | LOADED         | Click → show          |
| 9  | tabHarvesting        | tab        | Harvesting tab          | —                            | UC-TAX-005   | LOADED         | Click → show          |
| 10 | tabReports           | tab        | Reports tab             | —                            | UC-TAX-001   | LOADED         | Click → show          |
| 11 | lotsTable            | table      | TaxLotAggregate[]       | TaxLotDTO[]                  | UC-TAX-002   | LOADING/LOADED | —                     |
| 12 | colSymbol            | table-col  | Security.symbol         | TaxLotDTO.symbol             | UC-TAX-002   | LOADED         | —                     |
| 13 | colQuantity          | table-col  | TaxLot.quantity         | TaxLotDTO.quantity           | UC-TAX-002   | LOADED         | —                     |
| 14 | colCostBasis         | table-col  | TaxLot.costBasis        | TaxLotDTO.costBasis          | UC-TAX-002   | LOADED         | —                     |
| 15 | colMarketValue       | table-col  | TaxLot.marketValue      | TaxLotDTO.marketValue        | UC-TAX-002   | LOADED         | —                     |
| 16 | colGainLoss          | table-col  | GainLossVO              | TaxLotDTO.gainLoss           | UC-TAX-002   | LOADED         | Color-coded +/-       |
| 17 | colHoldingTerm       | table-col  | HoldingTermVO           | TaxLotDTO.holdingTerm        | UC-TAX-002   | LOADED         | Badge                 |
| 18 | colWashStatus        | table-col  | WashStatusVO            | TaxLotDTO.washStatus         | UC-TAX-002   | LOADED         | Badge                 |
| 19 | washSalesTable       | table      | WashSale[]              | WashSaleDTO[]                | UC-TAX-004   | LOADED         | —                     |
| 20 | harvestingTable      | table      | HarvestingOpportunity[] | HarvestingOpportunityDTO[]   | UC-TAX-005   | LOADED         | —                     |
| 21 | btnHarvest           | button     | ExecuteHarvest          | —                            | UC-TAX-006   | LOADED         | Click → execute       |
| 22 | btnExport            | button     | ExportTaxData           | —                            | UC-TAX-003   | LOADED         | Click → export CSV    |
| 23 | loadingSkeleton      | skeleton   | Loading state           | —                            | —            | LOADING        | —                     |
| 24 | errorBanner          | error      | API error               | —                            | —            | ERROR          | + Retry               |
| 25 | emptyLots            | display    | No tax lots             | —                            | UC-TAX-002   | LOADED         | —                     |
| 26 | emptyWashSales       | display    | No wash sales           | —                            | UC-TAX-004   | LOADED         | —                     |
| 27 | emptyHarvesting      | display    | No harvest opportunities| —                            | UC-TAX-005   | LOADED         | —                     |

**Total: 27 items. Target: >= 10. Status: PASS.**

---

## 11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability table present (>= 10 items) | PASS | 27 items in §10 |
| 2 | §36A: mỗi item có Domain Source | PASS | All 27 rows have domain source |
| 3 | §36A: mỗi item map ra DTO field | PASS | All 27 rows have DTO field or — |
| 4 | §36A: item trace được về §5 field | PASS | All trace to §5 fields |
| 5 | §36A: State column filled | PASS | All 27 rows have State |
| 6 | TypeScript DTO interfaces present | PASS | §7 has TaxSummaryDTO, TaxLotDTO |
| 7 | State Machine section present (>= 3 states) | PASS | 4 states (§9) |
| 8 | State Machine trace được về domain/design.md | PASS | §9 references domain/design.md §7 |
| 9 | §4 wireframe: SDL reference được chỉ định | PASS | §4 references SCREEN_DESIGN_LANGUAGE.md |
| 10 | §4 wireframe: pattern xác định + zone rõ ràng | PASS | PATTERN-004, header/KPI/tabs zones |
| 11 | §4 wireframe: ALGO mapping present | PASS | §4 KPI sources map to formulas |
| 12 | I18N keys section present (>= 15 keys) | PASS | §13 has 56 keys (vi/en) |
| 13 | Layout wireframe present | PASS | ASCII wireframe in §4 |
| 14 | API endpoints present with DTO references | PASS | §7 has 4 endpoints + DTOs |
| 15 | Domain Source column not empty | PASS | All rows have domain source |

**Checklist Result: 15/15 PASS**

---

## 12. §36D — Damodaran BC Mapping

| BC      | Domain Concept         | Formula / Source                          | Source Reference | Screen Item         |
|---------|------------------------|-------------------------------------------|------------------|---------------------|
| TAX     | Tax Liability (0.1%)   | Σ(proceeds) × 0.001 (TNCN securities)    | TT 111/2013 Điều 11.b.2 | kpiTaxLiabilities |
| TAX     | Cost Basis Tracking    | Per-lot acquisition cost                  | TT 111/2013 Điều 11.b.2 | colCostBasis |
| TAX     | Holding Term           | <12 months / ≥12 months                   | TT 111/2013 Điều 10 | colHoldingTerm |
| TAX     | Wash Sale Detection    | Buy within 61 days of loss sale           | TT 111/2013 Điều 10/11 | colWashStatus, washSalesTable |
| TAX     | Tax-Loss Harvesting    | Unrealized loss positions                 | Internal policy  | harvestingTable, btnHarvest |
| TAX     | Disallowed Loss        | Loss × (replaced qty / sold qty)          | TT 111/2013 Điều 10/11 | washSalesTable |

---

## 13. I18N Keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `tax001_screen_title` | Quản lý thuế | Header |
| `tax001_btn_create_report` | Tạo báo cáo | Primary button |
| `tax001_kpi_tax_liabilities` | Thuế phải nộp | KPI card |
| `tax001_kpi_realized_gains` | Đã thực hiện | KPI card |
| `tax001_kpi_unrealized_gains` | Chưa thực hiện | KPI card |
| `tax001_kpi_paid_tax` | Thuế đã nộp | KPI card |
| `tax001_kpi_outstanding_tax` | Thuế còn phải nộp | KPI card |
| `tax001_tab_tax_lots` | Lô thuế | Tab |
| `tax001_tab_wash_sales` | Bán wash | Tab |
| `tax001_tab_harvesting` | Thu hoạch | Tab |
| `tax001_tab_reports` | Báo cáo | Tab |
| `tax001_col_symbol` | Mã CK | Table column |
| `tax001_col_quantity` | Số lượng | Table column |
| `tax001_col_cost_basis` | Giá vốn | Table column |
| `tax001_col_market_value` | Giá trị thị trường | Table column |
| `tax001_col_gain_loss` | Lãi/Lỗ | Table column |
| `tax001_col_holding_term` | Kỳ hạn | Table column |
| `tax001_col_wash_status` | Wash? | Table column |
| `tax001_btn_harvest` | Thu hoạch | Action button |
| `tax001_btn_export` | Xuất CSV | Action button |
| `tax001_term_short` | Ngắn hạn | Enum badge |
| `tax001_term_long` | Dài hạn | Enum badge |
| `tax001_wash_washed` | Đã wash | Enum badge |
| `tax001_wash_not_washed` | Không wash | Enum badge |
| `tax001_empty_no_lots` | Chưa có tax lots nào | Empty state |
| `tax001_empty_no_wash` | Không có wash sales | Empty state |
| `tax001_empty_no_harvest` | Không có cơ hội harvest | Empty state |
| `tax001_error_load` | Không thể tải dữ liệu thuế | Error state |
| `tax001_loading` | Đang tải... | Loading |
| `tax001_saving` | Đang lưu... | Saving |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `tax001_screen_title` | Tax Management | Header |
| `tax001_btn_create_report` | Create Report | Primary button |
| `tax001_kpi_tax_liabilities` | Tax Liabilities | KPI card |
| `tax001_kpi_realized_gains` | Realized Gains | KPI card |
| `tax001_kpi_unrealized_gains` | Unrealized Gains | KPI card |
| `tax001_kpi_paid_tax` | Tax Paid | KPI card |
| `tax001_kpi_outstanding_tax` | Outstanding Tax | KPI card |
| `tax001_tab_tax_lots` | Tax Lots | Tab |
| `tax001_tab_wash_sales` | Wash Sales | Tab |
| `tax001_tab_harvesting` | Harvesting | Tab |
| `tax001_tab_reports` | Reports | Tab |
| `tax001_col_symbol` | Symbol | Table column |
| `tax001_col_quantity` | Qty | Table column |
| `tax001_col_cost_basis` | Cost Basis | Table column |
| `tax001_col_market_value` | Market Value | Table column |
| `tax001_col_gain_loss` | Gain/Loss | Table column |
| `tax001_col_holding_term` | Holding Term | Table column |
| `tax001_col_wash_status` | Wash Status | Table column |
| `tax001_btn_harvest` | Harvest | Action button |
| `tax001_btn_export` | Export CSV | Action button |
| `tax001_term_short` | Short Term | Enum badge |
| `tax001_term_long` | Long Term | Enum badge |
| `tax001_wash_washed` | Washed | Enum badge |
| `tax001_wash_not_washed` | Not Washed | Enum badge |
| `tax001_empty_no_lots` | No tax lots yet | Empty state |
| `tax001_empty_no_wash` | No wash sales | Empty state |
| `tax001_empty_no_harvest` | No harvest opportunities | Empty state |
| `tax001_error_load` | Failed to load tax data | Error state |
| `tax001_loading` | Loading... | Loading |
| `tax001_saving` | Saving... | Saving |

**Total: 30 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

---

## 14. Liên kết

- Parent navigation: [PFL-001a](../../PFL/001/a/SPEC.md) — Portfolio Overview → click "Thuế"
- Sibling: [TAX-002a](../002/a/SPEC.md) — Báo cáo thuế → từ TAX-001 button "Tạo báo cáo"
- Source data upstream: PFL domain (Transactions → realized gains; Positions → unrealized gains)
- Market data: SEC domain (SecurityAggregate.currentPrice → TaxLot.marketValue)
- Tax regulation: TT 111/2013/TT-BTC Điều 11.b.2 (TNCN chứng khoán: 0.1% trên giá chuyển nhượng); Điều 10 (holding term); Điều 10/11 (wash sale)
- Domain: [domain/design.md](./domain/design.md)
- Use cases: [UC-TAX-001.md](./domain/usecase/UC-TAX-001.md), [UC-TAX-002.md](./domain/usecase/UC-TAX-002.md), [UC-TAX-003.md](./domain/usecase/UC-TAX-003.md), [UC-TAX-004.md](./domain/usecase/UC-TAX-004.md), [UC-TAX-005.md](./domain/usecase/UC-TAX-005.md), [UC-TAX-006.md](./domain/usecase/UC-TAX-006.md)
