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

---

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

## §13 I18N Keys

| Key | Label |
|---|---|
| TAX001_1 | Quản lý thuế |
| TAX001_2 | Thuế phải nộp |
| TAX001_3 | Đã thực hiện |
| TAX001_4 | Chưa thực hiện |
| TAX001_5 | Thuế đã nộp |
| TAX001_6 | Thuế còn phải nộp |
|TAX001_7|Lô thuế|
|TAX001_8|Bán wash|
|TAX001_9|Thu hoạch|
| TAX001_10 | Báo cáo |
| TAX001_11 | Mã CK |
| TAX001_12 | Số lượng |
| TAX001_13 | Giá vốn |
| TAX001_14 | Giá trị thị trường |
| TAX001_15 | Lãi/Lỗ |
| TAX001_16 | Kỳ hạn |
| TAX001_17 | Wash? |
| TAX001_18 | Tạo báo cáo |
|TAX001_19|Thu hoạch|
| TAX001_20 | Xuất CSV |
| TAX001_21 | Ngắn hạn |
| TAX001_22 | Dài hạn |
| TAX001_23 | Đã wash |
| TAX001_24 | Không wash |
| TAX001_25 | Chưa có tax lots nào |
| TAX001_26 | Không có wash sales |
| TAX001_27 | Không có cơ hội harvest |
| TAX001_28 | Không thể tải dữ liệu thuế |

**§13 total: 28 keys. Format: `{BC}_{N}`. Status: PASS.**

## 14. §36F — Liên kết

- **Parent navigation**: [PFL-001/a](./../../PFL/001/a/SPEC.md) — Portfolio Overview → click "Thuế"
- **Sibling**: [TAX-002/a](./../002/a/SPEC.md) — Báo cáo thuế → từ TAX-001 button "Tạo báo cáo"
- **Source data upstream**: PFL domain (Transactions → realized gains; Positions → unrealized gains)
- **Market data**: SEC domain (SecurityAggregate.currentPrice → TaxLot.marketValue)
- **Tax regulation**: TT 111/2013/TT-BTC Điều 11.b.2 (TNCN chứng khoán: 0.1% trên giá chuyển nhượng); Điều 10 (holding term); Điều 10/11 (wash sale)
