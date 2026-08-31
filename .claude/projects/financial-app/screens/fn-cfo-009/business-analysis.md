# business-analysis — fn-cfo-009 (MAIN-CFO-09 — Cổ tức, Mua lại cổ phần & Phát hành chứng khoán)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-CFO-09/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-CFO-09/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Phân tích chính sách cổ tức phần dư (residual dividend), so sánh mua lại cổ phần vs cổ tức tiền mặt
(VB-16, checklist 4 điều kiện + trần 30% vốn điều lệ), và đối chiếu điều kiện tiên quyết trước khi phát
hành trái phiếu riêng lẻ (VB-12) hoặc IPO (VB-13); giá tham chiếu Gordon (k=Re từ SET-CFO-01, phạm vi
giới hạn có chủ đích — đã xác nhận với user 18/07/2026). **Màn hoàn toàn mới**, đóng phần còn lại của
`frs002` sau khi MAIN-CFO-05 tách riêng phần hạn mức tín dụng.

Là **CFO**, tôi muốn **biết nên chia cổ tức, mua lại cổ phần hay giữ lại lợi nhuận**, và **đã đủ điều
kiện phát hành trái phiếu/IPO chưa**, để tư vấn HĐQT về chính sách vốn dài hạn.

Loại màn: **Main** · Persona chính: CFO · Priority MVP: P2 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo009.a.vm.ts nạp mock Tab1 (Cổ tức & Mua lại) + Tab2 (Điều kiện phát hành)
       → Tab1: tính CoTucPhanDu, so sánh Mua lại vs Cổ tức, mở popup checklist VB-16 (4 điều kiện)
       → Tab2: checklist trái phiếu (VB-12)/IPO (VB-13) + Gordon P0 = D1/(k−g)
       → xử lý client-side, KHÔNG gọi API thật
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| TyLeChiTraCoTuc (d) | Tỷ lệ chi trả cổ tức | % | | Phải khớp giá trị dùng ở MAIN-CFO-08 (SGR) |
| LoiNhuanGiuLai | Lợi nhuận giữ lại kỳ này | Tiền | | = LNST × (1−d) |
| NhuCauVCSHDuAn | Nhu cầu VCSH cho dự án đã duyệt | Tiền | | Từ MAIN-CFO-03 × tỷ trọng VCSH mục tiêu |
| CoTucPhanDu | Cổ tức đề xuất (residual) | Tiền | | Auto = max(0, LNST − NhuCauVCSHDuAn) |
| SoLuongCPMuaLai / GiaMuaLai | Số lượng/Giá mua lại | Số/Tiền | ✓* | *khi chọn phương án B |
| TyLeMuaLaiToiDa | % vốn điều lệ tối đa được mua lại | % | | 30% (VB-16), khoá cứng |
| DieuKienVB16[] | Checklist điều kiện mua lại | Checkbox[] | ✓ | 4 điều kiện §8 |
| DieuKienTraiPhieu[] / DieuKienIPO[] | Checklist phát hành | Checkbox[] | | VB-12/VB-13 |
| D1 / k / g | Cổ tức kỳ tới / chi phí vốn CP / tăng trưởng dài hạn | Tiền/%/% | | Gordon — k lấy từ Re SET-CFO-01 |
| GiaThamChieu (P0) | Giá tham chiếu Gordon | Tiền | | Auto = D1/(k−g) |

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. CoTucPhanDu (residual) = max(0, LNST − NhuCauVCSHDuAn × tỷ trọng VCSH mục tiêu) — nếu khác chính
   sách TyLeChiTraCoTuc đang áp dụng → badge "Khác chính sách hiện hành", **không tự động ghi đè**.
2. Mua lại cổ phần chỉ đề xuất khi CẢ 4 điều kiện VB-16 đã tick — nút "Xác nhận đủ điều kiện" disabled
   nếu còn điều kiện chưa tick.
3. TyLeMuaLaiToiDa = 30% vốn điều lệ đã bán — khoá cứng theo Luật DN 2020, không cho nhập vượt.
4. GiaThamChieu (Gordon) chỉ hiển thị khi k > g — nếu k ≤ g, hiển thị "N/A — giả định tăng trưởng
   không hợp lệ", không chia cho số âm/0.
5. **Phạm vi Gordon bị giới hạn có chủ đích:** chỉ 1 điểm tham chiếu giá mua lại/phát hành, KHÔNG mở
   rộng thành công cụ định giá đầy đủ (YTM, P/E, P/B ngoài phạm vi sản phẩm) — đã xác nhận với user
   18/07/2026, Coder Phase 2 không tự thêm các công cụ định giá khác.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Đề xuất phương án B — xác nhận điều kiện VB-16 | Mở popup checklist | CFO |
