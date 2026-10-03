# WACC Research — Weighted Average Cost of Capital

> **Research by:** uk-doc → uk-business
> **Sources:** Damodaran wacccalc.xls, capstru.xlsx, levbeta.xls, implprem.xls, ratings.xls
> **Date:** 2026-10-03
> **Status:** Research complete — domain-ready

---

## 1. Definition

**WACC (Weighted Average Cost of Capital)** = Chi phí sử dụng vốn bình quân gia quyền.

Là chi phí trung bình của tất cả các nguồn vốn (vốn chủ sở hữu + nợ + cổ phiếu ưu tiên), trong đó trọng số là tỷ trọng của mỗi nguồn trong tổng cấu trúc vốn của doanh nghiệp.

**Công thức:**

```
WACC = w_e × r_e + w_d × r_d × (1 - t) + w_p × r_p
```

Trong đó:
- `w_e` = Weight of equity (tỷ trọng vốn chủ)
- `r_e` = Cost of equity (chi phí vốn chủ sở hữu)
- `w_d` = Weight of debt (tỷ trọng nợ)
- `r_d` = Pre-tax cost of debt (chi phí nợ trước thuế)
- `t` = Marginal tax rate (thuế suất biên)
- `w_p` = Weight of preferred (tỷ trọng cổ phiếu ưu tiên)
- `r_p` = Cost of preferred (chi phí cổ phiếu ưu tiên)

---

## 2. Components

### 2.1 Cost of Equity — CAPM

**Formula (Damodaran wacccalc.xls, R26):**

```
r_e = r_f + β × ERP
```

Trong đó:
- `r_f` = Risk-free rate (lãi suất phi rủi ro)
- `β` = Beta (hệ số beta — đo lường rủi ro hệ thống)
- `ERP` = Equity Risk Premium (phần bù rủi ro vốn chủ sở hữu)

**Source:** Damodaran `wacccalc.xls` → Cost of Capital worksheet, Row 26.

**Example from wacccalc:**
```
r_f       = 2.5%   (Riskfree Rate, R23)
β         = 1.1124 (Levered Beta, R59)
ERP       = 7.127% (Equity Risk Premium used, R26)
r_e       = 2.5% + 1.1124 × 7.127% = 10.43%
```

---

### 2.2 Beta — Levered vs Unlevered

**Formula (Damodaran levbeta.xls):**

```
β_L = β_U × (1 + D/E × (1 - t))
```

Hoặc ngược lại:

```
β_U = β_L / (1 + D/E × (1 - t))
```

Trong đó:
- `β_L` = Levered beta (beta có đòn bẩy)
- `β_U` = Unlevered beta (beta không đòn bẩy)
- `D/E` = Debt-to-Equity ratio
- `t` = Marginal tax rate

**Source:** Damodaran `levbeta.xls` → Sheet1, R17.

**Example from levbeta:**
```
Current levered beta   = 1.4
Tax rate               = 36%
Average D/E ratio      = 14%
β_U                   = 1.4 / (1 + 0.14 × (1 - 0.36)) = 1.2849
```

**Levered Beta table (levbeta.xls, R20-30):**

| Debt/Capital | D/E Ratio | Beta | Effect of Leverage |
|---|---|---|---|
| 10% | 11.11% | 1.376 | 0.091 |
| 20% | 25.00% | 1.490 | 0.206 |
| 30% | 42.86% | 1.637 | 0.352 |
| 40% | 66.67% | 1.833 | 0.548 |
| 50% | 100.0% | 2.107 | 0.822 |
| 60% | 150.0% | 2.518 | 1.233 |
| 70% | 233.3% | 3.204 | 1.919 |
| 80% | 400.0% | 4.574 | 3.289 |
| 90% | 900.0% | 8.686 | 7.401 |

---

### 2.3 Equity Risk Premium (ERP)

