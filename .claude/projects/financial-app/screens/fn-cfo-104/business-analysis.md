# business-analysis — fn-cfo-104 (SET-CFO-04 — Ngưỡng tập trung kinh tế (VB-15))

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/SET-CFO-04/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-CFO-04/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Cấu hình ngưỡng thông báo tập trung kinh tế (thị phần/tổng tài sản/tổng doanh thu kết hợp) và chi
phí/độ trễ tuân thủ ước tính — dùng chung cho mọi thương vụ M&A đánh giá ở MAIN-CFO-06, thay vì
hard-code trong từng thương vụ. **Màn hoàn toàn mới**, tách từ MAIN-CFO-06 theo đúng pattern
SET-CFO-01/02/03.

Là **QTV**, tôi muốn **cấu hình đúng ngưỡng tập trung kinh tế theo ngành của DN**, để **MAIN-CFO-06 tự
động cảnh báo đúng** mà không cần sửa code mỗi khi ngưỡng pháp lý thay đổi.

Loại màn: **Setting** · Persona chính: CFO, QTV · Priority MVP: P2 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo104.a.vm.ts nạp mock 2 card (Ngưỡng thông báo / Chi phí & độ trễ tuân thủ)
       → user sửa ngưỡng → bấm Lưu (alert xác nhận, mock) / Hủy (reload)
       → → Xem MAIN-CFO-06 deep-link
       → xử lý client-side, KHÔNG gọi API thật
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| NguongThiPhanKetHop | Ngưỡng thị phần kết hợp | % | ✓ | Mặc định 20% — tham chiếu NĐ hướng dẫn Luật Cạnh tranh 2018 |
| NguongTongTaiSanKetHop | Ngưỡng tổng tài sản kết hợp | Tiền | ✓ | Mặc định 800.000.000.000₫ |
| NguongTongDoanhThuKetHop | Ngưỡng tổng doanh thu kết hợp | Tiền | ✓ | Mặc định 1.000.000.000.000₫ |
| DoTreXinPhepUocTinh | Độ trễ xin phép ước tính | Ngày | ✓ | Mặc định 45 ngày — feed CFO-06 dòng tiền kỳ 0 |
| ChiPhiTuanThuUocTinh | Chi phí tuân thủ ước tính | Tiền | ✓ | Mặc định 800.000.000₫ — feed CFO-06 dòng tiền kỳ 0 |

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. Vượt bất kỳ 1 trong 3 ngưỡng (thị phần/tổng tài sản/tổng doanh thu) → MAIN-CFO-06 hiển thị badge
   "Vượt ngưỡng thông báo" — logic OR, không phải AND.
2. DoTreXinPhepUocTinh và ChiPhiTuanThuUocTinh chỉ cộng vào dòng tiền kỳ 0 của MAIN-CFO-06 KHI đã vượt
   ngưỡng — không cộng mặc định cho mọi thương vụ.
3. Ngưỡng có thể khác nhau theo ngành/quyết định cơ quan cạnh tranh trong từng thời kỳ — không mặc
   định 1 số cố định vĩnh viễn.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Lưu | Ghi tham số | CFO, QTV |
| Hủy | Bỏ thay đổi | CFO |
| → Xem MAIN-CFO-06 | Điều hướng | CFO |

### 2.4 API dự kiến (nguồn: SPEC §9)

| Method | Resource |
|---|---|
| GET/PUT | /settings/cfo/concentration-thresholds |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa cấu hình | "Chưa có ngưỡng tập trung kinh tế — MAIN-CFO-06 sẽ dùng giá trị mặc định tham khảo" |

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
| UAT-SETCFO04-01 | Đổi ngưỡng tổng tài sản | Lưu | MAIN-CFO-06 tính lại badge vượt ngưỡng theo giá trị mới |
| UAT-SETCFO04-02 | Deal vượt đúng 1/3 tiêu chí | Xem CFO-06 | Badge vẫn hiện (logic OR, không cần vượt cả 3) |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- Ngưỡng theo ngành (nhiều bộ ngưỡng song song) — P2, hiện chỉ 1 bộ ngưỡng dùng chung mọi ngành, đủ
  cho MVP 1 công ty demo.

---

## 10. Cross-reference dữ liệu (bắt buộc Coder dùng đúng, không bịa độc lập)

- **PHẢI khớp chính xác với `fn-cfo-006` (MAIN-CFO-06, cùng batch)** — CFO-06 KHÔNG được hard-code
  lại ngưỡng, phải đọc field từ mock cfo104: Ngưỡng thị phần 20%, Tổng tài sản kết hợp
  800.000.000.000₫, Tổng doanh thu kết hợp 1.000.000.000.000₫, Độ trễ 45 ngày, Chi phí tuân thủ
  800.000.000₫.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `GET/PUT /settings/cfo/concentration-thresholds` — cần schema ngưỡng dùng chung cho mọi thương vụ M&A đánh giá ở CFO-06 (thay vì hard-code từng thương vụ).
- **Công thức tài chính cần xác nhận:** logic OR (vượt bất kỳ 1/3 tiêu chí là kích hoạt cảnh báo) — đơn giản nhưng cần CFO xác nhận có đúng cách áp dụng luật hay cần thêm điều kiện phụ.
- **Nguồn dữ liệu thật:** hỗ trợ nhiều bộ ngưỡng song song theo ngành (P2, hiện chỉ 1 bộ ngưỡng dùng chung mọi ngành) — cần quyết định khi DN mở rộng sang nhiều lĩnh vực kinh doanh.
- **Ngưỡng/cấu hình pháp lý — quan trọng nhất màn này:** VB-15 (Nghị định hướng dẫn Luật Cạnh tranh 2018) — ngưỡng thị phần kết hợp 20%, tổng tài sản kết hợp 800 tỷ ₫, tổng doanh thu kết hợp 1.000 tỷ ₫, độ trễ xin phép 45 ngày, chi phí tuân thủ 800 triệu ₫ đều là số mock mặc định — cần xác nhận đúng số hiện hành (ngưỡng có thể thay đổi theo ngành/quyết định cơ quan cạnh tranh từng thời kỳ) trước khi dùng cho quyết định M&A thật.
