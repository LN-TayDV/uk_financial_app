# business-analysis — fn-cfo-103 (SET-CFO-03 — Danh sách TCTD & Hạn mức tín dụng)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/SET-CFO-03/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-CFO-03/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Cấu hình % hạn mức cấp tín dụng cho 1 khách hàng áp dụng theo lộ trình Luật Các TCTD 2024 (Điều 136,
grid đa năm 2024→2029, chỉ năm hiện tại sửa được) và danh sách TCTD DN đang quan hệ tín dụng (Vốn tự
có → HanMucToiDa tính auto) — feed MAIN-CFO-05.

Là **QTV**, tôi muốn **cập nhật % hạn mức theo đúng lộ trình pháp luật từng năm**, để **MAIN-CFO-05
tính đúng dư địa vay còn lại tại mỗi ngân hàng**.

Loại màn: **Setting** · Persona chính: CFO, QTV · Priority MVP: P1 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo103.a.vm.ts nạp mock grid lộ trình 2024-2029 (chỉ dòng 2026 có ô nhập) + danh sách 4 TCTD
       → bấm "Sửa" ở 1 hàng TCTD → ô "Vốn tự có" chuyển sang input sửa tại chỗ → "Xong" tính lại
         HanMucToiDa = Vốn tự có × % hạn mức 2026 hiện hành
       → đổi % hạn mức 2026 trên lộ trình → tính lại toàn bộ HanMucToiDa các hàng theo tỷ lệ mới
       → "Thêm TCTD" thêm hàng mới (tên + vốn tự có, tự tính hạn mức)
       → xử lý client-side, KHÔNG gọi API thật
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| LoTrinhHanMuc[] | Lộ trình % hạn mức 2024-2029 | Grid | | 2024:14%/23% → 2029:10%/15%; chỉ dòng năm hiện tại sửa được |
| TyLeHanMuc1KH | % hạn mức áp dụng 1 khách hàng (năm hiện tại) | % | ✓ | Giả định (mốc lộ trình VB-11) — đọc từ dòng năm hiện tại trong LoTrinhHanMuc[]; mock 12% |
| TyLeHanMucNhomLienQuan | % hạn mức nhóm khách hàng liên quan (năm hiện tại) | % | | Lộ trình riêng 23%→15% |
| TenTCTD | Ngân hàng | Text | ✓ | |
| VonTuCoNH | Vốn tự có TCTD | Tiền | ✓ | Tham chiếu — công bố NHNN/BCTC ngân hàng; VCB=142.000 tỷ |
| HanMucToiDa | Hạn mức tối đa (tính) | Tiền | | Auto = VonTuCoNH × TyLeHanMuc1KH; VCB=17.040 tỷ |

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. TyLeHanMuc1KH phải nằm trong dải lộ trình hợp lệ theo năm hiện tại (10–14%) — cảnh báo nếu QTV nhập
   ngoài dải mà không có văn bản hướng dẫn NHNN đính kèm.
2. VonTuCoNH là số của ngân hàng (không phải của DN) — cập nhật định kỳ, không phải mỗi kỳ phân tích.
3. HanMucToiDa chỉ là trần lý thuyết — không đảm bảo NH thực cấp đúng số này.
4. **LoTrinhHanMuc[] chỉ dòng năm hiện tại được sửa** — các năm khác readonly, dùng để MAIN-CFO-05/
   phân tích kỳ quá khứ tra đúng % hạn mức áp dụng tại thời điểm đó.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Lưu | Persist, MAIN-CFO-05 tính lại | QTV, CFO |
| Hủy | Discard | CFO |
| → Xem MAIN-CFO-05 | Deep-link | CFO |

### 2.4 API dự kiến (nguồn: SPEC §9)

| Method | Resource |
|---|---|
| GET/PUT | /settings/cfo/credit-limit-params |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa có TCTD nào | "Chưa cấu hình TCTD nào — thêm ít nhất 1 để MAIN-CFO-05 tính hạn mức." |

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
| UAT-SETCFO03-01 | Đổi % hạn mức 1 KH | Lưu | MAIN-CFO-05 tính lại HanMucToiDa mọi NH |
| UAT-SETCFO03-02 | % ngoài dải lộ trình hợp lệ | Lưu | Cảnh báo xác nhận |
| UAT-SETCFO03-03 | Xem grid lộ trình | Mở màn | 6 dòng 2024-2029, chỉ dòng 2026 (hiện tại) có ô nhập, các dòng khác readonly |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- Import Vốn tự có TCTD tự động (feed từ nguồn công khai NHNN) — P2, hiện nhập tay ở Phase 2.

---

## 10. Cross-reference dữ liệu (bắt buộc Coder dùng đúng, không bịa độc lập)

- **PHẢI khớp chính xác với `fn-cfo-005` (MAIN-CFO-05, cùng batch)** — 2 màn dùng chung 1 bộ mock
  TCTD: VCB VonTuCoNH = 142.000 tỷ ₫, TyLeHanMuc1KH năm hiện tại (2026) = 12%, HanMucToiDa VCB =
  142.000 × 12% = **17.040 tỷ ₫**. Đây là màn "nguồn chính thức" mà CFO-05 tham chiếu — số liệu ở đây
  phải đúng trước, CFO-05 đọc theo.
- Lộ trình đầy đủ 2024→2029: 14%/23% → 10%/15% (giảm dần theo VB-11 Điều 136) — năm hiện tại (2026)
  nằm giữa lộ trình, dùng đúng 12%/... theo nội suy tuyến tính hoặc mốc đã ghi trong SPEC gốc.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `GET/PUT /settings/cfo/credit-limit-params` — cần schema lộ trình % hạn mức đa năm (2024-2029, chỉ năm hiện tại sửa được) và danh sách TCTD.
- **Công thức tài chính cần xác nhận:** HanMucToiDa = VonTuCoNH × TyLeHanMuc1KH — công thức đơn giản, nhưng cần xác nhận cách nội suy/tra cứu % hạn mức đúng theo từng năm lộ trình khi phân tích kỳ quá khứ.
- **Nguồn dữ liệu thật:** import Vốn tự có TCTD tự động từ nguồn công khai NHNN (P2, hiện nhập tay) — cần quyết định có tích hợp nguồn dữ liệu NHNN/BCTC ngân hàng tự động hay tiếp tục nhập tay định kỳ.
- **Ngưỡng/cấu hình pháp lý — quan trọng nhất màn này:** VB-11 (Luật Các TCTD 2024, Điều 136) lộ trình % hạn mức 2024→2029 (14%/23% → 10%/15%, năm hiện tại 2026 = 12%) cần xác nhận chính xác từng mốc năm theo văn bản hướng dẫn NHNN mới nhất — đây là số liệu pháp lý nhạy cảm, sai sẽ ảnh hưởng trực tiếp quyết định vay vốn của CFO-05.
