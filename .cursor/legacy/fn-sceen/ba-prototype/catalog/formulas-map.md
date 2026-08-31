# Catalog — Map công thức #1–510 → phân hệ / màn

> SSOT gắn **tooltip KPI** trên prototype. Engine: `FormulaCatalog.java` · UI demo: `finance-formulas`.  
> **Cập nhật 15/07/2026:** §8 rà soát tận dụng Decision Analytics (SoI).

---

## 1. Phân pha catalog

| Phase | Range | Tab FORM (VN) | Prototype |
|------:|-------|---------------|-----------|
| 1 | #1–70 | Báo cáo & Ross cơ bản | DATA (BCTC import), CF, CFO lõi |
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
| SET-CFO-02 | #128, #397, #399 (ngưỡng — **sửa 16/07**: #399 DSCR, không phải #11 Current ratio, đối chiếu `index.html` thật) |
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

*Khi thêm KPI mới: cập nhật §2–§3 và §8.*

---

## 9. Lộ trình toàn diện 510 CT — screen-type × pháp lý (16/07/2026)

> **Nguồn:** đọc lại trực tiếp `data/finance-formula-full-catalog.ts` (510 entry thật, không qua bản
> tóm tắt cũ) + `finance-formula-phases.ts` + `formula-module-vi.ts`. **Không dùng lại**
> [`legacy-fn-financial-analysis/06-doi-chieu-cong-thuc-catalog.md`](../../legacy-fn-financial-analysis/06-doi-chieu-cong-thuc-catalog.md)
> làm nguồn — file đó đối chiếu với 32 màn `fn` cũ (đã bị thay thế), giữ nguyên chỉ để tra cứu
> pháp lý VB-xx khi cần, **không phải nguồn danh sách công thức**. Đây là bản rà lại toàn bộ 23
> module theo **màn Decision Analytics hiện hành** (47 folder `screens/`), làm **lộ trình cân nhắc
> sau này** — không phải cam kết code ngay.

### 9.1 Khung phân loại screen-type (áp cho mọi CT, không riêng module nào)

Một công thức không cố định 1 loại màn — vai trò phụ thuộc **nó được gọi ở đâu**:

| Mã | Loại màn | Đặc điểm | Ví dụ vị trí |
|----|----------|----------|--------------|
| **S** | Setting | Derive/nhập 1 lần theo kỳ hiệu lực, làm **tham số đầu vào** cho C/A khác | SET-CFO-01 (Rf/ERP/β), SET-CF-* (EOQ cost), SET-SYS-02 (Tc) |
| **C** | Calculation | Tính trực tiếp từ BCTC mỗi kỳ, hiển thị bảng/KPI đơn | MAIN-DATA, MAIN-CFO-01 (tỷ số/DuPont), MAIN-CF-03 |
| **T** | Statistics / time-series | Chạy trên **chuỗi nhiều kỳ hoặc nhiều kịch bản** (mean/var/regression/Monte Carlo/danh mục) | TS Hub (`MAIN-TS-*`), MAIN-FORM-* |
| **A** | Analysis / Decision | **Tổng hợp** thành cảnh báo/quyết định (flag, headroom, APV, M&A) | MAIN-CFO-02/04, HOME-00, MAIN-GOV-01 (Explain) |

Nguyên tắc bắt buộc theo yêu cầu: **mọi CT có tham số chạm luật VN → phải đi qua lớp Setting có
ngày hiệu lực trước khi vào C/T/A** (không hard-code Tc, trần lãi vay, ngưỡng D/E... trong công
thức gọi trực tiếp).

### 9.2 Roadmap theo 23 module (đối chiếu lại từ đầu, không kế thừa lỗi bản cũ)

Cột **Cờ PL** = mức độ chạm pháp luật VN: 🔴 bắt buộc cap/gate theo luật trước khi dùng số ·
🟡 điều kiện tiên quyết (gate định tính, không vào công thức) · ⚪ không chạm luật (toán tài chính
thuần) · 🆕 chạm luật nhưng **chưa có VB nào trong khung pháp lý hiện tại** (gap thật, cần nghiên
cứu thêm — xem §9.3).