| Xác nhận đủ điều kiện (popup) | Đóng popup, đánh dấu đủ điều kiện | CFO |
| Xuất Excel | Bảng so sánh | CFO |
| ? Explain | UI-EXPLAIN | Tất cả Xem |

### 2.4 API dự kiến (nguồn: SPEC §9)

| Method | Resource |
|---|---|
| GET | /cfo/dividend/residual?periodId= |
| POST | /cfo/dividend/buyback-check |
| GET | /cfo/issuance/conditions?type=bond\|ipo |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa đủ điều kiện VB-16 | "Chưa đủ điều kiện mua lại cổ phần — xem checklist" |
| k ≤ g (Gordon) | "Giả định tăng trưởng không hợp lệ so với chi phí vốn — không tính được giá tham chiếu" |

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
| UAT-CFO09-01 | LN giữ lại < nhu cầu VCSH dự án | Mở Tab1 | Residual dividend = 0, badge "Khác chính sách hiện hành" |
| UAT-CFO09-02 | Chưa tick đủ 4 điều kiện VB-16 | Mở popup | Nút "Xác nhận" disabled |
| UAT-CFO09-03 | Nhập tỷ lệ mua lại > 30% | Nhập | Chặn, hiển thị ngưỡng tối đa |
| UAT-CFO09-04 | k=12,825%, g=5% | Xem Gordon | P0 = D1/(k−g) đúng công thức |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- Lịch sử chi trả cổ tức nhiều kỳ (P2) — chỉ thêm khi đủ dữ liệu CERT tích lũy nhiều kỳ, chưa cần
  Phase 2.
- Setting riêng cho ngưỡng VB-12/13 (P2) — hiện là checklist tĩnh trong màn, chỉ tách Setting nếu điều
  kiện pháp lý đổi thường xuyên.

---

## 10. Cross-reference dữ liệu (bắt buộc Coder dùng đúng, không bịa độc lập)

- **k (chi phí vốn cổ phần) = Re = 12,825% từ `fn-cfo-101` (SET-CFO-01) — KHÔNG phải WACC (11,15%)**,
  và KHÔNG phải số cũ 14,8% (đã sửa). Nhầm giữa Re và WACC là bug đã xảy ra thật trong SPEC — Coder
  phải chú thích rõ trong VM "k = Re, không phải WACC" để tránh lặp lại.
- Gordon: D1 = 3.200 ₫/CP, g = 5% ⇒ GiaThamChieu P0 = 3.200/(0,12825−0,05) = **40.895 ₫/CP** (không
  phải 32.653 ₫/CP — số cũ tính theo k sai).
- **d (TyLeChiTraCoTuc) PHẢI khớp `fn-cfo-008`** (cùng batch, dùng chung field d cho tính SGR/EFN) —
  không đặt 2 giá trị d khác nhau cho cùng kỳ giữa 2 màn.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `GET /cfo/dividend/residual?periodId=`, `POST /cfo/dividend/buyback-check`, `GET /cfo/issuance/conditions?type=bond|ipo` — cần schema chính sách cổ tức phần dư và checklist điều kiện phát hành.
- **Công thức tài chính cần xác nhận:** Gordon Growth Model dùng k=Re (chi phí vốn cổ phần từ CAPM), KHÔNG phải WACC — đã có tiền lệ nhầm lẫn thật trong lịch sử SPEC (14,8% sai → 12,825% đúng), cần CFO/BA xác nhận lại công thức trước khi build BE; phạm vi Gordon bị giới hạn có chủ đích (chỉ 1 điểm tham chiếu, không mở rộng YTM/P/E/P/B) — đã confirm với user 18/07/2026, giữ nguyên khi có BE.
- **Nguồn dữ liệu thật:** D1 (cổ tức kỳ tới) và g (tăng trưởng dài hạn) hiện là giả định mock — cần dự báo cổ tức và tăng trưởng thật; d (Tỷ lệ chi trả cổ tức) phải đồng bộ với `fn-cfo-008`.
- **Ngưỡng/cấu hình pháp lý:** VB-16 (Luật DN 2020) — checklist 4 điều kiện mua lại cổ phần + trần 30% vốn điều lệ đã bán, cần luật sư/CFO xác nhận đủ và đúng 4 điều kiện; VB-12 (điều kiện phát hành trái phiếu riêng lẻ) và VB-13 (điều kiện IPO) hiện là checklist tĩnh, cần rà soát đầy đủ theo văn bản pháp luật hiện hành trước khi dùng thật.