**Definition:** Phần bù rủi ro mà nhà đầu tư kỳ vọng khi đầu tư vào thị trường chứng khoán rủi ro thay vì tài sản phi rủi ro.

**Damodaran approach (implprem.xls):**

```
Implied ERP = Implied từ chỉ số P/E, dividend yield, expected growth
```

**Example from implprem:**
```
Index level        = 1418.3
Dividend yield     = 3.75%
Expected growth    = 6%
Bond rate         = 4.70%
Implied ERP       = 4.158%
```

**Damodaran ERP by region (wacccalc.xls, R24-33):**

| Region | Revenues | ERP |
|--------|----------|-----|
| Africa | 0.1173 | — |
| Asia | 56.0% | 7.26% |
| Australia & NZ | — | 5.75% |
| Caribbean | 100.0% | 14.37% |
| Central & South America | — | 9.95% |
| Eastern Europe & Russia | — | 9.08% |
| Middle East | 631.0% | 6.85% |
| North America | 374.0% | 5.75% |
| Western Europe | 168.0% | 6.88% |

**Source:** Damodaran data updated monthly. Current US ERP ≈ 5.5–6.0%.

---

### 2.4 Cost of Debt — Pre-tax

**Formula:**

```
r_d = r_f + Default Spread
```

**Hoặc từ synthetic rating:**

```
r_d = r_f + Estimated Default Spread (from rating)
```

**Source:** Damodaran `ratings.xls` và `wacccalc.xls` → Synthetic rating sheet.

**Synthetic Rating logic (capstru.xlsx):**

```
Interest Coverage Ratio = EBIT / Interest Expense
        ↓
  Coverage Ratio → Bond Rating (lookup table)
        ↓
  Bond Rating → Default Spread (Damodaran table)
        ↓
  Cost of Debt = r_f + Default Spread
```

**Interest Coverage Ratio bands (capstru.xlsx — for large non-financial firms):**

| Coverage Ratio | Rating | Default Spread |
|---|---|---|
| > 12.5x | Aaa/AAA | 0.00% |
| 9.5 – 12.5x | Aa2/AA | 0.50% |
| 7.5 – 9.5x | A1/A+ | 0.80% |
| 6.0 – 7.5x | A2/A | 1.00% |
| 4.5 – 6.0x | Baa2/BBB | 1.50% |
| 3.5 – 4.5x | Ba2/BB | 2.50% |
| 2.5 – 3.5x | B2/B | 3.50% |
| 2.0 – 2.5x | Caa/CCC | 5.00% |
| 1.5 – 2.0x | Ca2/CC | 6.00% |
| < 1.5x | Caa-/C | 7.00% |
| < 1.25x | Ca+/C+ | 8.00% |
| < 1.0x | C/C | 10.00% |

**Source:** Damodaran `capstru.xlsx` → Default Spreads and Ratios sheet.

---

### 2.5 Operating Lease Adjustment

**Formula (wacccalc.xls, Operating lease converter sheet):**

```
Lease Debt = Σ (Commitment_t / (1 + r_d)^t) for t = 1 to n
           + (Year 6+ commitment / r_d) × PV annuity factor
```

**Source:** Damodaran `wacccalc.xls` → Operating lease converter.

**Example (wacccalc default data):**

```
Lease Year 1 = 156, PV = 150.72
Lease Year 2 = 150, PV = 140.03
Lease Year 3 = 145, PV = 130.78
Lease Year 4 = 143, PV = 124.62
Lease Year 5 = 140, PV = 117.88
Year 6+      = 150 (annuity), PV = 463.90
─────────────────────────────────────
Debt Value of Leases = 1,127.92
```

**Adjusted EBIT:**
```
Reported EBIT      = 1,500.00
Lease adjustment    = +54.68 (added back)
Adjusted EBIT      = 1,554.68
```

---

### 2.6 Market Value of Debt

**Formula (wacccalc.xls, R55):**

