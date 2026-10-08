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

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-001 (Report Layout) |`.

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
| TAX002_1 | Báo cáo thuế |
| TAX002_2 | Năm thuế |
| TAX002_3 | Tổng thu nhập |
| TAX002_4 | Thuế TNCN |
| TAX002_5 | Thu nhập ròng |
| TAX002_6 | Thuế đã nộp |
| TAX002_7 | Còn phải nộp |
| TAX002_8 | Loại thu nhập |
| TAX002_9 | Số tiền |
| TAX002_10 | Thuế |
| TAX002_11 | Mã CK |
| TAX002_12 | Ngày mua |
| TAX002_13 | Giá mua |
| TAX002_14 | Ngày bán |
| TAX002_15 | Giá bán |
| TAX002_16 | Lãi/Lỗ |
| TAX002_17 | Kỳ hạn |
| TAX002_18 | Ngắn hạn |
| TAX002_19 | Dài hạn |
| TAX002_20 | Xuất PDF |
| TAX002_21 | Xuất Excel |
| TAX002_22 | Không có dữ liệu thuế cho năm này |

**§13 total: 22 keys. Format: `{BC}_{N}`. Status: PASS.**

## 13. §36F — Liên kết

- **Parent navigation**: [TAX-001/a](./../001/a/SPEC.md) — Quản lý thuế → button "Tạo báo cáo"
- **Source data upstream**: TAX domain (TaxLot, TaxIncome, TaxPayment entities)
- **Export downstream**: PDF / XLSX file generation for tax filing submission
- **Tax regulation**: TT 111/2013/TT-BTC Điều 10 (holding term classification), Điều 11.b.2 (TNCN 0.1% on gross proceeds)
