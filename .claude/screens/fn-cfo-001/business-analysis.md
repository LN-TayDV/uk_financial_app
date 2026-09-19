# business-analysis — fn-cfo-001 (MAIN-CFO-01 — Phân tích Dupont (ROE))

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-CFO-01/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-CFO-01/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Phân tích ROE và 3 nhân tố Dupont (Biên LN ròng × Vòng quay TS × Đòn bẩy) trên dải nhiều kỳ (RANGE 8Q
mặc định) — bảng cột=kỳ + chart time-series; tab phụ ROIC/Kinh tế (ROIC, Spread ROIC−WACC, EVA); toggle
"Mở rộng 5 nhân tố" (Extended DuPont: Gánh nặng thuế × Gánh nặng lãi vay × Biên LN hoạt động); cảnh báo
SGR khi tăng trưởng doanh thu thực tế vượt tăng trưởng bền vững.

Là **CFO**, tôi muốn **theo dõi ROE và đòn bẩy theo từng quý**, để **giải thích biến động lợi nhuận
cho HĐQT**.

Loại màn: **Main** · Persona chính: CFO, GD, KTT · Priority MVP: P0 · Độ chín SPEC: A

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo001.a.vm.ts nạp mock data theo field §2 dưới đây (RANGE 8Q mặc định)
       → user đổi tab (Dupont ROE / ROIC-Kinh tế), đổi dải kỳ, toggle Extended DuPont
       → xử lý client-side, KHÔNG gọi API thật
       → (nếu có) điều hướng sang DATA-02 (xem BCTC gốc) / HOME-00 (đa kỳ) / MAIN-CFO-05 (banner SGR
         qua MAIN-CFO-08) — router.push mock, KHÔNG tạo route đích nếu module đó chưa bootstrap thật
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| TuKy / DenKy | Dải kỳ | Period | ✓ | Mặc định 8Q |
| Grain | Grain | Q/M | ✓ | |
| AnalysisMode | Chế độ | Enum | ✓ | RANGE default |
| OnlyCertified | Chỉ CERT | Checkbox | | |
| ROE | ROE | % | | `#30` |
| BienLoiNhuanRong | Biên LN ròng | % | | `#22–25` pack |
| VongQuayTaiSan | Vòng quay TS | Lần | | |
| HeSoDonBay | Đòn bẩy | Lần | | |
| ROIC | ROIC | % | | `#234` — tab Kinh tế |
| EconomicSpread | ROIC − WACC | điểm % | | `#233` |
| EVA | EVA / LN kinh tế | Tiền | | `#141` P1 |
| RevGrowth / SGR | Tăng trưởng DT / SGR | % | | `#133`/`#146` — SGR = ROE × Tỷ lệ giữ lại; cảnh báo khi RevGrowth > SGR |
| DeltaQoQ / DeltaYoY / CAGR | Biến động | % | | |
| DoanhThuThuan / LNST | Fact | Tiền | | Drill DATA |
| GanhNangThue | Gánh nặng thuế (LNST/LN trước thuế) | Số | | `#358` Extended DuPont — toggle "Mở rộng 5 nhân tố" |
| GanhNangLaiVay | Gánh nặng lãi vay (LN trước thuế/EBIT) | Số | | `#358` |
| BienLNHoatDong | Biên LN hoạt động (EBIT/Doanh thu) | % | | `#358` — BienLoiNhuanRong = GanhNangThue × GanhNangLaiVay × BienLNHoatDong |

### 2.2 Quy tắc & validation (nguồn: SPEC §8 — áp dụng client-side khi mock)

1. Thiếu kỳ giữa dải → cột `—`.
2. Thiếu BCTC → redirect soft về DATA-01 (`fn-data-001`).
3. Không mặc định chỉ SINGLE — mặc định RANGE 8Q.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Xuất Excel | Bảng đa kỳ | CFO, GD |
| Xem BCTC gốc | → DATA-02 (`fn-data-002`) | KTT, CFO |
| Mở Phân tích đa kỳ | → HOME-00 `#home00-multiseries` (chưa bootstrap) | CFO |
| ? Explain | UI-EXPLAIN `#30` | Tất cả Xem |

### 2.4 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2, chỉ tham chiếu đặt tên method VM)

