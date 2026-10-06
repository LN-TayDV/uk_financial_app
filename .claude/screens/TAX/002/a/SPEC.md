# TAX-002 — Báo cáo thuế

> ⚠️ CORRECTION 2026-10-06: Previous "VAS 08/2006-BTC" and "0.2%/5%" rates were WRONG.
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
| **Pattern**   | PATTERN-001 (Report Layout) |
| **Bounded Context** | Tax Management (Supporting — Domain Service) |

---

## 1. Mục đích (1–2 câu)

Xem báo cáo thuế theo năm — tổng hợp thu nhập chứng khoán, thuế TNCN phải nộp theo Thông tư 111/2013/TT-BTC Điều 11.b.2 (0.1% trên tổng giá bán).

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem báo cáo thuế theo năm**, để **biết thu nhập và thuế phải nộp**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện        | Đến tiếp |
|-----------|-------------------|----------|
| Menu       | Có quyền          | TAX-002 |
| TAX-001  | Click "Báo cáo"  | TAX-002 |
| Deep-link  | `/tax/report?year=` | TAX-002 |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Báo cáo thuế" + Năm: [2026 ▼] [+ Xuất PDF]     │
├─────────────────────────────────────────────────────────────────┤
│ KPI Summary (TT 111/2013 Điều 11.b.2 — 0.1% on gross proceeds)  │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Tổng thu nhập │ Thuế TNCN │ Thu nhập ròng │ Thuế đã nộp ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Income Summary (TT 111/2013 Điều 11.b — income classification)   │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Loại thu nhập       │ Số tiền      │ Thuế              ││
│ ├──────────────────────┼───────────────┼─────────────────────┤│
│ │ Lãi chứng khoán    │ 15.000.000   │ 150.000           ││
│ │ Cổ tức             │ 5.000.000    │ 50.000            ││
│ │ Tổng               │ 20.000.000   │ 200.000           ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Tax Lots Summary (TT 111/2013 Điều 10 — holding term classification) │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Mã | Ngày mua | Giá mua | Ngày bán | Giá bán | Lãi | Thuế││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

**KPI nguồn:**
- `Tổng thu nhập`: Σ(gain_loss) — from TaxLots (realized)
- `Thuế TNCN`: Σ(proceeds) × 0.1% — TT 111/2013 Điều 11.b.2 (on gross proceeds, not gains)
- `Thu nhập ròng`: Tổng thu nhập − Thuế

## 5. Trường & control

| Mã              | Nhãn VN          | Kiểu   | BB | Nguồn / Domain              |
|-----------------|-------------------|--------|:--:|------------------------------|
| `taxYear`       | Năm thuế         | Select | ✓  | TaxYear entity               |
| `totalIncome`   | Tổng thu nhập   | Money  |    | Σ(gain_loss) — from TaxLots  |
| `totalTax`      | Thuế TNCN        | Money  |    | Σ(proceeds × 0.001) — TT 111/2013 Điều 11.b.2 |
| `netIncome`     | Thu nhập ròng    | Money  |    | totalIncome − totalTax      |
| `paidTax`       | Thuế đã nộp      | Money  |    | From TaxPayment entity       |
| `outstandingTax`| Thuế còn phải nộp| Money  |    | totalTax − paidTax          |

### Income table columns

| Mã              | Nhãn VN       | Kiểu   | Nguồn / Domain           |
|-----------------|---------------|--------|--------------------------|
| `incomeType`   | Loại thu nhập | Enum  | TT 111/2013 Điều 11     |
| `amount`       | Số tiền       | Money | TaxIncome.amount         |
| `taxAmount`    | Thuế          | Money | TaxIncome.taxAmount      |

## 6. Hành động

| Nút            | Kết quả                    | Quyền | Use Case   |
|----------------|----------------------------|-------|-----------|
| **Xuất PDF**   | Generate + download PDF     | View  | UC-TAX-004 |
| **Xuất Excel** | Generate + download Excel   | View  | UC-TAX-005 |

## 7. API / dữ liệu

| Method | Resource               | DTO                        |
|--------|------------------------|----------------------------|
| GET    | `/api/tax/report?year=` | `TaxReportDTO`            |
| GET    | `/api/tax/income?year=` | `TaxIncomeDTO[]`          |
| GET    | `/api/tax/lots?year=`   | `TaxLotDTO[]`             |

### 7.1 Result DTO — `TaxReportDTO`

```typescript
interface TaxReportDTO {
    year: number;
    totalIncome: number;        // Σ(realized gains)
    shortTermIncome: number;  // TT 111/2013 Điều 10: < 12 months holding
    longTermIncome: number;   // TT 111/2013 Điều 10: ≥ 12 months holding
    totalTax: number;          // Σ(proceeds × 0.001) — TT 111/2013 Điều 11.b.2
    netIncome: number;         // totalIncome − totalTax
    paidTax: number;           // From TaxPayment
    outstandingTax: number;   // totalTax − paidTax
    incomeByType: TaxIncomeDTO[];
    lots: TaxLotDTO[];
    generatedAt: string;
}
```

## 8. §36A Domain Traceability

| Screen Item              | Domain Concept                     | DTO Field                    |
|------------------------|-----------------------------------|------------------------------|
| Dropdown: Năm          | TaxYear entity                    | `TaxReportDTO.year`           |
| KPI: Tổng thu nhập    | Σ(realized gains)                | `TaxReportDTO.totalIncome`    |
| KPI: Thuế TNCN        | Σ(proceeds × 0.001) — TT 111 Điều 11.b.2 | `TaxReportDTO.totalTax` |
| KPI: Thu nhập ròng     | netIncome = income − tax        | `TaxReportDTO.netIncome`      |
| KPI: Thuế đã nộp       | TaxPayment entity                 | `TaxReportDTO.paidTax`        |
| KPI: Còn phải nộp      | outstanding = total − paid       | `TaxReportDTO.outstandingTax` |
| Table: Income by type  | TaxIncome aggregate              | `TaxReportDTO.incomeByType`   |
| Table: Tax lots        | TaxLot entity (by year)         | `TaxReportDTO.lots`           |
| Button: Xuất PDF       | UC-TAX-004 ExportPDF            | —                            |
| Button: Xuất Excel    | UC-TAX-005 ExportExcel           | —                            |

**§36A total: 10 items**

## 9. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | Tax Management (Supporting — Domain Service) |
| §36A traceable | ✅ | §8: 10 screen items traceable |
| DTO definitions | ✅ | §7.1: TaxReportDTO |
| Tax regulation ref | ✅ | Thông tư 111/2013/TT-BTC Điều 10 (holding term), Điều 11.b.2 (TNCN 0.1% on gross proceeds) |
| State machine | ✅ | Report states: INITIAL→LOADING→LOADED→ERROR |
| Error state | ✅ | Loading/error states for year selector |

## 10. Liên kết

- Parent: [TAX-001a](./../001/a/SPEC.md)
- Source data: TAX domain (TaxLot, TaxIncome, TaxPayment entities)
- Export: PDF/Excel generation for tax filing
