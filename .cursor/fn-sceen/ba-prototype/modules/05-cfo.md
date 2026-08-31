# Module prototype — CFO Phân tích & Ra quyết định

| | |
|--|--|
| **Đặc tả UI** | [`../../financial-screens/05-phan-he-phan-tich-cfo.md`](../../financial-screens/05-phan-he-phan-tich-cfo.md) |
| **Sprint** | P6 (Dupont+Z) → P7 (NPV+WACC) → P10 (Command) |
| **Ross** | Ch.3 ratios; Ch.9–11 NPV; Ch.12–14 WACC; WC what-if |

---

## 1. Mục tiêu prototype

Thể hiện **cột sống Ross**: BCTC → tỷ số/Dupont/Z → WACC → NPV → what-if DSO/DPO/cấu trúc vốn.

---

## 2. Màn hình

| Mã | Sprint | #CT |
|----|--------|-----|
| MAIN-CFO-01 Dupont | P6 | #22–25, #30 |
| MAIN-CFO-02 Z-Score | P6 | #236 / #256+ |
| SET-CFO-01 WACC | P7 | #81, #87, #88 |
| MAIN-CFO-03 NPV | P7 | #62–67 |
| SET-CFO-02 Covenant | P7/P8 | #11, #128, #397 |
| MAIN-CFO-04 Command | P10 | #17, #19, #88, #166 |

---

## 3. MAIN-CFO-01 — Dupont

### Layout

```
ROE lớn giữa
    ├ Biên LN ròng
    ├ Vòng quay TS
    └ Đòn bẩy
Bảng: Chỉ tiêu | Kỳ này | Kỳ trước | Δ | Drill BCTC
```

### Charts

- Tree/cascade Dupont  
- Waterfall **ΔROE** kỳ này vs trước  
- series: `cfo.roe`, `cfo.dupont_parts`

### Quy tắc

Hiển thị kiểm tra: `ROE ≈ Biên × Vòng quay × Đòn bẩy` (sai số làm tròn).

---

## 4. MAIN-CFO-02 — Z-Score

### Layout

Gauge Z + vùng An toàn / Cảnh báo / Nguy hiểm  
Bảng X1…X5 + trọng số + điểm  
Dropdown bộ trọng số: **Altman gốc | Điều chỉnh VN chưa niêm yết** (mặc định VN)

### Charts

Gauge · Line `cfo.zscore` theo quý · Radar 5 biến.

### Copy VN

Tooltip X1–X5 tiếng Việt — không để tiếng Anh làm nhãn chính.

---

## 5. SET-CFO-01 — WACC & CAPM

Fields: Rf, ERP, β, D/V, Kd, T (từ SYS-02) → Ke, WACC auto.

```
Re = Rf + β × ERP
WACC = E/V×Re + D/V×Kd×(1−T)
```

**Prototype AC:** đổi Rf +0,5% → WACC đổi ngay trên panel.

Params seed: xem [../catalog/params-market-industry-bank.md](../catalog/params-market-industry-bank.md).

---

## 6. MAIN-CFO-03 — Thẩm định dự án

### Form

Tên · CapEx · discount mặc định = WACC · grid CF năm 1…N.

### Output

NPV · IRR · Payback · khuyến nghị màu:

- NPV > 0 **và** IRR > WACC → *Nên đầu tư*  
- ngược lại → *Không nên*

### Charts

Bar/profile NPV · Tornado (± WACC 1%, ± CF 10%).

series: `cfo.project_cf`.

---

## 7. SET-CFO-02 — Covenant

ICR min 2,0 · Debt/EBITDA max 3,5 · Current min 1,2 · cảnh báo 90%.

Bullet actual vs ngưỡng · feed HOME alert.

---

## 8. MAIN-CFO-04 — Buồng chỉ huy

### 4 khối

1. Slider DSO / DPO / D/(D+E)  
2. Area FCFE Base vs Simulation (#166)  
3. Heatmap nhạy ±10% → ROE/WACC  
4. Bullet gợi ý chiến lược tiếng Việt  

Nút: Chạy mô phỏng · Lưu kế hoạch · So sánh tab.

---

## 9. Data phụ thuộc

| Nguồn | File / module |
|-------|----------------|
| BCTC quý | fixture từ ACC |
| DSO/DPO thực | APAR series |
| WACC | SET-CFO-01 |
| FCFE bridge | CF mock |

---

## 10. Checklist

- [ ] Dupont identity hold  
- [ ] Z mặc định bộ VN  
- [ ] WACC live từ params VN (không Rf=3% im lặng)  
- [ ] NPV kết luận đúng rule  
- [ ] Command: slider → chart đổi  
- [ ] Covenant → HOME  

---

## 11. Script demo (P6+P7 gộp 4 phút)

1. Dupont — chỉ thành phần kéo ROE  
2. Z — đổi bộ trọng số — vùng đổi  
3. WACC panel — Rf  
4. NPV dự án mẫu — Nên đầu tư  
5. (P10) Kéo DSO giảm 5 ngày — FCFE tăng  

---

## 12. BA Notes

```
BCTC period:
Z weight set:
WACC inputs:
Project seeded:
Gaps:
```
