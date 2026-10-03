# DPO Research — Days Payable Outstanding

> **Research by:** uk-doc → uk-business
> **Sources:** WSP (wallstreetprep.com), CFI (corporatefinanceinstitute.com), Damodaran dividends.xls
> **Date:** 2026-10-03
> **Status:** Research complete — domain-ready

---

## 1. Definition

**DPO (Days Payable Outstanding) = Kỳ thanh toán bình quân**

Số ngày trung bình mà doanh nghiệp mất để thanh toán các khoản phải trả cho nhà cung cấp (Accounts Payable).

**Ý nghĩa kinh doanh:**
- DPO cao → Doanh nghiệp giữ tiền lâu hơn → Cải thiện dòng tiền
- DPO thấp → Doanh nghiệp trả nhanh → Có thể đàm phán được chiết khấu
- DPO = thước đo **seller's credit** mà doanh nghiệp nhận được từ nhà cung cấp

---

## 2. Core Formula

### 2.1 Standard Formula

```
DPO = (Average Accounts Payable / COGS) × 365
```

Trong đó:
- `Accounts Payable` = Công nợ phải trả nhà cung cấp (Balance Sheet)
- `COGS` = Cost of Goods Sold = Giá vốn hàng bán (Income Statement)
- `Average Accounts Payable` = (AP_beginning + AP_ending) / 2

### 2.2 Alternative Formula (Revenue-based)

```
DPO = (Average Accounts Payable / Revenue) × 365
```

**Khi nào dùng Revenue thay vì COGS:**
- Khi COGS không có sẵn (dịch vụ)
- Khi muốn so sánh cross-industry

### 2.3 Daily-based (không nhân 365)

```
DPO = Average Accounts Payable / (COGS / 365)
```

---

## 3. Data Sources

### 3.1 Accounts Payable (AP)

**Vị trí:** Balance Sheet → Current Liabilities → Accounts Payable

**Lưu ý:**
- Dùng **công nợ phải trả nhà cung cấp** (trade payables), KHÔNG phải:
  - Accrued expenses (chi phí phải trả)
  - Notes payable (ký phiếu)
  - Tax payable (thuế phải trả)

**Vietnamese accounting (VAS 10 / TT 200):**
- TK 331 — Phải trả cho người bán (Nhà cung cấp)
- Dùng số dư cuối kỳ hoặc số dư bình quân

### 3.2 COGS (Cost of Goods Sold)

**Vị trí:** Income Statement → Operating Expenses → COGS

**Công thức:**
```
COGS = Beginning Inventory + Purchases - Ending Inventory
```

**Vietnamese accounting:**
- TK 632 — Giá vốn hàng bán
- Áp dụng cho: TK 611 (hàng tồn kho), TK 621-627 (giá thành sx)

### 3.3 Calculation Period

| Period | Sử dụng khi |
|--------|-------------|
| 365 ngày | Annual DPO |
| 90 ngày | Quarterly DPO |
| 30 ngày | Monthly DPO |

**Adjust formula:**
```
DPO = (Average AP / COGS) × Period_Days
```

---

## 4. Cash Conversion Cycle (CCC)

DPO là một phần của **CCC = Chu kỳ tiền mặt**:

```
CCC = DIO + DSO - DPO
```

Trong đó:
- `DIO` = Days Inventory Outstanding = (Avg Inventory / COGS) × 365
- `DSO` = Days Sales Outstanding = (Avg AR / Revenue) × 365
- `DPO` = Days Payable Outstanding = (Avg AP / COGS) × 365

**Ý nghĩa CCC:**
- CCC dương → Cần vốn lưu động để tài trợ chu kỳ kinh doanh
- CCC âm → Thu tiền trước khi trả tiền → Tự tài trợ được

**Example (WSP):**
```
DIO = 18 days  (bán hàng tồn kho trong 18 ngày)
DSO = 15 days  (thu tiền trong 15 ngày)
DPO = 14 days  (trả tiền trong 14 ngày)
─────────────────────────────────────────────
CCC = 18 + 15 - 14 = 19 days
```

**Source:** WSP (wallstreetprep.com) — Cash Conversion Cycle

---

## 5. Calculation Examples

### 5.1 Basic Example

```
Company A Annual Data:
- Accounts Payable (beginning): $500,000
- Accounts Payable (ending): $600,000
- COGS: $7,300,000

Average AP = ($500,000 + $600,000) / 2 = $550,000

DPO = ($550,000 / $7,300,000) × 365
    = 0.07534 × 365
    = 27.5 days
```

### 5.2 Vietnam Company Example

```
CTCP XYZ — Năm 2024:
- TK 331 (Phải trả người bán) đầu năm:  5,000,000,000 VND
- TK 331 (Phải trả người bán) cuối năm: 6,200,000,000 VND
- TK 632 (Giá vốn hàng bán):            85,000,000,000 VND

Avg AP = (5,000 + 6,200) / 2 = 5,600 triệu VND
DPO    = 5,600 / 85,000 × 365 = 24.0 ngày
```

### 5.3 Negative DPO

```
DPO < 0 khi:
- AP > COGS (trả tiền nhanh hơn mua hàng)
- Hoặc có thu tiền trước (deposits > payments)
→ Cần kiểm tra lại data
```

---

## 6. Benchmark / Industry Average

### 6.1 General Benchmarks (WSP)

| DPO Level | Interpretation |
|-----------|---------------|
| > 60 days | Very high — extended payment terms or financial stress |
| 45–60 days | Moderate — typical for large retailers |
| 30–45 days | Normal — most industries |
| < 30 days | Low — paying early, may miss discounts |