| Method | Resource |
|---|---|
| GET | /analytics/matrix?metrics=ROE,...&grain=Q&from=&to= |
| GET | /analytics/series?series_id=cfo.roe&... |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Thiếu BCTC | "Chưa đủ BCTC — [Nguồn dữ liệu]" |
| Dải lỗ kỳ | "Dải có lỗ dữ liệu — cột hiển thị —" |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation hiện chỉ ở FE theo SPEC.md §8 ở trên (danh sách rule).

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5 trước khi đặt tên field trong VM
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §9
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] Tái dùng component `nts-*`/layout `app-*` theo catalog, không tạo mới
- [ ] **Bài học 1 (bắt buộc):** chỉ dùng file style `.css`, KHÔNG BAO GIỜ tạo `.scss` — build pipeline không có scss loader
- [ ] **Bài học 2 (bắt buộc):** KHÔNG tạo `*.prod-entry.ts` thủ công — build tool tự sinh/tự xoá file này
- [ ] **Bài học 3 (bắt buộc):** theo golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel`, xem `view/cf/101/a/` hoặc `view/sys/101/a/` làm ví dụ thật đã build được
- [ ] **Bài học 4 (bắt buộc — riêng module CFO):** dùng đúng số liệu cross-reference ở §10 dưới đây (WACC/thuế suất/TS-NV/spine kỳ/số liệu TCTD/ngưỡng VB-15) — không tự tính lại hoặc bịa số độc lập

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi field/layout chính | TM-01-*, TM-02-01 | render + filter/tab |
| Đổi copy empty state | TM-07-01 | copy đúng SPEC §10 |
| Đổi logic action (tính toán/export/lưu) | TM-05-01 | field/cột đúng |
| Đổi số liệu cross-reference (§10) | TM-01-02 | đối chiếu lại màn nguồn trước khi đổi |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Thiếu field/tab / sai giá trị mock | TM-01-01 |
| OP-02 | Đổi tab/bộ lọc/kỳ (nếu có) | Không filter đúng | TM-02-01 |
| OP-05 | Action chính (Tính toán/Lưu/Export) | Thiếu field/không validate | TM-05-01 |
| OP-07 | Empty state | Copy/link sai | TM-07-01 |

**BA §9:** repro → OP → TM regression từ test-matrix §3.


---

## 8. UAT tối thiểu (nguồn SPEC §11)

| ID | Given | When | Then |
|---|---|---|---|
| UAT-CFO01-01 | 8Q CERT ROE | RANGE | Bảng 8 cột + line 8 điểm |
| UAT-CFO01-02 | Thiếu 1 quý | Hiển thị | Cột `—` |
| UAT-CFO01-03 | COMPARE 2 kỳ | Chọn | Waterfall ΔROE |
| UAT-CFO01-04 | ? ROE | Explain | Panel #30 + lineage |
| UAT-CFO01-05 | Tab ROIC | RANGE | `#234` + `#233` cùng dải |
| UAT-CFO01-06 | RevGrowth (YoY) > SGR | Tab ROIC | Banner "Cần huy động vốn ngoài" hiện |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- NOPAT / Invested Capital field DATA (P1) — mapping SET-DATA-02 chưa xác nhận chi tiết.
- EVA `#141` đầy đủ (P1) — hiện dùng mock giá trị đơn giản, formulas-map §8 sẽ tinh chỉnh sau.
- Banner SGR (RevGrowth > SGR) deep-link "MAIN-CFO-05" thực chất đi qua MAIN-CFO-08 (EFN) theo SPEC
  MAIN-CFO-05 §3 ("MAIN-CFO-01 → RevGrowth (YoY) > SGR (#146) → MAIN-CFO-05" nhưng MAIN-CFO-08 §3 lại
  ghi "MAIN-CFO-01 → Banner 'Cần huy động vốn ngoài' → CFO-08 Tab1") — 2 SPEC khác nhau về đích deep-link
  trực tiếp. Coder Phase 2 nên mock điều hướng theo đúng cả 2 khả năng đã ghi (banner trên CFO-01 trỏ
  CFO-08, và CFO-08 có nút riêng trỏ tiếp CFO-05) — không tự chọn 1 trong 2 rồi bỏ đường còn lại.

---

## 10. Cross-reference dữ liệu (bắt buộc Coder dùng đúng, không bịa độc lập)

- **Bộ số liệu nội bộ CFO đã "chốt" (Prototype Refactor CFO first, 19/07/2026)** — dùng xuyên suốt
  CFO-01/03/04/06/08/09: Doanh thu thuần 238,9 tỷ ₫, Biên LN hoạt động (EBIT/DT) 11,65%, Gánh nặng lãi
  vay 0,88, Gánh nặng thuế 0,80 → Biên LN ròng (Extended DuPont) ≈ 0,80×0,88×11,65% ≈ 8,2%. ROE kỳ
  hiện tại (2026-Q2) = 18,5%.
