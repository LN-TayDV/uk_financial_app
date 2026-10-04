# CFN-002 — Domain Design

**Screen:** Đánh giá Sức khỏe Tài chính (Z-Score)
**Bounded Context:** CFO Analytics — Financial Health / Risk (BC-3 sub-domain)
**Parent screen:** 05-phan-he-phan-tich-cfo.md
**Damodaran Refs:** BC-3 (#236 Z-Score, #128 ICR, #397 Debt/EBITDA, #398 Net Debt/EBITDA, #399 DSCR)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `ZScore` | Điểm Z | ValueObject | Altman Z-Score — chỉ số tổng hợp đánh giá rủi ro phá sản. Giá trị số thực. BC-3 #236 |
| `VungRuiRo` | Vùng rủi ro | ValueObject | Phân loại 3 vùng: "An toàn" (Z>2.99), "Cảnh báo" (1.81≤Z≤2.99), "Nguy hiểm" (Z<1.81) |
| `X1_WC_TA` | X1 | ValueObject | Working Capital / Total Assets = (Tài sản lưu động - Nợ ngắn hạn) / Tổng tài sản |
| `X2_RE_TA` | X2 | ValueObject | Retained Earnings / Total Assets = LNST lũy kế / Tổng tài sản |
| `X3_EBIT_TA` | X3 | ValueObject | EBIT / Total Assets |
| `X4_BV_TD` | X4 | ValueObject | Book Value of Equity / Total Debt = VCSH / Tổng nợ phải trả |
| `X5_S_TA` | X5 | ValueObject | Sales / Total Assets = Doanh thu / Tổng tài sản |
| `BoTrongSo` | Bộ trọng số | ValueObject | Bộ hệ số cho công thức Z-Score: Altman gốc, Altman điều chỉnh VN (công ty chưa niêm yết). Dùng trong dropdown |
| `GaugeZ` | Đồng hồ Z | ValueObject | Gauge chart hiển thị Z kỳ được chọn. Vùng màu: đỏ/vàng/xanh |
| `ICR` | Khả năng trả lãi | ValueObject | Interest Coverage Ratio = EBIT / Chi phí lãi vay. BC-3 #128 |
| `DebtEBITDA` | Nợ / EBITDA | ValueObject | Net Financial Debt / EBITDA. BC-3 #397 |
| `DSCR` | Hệ số thanh toán nợ | ValueObject | Debt Service Coverage Ratio. BC-3 #399 |
| `HeadroomPct` | % còn tới ngưỡng | ValueObject | Khoảng cách từ giá trị hiện tại tới ngưỡng covenant |

---

## Use Cases

### UC-CFO-021: Đánh giá sức khỏe tài chính Z-Score
- **Actor:** CFO, GD, KTT
- **Trigger:** Mở màn CFN-002, chọn kỳ, thay đổi bộ trọng số
- **Preconditions:** BCTC đã import cho dải kỳ (B01 + B02 đầy đủ)
- **Flow:**
  1. Load B01 + B02 cho dải 12Q
  2. Tính X1-X5 từ BCTC mỗi kỳ
  3. Áp dụng bộ trọng số → Z = w1×X1 + w2×X2 + w3×X3 + w4×X4 + w5×X5
  4. Gán VungRuiRo: Safe/Zone/Distress theo ngưỡng
  5. Vẽ bảng: kỳ | Z | X1 | X2 | X3 | X4 | X5 | Vùng | CERT
  6. Vẽ line chart: Z theo thời gian + vùng màu nền
  7. Click row kỳ → cập nhật GaugeZ
- **Postconditions:** Bảng + line + gauge hiển thị; X1-X5 tooltip VN

### UC-CFO-022: Xem Covenant Headroom
- **Actor:** CFO, GD
- **Trigger:** Click tab "Covenant headroom"
- **Preconditions:** Có covenant từ SET-CFN-102; có BCTC đầy đủ
- **Flow:**
  1. Load covenants từ SET-CFN-102
  2. Tính ICR (#128), Debt/EBITDA (#397), DSCR (#399) từ BCTC mỗi kỳ
  3. Tính HeadroomPct cho từng covenant: (actual - threshold) / threshold × 100%
  4. Nếu HeadroomPct < NguongCanhBao (default 90%) → badge vàng HOME
  5. Vẽ spark line ICR, line Debt/EBITDA theo thời gian
- **Postconditions:** Bảng headroom + spark/line hiển thị; HOME badge nếu breach

---

## Key Calculations / Business Rules

### Altman Z-Score cho công ty chưa niêm yết VN (bộ trọng số mặc định)

```
Z = 0.717 × X1 + 0.847 × X2 + 3.107 × X3 + 0.420 × X4 + 0.998 × X5

Trong đó:
  X1 = (TaiSanLuongDong - NoNganHan) / TongTaiSan
  X2 = loiNhuanLuyKe / TongTaiSan
  X3 = EBIT / TongTaiSan
  X4 = VCSH / TongNoPhaiTra
  X5 = DoanhThuThuan / TongTaiSan

Phân loại vùng:
  Z > 2.99  → Vùng "An toàn"  (xanh)
  1.81 ≤ Z ≤ 2.99 → Vùng "Cảnh báo" (vàng)
  Z < 1.81  → Vùng "Nguy hiểm" (đỏ)
```

### ICR — Interest Coverage Ratio (BC-3 #128)

```
ICR = EBIT / ChiPhiLaiVay
→ ICR < ngưỡng → breach → cảnh báo HOME
```

### Debt/EBITDA (BC-3 #397)

```
EBITDA = EBIT + Khấu hao TSCĐ
Debt = Nợ ngắn hạn + Nợ dài hạn
Debt/EBITDA = Debt / EBITDA
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `ZScoreComputed` | Load CFN-002 | HOME (health widget), GOV-001 (KPI freeze) |
| `CovenantHeadroomComputed` | Tab headroom load | HOME (covenant widget), CFN-102 |
| `CovenantBreachDetected` | ICR/DebtEBITDA < threshold | HOME (alert) |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/analytics/matrix` | `ZScoreQuery` → `ZScoreMatrixDTO` |
| GET | `/explain` | `ExplainQuery` → `ExplainDTO` |

```typescript
interface ZScoreQuery {
  metrics: ('ZScore' | 'X1' | 'X2' | 'X3' | 'X4' | 'X5' | 'ICR' | 'DebtEBITDA' | 'DSCR')[]
  grain: 'Q' | 'M' | 'Y'
  from: string
  to: string
  weightingScheme: 'ALTMAN_ORIGINAL' | 'ALTMAN_VN_PRIVATE'
}

interface ZScoreMatrixDTO {
  periods: string[]
  rows: {
    metric: string
    label: string
    values: (number | null)[]
    unit: string
    certBadge: boolean[]
  }[]
  zones: ('SAFE' | 'GREY' | 'DISTRESS')[]
}

interface CovenantHeadroomDTO {
  covenantId: string
  metricName: string
  actual: number
  threshold: number
  headroomPct: number
  status: 'OK' | 'WARNING' | 'BREACH'
}
```