```
Market Value of Debt = Book Value × (1 + r_d × Average Maturity)
                      ─────────────────────────────────────────
                         (1 - (1 + r_d)^(-Average Maturity))
```

**Hoặc đơn giản hơn:**
```
Market Value = Face Value × (1 + r_f × Maturity) / (1 + r_d × Maturity)
```

**Source:** Damodaran `wacccalc.xls` → R55.

**Example:**
```
Book Value   = 1,000
r_d          = 3.5%
Avg Maturity = 3 years
Market Value = 1,058.83
```

---

### 2.7 Capital Weights

**Formula:**

```
w_e = Market Value of Equity / Total Capital
w_d = Market Value of Debt  / Total Capital
w_p = Market Value of Preferred / Total Capital

Total Capital = MV_E + MV_D + MV_P
```

**Source:** Damodaran `wacccalc.xls` → R62-63.

**Example:**
```
MV Equity    = 90,334.71
MV Debt      =  2,186.75
MV Preferred =      0
Total       = 92,521.46

w_e = 97.64%
w_d =  2.36%
```

---

### 2.8 Marginal Tax Rate

**Definition:** Thuế suất áp dụng cho đồng thu nhập cuối cùng (rìa) của doanh nghiệp.

**Damodaran approach (capstru.xlsx — Marginal tax rate by country):**

| Country | Tax Rate |
|---------|----------|
| Vietnam | 20–22% |
| USA | 21% (federal) + state |
| Germany | 29.9% |
| France | 25% |
| UK | 25% |
| Singapore | 17% |
| China | 25% |
| India | 25% |
| Brazil | 34% |

**Source:** Damodaran `capstru.xlsx` → Marginal tax rate by country sheet.

---

## 3. WACC Calculation — Step by Step

### Input Data (from Damodaran wacccalc.xls example)

```
Company: Facebook (example)
Industry: Advertising
Operating leases: Yes (Year 1: 156, ..., Year 6+: 600)
Shares outstanding: 2,407M
Stock price: $37.53
Market cap: 90,334.71
Book value of debt: 1,000
Interest expense: 56
Average maturity: 3 years
Tax rate: 40%
Unlevered beta: 1.0965
Risk-free rate: 2.5%
ERP: 7.127%
Pre-tax cost of debt: 3.5%
```

### Step 1: Market Value of Debt

```
MV_Debt = 1,058.83 (from R55)
```

### Step 2: Debt Value of Operating Leases

```
PV of lease payments = 1,127.92
```

### Step 3: Total Capital

```
Total = 90,334.71 + 1,058.83 + 1,127.92 = 92,521.46
```

### Step 4: Capital Weights

```
w_e = 90,334.71 / 92,521.46 = 97.64%
w_d = (1,058.83 + 1,127.92) / 92,521.46 = 2.36%
```

### Step 5: Cost of Equity (CAPM)

```
r_e = 2.5% + 1.1124 × 7.127% = 10.43%
```

### Step 6: Cost of Debt (after-tax)

```
r_d × (1 - t) = 3.5% × (1 - 0.40) = 2.10%
```

### Step 7: WACC

```
WACC = 97.64% × 10.43% + 2.36% × 2.10%
     = 10.19% + 0.05%
     = 10.24%
```

---

## 4. Damodaran Model Architecture

```
wacccalc.xls — Cost of Capital worksheet
  │
  ├── Inputs
  │   ├── Company name, Industry
  │   ├── Operating lease data
  │   ├── Shares, Market price
  │   ├── Beta approach (Single / Multi business)
  │   ├── Risk-free rate
  │   ├── ERP approach (regions / direct)
  │   ├── Debt: Book value, Interest, Maturity
  │   ├── Cost of debt approach
  │   └── Tax rate
  │
  ├── Operating Lease Converter
  │   ├── PV of lease commitments
  │   ├── Adjusted EBIT
  │   └── Adjusted debt
  │
  ├── Synthetic Rating
  │   ├── Interest coverage ratio
  │   ├── Estimated rating
  │   └── Default spread
  │
  └── Output
      ├── Market value of debt
      ├── Levered beta
      ├── Capital weights
      ├── Cost of each component
      └── WACC
```