| Module (số CT) | Screen-type | Cờ PL | Trạng thái hiện tại | Ưu tiên tiếp theo |
|---|:---:|:---:|---|---|
| FINANCIAL_STATEMENTS (10) | C | 🟡 | Dùng CF-03/DATA | Mã số dòng phụ thuộc TT200/133 (VB-01/02) — gate ở DATA, không đổi công thức |
| FINANCIAL_RATIOS (29, +#350–358) | C, A | 🟡 | HOME/CFO-01 | Idem — Extended DuPont #358 chưa gắn tab nào, có thể thêm CFO-01 |
| TIME_VALUE_OF_MONEY (19, +#359–363) | S | ⚪ | Rải rác (annuity vay) | Engine nền cho MAIN-CFO-05/06 (vay hợp vốn) — chưa tag `#n` rõ |
| BOND_VALUATION (13, +#339–343) | S, A | 🟡 | Chưa thấy tab rõ trong 47 màn | **VB-12** (NĐ65/2022) là điều kiện tiên quyết phát hành TP — gate trước khi cho dùng #45–52 định giá |
| STOCK_VALUATION (15, +#344–349) | S, A | 🟡 | Gordon P0 rải rác | **VB-13** Luật CK 2019 — điều kiện chào bán, không vào công thức |
| CAPITAL_BUDGETING (9) | C, A | 🟡 | CFO-03 (P0) | Thuế suất dự án theo **VB-05** (ưu đãi ngành, không mặc định 20%) |
| RISK_RETURN (50, +#306–338, #451–455) | T | ⚪ | CAPM/Sharpe P0 (SET-CFO-01) | Phần lõi (CAPM/Sharpe/Beta) giữ P0; VaR/Fama-French/tracking-error (#268,#328,#451–455) — P2, chưa có màn, cần TT/dữ liệu thị trường CK sâu hơn |
| COST_OF_CAPITAL (8) | S | 🟡 | WACC/CAPM P0 (SET-CFO-01) | **VB-05** Tc; Hamada relever cần Tc đúng kỳ |
| CAPITAL_STRUCTURE (58, +#394–405, #456–495) | S, C, A | 🔴 | Module nặng nhất — CFO-04 P0 cho #456–495 | **✅ Đã xác minh 16/07/2026:** engine cap Interest ≤30% EBITDA (NĐ132/VB-06) **đã có sẵn** ở `SET-CFO-01/SPEC.md` §5 (`TranLaiVay30`, `PhanLaiVayVuotTran`, `ChiPhiVaySauThue`) — Phase 1 của §10 coi như xong, chỉ cần xác nhận CFO-04/APV thực sự gọi qua field này chứ không tính Interest thô. D/E≤3 (#456–459) chỉ là điều kiện xét vượt hạn mức (**VB-10**), không áp mọi DN |
| WORKING_CAPITAL (9) | C, S | ⚪ | CCC/DSO/DPO P0 (APAR/CF/HOME) | EOQ/ROP/Baumol (#103–105) là tham số Setting (SET-CF-*); thiếu Safety stock (z-score) — vẫn là khoảng trống thật, chưa viết |
| OPTIONS (25, +#364–375, #445–450) | — | ⚪ | **Out of scope** | README loại trừ quyền chọn/chứng quyền cho SME/TNHH VN — giữ nguyên |
| INTERNATIONAL (13, +#376–384) | S, A | 🟡 | Chưa rõ tab (CF-04 rủi ro tỷ giá?) | FX forward/IRP/PPP (#113–116) — **VB-17** giới hạn đối tác (chỉ TCTD được NHNN cấp phép), không vào công thức. Vĩ mô (#376–384: GDP deflator, Taylor rule, elasticity) — Out of scope cho 1 DN đơn lẻ |
| ADDITIONAL_CORE (57, +#385–393) | C, A | ⚪/🆕 | EV/EBITDA, FCFF/FCFE, EVA/ROIC rải rác P0/P1 | #149 Tobin's Q, #160 hedge fund 2/20, #161–163 DPI/RVPI/TVPI (PE fund), #391–393 cap rate BĐS — **Out of scope hiện tại** (SME VN không phải quỹ PE/BĐS đầu tư), giữ dự phòng |
| CASH_FLOW_MANAGEMENT (21) | C, S, A | 🟡 | Burn/runway P0 (HOME); Miller-Orr Setting | **VB-07** Luật thuế GTGT ảnh hưởng dòng tiền thực thu/chi (input, không vào công thức) |
| CORPORATE_TAX (20) | S, A | 🔴🆕 | Dùng rải rác (SYS-02, CFO) — **mật độ pháp lý/CT cao nhất hệ thống** | Xem §9.3 — nhiều gap mới phát hiện: NOL carryforward (#196), thuế chuyển nhượng vốn (#201), transfer pricing markup (#205) chưa có VB nào cover trong khung hiện tại dù đều thuộc phạm vi NĐ132/Luật thuế TNDN |
| PORTFOLIO_MANAGEMENT (43, +#431–438, #496–510) | T, A | ⚪/🆕 | Rebalance/tangency P0-adjacent (CFO-04 note) | Phần lớn **Out of scope** (SME không phải quỹ đầu tư) trừ khi DN có bộ phận treasury tự doanh — nếu mở, cần xét **VB-13** phần quản lý quỹ |
| VALUATION_MODELS (26, +#439–444) | A | 🔴 | APV/DCF/M&A P0 (CFO-04, fst004-equivalent) | Cùng rủi ro NĐ132 như Capital Structure (APV dùng chung lá chắn thuế). Altman #236 (bản niêm yết) **không dùng cho SME** — chỉ dùng #256/257 (CREDIT_RISK). LBO MOIC (#239) — Out of scope, chưa có màn LBO |
| IFRS16_LEASE (10) | C, A | 🟡 | **Chưa xác nhận có tab nào trong 47 màn mới** | Gap cần kiểm tra: tab "Thuê vs Mua" (rẽ nhánh **VB-18** VAS thuê TC/HĐ) có ở legacy `frs003` nhưng chưa thấy tương ứng rõ trong CF/CFO mới — cần xác nhận với user có bị rớt khi gộp 32→47 màn không |
| CREDIT_RISK (10) | A | 🟡🆕 | Altman Z' SME (#256) P0 (CFO-02) | Merton PD/LGD/EAD (#260–263) — kỹ thuật chấm điểm nội bộ, không bắt buộc theo luật cho DN đi vay, nhưng nếu dùng để **tự dự đoán khả năng bị NH xếp nhóm nợ xấu** thì liên hệ Thông tư phân loại nợ NHNN — **chưa có VB nào cover** (xem §9.3) |
| MONTE_CARLO_SIMULATION (10) | T | 🔴 | **Chưa xác nhận có tab riêng trong 47 màn mới** (có ở legacy fst002/c) | Cùng rủi ro NĐ132: mỗi vòng lặp phải tính lại trần 30% EBITDA trước khi cap Interest — nếu tab này đã bị gộp/ẩn khi chuyển sang Decision Analytics, cờ 🔴 dễ bị bỏ sót nhất hệ thống |
| BANKING_METRICS (10) | — | ⚪ | **Out of scope** | Chỉ số áp cho chính TCTD (Basel/TT41/2016, TT22/2019-NHNN) — không phải chỉ số cho DN vay vốn (khách hàng của app). Giữ Out trừ khi sản phẩm hướng sang chính ngân hàng |
| STRUCTURED_PRODUCTS (10) | — | ⚪ | **Out of scope** | ABS/MBS — VN chưa có khung pháp lý chứng khoán hoá đầy đủ (gap thị trường thật, không phải gap tài liệu). Giữ Out |
| ESG_CARBON (10) | S, A | 🆕 | **Out of scope theo formulas-map §8.3 — nhưng cần xét lại** | Xem §9.3 — nhiều DN xuất khẩu EU đã cần báo cáo carbon (CBAM), có thể thành driver P1 thực tế dù tài liệu hiện ghi Out |
| ACADEMIC_FINANCE (25) | T | ⚪ | Tham khảo qua Hamada (#232 module khác) | Phần còn lại (MM, Fisher, Fama-French, binomial CRR) — tài liệu học thuật, không gắn màn cụ thể, giữ nguyên |

### 9.3 Gap pháp lý — đã tra cứu và ghi chính thức vào `00-khung-phap-ly.md` (16/07/2026)

4 đề xuất ban đầu đã được **tra cứu thật (WebSearch)** và ghi vào `00-khung-phap-ly.md`. 2 trong 4 hoá
ra **không cần VB mới** — chỉ thiếu ghi chú ở VB đã có sẵn; đây là bài học: đừng vội đề xuất VB mới
trước khi kiểm tra kỹ văn bản hiện có đã cover chưa.

| Kết quả | Liên quan CT | Kết luận sau tra cứu |
|---|---|---|
| **VB-22 (mới, xác nhận thật)** | Ảnh hưởng toàn bộ FINANCIAL_STATEMENTS/RATIOS | **TT 99/2025/TT-BTC** (27/10/2025, hiệu lực 01/01/2026) thay thế TT200/2014 cho DN lớn — **đã dùng trong mock `SET-SYS-01`** trước khi khung pháp lý ghi nhận, nên đây là gap khẩn cấp nhất trong 4 đề xuất, không phải suy đoán |
| ~~VB-22 cũ~~ → gộp vào **VB-05 + VB-08** | #201 (Capital gains tax on sale) | **Không cần VB mới** — thuế chuyển nhượng vốn tổ chức đã thuộc VB-05 (Luật thuế TNDN, 20% trên thu nhập tính thuế), cá nhân đã thuộc VB-08 (20% cư trú / 0,1% giá bán không cư trú, miễn giữa thân nhân trực hệ) — đã bổ sung ghi chú vào 2 entry đó |
| ~~VB-23 cũ~~ → gộp vào **VB-06** | #205 (Transfer pricing markup) | **Không cần VB mới** — Điều 13 NĐ132/2020 (cùng nghị định với trần lãi vay Điều 16) đã quy định 5 phương pháp định giá giao dịch liên kết, ưu tiên PP1 (so sánh giá độc lập) — đã bổ sung vào entry VB-06 |
| **VB-23 (mới, renumber, xác nhận thật)** | #260–263 (Merton PD/LGD/EAD) | **TT 11/2021/TT-NHNN** (hiệu lực 01/10/2021, phân loại nợ) — vẫn hiện hành tại thời điểm tra cứu, chưa tìm thấy văn bản thay thế toàn diện (TT24/2026 chỉ sửa phạm vi quỹ tín dụng/tài chính vi mô) |
| **VB-24 (mới, renumber, xác nhận thật)** | #296–305 (ESG_CARBON) | **NĐ 06/2022/NĐ-CP** (sửa bởi NĐ 119/2025) + Luật BVMT 2020 Điều 139 — lộ trình sàn carbon: thí điểm đến 2027, vận hành chính thức từ 2028 |
| — | IFRS16_LEASE, MONTE_CARLO_SIMULATION | **Xác nhận bằng grep thật trên 47 SPEC.md (§11.7)**: cả 2 module không có màn Main riêng — gap coverage màn, không phải gap luật, chờ quyết định sản phẩm |

*Cập nhật 16/07/2026: rà lại toàn bộ 510 CT trực tiếp từ `finance-formula-full-catalog.ts`, không
kế thừa từ `legacy-fn-financial-analysis/06-*.md` (đã lệch so với catalog màn hiện hành). 4 đề xuất
VB đã tra cứu thật qua WebSearch và ghi chính thức vào `00-khung-phap-ly.md` (VB-22/23/24 mới +
ghi chú bổ sung VB-05/06/08), không còn ở trạng thái "đề xuất chờ xác nhận".*

---

## 10. Phase plan chi tiết (từ §9) — kế hoạch, chưa code

> **Lưu ý bắt buộc:** đây là **kế hoạch**, không phải lệnh code. Mỗi phase khi bắt đầu triển khai
> thật vẫn phải chạy đúng `Discovery → BA → ⛔ GATE (user OK) → Coder → Review → Test` cho từng màn
> theo `CLAUDE.md` — phase plan chỉ gom sẵn "cái gì, ở đâu, cần luật gì trước" để BA không phải dò
> lại từ đầu khi tới lượt. Thứ tự phase theo **phụ thuộc kỹ thuật + rủi ro pháp lý**, không theo độ
> dễ code.

### Phase 0 — Baseline (đã xong, không làm lại)

Xác nhận trạng thái hiện có trước khi cộng thêm, tránh trùng việc: cụm P0 theo §8.2 bản gốc
(#97/#234/#128/#397/#399/#456–495 → HOME/CFO-01/CFO-02/CFO-04) coi như **đã triển khai** trên
prototype. Phase 1 trở đi chỉ cộng thêm, không sửa lại cụm này trừ khi Phase 1 phát hiện lỗi cap
NĐ132 chưa áp dụng đúng ở đây.

### Phase 1 — Engine cap NĐ132 dùng chung (ưu tiên tuyệt đối, chặn mọi phase pháp lý sau)

**Vì sao trước tiên:** #95/96/189–192/200 (CORPORATE_TAX + CAPITAL_STRUCTURE lá chắn thuế) và
#226/439–495 (VALUATION_MODELS APV + debt-sweep) và #266–275 (MONTE_CARLO_SIMULATION nếu tính lại
mỗi vòng lặp) đều **dùng chung một input: Interest đã cap ≤ 30% EBITDA theo VB-06**. Nếu 3 nhóm
formula này tự cap riêng lẻ ở 3 nơi → rủi ro lệch số cao nhất hệ thống (đúng nỗi lo "công thức
đúng toán nhưng sai luật" mà user nêu ban đầu).

| Việc | Input/Output | Màn liên quan |
|---|---|---|
| 1 hàm cap dùng chung: `cappedInterest = min(Interest thực tế, 30% × EBITDA)`, phần vượt chuyển tối đa 5 kỳ | BCTC (Interest, EBIT, Dep) + GD (lịch sử 5 kỳ chuyển tiếp) | Setting: SET-CFO-01 (đã có ý ở formulas-map cũ) hoặc SET-SYS-02 |
| Mọi công thức #95/96/189–192/200/226/439–495 gọi qua hàm cap này, không tính Interest gốc trực tiếp | TÍNH (chain) | CFO-04, MAIN-FORM-* |
| Nếu Monte Carlo (#266–275) còn dùng — tính lại cap mỗi vòng lặp, không cap 1 lần rồi lặp cố định | GD (số vòng lặp) + TÍNH(cap) | Xem Phase 2 (xác nhận màn này còn tồn tại không) |

**Tiêu chí xong:** có 1 điểm cap duy nhất trong toàn hệ thống — không có formula nào ở CAPITAL_STRUCTURE/CORPORATE_TAX/VALUATION_MODELS tính Interest chưa cap.

### Phase 2 — ✅ Đã xong (16/07/2026): xác nhận + đóng gap trực tiếp trên mock

Xác nhận bằng `grep` thật trên 47 SPEC.md: cả 2 module **đã rớt thật** khi gộp 32→47 màn (không chỉ
thiếu tag). Quyết định: **không tạo màn mới** — gộp làm tab bổ sung vào màn đã có, đúng triết lý
"tận dụng màn đã có, không nhân bản dashboard" (§8.4):

1. `IFRS16_LEASE` (#246–249,255) — thêm **Tab3 "Thuê vs Mua tài sản"** vào `MAIN-CFO-04` (cùng nhóm
   quyết định tài trợ vốn với Tab1 WC / Tab2 APV). Rẽ nhánh VAS thuê TC (#246–248) vs thuê hoạt động
   (không công thức, chi phí thẳng) đã ghi rõ trong SPEC + HTML.
2. `MONTE_CARLO_SIMULATION` (#266–275) — thêm **Tab2 "Mô phỏng Monte Carlo"** vào `MAIN-CFO-03` (cùng
   màn NPV/IRR, đúng vị trí legacy `fst002/a` từng đặt). Đã ghi rõ ràng buộc cap NĐ132 phải tính lại
   mỗi vòng lặp, không cap 1 lần.

### Phase 3 — ✅ Đã xong (16/07/2026): nghiên cứu pháp lý qua WebSearch, ghi vào `00-khung-phap-ly.md`

Đã tra cứu 4 đề xuất ở §9.3 — kết quả: VB-22 (TT99/2025, thay TT200), VB-23 (TT11/2021-NHNN, phân
loại nợ), VB-24 (NĐ06/2022+Luật BVMT Đ.139, ESG) ghi mới; #201/#205 hoá ra không cần VB riêng, đã gộp
ghi chú vào VB-05/06/08. Phase 3 không còn là việc tồn đọng.

### Phase 4 — Statistics/time-series enrichment (rủi ro pháp lý thấp, làm song song Phase 1–3 được)

Mở rộng cụm RISK_RETURN lõi (CAPM/Sharpe/Beta đã P0) sang TS Hub: thêm pack trend cho tỷ số đã có
(#11–30, #97–100) dạng chuỗi nhiều kỳ thay vì 2 điểm, đúng nguyên tắc time-series đã ghi ở
`financial-screens/README.md`. Không cần chờ Phase 1–3 vì không đụng tham số pháp lý.

| Việc | Màn | Phụ thuộc |
|---|---|---|
| DSO/DPO/CCC (#17,19,97–100) dạng time-series thay vì kỳ này/kỳ trước | MAIN-TS-01 | Không |
| DuPont mở rộng 5 nhân tố (#358) gắn tab CFO-01 (hiện chưa gắn) | MAIN-CFO-01 | Không |
| ROIC/Economic spread (#233/#234/#141) — đã P0 theo §8.2, mở rộng thêm time-series | MAIN-CFO-01 tab Kinh tế | Không |

### Phase 5 — Analysis/Decision mở rộng (sau Phase 1, vì dùng chung engine cap)

| Việc | CT | Màn | Pháp lý |
|---|---|---|---|
| M&A ngưỡng tập trung kinh tế | *(ngoài catalog — logic thuần)* | MAIN-CF-04 hoặc CFO tương ứng M&A (đã +5 màn 16/07) | **VB-15** — cộng chi phí/độ trễ vào dòng tiền, không chỉ ghi chú |
| Hạn mức tín dụng theo lộ trình Điều 136 | *(ngoài catalog)* | SET-CFO-03 (huy động vốn, đã bổ sung 16/07) | **VB-11** — % theo mốc 2024→2029, không phải số cố định |
| APV/debt-sweep đầy đủ dùng cap Phase 1 | #439–495 | MAIN-CFO-04 | Kế thừa cap NĐ132 (Phase 1) |
| Altman Z' + Lớp cảnh báo 2 (nợ quá hạn >3 tháng) | #256,257,259 + logic ngày | MAIN-CFO-02 | **VB-14** — độc lập với điểm Z, không gộp chung 1 điều kiện |

### Phase 6 — Candidate mở rộng scope (chờ quyết định sản phẩm, không phải kỹ thuật)

| Module | Vì sao đáng xem lại dù đang "Out of scope" | Cần gì trước khi cân nhắc |
|---|---|---|
| ESG_CARBON (#296–305) | DN xuất khẩu EU cần báo cáo CBAM — driver thực tế, không chỉ lý thuyết | ✅ Phase 3 xong (VB-24 ghi trong `00-khung-phap-ly.md`) + còn cần xác nhận có khách hàng mục tiêu xuất khẩu EU không |
| CREDIT_RISK Merton (#260–263) mở rộng | Nếu muốn DN tự mô phỏng nguy cơ bị xếp nhóm nợ xấu trước khi làm việc với NH | ✅ Phase 3 xong (VB-23 ghi trong `00-khung-phap-ly.md`) |
| BOND/STOCK gate phát hành (VB-12/13) | Điều kiện tiên quyết đã biết luật, chỉ chưa có màn gate rõ | Không cần nghiên cứu thêm — có thể làm sớm hơn nếu ưu tiên |

### Phase Out — Giữ nguyên loại trừ (không đưa vào roadmap trừ khi đổi định hướng sản phẩm)

`OPTIONS`, `BANKING_METRICS`, `STRUCTURED_PRODUCTS`, phần lớn `PORTFOLIO_MANAGEMENT` (trừ treasury
tự doanh), `ACADEMIC_FINANCE` thuần lý thuyết, macro `INTERNATIONAL` (#376–384), PE/hedge fund
trong `ADDITIONAL_CORE` (#149,160–163) và cap rate BĐS (#391–393) — lý do giữ nguyên đã ghi ở §9.2,
không lặp lại đây.

### Tổng hợp thứ tự làm

```
Phase 1 (engine cap NĐ132) ──┬── Phase 2 (xác nhận coverage IFRS16/MonteCarlo)
                              ├── Phase 4 (statistics, song song, không phụ thuộc)
                              └── Phase 3 ✅ xong (nghiên cứu pháp lý VB-22/23/24)
                                        │
                                        ▼
                              Phase 5 (Analysis/Decision mở rộng)
                                        │
                                        ▼
                              Phase 6 (candidate mở rộng scope — quyết định sản phẩm)
```

*Khi bắt đầu code phase nào: mở `Skill(screen-agent)` cho đúng màn, để BA tự tra registry + risk-matrix — phase plan này không thay thế BA doc.*

---

## 11. BA chuẩn — Ma trận Màn mock × Công thức × Pháp lý (16/07/2026)

> Kết nối 3 nguồn: **47 folder** `financial-screens/screens/` (mock UI thật) × **510 CT**
> (`finance-formula-full-catalog.ts`) × **khung pháp lý** (`00-khung-phap-ly.md`, VB-01…21). Lấy
> bằng cách quét `#n` và `VB-xx` thật có trong từng `SPEC.md` (không suy đoán) — cột **Trạng thái**
> ghi đúng những gì đã xác minh hôm nay, không phải mong muốn.

### 11.1 Hub & Governance

| Màn | CT dùng | VB áp dụng | Trạng thái |
|---|---|---|---|
| HOME-00 | #1, #2 (NWC/ΔNWC), #11, #97 | — | OK — KPI tổng hợp đọc lại từ CFO/CF, không tính riêng |
| MAIN-GOV-01 | #11,17,19,30,88,97, ~~#236~~ | — | **🐛 đã sửa hôm nay:** #236 (Altman public) → #256 (Z″ SME) ở dòng KPI đóng băng, 2 chỗ (SPEC + HTML) |
| UI-PERIOD-BAR | — | — | Hạ tầng UI thuần, không cần CT/VB |
| UI-EXPLAIN | #30 | — | OK |

### 11.2 DATA

| Màn | CT dùng | VB áp dụng | Trạng thái |
|---|---|---|---|
| MAIN-DATA-01…06 | — (nguồn thô cho mọi CT khác) | **VB-01/02** (TT200/133) qua SET-SYS-01/SET-DATA-02 | OK — đúng nguyên tắc "mã số dòng phụ thuộc thông tư, không vào công thức" |
| SET-DATA-01…03 | — | VB-01/02 (mapping mã dòng) | OK |

### 11.3 CFO

| Màn | CT dùng | VB áp dụng | Trạng thái |
|---|---|---|---|
| MAIN-CFO-01 (Dupont) | #22–25, #30, #88, #133, #141, #146, #233, #234 | — | OK — SGR/#146 đã cảnh báo đúng khi RevGrowth > SGR |
| MAIN-CFO-02 (Z-Score) | #128, #256 (sửa từ #236), #397–399 | — | **🐛 đã sửa hôm nay** — xem §9.2 CREDIT_RISK |
| MAIN-CFO-03 (NPV/IRR) | *(chưa tag #n)* | VB-05 (Tc qua SET-CFO-01, không hard-code) | Thiếu tag #62–67 — G8 backlog, không phải bug (Tc đã externalize đúng) |
| MAIN-CFO-04 (APV/CS) | #17,19,88,166,456–495,488,491–495,493 | **VB-06 NĐ132** (qua cap ở SET-CFO-01) | ✅ Sửa xong — bảng metric tab APV trước đó không hiện bước cap 30% EBITDA, đã thêm 3 hàng (EBITDA mô phỏng/Trần 30%/Lãi vay được lá chắn thuế) vào `index.html` |
| MAIN-CFO-05 (Huy động vốn) | #146 | **VB-11 Điều 136** | OK — lộ trình 14%→10%/2029 đã đúng |
| MAIN-CFO-06 (M&A) | #2,117,196,230 | **VB-15** (ngưỡng tập trung kinh tế) | OK — 3 tiêu chí ngưỡng đã kiểm đủ, chi phí tuân thủ đã cộng vào CF kỳ 0 |
| SET-CFO-01 (WACC/CAPM) | #189,191–192,196 | **VB-05** (Tc) + **VB-06** (cap 30% EBITDA) | ✅ Đã có — đây là engine cap dùng chung cho Phase 1 |
| SET-CFO-02 (Covenant) | #128 (ICR), #397 (Nợ/EBITDA), #399 (DSCR) | — (covenant hợp đồng, **không phải** VB-10) | **✏️ Sửa 2 lần hôm nay:** (1) bổ sung tag + ghi chú phân biệt covenant hợp đồng vs ngưỡng luật định VB-10; (2) tag thứ 3 ban đầu ghi nhầm `#11` (Current ratio) — đối chiếu lại `index.html` thật thì field đó là **DSCR (`#399`)**, đã sửa SPEC.md khớp đúng |
| SET-CFO-03 (Hạn mức TCTD) | — | **VB-11 Điều 136** | OK |

### 11.4 CF

| Màn | CT dùng | VB áp dụng | Trạng thái |
|---|---|---|---|
| MAIN-CF-01 | #12, #13 | — | OK — đã đúng Quick/Cash ratio, không còn nhầm #11 (gap cũ ở §8.2 đã đóng) |
| MAIN-CF-02 | #1 | — | Thiếu tag #4/#10 (OCF/FCF) nếu có forecast — G8 |
| MAIN-CF-03 | *(chưa tag)* | — | Thiếu tag #4,#5,#10 — G8 backlog |
| MAIN-CF-04 (Rủi ro tỷ giá) | #106–112 (Option, P3 optional), #368–375 | **VB-17** | OK — banner TCTD chưa xác minh đã đúng |
| SET-CF-01 | — | — | Setting general, không cần CT |
| SET-CF-02 (Miller-Orr) | #105 (Baumol, dự phòng), #180–182 (Miller-Orr) | — | OK |
| SET-CF-03 (TCTD phái sinh) | — | **VB-17** | OK |

### 11.5 APAR / FORM / TS / SYS

| Màn | CT dùng | VB áp dụng | Trạng thái |
|---|---|---|---|
| MAIN-APAR-01/02 | #17, #19, #97 | — | OK |
| SET-APAR-01 | — | — | OK |
| MAIN-FORM-01/02, SET-FORM-01/02 | #1,#4,#30,#510 (mẫu duyệt catalog) | — | Đúng vai trò "thư viện tra cứu", không cần VB riêng |
| HOME-00 (`#home00-multiseries/-matrix/-compare2`) | #30 (pack mặc định) | — | OK — TS Hub (nay tại HOME-00) chọn metric tự do, không cố định CT |
| SET-SYS-01 | — | **VB-01/02** (TT200/133) + **VB-22** (TT99/2025, thay TT200 từ FY2026) | ✅ Đã xác nhận + ghi VB-22 vào `00-khung-phap-ly.md` hôm nay — TT99 là văn bản thật (27/10/2025, hiệu lực 01/01/2026) |
| SET-SYS-02 | — | **VB-05** (Luật thuế TNDN, Tc) | OK |
| SET-SYS-03/04/05/07 | — | — | Setting chung (kỳ, locale, phân quyền) — không cần CT/VB |

### 11.6 Việc đã sửa trực tiếp hôm nay (16/07/2026) — mock UI, SPEC + HTML

| # | Màn | Bug/gap | Fix |
|---|---|---|---|
| 1 | MAIN-CFO-02 | `#236` (Altman public manufacturing, X4 = vốn hóa thị trường) gắn nhầm làm mặc định dù dropdown chọn sẵn "Điều chỉnh DN VN chưa niêm yết" | Đổi sang `#256` (Z″), X4 đổi nhãn MVE/TL → BVE/TL, dropdown ghi rõ `#256`/`#236`, SPEC §8/§13 cập nhật |
| 2 | MAIN-GOV-01 | Cùng lỗi `#236` lặp lại ở bảng KPI đóng băng (wire + HTML) | Đổi `#256`, ghi rõ "Z″ — DN chưa niêm yết" |
| 3 | SET-CFO-02 | 3 field ngưỡng covenant (ICR/Debt-EBITDA/DSCR) chưa gắn `#n`, dễ nhầm với ngưỡng luật định VB-10; lần tag đầu còn nhầm field DSCR thành `#11` Current ratio | Thêm tag `#128/#397/#399` (đã sửa `#11`→`#399` sau khi đối chiếu `index.html` thật) + ghi chú phân biệt covenant hợp đồng vs D/E≤3 (VB-10) |
| 4 | MAIN-CFO-04 | Bảng metric tab APV nhảy thẳng EBIT stress → APV, **không hiện bước cap 30% EBITDA (NĐ132/VB-06)** dù đây là tab duy nhất Interest đổi theo kịch bản — rủi ro pháp lý cao nhất bị bỏ sót nếu không tính lại trần mỗi lần chạy | Thêm 3 hàng (EBITDA mô phỏng / Trần 30% / Lãi vay được lá chắn thuế) + field mới + UAT-CFO04-04 + rule §8.4 |
| 5 | MAIN-CFO-03 | Module MONTE_CARLO_SIMULATION (#266–275) không có tab/màn nào trong 47 màn — gap coverage, không phải bug | Thêm Tab2 "Mô phỏng Monte Carlo" (SoVongLap/Seed/phân phối, NPV kỳ vọng/VaR/CVaR/xác suất lỗ) + ràng buộc cap NĐ132 mỗi vòng lặp + UAT-CFO03-04/05 |
| 6 | MAIN-CFO-04 | Module IFRS16_LEASE (#246–255, "Thuê vs Mua") không có tab/màn nào trong 47 màn — gap coverage | Thêm Tab3 "Thuê vs Mua tài sản" (rẽ nhánh VAS thuê TC #246–248 vs thuê hoạt động, VB-18) + UAT-CFO04-05/06 |
| 7 | SET-SYS-01 / `00-khung-phap-ly.md` | TT99 dùng trong mock nhưng khung pháp lý chưa ghi nhận | **Xác nhận thật qua WebSearch**: TT 99/2025/TT-BTC (27/10/2025, hiệu lực 01/01/2026, thay TT200 cho DN lớn) — ghi thành VB-22 + note VB-01 bị thay thế |
| 8 | `00-khung-phap-ly.md` §9.3 (2 đề xuất sai) | #201 (chuyển nhượng vốn) và #205 (transfer pricing) từng bị đề xuất là VB mới | **Xác nhận thật qua WebSearch**: không cần VB mới — #201 đã thuộc VB-05 (TNDN)/VB-08 (TNCN), #205 đã thuộc VB-06 Điều 13 (transfer pricing, cùng nghị định với trần lãi vay Điều 16) — bổ sung ghi chú vào 3 entry, không tạo VB thừa |
| 9 | `00-khung-phap-ly.md` (2 VB mới, xác nhận thật) | CREDIT_RISK #260–263 và ESG_CARBON #296–305 chưa có căn cứ pháp lý | Thêm **VB-23** (TT11/2021/TT-NHNN, phân loại nợ) và **VB-24** (NĐ06/2022 sửa NĐ119/2025 + Luật BVMT Đ.139) |
| 10 | MAIN-CFO-03, MAIN-CF-03 | G8 — thiếu tag `#n` ở field NPV/IRR/Payback và Phương pháp gián tiếp B03 | Thêm `#62/#63/#66/#67` (CFO-03) và `#4/#5/#10` (CF-03) |

**Không sửa (xác nhận là false-positive khi đối chiếu lại):** MAIN-CF-02 — "Alert #1" trong bảng UAT
là số đếm alert, không phải công thức catalog; màn này dùng dự báo tiền trực tiếp (13 tuần), đúng là
không cần tag `#n` nào.

*Cập nhật 16/07/2026: BA chuẩn dựng từ inventory `grep` thật trên 47 SPEC.md, không suy đoán theo
danh sách screens/README.md. 10 bug/gap đã xử lý trực tiếp trên mock (SPEC.md + index.html) và trên
`00-khung-phap-ly.md`, đúng quy ước `screens/README.md` "Khi sửa đặc tả". Không còn mục nào ở trạng
thái "chờ user quyết định" từ vòng rà soát này — 4 việc được giao ("bạn làm luôn 4 ý đi") đã hoàn tất.*

### 11.8 Rà soát riêng 17 màn Setting (16/07/2026) — logic · công thức · chuỗi thời gian · pháp lý · CSS

Đọc toàn bộ `SET-*/SPEC.md` (APAR-01, CF-01…03, CFO-01…03, DATA-01…03, FORM-01…02, SYS-01…05/07,
TS-01…02). Kết quả — **không giả vờ tìm ra bug khi không có**:

- **Logic:** 1 mục lệch tìm thấy — `SET-SYS-03` §12 ghi nhầm việc "MERGE vào SET-CF-01" là *chưa làm*
  trong khi mock thực tế **đã đúng** (chỉ còn field TK mặc định + link, CRUD đầy đủ đã ở SET-CF-01) —
  đã sửa lại backlog note cho khớp thực tế, không sửa mock (mock vốn đã đúng).
- **Công thức:** không có screen Setting nào gắn sai `#n` — SET-CF-02 (Miller-Orr #180–182, Baumol
  #105), SET-CFO-01/02/03 (đã sửa ở vòng trước) là các điểm chạm công thức duy nhất, đều đúng.
- **Chuỗi thời gian:** đúng nguyên tắc — mọi màn Setting đều N/A ở §6 (Setting không tự hiển thị
  time-series, chỉ cấu hình tham số *cho* time-series ở màn Main/TS Hub). SET-TS-01/02 cấu hình đúng
  engine (grain/horizon/period spine), không lẫn vai trò với MAIN-TS-*.
- **Pháp lý:** SET-SYS-02 (Tc, VB-05), SET-DATA-02 (mã dòng TT200/133/99 → VB-01/02/22) đã đúng
  tham chiếu, không phát hiện thêm gap trong nhóm Setting.
- **CSS:** `_shared/app-ui.css` — thêm **dark mode đầy đủ** (trước đây hoàn toàn không có: không
  `prefers-color-scheme`, không `data-theme` override), thêm token ngữ nghĩa **`--law`/`--law-soft`**
  tách riêng "tham số chạm luật" khỏi `--warn` (cảnh báo dữ liệu), thêm class `.law-note`/`.badge-law`/
  `.card-advanced`/`.kpi-law` — dùng thay 6 chỗ inline `style="color:#7c3aed"` tôi tự thêm ở vòng sửa
  trước (MAIN-CFO-03/04), giờ tự đổi màu đúng theo theme thay vì hex cứng. 17 màn Setting vốn đã sạch
  (1–6 inline style/màn, dùng đúng `.form-grid`/`.field` có sẵn) — không cần restyle riêng.

**Kết luận:** nhóm 17 màn Setting về cơ bản đúng đắn — rủi ro pháp lý/công thức cao nhất của toàn hệ
thống nằm ở nhóm Main (đã xử lý ở §11.6), không phải ở Setting.

---

## 12. Formula Coverage Check — quy trình tái sử dụng (bắt buộc mỗi lần thiết kế/rà soát màn)

> §8/§9/§11 ở trên là **lịch sử 1 lần rà** (15–16/07/2026). Mục này biến việc đó thành **quy trình
> lặp lại**, được `02-khung-thiet-ke-man-hinh-erp.md §5b` gọi vào mỗi lần thiết kế/rà soát 1 màn cụ
> thể — không chỉ dùng công thức đã có sẵn trên màn, phải chủ động rà toàn thư viện `#1–510` cho
> đúng business area của màn đó.

### 12.1 Các bước (chạy trong §5b khung 02, không tách skill riêng)

1. **Xác định module** — map screen đang xét vào 1 (hoặc vài) trong 23 module ở bảng §9.2 (vd
   `MAIN-CFO-01` → `FINANCIAL_RATIOS` + `ADDITIONAL_CORE`).
2. **Liệt kê toàn bộ `#CT` thuộc module đó** — tra §9.2 (cột "Module (số CT)") + đọc trực tiếp
   `finance-formula-full-catalog.ts`/`formula-module-vi.ts` nếu cần chi tiết từng số — **không chỉ
   liệt kê `#CT` đang hiển thị trên `index.html`/`SPEC.md` hiện tại**.
3. **Với mỗi `#CT` trong danh sách, kết luận 1 trong 2 nhánh:**
   - **Áp dụng được** (đúng screen-type S/C/T/A ở §9.1, không thuộc Out §8.3/§9.2, không thiếu VB
     pháp lý theo §9.3) → đã có trên màn chưa?
     - Chưa có → đề xuất bổ sung (KPI card / cột bảng đa kỳ / tab / drill-down / panel Explain),
       gắn nhãn ưu tiên theo `02-khung-thiet-ke-man-hinh-erp.md §13` (Critical/High/Medium/Low).
     - Đã có → ghi nhận OK, không đề xuất trùng.
   - **Không áp dụng** → **bắt buộc ghi lý do cụ thể**, chọn đúng 1 nhóm:
     `screen-type không khớp` (vd cần T nhưng màn là C) · `Out of scope sản phẩm` (trích §8.3/§9.2 +
     `product/10`) · `thiếu VB pháp lý` (trích §9.3, nêu VB nào chưa có) · `thiếu dữ liệu nguồn`
     (chưa có market/entity data) · `đã tận dụng ở màn khác` (tránh định nghĩa trùng 2 nơi, ghi rõ
     màn nào).
4. **Không tự đề xuất lại** những gì §8.3/§9.2/§11.6 đã kết luận "Out of scope"/"đã cân nhắc" —
   trích dẫn đúng dòng đã có thay vì lặp lại đánh giá.
4b. **Phân loại nguồn dữ liệu đầu vào cho mỗi field/`#CT` áp dụng** (user 19-20/07/2026, "Financial
   Formula Platform" — mỗi công thức là 1 business capability, không chỉ 1 phép tính) — chọn đúng 1
   trong các nhóm sau, bám đúng chuỗi nguồn đã chốt ở `product/10-product-scope-boundary.md §0`
   (Hệ thống kế toán/ngân hàng/HĐĐT ngoài → Import BCTC/NH/AR-AP + nhập tay tối thiểu → time-series →
   model/KPI → quyết định) — **không tự thêm nguồn ngoài chuỗi này**:
   - `Import` — từ file BCTC/AR-AP/NH do KT viên tải lên (DATA-01…06)
   - `Feed NH` — API ngân hàng/Open Banking (SET-CF-01)
   - `Nhập tay tối thiểu` — CFO/KTT tự nhập 1 lần (giả định kịch bản, ngưỡng chính sách) — ưu tiên
     **default từ field đã có sẵn** (vd `TenChuTK` nên default từ `SET-SYS-01.TenDoanhNghiep`, không
     bắt gõ lại — xem case CF module 19/07/2026) hơn là ô trống bắt gõ từ đầu
   - `Tính tự động` — suy ra 100% từ field khác đã có trên hệ thống (không cần người nhập)
   - `Kế thừa màn khác` — copy/tham chiếu field đã tồn tại ở màn khác (không tạo bản sao độc lập,
     đúng nguyên tắc "1 dữ liệu nhiều công thức dùng chung, không trùng lặp")
   - `Nguồn ngoài (trong scope)` — thị trường/tỷ giá NHNN, dữ liệu ngành/thuế công bố công khai — có
     điều kiện xác thực nguồn (badge `Nguồn: Thị trường`), không phải nhập tay tuỳ ý
   - `Out of scope nguồn` — nếu field chỉ có thể lấy từ hệ thống ngoài phạm vi sản phẩm (Kho/Mua hàng/
     Bán hàng/CRM/HRM/MES/POS/IoT — không có trong chuỗi nguồn `product/10 §0`) → **không thiết kế
     input cho field đó**, ghi rõ lý do `Out of scope sản phẩm` giống nhánh "không áp dụng" ở bước 3
5. **Formula Dependency** — nếu `#CT` đang xét là input của `#CT` khác hoặc ngược lại, thêm/đối chiếu
   1 dòng vào bảng Formula Tree §12.2 (không vẽ cây riêng mỗi lần rà — dùng chung 1 bảng tích luỹ).
5b. **Financial Methods & Decision Models Check** (user 20/07/2026, "không giới hạn ở 510 công thức") —
   sau khi rà xong `#CT` trong catalog cho module đang xét, rà thêm 1 lượt các **phương pháp/khung phân
   tích quản trị phổ biến** (không nhất thiết có `#CT` riêng, hoặc có `#CT` nhưng rải rác chưa từng gắn
   màn nào) — dùng danh mục tham khảo dưới, **không giới hạn ở danh mục này**:
   - **Financial Methods:** DuPont (mở rộng), CVP/Break-even/Contribution Margin/Margin of Safety,
     Operating/Financial/Combined Leverage (DOL/DFL/DCL), Variance Analysis, Driver Analysis, Trend/
     Sensitivity/Scenario Analysis, Stress Testing, Benchmark/Peer Comparison
   - **Investment Models:** NPV/IRR/MIRR/Payback/Discounted Payback/PI, EVA, ROIC, WACC
   - **Performance Management:** Balanced Scorecard (**chỉ Financial Perspective** — 3 perspective còn
     lại Customer/Internal Process/Learning&Growth cần dữ liệu CRM/HRM/vận hành ngoài
     `product/10-product-scope-boundary.md §0`, không mở rộng trừ khi scope đổi), KPI Tree, Driver Tree,
     Value Driver Analysis
   - **Forecasting & Planning:** Rolling Forecast, Budget vs Actual, Forecast vs Actual, Target vs
     Actual, Scenario Planning
   Với mỗi phương pháp: đã áp dụng ở màn nào (ghi nhận, không lặp) → chưa áp dụng nhưng khả thi với dữ
   liệu đã có trong scope (đề xuất, ưu tiên gắn vào Tab/màn đã có) → không áp dụng (ghi rõ lý do —
   `thiếu dữ liệu nguồn` phổ biến nhất cho nhóm CVP/breakeven theo SKU khi sản phẩm không phải
   cost-accounting theo đơn vị, hoặc `Out of scope sản phẩm` cho phần non-financial của BSC).
   **Ví dụ đã chạy (2026-07-20):** DOL/DFL/DCL/Breakeven/Contribution Margin (`#91–93`/`#137–139`/
   `#394–396`/`#403`) có sẵn trong catalog nhưng chưa từng gắn màn nào — thêm Tab4 vào `MAIN-CFO-04`
   (biến thể cấp doanh nghiệp `#396`, không dùng biến thể theo SKU `#137/#139` vì thiếu dữ liệu nguồn).
6. **Ghi Coverage summary ngắn** vào output rà soát màn (không tạo file `.md` riêng):

   ```
   Module: {tên module} — {N} #CT tổng
   Áp dụng & đã hiển thị: {a}
   Áp dụng & đề xuất bổ sung: {b} (liệt kê #CT + priority)
   Không áp dụng (có lý do): {c}
   Nguồn dữ liệu (bước 4b): Import {x} · Feed NH {y} · Nhập tay tối thiểu {z} · Tính tự động {w} ·
     Kế thừa màn khác {v} · Nguồn ngoài trong scope {u} · Out of scope nguồn {t}
   ```

### 12.2 Formula Tree / KPI Tree / Decision Flow — chuỗi công thức đã biết

Dùng khi 1 `#CT` là **input** của `#CT` khác (cột `calculate`/`chain` ở §6) — vẽ chuỗi cha→con để
biết sửa/đề xuất 1 công thức có kéo theo công thức nào khác không, và để chọn đúng vị trí Drill-down
(mục 10, khung 02) đi xuống tận gốc thay vì dừng giữa chừng.

| Chuỗi | Thứ tự | Dùng ở |
|---|---|---|
| **Chi phí vốn → Định giá** | Rf/ERP/β (`#CT` SET-CFO-01) → CAPM `#81` → Cost of equity `#87` → WACC `#88` → NPV/APV `#62`, `#456–495` | SET-CFO-01 → CFO-03/04 |
| **DuPont / ROE** | Biên LN `#22` × Vòng quay TS `#23` × Đòn bẩy `#24–25` → ROE `#30` → mở rộng 5 nhân tố `#358` | CFO-01 |
| **Vòng quay vốn lưu động** | DSO `#17` + DPO `#19` → CCC `#97–100` → Burn/Runway `#173–174` | APAR/CF/HOME |
| **Lá chắn thuế NĐ132** | Interest thực tế → cap 30% EBITDA (Phase 1 §10) → NOPAT/tax shield `#186–192` → APV `#456–495` | SET-CFO-01 → CFO-04 |
| **Rủi ro phá sản** | Altman Z″ `#256/257` (độc lập) + nợ quá hạn >3 tháng (VB-14, độc lập) → 2 lớp cảnh báo | CFO-02 |
| **Kinh tế tạo giá trị** | ROIC `#233` − WACC `#88` = spread `#234` → EVA `#141` | CFO-01 tab Kinh tế |
| **Đòn bẩy & Hòa vốn** | Doanh thu − CP biến đổi → Contribution Margin `#138` → DOL `#394` (CM/EBIT) · EBIT/LNTT → DFL `#395` → DCL `#403`; CP cố định/CM ratio → Breakeven Revenue `#396` → Margin of Safety | CFO-04 tab Đòn bẩy & Hòa vốn (mới 20/07/2026) |

Chuỗi mới phát sinh khi thiết kế màn → thêm 1 dòng vào bảng này (không tạo file chain riêng).

### 12.3 Đề xuất KPI/Dashboard/Drill-down/Explain mới từ công thức chưa dùng

Khi bước 12.1 tìm ra `#CT` "áp dụng được nhưng chưa hiển thị", chọn đúng hình thức đề xuất theo bản
chất công thức (đối chiếu screen-type §9.1):

| Screen-type | Hình thức đề xuất |
|---|---|
| `S` (Setting) | Field/param mới trong `SET-*` tương ứng, có ngày hiệu lực nếu chạm luật |
| `C` (Calculation) | KPI card hoặc cột bảng đa kỳ trong `MAIN-*` — không tạo màn mới |
| `T` (Time-series/Stats) | Metric thêm vào picker `HOME-00` `#home00-multiseries` (không tạo Main mới — TS Hub nay tại HOME-00, đã là nơi chứa metric tự do) |
| `A` (Analysis/Decision) | Insight/cảnh báo diễn giải bằng lời (mục 9 khung 02) hoặc thêm nhánh Drill-down mới (mục 10 khung 02) |

**Explain mới** — nếu `#CT` đề xuất có ≥2 tầng phân rã (KPI → thành phần → dòng BCTC nguồn), tái
dùng pattern `UI-EXPLAIN` sẵn có, không tự vẽ panel giải thích mới mỗi màn (đúng nguyên tắc đã ghi
ở `02-khung-thiet-ke-man-hinh-erp.md §10`).

**Dashboard mới** — chỉ đề xuất nếu cụm `#CT` đủ lớn để không vừa 1 tab trong màn đã có, và phải qua
Scope Gate `03-phan-ra-he-sinh-thai-module.md §5` trước khi ghi vào catalog — không tự thêm màn mới
chỉ vì catalog còn nhiều `#CT` chưa dùng (đúng kết luận §8.4 "tận dụng màn đã có, không nhân bản
dashboard").

**AI Insight** — không đề xuất khối AI-generated insight (giữ nguyên loại trừ đã chốt
19/07/2026, xem `_GAP-REVIEW.md` N3 và `02-khung-thiet-ke-man-hinh-erp.md §9`); đề xuất ở mục này
dừng ở **insight diễn giải bằng lời do BA viết tay** (mục 9 khung 02), không phải insight sinh tự
động.
