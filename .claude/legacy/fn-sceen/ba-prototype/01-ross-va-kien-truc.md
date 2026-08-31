# 01 — Ross Corporate Finance & kiến trúc quyết định

> Map nghiệp vụ sách **Ross / RWJ** vào phân hệ sản phẩm và prototype.

---

## 1. Bản đồ chương Ross → phân hệ

> ⚠ Cột "Phân hệ" dưới đây còn ghi `ACC` (Kế toán) ở dòng Statements — module này **đã cắt
> khỏi đặc tả UI** (xem [`product/10`](./product/10-product-scope-boundary.md) §3.3/§9).
> Nguồn BCTC/statements trong bộ hiện hành nạp qua **DATA-02** ([DATA/README.md](../financial-screens/DATA/README.md)), không qua màn ACC.

| Nhóm Ross | Chủ đề | Phân hệ | Formula # chính | Prototype ưu tiên |
|-----------|--------|---------|-----------------|-------------------|
| Statements | BS, IS, OCF, FCF, NWC | DATA (import), CF-03, CFO | #1–10, #165+ | KPI OCF/FCF |
| Ratios | Thanh khoản, HCĐ, đòn bẩy, sinh lời | CFO-01, HOME, covenant | #11–30 | Dupont + Current |
| TVM / Bond / Stock | PV, YTM, Gordon | FORM, CFO-03 | #31–61 | FORM demo |
| Capital budgeting | NPV, IRR, MIRR, Payback | CFO-03 | #62–67 | Form dự án + kết quả |
| Risk & return | β, Sharpe | SET-CFO, FORM | #71–82 | Panel Rf/β |
| Cost of capital | CAPM, WACC | SET-CFO-01 | #81, #87, #88 | WACC auto |
| Leverage | DOL/DFL, EBIT–EPS | CFO-04, FORM | #91–96, #456+ | Slider D/E |
| Working capital | DSO, DPO, CCC | APAR, CF-02 | #17, #19, #97–100 | Aging + line DSO |
| Valuation / credit | DCF, APV, Altman Z | CFO-02/03 | #226–245, #256+ | Z gauge |
| Tax | NOPAT, shield, T | SYS-02, CFO | #186–192 | T từ Setting |
| Scenarios | Stress / structure | CFO-04, FORM P5 | #456–510 | What-if |

---

## 2. Luồng quyết định (Decision spine)

```mermaid
flowchart TB
  BCTC[BCTC / GL mock] --> RATIO[Tỷ số #11-30]
  BCTC --> OCF[OCF #4 / FCF #10]
  MKT[Rf ERP Beta Kd T] --> WACC[WACC #88]
  WC[DSO #17 / DPO #19] --> FORE[Dự báo tiền CF-02]
  RATIO --> DUP[CFO-01 Dupont]
  RATIO --> Z[CFO-02 Z-Score]
  WACC --> NPV[CFO-03 NPV]
  OCF --> CMD[CFO-04 Command]
  WC --> CMD
  WACC --> CMD
  FORE --> HOME[HOME alerts]
  Z --> HOME
```

**Prototype tip:** vẽ sơ đồ này trên slide hoặc panel “Giải thích mô hình” trong CFO-04.

---

## 3. Process quốc tế gắn Ross

| Process | Ross liên quan | Màn demo |
|---------|----------------|----------|
| **O2C** | WC, DSO, collection | APAR-01 → CF |
| **P2P** | Cash out, DPO, budget | DATA-04 (AP import) → APAR-02 → CF |
| **R2R** | Statements, ratios | DATA-02 (BCTC import) → CF-03 → CFO |
| **Treasury** | Liquidity ratios, runway | CF-01/02 |
| **FP&A** | What-if, WACC, FCFE | CFO-04 |

---

## 4. Quy tắc hiển thị học thuật trên UI VN

| Được | Không |
|------|-------|
| Nhãn KPI tiếng Việt + tooltip `#CT` + tên Ross ngắn | Để nguyên tiếng Anh làm nhãn nút |
| “Kỳ thu tiền bình quân (DSO)” | Chỉ viết “DSO” không giải thích |
| “Điểm Z — vùng An toàn” | “Altman Z-Score safe zone” làm title |

---

## 5. Checklist prototype “có Ross”

- [ ] Ít nhất 1 màn CFO hoặc APAR nêu nguồn *Ross / tỷ số / WC* trong footer BA  
- [ ] WACC tooltip: `Re = Rf + β×ERP` ; `WACC = E/V×Re + D/V×Rd×(1−T)`  
- [ ] Dupont: `ROE = Biên × Vòng quay × Đòn bẩy`  
- [ ] NPV: so sánh IRR với WACC khi kết luận “Nên / Không nên đầu tư”  

---

## Đọc tiếp

- Map chi tiết #CT: [catalog/formulas-map.md](./catalog/formulas-map.md)  
- Module CFO: [`../financial-screens/CFO/README.md`](../financial-screens/CFO/README.md)  
