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

## 9. §36A Domain Traceability

| Screen Item              | Domain Concept                  | DTO Field                        |
|------------------------|--------------------------------|----------------------------------|
| KPI: Thuế phải nộp   | Tax liability (proceeds × 0.1%) | `TaxSummaryDTO.taxLiabilities`    | TT 111/2013 Điều 11.b.2 |
| KPI: Đã thực hiện   | Realized gains (from Transactions) | `TaxSummaryDTO.realizedGains`     | PFL |
| KPI: Chưa thực hiện  | Unrealized gains (from Positions) | `TaxSummaryDTO.unrealizedGains`   | PFL |
| KPI: Thuế đã nộp     | Tax payment                    | `TaxSummaryDTO.paidTax`            |
| Tab: Tax Lots        | TaxLot aggregate               | `TaxLotDTO[]`                    |
| Col: Symbol         | Security.symbol                 | `TaxLotDTO.symbol`                |
| Col: Cost          | TaxLot.costBasis (qty × avgCost) | `TaxLotDTO.costBasis`            |
| Col: Market        | TaxLot.marketValue (qty × price) | `TaxLotDTO.marketValue`          |
| Col: Gain          | TaxLot.gainLoss (market − cost) | `TaxLotDTO.gainLoss`            |
| Col: Term          | HoldingTerm enum (< 12m / ≥ 12m) | `TaxLotDTO.holdingTerm`       | TT 111/2013 (withholding) |
| Col: Wash?         | WashStatus enum                | `TaxLotDTO.washStatus`            | TT 111/2013 Điều 16/17 |
| Tab: Wash Sales    | WashSale entity               | `WashSaleDTO[]`                  |
| Tab: Harvesting    | HarvestingOpportunity VO      | `HarvestingOpportunityDTO[]`      |
| Button: Tạo Report | UC-TAX-001 GenerateTaxReport  | → TAX-002                       |
| Button: Harvest    | UC-TAX-002 ExecuteHarvest      | —                               |

**§36A total: 15 items**

## 10. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | Tax Management (Supporting — Domain Service) |
| §36A traceable | ✅ | §9: 15 screen items traceable |
| DTO definitions | ✅ | §7.1–7.2: TaxSummaryDTO, TaxLotDTO |
| Tax regulation ref | ✅ | TT 111/2013/TT-BTC Điều 11.b.2 (0.1% on gross proceeds); Điều 16/17 (withholding) |
| State machine | ✅ | Dashboard states: INITIAL→LOADING→LOADED→ERROR |
| Error state | ✅ | §8: API error + retry |
| Empty state | ✅ | Tax lot / wash sale / harvesting empty |

## 11. Liên kết

- Reports: [TAX-002a](./../002/a/SPEC.md)
- Source data: PFL domain (Transactions → realized gains, Positions → unrealized gains)
- Tax regulation: TT 111/2013/TT-BTC Điều 11.b.2 (TNCN chứng khoán: 0.1% trên giá chuyển nhượng)
