# CFN-001 — Domain Design

**Screen:** Phân tích Dupont (ROE)
**Bounded Context:** CFO Analytics — Profitability Analysis (BC-3 sub-domain)
**Parent screen:** 05-phan-he-phan-tich-cfo.md
**Damodaran Refs:** BC-3 (#30 ROE, #22-25 profit margin, #234 ROIC, #233 Economic spread, #88 WACC, #141 EVA, #133 Rev growth, #146 SGR)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `ROE` | Tỷ suất lợi nhuận trên VCSH | ValueObject | Return on Equity = LNST / VCSH. Đo lường hiệu quả sử dụng vốn chủ sở hữu. Đơn vị: %. Nguồn: B02 + B01 |
| `BienLoiNhuanRong` | Biên lợi nhuận ròng | ValueObject | Net Profit Margin = LNST / DoanhThuThuan. Đo khả năng sinh lời trên mỗi đồng doanh thu |
| `VongQuayTaiSan` | Vòng quay tài sản | ValueObject | Asset Turnover = DoanhThuThuan / TongTaiSan. Đo hiệu quả sử dụng tài sản |
| `HeSoDonBay` | Hệ số đòn bẩy | ValueObject | Financial Leverage = TongTaiSan / VCSH. Đo mức độ sử dụng nợ |
| `ROIC` | Tỷ suất lợi nhuận trên vốn đầu tư | ValueObject | Return on Invested Capital = NOPAT / InvestedCapital. BC-3 #234 |
| `EconomicSpread` | Chênh lệch kinh tế | ValueObject | ROIC - WACC. BC-3 #233. Dương → tạo giá trị; âm → phá hủy giá trị |
| `EVA` | Giá trị gia tăng kinh tế | ValueObject | Economic Value Added = (ROIC - WACC) × InvestedCapital. BC-3 #141 |
| `RevGrowth` | Tăng trưởng doanh thu | ValueObject | YoY revenue growth. Đơn vị: % |
| `SGR` | Tỷ lệ tăng trưởng bền vững | ValueObject | Sustainable Growth Rate = ROE × (1 - Dividend Payout Ratio). BC-3 #146 |
| `DeltaQoQ` | Biến động theo quý | ValueObject | Thay đổi % so với kỳ trước liền kề (QoQ) |
| `DeltaYoY` | Biến động theo năm | ValueObject | Thay đổi % so với cùng kỳ năm trước (YoY) |
| `CAGR` | Tăng trưởng kép | ValueObject | Compound Annual Growth Rate = (Ending / Beginning)^(1/n) - 1 |
| `OnlyCertified` | Chỉ CERT | ValueObject | Checkbox filter — nếu checked, chỉ hiển thị kỳ đã CERT trên GOV-001 |
| `NOPAT` | Lợi nhuận hoạt động sau thuế | ValueObject | Net Operating Profit After Tax = EBIT × (1 - Thuế suất TNDN). Dùng cho ROIC |

---

## Use Cases

### UC-CFO-011: Phân tích ROE đa kỳ
- **Actor:** CFO, GD, KTT
- **Trigger:** Mở màn CFN-001, thay đổi dải kỳ, thay đổi grain
- **Preconditions:** BCTC đã import cho dải kỳ (ít nhất 1 kỳ)
- **Flow:**
  1. Load BCTC (B02 + B01) cho dải kỳ từ DATA-02
  2. Nếu OnlyCertified=true → filter chỉ kỳ có CERT
  3. Tính ROE = LNST / VCSH cho mỗi kỳ
  4. Tính 3 nhân tố Dupont: BienLoiNhuanRong, VongQuayTaiSan, HeSoDonBay
  5. Tính ΔQoQ, ΔYoY, CAGR trên dải
  6. Vẽ bảng: hàng = chỉ tiêu, cột = kỳ
  7. Vẽ line chart: 4 series (ROE, Biên LN, Vòng quay, Đòn bẩy)
- **Postconditions:** Bảng + line chart hiển thị

### UC-CFO-012: So sánh 2 kỳ (waterfall)
- **Actor:** CFO
- **Trigger:** Chọn COMPARE_2 mode, pick 2 kỳ
- **Preconditions:** Có đủ BCTC cho 2 kỳ so sánh
- **Flow:**
  1. Tính ROE kỳ A và kỳ B
  2. Tính ΔROE = ROE_B - ROE_A
  3. Phân rã ΔROE: đóng góp từ thay đổi margin + turnover + leverage
  4. Waterfall chart: ROE_A → +Δ_margin → +Δ_turnover → +Δ_leverage → ROE_B
- **Postconditions:** Waterfall chart hiển thị decomposition của ΔROE

### UC-CFO-013: Xem tab ROIC / Kinh tế
- **Actor:** CFO, GD
- **Trigger:** Click tab "ROIC / Kinh tế"
- **Preconditions:** Có EBIT, NOPAT data; WACC đã SET-CFN-101
- **Flow:**
  1. Tính ROIC = NOPAT / InvestedCapital cho mỗi kỳ (BC-3 #234)
  2. Tính EconomicSpread = ROIC - WACC (#233)
  3. Tính EVA = EconomicSpread × InvestedCapital (#141)
  4. Tính SGR (#146)
  5. Vẽ bảng + line chart tương tự tab ROE
- **Postconditions:** ROIC, spread, EVA, SGR hiển thị

---

## Key Calculations / Business Rules

### Three-Factor Dupont Decomposition (BC-3 #30)

```
ROE = LNST / VCSH
     = (LNST / DT) × (DT / TA) × (TA / VCSH)
     = BienLoiNhuanRong × VongQuayTaiSan × HeSoDonBay

Trong đó:
  BienLoiNhuanRong (#22-25) = LNST / DoanhThuThuan
  VongQuayTaiSan = DoanhThuThuan / TongTaiSan
  HeSoDonBay = TongTaiSan / VCSH = 1 / (1 - Nợ/VCSH)
```

### ROIC (BC-3 #234)

```
NOPAT = EBIT × (1 - T)
ROIC = NOPAT / InvestedCapital
EconomicSpread (#233) = ROIC - WACC
```

### EVA (BC-3 #141)

```
EVA = (ROIC - WACC) × InvestedCapital
    = NOPAT - WACC × InvestedCapital
→ EVA > 0: Tạo giá trị cho cổ đông
→ EVA < 0: Tiêu tốn giá trị cổ đông
```

### SGR (BC-3 #146)

```
SGR = ROE × (1 - DividendPayoutRatio)
    = ROE × RetentionRatio
```

### CAGR

```
CAGR = (Giá trị_cuối / Giá trị_đầu)^(1/số_năm) - 1
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `DupontAnalysisRun` | Load CFN-001 | TS-01 (if shared range), HOME KPI |
| `ROICComputed` | Tab ROIC load | CFN-004 (baseline), GOV-001 (KPI freeze) |
| `EVAComputed` | Tab ROIC load | HOME (if enabled), GOV-001 |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/analytics/matrix` | `MatrixQuery` → `MatrixDTO` |
| GET | `/analytics/series` | `SeriesQuery` → `SeriesDTO[]` |

```typescript
interface MatrixQuery {
  metrics: ('ROE' | 'margin' | 'turnover' | 'leverage' | 'ROIC' | 'spread' | 'EVA' | 'SGR')[]
  grain: 'Q' | 'M' | 'Y'
  from: string
  to: string
  onlyCertified: boolean
}

interface MatrixDTO {
  periods: string[]
  rows: MatrixRowDTO[]
  deltaQoQ: Record<string, Record<string, number>>
  deltaYoY: Record<string, Record<string, number>>
  cagr: Record<string, number>
}

interface MatrixRowDTO {
  metric: string
  label: string
  values: (number | null)[]
  unit: '%' | 'lần' | 'tỷ'
  certBadge: boolean[]
}
```
