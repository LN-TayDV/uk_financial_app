# Catalog — Map công thức #1–510 → phân hệ / màn

> SSOT gắn **tooltip KPI** trên prototype. Engine: `FormulaCatalog.java` · UI demo: `finance-formulas`.  
> **Cập nhật 15/07/2026:** §8 rà soát tận dụng Decision Analytics (SoI).

---

## 1. Phân pha catalog

| Phase | Range | Tab FORM (VN) | Prototype |
|------:|-------|---------------|-----------|
| 1 | #1–70 | Báo cáo & Ross cơ bản | ACC, CF, CFO lõi |
| 2 | #71–205 | Rủi ro, vốn & thuế | WACC, WC, tax, CF mgmt |
| 3 | #206–405 | Danh mục & định giá | Z, DCF, bank metrics |
| 4 | #406–455 | Học thuật | FORM advanced |
| 5 | #456–510 | Cơ cấu vốn & kịch bản | CFO-04 / scenario |

**Reserved (không demo như CT thật):** khoảng #69–70, #151–159, #250–254 → **494** evaluate-ready / 510 slot.

---

## 2. CT bắt buộc cho prototype vận hành

| # | Tên EN (internal) | Nhãn VN gợi ý | Màn prototype |
|---|-------------------|---------------|---------------|
| 1 | NWC | Vốn lưu động ròng | CF, CFO-04 |
| 2 | ΔNWC | Thay đổi NWC | CF-03 |
| 4 | OCF (Ross) | Dòng tiền HĐKD | CF-03, CFO *(ưu tiên hơn #3 legacy)* |
| 10 | FCF | Dòng tiền tự do | CF-03, CFO |
| 11 | Current ratio | Hệ số thanh toán hiện hành | HOME, SET-CFO-02 |
| 12 | Quick ratio | Hệ số thanh toán nhanh | CF-01 |
| 13 | Cash ratio | Hệ số tiền mặt | CF-01 |
| 17 | DSO | Kỳ thu tiền bình quân | APAR-01, CFO-04, HOME |
| 19 | DPO | Kỳ trả tiền bình quân | APAR-02, CFO-04 |
| 22–25 | Margins / ROA / ROE | Biên LN, ROA, ROE | CFO-01 |
| 30 | DuPont | Phân tích Dupont ROE | CFO-01 |
| 62 | NPV | Giá trị hiện tại ròng | CFO-03 |
| 63–67 | IRR / MIRR / Payback / PI | IRR, hoàn vốn… | CFO-03 |
| 81 | CAPM | Mô hình CAPM | SET-CFO-01 |
| 87 | Cost of equity | Chi phí vốn CSH | SET-CFO-01 |
| 88 | WACC | Chi phí vốn bình quân | SET-CFO-01, CFO-03 |
| 97–100 | CCC / days | Chu kỳ chuyển tiền mặt | **HOME + APAR/CF strip** *(tận dụng P0)* |
| 128 / 399 | TIE / DSCR | Trả lãi / DSCR | **HOME/CFO-02 headroom** *(P0)* · SET-CFO-02 ngưỡng |
| 141 / 233–234 | EVA / spread / ROIC | Lợi nhuận KT / ROIC−WACC / ROIC | **CFO-01 tab Kinh tế** *(P0)* |
| 165–166 | FCFF / FCFE | FCF DN / cổ đông | CFO-04 |
| 173–174 | Burn / Runway | Đốt tiền / số tháng còn | CF, HOME |
| 186–192 | Tax / NOPAT / shield | Thuế, NOPAT, lá chắn thuế | SYS-02, CFO |
| 236 / 256+ | Altman Z | Điểm Z | CFO-02 |
| 397–398 | Debt/EBITDA, Net Debt/EBITDA | Đòn bẩy | SET-CFO-02 · **CFO-02 headroom** |
| 456–495 | CS / APV scenario | Cơ cấu vốn & APV | **CFO-04 tab** *(P0)* — trước chỉ FORM |
| 488 / 493 | EBIT stress / max APV | Stress nợ | CFO-04 tab |

---

## 3. Map nhanh màn → #CT

| Màn | #CT tối thiểu trên prototype |
|-----|------------------------------|
| HOME-00 | #11, #17, #97, #173–174, headroom #128/#397/#399 |
| MAIN-CF-01 | **#12, #13** (không gắn nhầm #11) |
| MAIN-CF-02 | (UI forecast; optional #173) |
| MAIN-CF-03 | #4, #10, #1–2 |
| MAIN-APAR-01 | #17 · strip **#97** CCC |
| MAIN-APAR-02 | #19 · strip **#97** |
| MAIN-CFO-01 | #22–25, #30 · tab **#234/#233/#141** |
| MAIN-CFO-02 | #236/#256 · **#128/#397/#399** headroom |
| MAIN-CFO-03 | #62–67, discount=#88 |
| MAIN-CFO-04 | #17, #19, #88, #166 · tab Phase5 **#456–495** |
| SET-CFO-01 | #81, #87, #88 |
| SET-CFO-02 | #11, #128, #397 (ngưỡng) |
| MAIN-TS-01 | picker bất kỳ; pack mặc định Decision (ROE/DSO/CCC/Z) |
| MAIN-FORM-* | toàn pha đang demo |

---

## 4. Quy tắc tooltip trên prototype

```
{Nhãn VN}
Giá trị: {format}
Công thức: #{n} — {tên ngắn}
Nguồn: BCTC | Thị trường | Giả định
Kỳ: {as_of}
```

---

## 5. Tính UI không có #CT

| Logic | Mã | Phân hệ |
|-------|-----|---------|
| Tuổi nợ (ngày) | `UI:AGING_DAYS` | APAR |
| Σ bucket aging | `UI:AGING_SUM` | APAR |
| Stale / CERT badge | `UI:CERT_STATUS` | GOV/HOME |
| Covenant headroom % | `UI:COV_HEADROOM` | HOME — derive từ #CT vs SET ngưỡng |

---

## 6. Taxonomy nguồn (badge mind-map / FORM)

| Kind | Short | Ví dụ |
|------|-------|--------|
| `bctc` | BCTC | EBIT, AR, AP |
| `market` | TT | Rf, ERP, FX |
| `statistical` | TK | σ, β regression |
| `assumption` | GĐ | growth, slider DSO |
| `reference` | TC | median ngành |
| `flow_array` | Dòng | CF dự án năm 1…N |
| `calculate` / `chain` | TÍNH / CHUỖI | Ke→WACC→NPV |
| `output` | OUT | kết quả evaluate |

---

## 7. Khi prototype gọi engine thật (tuỳ chọn)

- Demo catalog REST evaluate trong `uk.fn`
- Prototype FORM: nhập param → POST evaluate → hiện OUT
- Các màn CF/APAR/CFO: **ưu tiên mock đã tính sẵn**; ghi chú “production gọi #n”

---

## 8. Rà soát tận dụng SoI (15/07/2026)

### 8.1 Coverage

| | Số |
|--|---:|
| Slot catalog | 510 |
| Reserved | 16 |
| Evaluate-ready | ~494 |
| CT gắn insight màn (trước rà) | ~31–45 |
| **Còn lại chủ yếu FORM-only** | **~450+** |

Kết luận: **Engine giàu — bề mặt Decision còn mỏng** (Ross + WACC + Z + DSO/DPO). Không cần màn mới cho 450 CT; cần **pack tận dụng** trên màn đã có.

### 8.2 Cụm còn tận dụng được (P0/P1)

| #CT | Đưa vào | Mức | Vì sao quyết định |
|-----|---------|:---:|-------------------|
| **#97** (+98–100 explain) | HOME KPI + strip APAR/CF | P0 | Khép chu kỳ WC (đã có DSO/DPO) |
| **#234, #233** (+#141 P1) | Tab CFO-01 “ROIC / Kinh tế” | P0 | Tạo giá trị vs WACC — sau DuPont |
| **#128, #397, #399** (±#398) | Headroom HOME + CFO-02 | P0 | Khoảng cách tới vỡ covenant (SET chỉ ngưỡng) |
| **#456–495** (#488, #493…) | Tab CFO-04 “Cơ cấu vốn / APV” | P0 | Phase 5 đã gắn CFO-04 trên map pha — UI chưa dùng |
| **#133, #146** | KPI CFO-01 tăng trưởng / SGR | P1 | Nối LN với tăng trưởng bền vững |
| **#148, #27** | TS pack Valuation **nếu** có giá TT | P1 | Không có Price/EV → giữ FORM |
| **#12, #13** | CF-01 sửa tag + Cash ratio | P1 | Đúng map; sửa nhầm #11 trên Quick |

### 8.3 Cố ý **không** đưa lên insight (FORM-only / Out)

Trái phiếu/YTM/duration · options/Greeks · Hull · IFRS-16 đầy đủ · banking NIM · ESG carbon · Monte Carlo VaR · Markowitz `#496–510` (trừ khi mở treasury) · học thuật `#406–430` · LBO/MOIC · merger accretion · journal/ops.

### 8.4 Quyết định sản phẩm

| Làm | Không làm |
|-----|-----------|
| Tăng mật độ `#CT` trên HOME/CFO/APAR/CF-01 đã có | Tạo 10+ màn “ratio catalog” |
| Tab mới trên CFO-01 / CFO-04 | Nhân bản FORM thành dashboard |
| Tag `#n` nhất quán trên SPEC (CF-03, SET-CFO-01…) | Nhét PE/EV khi chưa có market data |

*Khi thêm KPI mới: cập nhật §2–§3 và §8. Decision pack vận hành: [`../DECISION-PACK-P0-P1.md`](../DECISION-PACK-P0-P1.md).*

### 8.5 VERIFY slice (2026-07-31)

| #CT cụm | Trạng thái runtime | Ghi chú |
|---------|-------------------|---------|
| #25/#30 DuPont | live stub · view-vm PASS | CFO-01 |
| #234/#233/#141 ROIC/EVA | live stub · view-vm PASS | CFO-01 tab |
| #257 Z″ + #399/#128/#397 | live stub · view-vm PASS | CFO-02 |
| #17 DSO / aging | live stub · view-vm PASS | APAR-01 → HOME |
| #11/#12 Current/Quick | live stub (HOME/liquidity) | CF-01 chi tiết = P1 map |
| #97 CCC | **N/A** (ADR-01 thiếu DIO) | không bịa |
| #456–495 / #62–67 / #88 SET | **NỢ** new-logic (ADR-06/07) | ngoài phiên |