**Apple example (WSP):**
- Apple DPO > 100 days
- Lý do: Buyer power cực lớn → ép nhà cung cấp

### 6.2 Industry Benchmarks (Typical US)

| Industry | DPO Range | Notes |
|----------|-----------|-------|
| Retail (General) | 20–45 days | Low margin, high volume |
| Retail (Grocery) | 5–15 days | Perishable goods |
| Technology | 60–90 days | Long payment terms |
| Manufacturing | 30–60 days | Variable by sector |
| Healthcare | 45–70 days | Insurance delays |
| Utilities | 30–45 days | Regulated |
| Construction | 30–60 days | Project-based |

### 6.3 Vietnam Context

**Không có benchmark chính thức cho VN.**

Tham khảo:
- Kỳ thanh toán bình quân ngành VN thường: **30–60 ngày**
- Doanh nghiệp SME VN: thường DPO thấp hơn do:
  - Sức mạnh đàm phán thấp hơn
  - Supply chain ngắn hơn
  - Văn hóa trả tiền "đúng hạn"

---

## 7. Related Metrics

### 7.1 DSO (Days Sales Outstanding)

```
DSO = (Average AR / Revenue) × 365
```

**Khác với DPO:**
- DSO đo **thu tiền** từ khách hàng
- DPO đo **trả tiền** cho nhà cung cấp

### 7.2 DIO (Days Inventory Outstanding)

```
DIO = (Average Inventory / COGS) × 365
```

### 7.3 Working Capital Turnover

```
WC Turnover = Revenue / Average Working Capital
```

### 7.4 AP Turnover

```
AP Turnover = COGS / Average AP
DPO = 365 / AP Turnover
```

---

## 8. Business Rules

### 8.1 DPO Thresholds

| Rule | Condition | Action |
|------|-----------|--------|
| BR-DPO-01 | DPO > 90 days | Flag "Extended payment terms" |
| BR-DPO-02 | DPO < 0 | Error "Invalid DPO — negative AP or check data" |
| BR-DPO-03 | DPO > 365 | Warning "DPO exceeds one year — verify data" |
| BR-DPO-04 | DPO > industry avg + 30% | Flag "Significantly above industry" |
| BR-DPO-05 | DPO < industry avg - 30% | Flag "Significantly below industry" |

### 8.2 Data Validation Rules

| Rule | Condition | Error Message |
|------|-----------|--------------|
| V-DPO-01 | AP = 0 or null | "Số dư công nợ phải trả không được trống" |
| V-DPO-02 | COGS = 0 or null | "Giá vốn hàng bán không được trống" |
| V-DPO-03 | COGS < 0 | "Giá vốn hàng bán không được âm" |
| V-DPO-04 | AP < 0 | "Công nợ phải trả không được âm" |

### 8.3 Edge Cases

| Case | Formula Adjustment |
|------|-------------------|
| Startup / no COGS | Use Revenue-based formula |
| Seasonal business | Use rolling 12-month average |
| Acquisitions | Use post-acquisition data only |
| Negative AP (overpaid) | Cap at 0, flag warning |

---

## 9. Damodaran Connection

**Damodaran dividends.xls** có liên quan gián tiếp qua:

### 9.1 Working Capital in FCFE

Damodaran dividends.xls (R8-17) có inputs cho FCFE calculation:

```
FCFE = Net Income
     - (CapEx - Depreciation)
     - ΔWorking Capital
     + Net Borrowing
```

Trong đó ΔWorking Capital phụ thuộc vào:
- DSO (thu tiền)
- DPO (trả tiền)
- DIO (tồn kho)

### 9.2 FCFF Calculation (Damodaran approach)

```
FCFF = EBIT × (1 - t)
     - ΔWorking Capital
     - CapEx
```

ΔWorking Capital = f(DIO, DSO, DPO)

---

## 10. Formula Summary

```
┌─────────────────────────────────────────────────────────────┐
│ DPO = Average Accounts Payable / COGS × 365               │
│                                                             │
│ Average AP = (AP_begin + AP_end) / 2                       │
│                                                             │
│ Alternative:                                                │
│ DPO = 365 / AP Turnover                                    │
│ AP Turnover = COGS / Average AP                            │
│                                                             │
│ ─────────────────────────────────────────────────────────  │
│ CCC = DIO + DSO - DPO                                     │
│ DIO = (Avg Inventory / COGS) × 365                        │
│ DSO = (Avg AR / Revenue) × 365                            │
└─────────────────────────────────────────────────────────────┘
```

---

## 11. Sources & Evidence

| Source | Key Information | URL |
|--------|-----------------|-----|
| WSP | DPO definition, formula, Apple example | wallstreetprep.com/knowledge/days-payable-outstanding-dpo |
| WSP | CCC formula | wallstreetprep.com/knowledge/cash-conversion-cycle |
| Damodaran | Working capital in FCFE | `.claude/archive/docs/excel/damodaran/dividends.xls` (R7-21) |

---

## 12. Next Steps for uk-business

1. ✅ Định nghĩa DPO (done)
2. ✅ Công thức từ WSP (done)
3. ✅ Data source từ Balance Sheet + Income Statement (done)
4. ✅ Benchmark (done)
5. ⬜ Define DPO entity/VO trong domain
6. ⬜ Define DPO calculation service method
7. ⬜ Define DPO in context of CCC (với DSO, DIO)
8. ⬜ Define Vietnam-specific business rules
9. ⬜ Define validation rules