- **WACC canonical = 11,15%** (hiển thị "11,1–11,2%" tuỳ chỗ) từ `fn-cfo-101` (SET-CFO-01) — dùng cho
  cột "WACC (SET)"/"Spread ROIC−WACC" ở tab ROIC/Kinh tế; EVA kỳ hiện tại = 4.283.000.000₫ (đã tính lại
  theo WACC mới, không phải 2.400.000.000₫ theo WACC cũ sai).
- **⚠ Xung đột số liệu chưa giải quyết — ghi rõ cho Coder:** module DATA đã bootstrap thật
  (`fn-data-002`) có Tổng TS = Tổng NV = 420 tỷ ₫, EBIT kỳ hiện tại = 60 tỷ ₫, LNST = 45 tỷ ₫ — **không
  khớp** với bộ số nội bộ CFO ở trên (DT 238,9 tỷ × biên LN ròng 8,2% ⇒ LNST ≈ 19,6 tỷ, không phải 45
  tỷ). Đây là 2 bộ dữ liệu demo độc lập được xây ở 2 thời điểm khác nhau (CFO's own baseline đã đồng bộ
  xuyên suốt 6 màn CFO qua nhiều vòng "Prototype Refactor"; DATA's baseline đồng bộ xuyên suốt DATA/CF/
  GOV). **Khuyến nghị Phase 2:** giữ nguyên bộ số nội bộ CFO đã sync (không tự đổi theo DATA-002) —
  đổi sang số DATA-002 sẽ phá vỡ toàn bộ chuỗi số đã khớp giữa CFO-01/03/04/06/08/09 (NPV/IRR/APV/M&A/
  EFN đều tham chiếu chuỗi 238,9 tỷ). Nếu user muốn hợp nhất 2 bộ số, đây là quyết định BA cần hỏi trước,
  ngoài phạm vi Phase 0 hiện tại.
- **Spine kỳ (RANGE 8Q):** dùng đúng dải kỳ đã bootstrap ở `fn-data-001`/`fn-gov-001`
  (2024-Q1 → 2026-Q2, `2024-Q3` = "Trống") — 8 quý gần nhất trong dải này là 2024-Q3 → 2026-Q2, bao gồm
  đúng quý "Trống" để test rule "Thiếu kỳ giữa dải → cột —" (UAT-CFO01-02).
- Thuế suất TNDN 20% (dùng trong Extended DuPont Gánh nặng thuế) phải khớp `fn-sys-102` (`thueSuatTNDN:
  20`), không hard-code khác.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `GET /analytics/matrix?metrics=ROE,...&grain=Q&from=&to=`, `GET /analytics/series?series_id=cfo.roe&...` — cần thiết kế chuẩn tên metric/series_id dùng chung toàn module CFO, không phát minh lại mỗi màn.
- **Công thức tài chính cần xác nhận:** Extended DuPont 5 nhân tố (Gánh nặng thuế × Gánh nặng lãi vay × Biên LN hoạt động = Biên LN ròng); NOPAT/Invested Capital mapping cho ROIC/EVA (P1, SET-DATA-02 chưa xác nhận chi tiết); công thức EVA `#141` đầy đủ (hiện dùng giá trị đơn giản hoá); SGR = ROE × tỷ lệ giữ lại và ngưỡng cảnh báo khi RevGrowth > SGR.
- **⚠ Quyết định lớn nhất — hợp nhất 2 bộ số liệu:** bộ số nội bộ CFO đã "chốt" xuyên suốt CFO-01/03/04/06/08/09 (DT 238,9 tỷ, LNST≈19,6 tỷ ngụ ý) **xung đột** với bộ số DATA đã bootstrap thật ở `fn-data-002` (Tổng TS=NV=420 tỷ, EBIT=60 tỷ, LNST=45 tỷ). Đây là điểm BA cần hỏi user trước khi có BE thật — nếu hợp nhất theo DATA-002, toàn bộ chuỗi NPV/IRR/APV/M&A/EFN của CFO phải tính lại.
- **Nguồn dữ liệu thật:** deep-link SGR banner có 2 đích khác nhau trong 2 SPEC (CFO-05 trực tiếp vs qua CFO-08) — cần chốt 1 luồng điều hướng chính thức khi có router thật.
- **Ngưỡng/cấu hình pháp lý:** thuế suất TNDN 20% phải đọc thật từ cấu hình hệ thống (không hard-code), theo đúng biểu thuế hiện hành tại thời điểm phân tích.
