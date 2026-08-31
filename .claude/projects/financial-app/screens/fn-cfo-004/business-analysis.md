# business-analysis — fn-cfo-004 (MAIN-CFO-04 — Buồng Chỉ huy Chiến lược)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-CFO-04/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-CFO-04/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Mô phỏng what-if Vốn lưu động (Tab1: DSO/DPO/leverage → ROE/WACC/FCFE + gợi ý VN) + Cơ cấu vốn/APV
(Tab2, Phase 5 `#456–495`, trần NĐ132 tính lại mỗi kịch bản) + Thuê vs Mua tài sản (Tab3, VAS thuê tài
chính/hoạt động `#246–248`, VB-18) + Đòn bẩy & Hòa vốn (Tab4, DOL/DFL/DCL `#91–93/394–396/403`).

Là **CFO**, tôi muốn **kéo giả định WC hoặc kịch bản nợ/APV và xem tác động**, để **đề xuất hành động
WC và cơ cấu vốn**.

Loại màn: **Main** · Persona chính: CFO · Priority MVP: P1 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo004.a.vm.ts nạp mock 4 tab
       → Tab1: kéo slider DSO/DPO/tỷ lệ vay → FCFE/ROE/WACC/heatmap cập nhật + gợi ý VN
       → Tab2: chọn kịch bản EBIT stress → tính lại trần NĐ132 mỗi lần → APV
       → Tab3: chọn Thuê tài chính/Thuê hoạt động → nhánh công thức khác nhau hoàn toàn (VB-18)
       → Tab4: nhập %CP biến đổi → CM/Breakeven/MoS/DOL/DFL/DCL auto
       → xử lý client-side, KHÔNG gọi API thật
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5 — chọn lọc, xem SPEC đầy đủ ~24 field 4 tab)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| GiaDinhDSO / GiaDinhDPO | Giả định DSO/DPO (ngày) | Slider | ✓ | `#17`/`#19` baseline; giới hạn ±30 ngày |
| GiaDinhTyLeVay | Tỷ lệ nợ/(nợ+VCSH) | Slider % | ✓ | |
| ROEMoPhong / WACCMoPhong / FCFEMoPhong | KPI mô phỏng | %/%/Chart out | | `#88`/`#166` |
| ScenarioId / EbitStress / MaxApv / HeatmapNhay / DeXuatChienLuoc | Tab2 fields | Enum/%/Tiền/Heatmap/Text | | `#456-495` pack |
| EbitdaMoPhong / TranLaiVayMoPhong / LaiVayDuocLaChanThue | Trần NĐ132 mô phỏng | Tiền | | Tính lại mỗi kịch bản — feed `#189/191-192` trước `#493` |
| LoaiHopDongThue | Loại hợp đồng thuê (Tab3) | Radio | ✓ | Thuê tài chính (vốn hóa) / Thuê hoạt động (chi phí thẳng) — VB-18 |
| LichThanhToanThue / LaiSuatChietKhauThue | Lịch thanh toán / LS chiết khấu ngụ ý | Grid/% | ✓ | Dùng cho `#246` |
| NoThueGhinnhan / TaiSanQuyenSuDung / TongLaiThoiHanThue | Kết quả Tab3 | Tiền out | | `#246`/`#248`/`#255` — chỉ tính nếu "Thuê tài chính" |
| GiaMuaNeuTuMua | Giá mua nếu tự mua (đối chứng) | Tiền | | GD |
| TyLeChiPhiBienDoi | %CP biến đổi/DT (Tab4) | % | ✓ | 75% — ước lượng nội bộ, nhập tay tối thiểu |
| ContributionMargin / DiemHoaVon / BienAnToan | CM/Breakeven/MoS (Tab4) | Tiền/Tiền/% out | | `#138`/`#396` |
| DOL / DFL / DCL | Đòn bẩy HĐ/TC/Tổng hợp | Lần out | | `#394`/`#395`/`#403`(`#93`) |

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. Slider giới hạn ±30 ngày DSO/DPO so baseline.
2. WACC mô phỏng phụ thuộc tỷ lệ vay + SET-CFO-01.
3. Gợi ý chiến lược rule-based tiếng Việt.
4. **Tab APV — bắt buộc tính lại trần khấu trừ 30% EBITDA (NĐ132/NĐ20-2025) ở mỗi kịch bản** — khi
   EbitStress làm EBITDA giảm, phần lãi vay vượt trần mới KHÔNG được vào lá chắn thuế trước khi cộng
   MaxApv. Đây là bug nếu bỏ qua.
5. **Tab Thuê vs Mua — 2 nhánh dùng công thức hoàn toàn khác nhau (VB-18)**: Thuê tài chính bắt buộc
   qua `#246–248`; Thuê hoạt động không dùng công thức nào, chỉ ghi chi phí thẳng KQKD. Đổi
   LoaiHopDongThue phải xoá kết quả nhánh cũ.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Chạy mô phỏng | Tính lại KPI | CFO |
| Lưu thành kế hoạch | Khóa kịch bản chỉ tiêu | CFO |
| So sánh kịch bản | Tab Cơ sở/Mô phỏng/Đã lưu | CFO |

### 2.4 API dự kiến (nguồn: SPEC §9)