---

## 5. Capital Structure Optimization

**Damodaran capstru.xlsx approach:**

Tìm debt ratio tối ưu bằng cách tối đa hóa firm value:

```
Firm Value at D/V = PV of Cash Flows at WACC(D/V)
```

**Key insight (from capstru.xlsx READ ME):**
- Optimal debt ratio = tại điểm WACC thấp nhất
- Có thể không trùng với điểm có rating cao nhất
- Constrained optimization: có thể phải làm tròn đến 10% increments

---

## 6. Vietnamese Context

### 6.1 Vietnam Tax Rate for WACC

| Loại doanh nghiệp | Thuế suất |
|---|---|
| DN thường | 20% |
| DN có ưu đãi | 17% |
| DN trong KCN, KCX, KCN đô thị | 17% |
| DN trong KCN phí | 17% |
| DN nông nghiệp | 10% |
| DN giáo dục, y tế, văn hóa | 10% |
| DN dự án đặc biệt ưu đãi | 10% |
| DN dầu khí | 32–50% |

### 6.2 Vietnam Risk-Free Rate

Tham khảo:
- Lãi suất trái phiếu Chính phủ VN 10 năm ≈ 2.5–3.5%/năm
- Nguồn: Bloomberg, Vietcombank

### 6.3 Vietnam ERP

Không có ERP chính thức. Damodaran có country risk premium riêng cho Vietnam ≈ 6–8% tùy ngày.

**Lưu ý:** Vietnam là emerging market → cần country risk premium bổ sung.

---

## 7. Formula Summary (Clean)

```
┌─────────────────────────────────────────────────────────────┐
│ WACC = w_e × r_e + w_d × r_d × (1 - t)                   │
│                                                             │
│ r_e = r_f + β_L × ERP                                      │
│                                                             │
│ β_L = β_U × (1 + D/E × (1 - t))                           │
│                                                             │
│ r_d = r_f + Default Spread(rating)                        │
│         HOẶC                                             │
│ r_d = Pre-tax cost of debt (direct input)                  │
└─────────────────────────────────────────────────────────────┘
```

---

## 8. File Reference

| Damodaran File | Chủ đề | Key Cell/Sheet |
|---|---|---|
| `wacccalc.xls` | WACC Calculator | Cost of Capital worksheet, R26, R59, R62-64 |
| `capstru.xlsx` | Optimal Capital Structure | READ ME, Default Spreads, Marg. tax rate by country |
| `levbeta.xls` | Beta delevering/relevering | Sheet1 R17 (β_U formula) |
| `implprem.xls` | Implied ERP | Sheet1 R16 |
| `ratings.xls` | Synthetic Rating | Interest coverage → Rating → Default spread |

---

## 9. Evidence Citations

1. **Damodaran wacccalc.xls** — WACC formula (R26, R59, R62-64)
2. **Damodaran levbeta.xls** — β_L = β_U × (1 + D/E × (1 - t)) (R17)
3. **Damodaran capstru.xlsx** — Interest coverage → Rating → Spread (Default Spreads sheet)
4. **Damodaran capstru.xlsx** — Vietnam marginal tax rate (Marginal tax rate by country)
5. **Damodaran implprem.xls** — Implied ERP (R16)

---

## 10. Next Steps for uk-business

1. ✅ Định nghĩa WACC (done)
2. ✅ Công thức từng component (done)
3. ⬜ Define WACC entity trong domain
4. ⬜ Define CostOfCapitalInput DTO
5. ⬜ Define WACC calculation service method
6. ⬜ Define business rules: tax rate selection, beta source
7. ⬜ Define Vietnam-specific defaults