| Method | Resource |
|---|---|
| POST | /cfo/command/simulate |
| POST | /cfo/command/save-plan |
| GET | /cfo/command/plans |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Thiếu baseline DSO/DPO | "Chưa có DSO/DPO — nạp AR/AP." |
| Chưa WACC | "Cần tham số WACC." |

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
| UAT-CFO04-01 | Baseline đủ | Chạy mô phỏng | ROE/WACC/FCFE cập nhật |
| UAT-CFO04-02 | Tăng DPO +5 | Chạy | Gợi ý giảm thiếu hụt CF |
| UAT-CFO04-03 | Lưu kế hoạch | Reload | Tab Đã lưu có bản ghi |
| UAT-CFO04-04 | EBIT stress đủ sâu để Lãi vay thực tế > trần 30% EBITDA mô phỏng | Chạy kịch bản Phase5 | LaiVayDuocLaChanThue < Lãi vay thực tế; APV không cộng lá chắn thuế cho phần vượt |
| UAT-CFO04-05 | Chọn Thuê tài chính | Tab3 | Hiện NoThueGhinnhan/TaiSanQuyenSuDung/TongLaiThoiHanThue |
| UAT-CFO04-06 | Đổi Thuê tài chính → Thuê hoạt động | Tab3 | Kết quả nhánh cũ bị xoá, chỉ còn chi phí thuê thẳng |
| UAT-CFO04-07 | Doanh thu 238,9 tỷ, EBIT 27,833 tỷ, %CP biến đổi 75% | Tab4 | CM=59,725 tỷ (ratio 25%), Breakeven=127,568 tỷ, MoS=46,6%, DOL=2,15, DFL=1,14, DCL=2,44 |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- Subset UX Phase5 (P0) — không expose full 55 công thức Phase5, cần wizard 3–5 scenario presets;
  Phase 0/BA hiện tại chỉ mock 1 kịch bản đại diện (EbitStress đơn), Coder Phase 2 quyết định số lượng
  preset cụ thể khi build (trong giới hạn không tạo API/entity mới).
- Tab4 chỉ dùng biến thể cấp DN (`#396` Breakeven Revenue) — KHÔNG áp dụng `#137/#139` (Breakeven
  Quantity/Accounting theo đơn vị sản phẩm) vì sản phẩm là "CFO Decision Analytics" cấp DN, không có
  dữ liệu giá bán/sản lượng đơn vị ở DATA module nào.

---

## 10. Cross-reference dữ liệu (bắt buộc Coder dùng đúng, không bịa độc lập)

- **WACC baseline 11,1% → mô phỏng 11,7%** (SET-CFO-01, `fn-cfo-101`) — sensitivity "Nợ/vốn → WACC":
  10,9/11,1/12,5 (giữ nguyên spread gốc). `COSO_WACC`/`ANCHOR_WACC` = 11,1/11,8 (Δ+0,7 vs cơ sở).
- **Tab4 dùng đúng chuỗi Extended DuPont từ `fn-cfo-001`:** Doanh thu 238,9 tỷ, biên EBIT 11,65%
  (⇒ EBIT 27,833 tỷ), %CP biến đổi 75% (nhập tay) ⇒ CM=59,725 tỷ (ratio 25%), Breakeven Revenue=127,568
  tỷ, MoS=46,6%, DOL=2,15, DFL=1,14, DCL=2,44 — khớp UAT-CFO04-07, KHÔNG bịa input Doanh thu/EBIT mới.
- Thuế suất TNDN 20% (trần NĐ132 Tab2) phải khớp `fn-sys-102`.
- Tab3 Thuê vs Mua không có cross-reference bắt buộc với màn khác — dữ liệu tự chứa trong tab (lịch
  thanh toán thuê tự nhập mock).

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `POST /cfo/command/simulate`, `POST /cfo/command/save-plan`, `GET /cfo/command/plans` — cần schema kịch bản what-if 4 tab (WC/APV/Thuê-Mua/Đòn bẩy) và cách lưu "kế hoạch" đã khóa.
- **Công thức tài chính cần xác nhận:** Phase 5 APV (`#456-495`, ~55 công thức) — chỉ mock 1 kịch bản EbitStress đại diện, cần thiết kế wizard 3-5 scenario preset thật; VAS thuê tài chính/thuê hoạt động (`#246-248`, VB-18) — 2 nhánh công thức hoàn toàn khác nhau cần kế toán xác nhận; DOL/DFL/DCL (`#394/395/403`) đã "chốt" theo baseline Extended DuPont CFO-01.
- **Nguồn dữ liệu thật:** baseline DSO/DPO/tỷ lệ vay nhiều kỳ thật (hiện chỉ 1 kỳ mock với giới hạn slider ±30 ngày); %CP biến đổi/DT (Tab4) hiện là ước lượng nội bộ 75%, cần số liệu chi phí biến đổi/cố định thật để tách đúng.
- **Ngưỡng/cấu hình pháp lý:** NĐ132 trần khấu trừ lãi vay 30% EBITDA phải tính lại MỖI kịch bản APV (không cap 1 lần dùng chung); VB-18 (kế toán thuê tài sản) cần xác nhận đúng chuẩn mực VAS hiện hành cho từng loại hợp đồng thuê.
