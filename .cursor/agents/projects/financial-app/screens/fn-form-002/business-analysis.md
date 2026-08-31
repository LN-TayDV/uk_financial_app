# business-analysis — fn-form-002 (MAIN-FORM-02 — Soạn thảo Công thức)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-FORM-02/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-FORM-02/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Tạo/sửa công thức tùy chỉnh — SPEC đánh dấu **"Portfolio: THIN/DEFER P2"**: MVP chỉ nhân bản +
đổi nhãn công thức có sẵn, chưa dựng editor kéo-thả đầy đủ.

Là **QTV**, tôi muốn **nhân bản #30 và điều chỉnh cho DN**, để **dùng công thức nội bộ trên phân tích**.

Loại màn: **Main** · Persona chính: CFO, QTV · Priority MVP: P1 → Defer authoring · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Vào từ FORM-01 "Nhân bản" → form002.a.vm.ts prefill "bản sao #30 Dupont ROE" (demo cố định,
  KHÔNG có query-param thật truyền công thức nguồn — xem §9)
→ user sửa Tên/Nhóm/Biểu thức/Mô tả → Kiểm tra cú pháp (ngoặc khớp + biến tồn tại SET-FORM-01)
→ Lưu nháp / Lưu & Kích hoạt (đổi trangThai client-side) / Chạy thử → navigateToScreenId('FORM102_A')
→ Hủy → navigateToScreenId('FORM001_A')
(Chưa có bước Save/API thật — domain FORM là new-logic)
```

---

## 2. Phân tích theo Field/Control

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| TenCongThuc | Tên | Text | ✓ | Tiếng Việt |
| MaCongThuc | Mã | Text (disabled) | | Auto (mock cố định `CT-CUSTOM-030`) |
| NhomCongThuc | Nhóm | Dropdown | ✓ | P1–P5 (đổi từ 5 nhóm gốc, xem BA fn-form-001 §9) |
| BieuThuc | Biểu thức | `nts-multiline-editor` | ✓ | Chèn biến qua chip thư viện |
| BienSuDung | Biến dùng | computed từ BieuThuc | | Regex `\{[A-Za-z0-9_]+\}` |
| MoTa | Mô tả | `nts-multiline-editor` | | |
| TrangThai | Trạng thái | Badge | | Nháp/Hoạt động |

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. Biến phải tồn tại trong danh mục SET-FORM-01 (`KNOWN_VARIABLES` duplicate từ `form101.a.vm.ts`).
2. Cú pháp hợp lệ (ngoặc khớp + biến tồn tại) trước khi "Lưu & Kích hoạt".
3. Công thức đóng băng → read-only — **N/A ở MVP này**: FORM-02 luôn tạo bản sao mới (không sửa bản
   gốc đã đóng băng), nên rule 3 không áp dụng trực tiếp — ghi rõ ở §9.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Kiểm tra cú pháp | Set `syntaxOk` + `errorMessage` | CFO, QTV |
| Lưu nháp | `trangThai = 'Nháp'` | QTV |
| Lưu & Kích hoạt | Validate trước, `trangThai = 'Hoạt động'` | QTV |
| Chạy thử | `navigateToScreenId('FORM102_A')` | CFO, QTV |
| Hủy | `navigateToScreenId('FORM001_A')` | Tất cả |

### 2.4 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2)

| Method | Resource |
|---|---|
| GET/POST/PUT | /formulas/custom |
| POST | /formulas/validate-syntax |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Lỗi cú pháp | "Ngoặc không khớp trong biểu thức." / "Biến {X} không tồn tại — vào Quản lý Biến số Hệ thống để tạo." |
| Đóng băng | N/A ở MVP (xem §9) |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại.**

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
- [ ] **Bài học 1 (bắt buộc):** chỉ `.css`, KHÔNG BAO GIỜ `.scss`
- [ ] **Bài học 2 (bắt buộc):** KHÔNG tạo `*.prod-entry.ts` thủ công
- [ ] **Bài học 3 (bắt buộc):** golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel`, xem `view/cf/101/a/`
- [ ] Sau code: `npm run uk -- sync`

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi field/layout chính | TM-01-*, TM-02-01 | render |
| Đổi logic Kiểm tra cú pháp | TM-05-01, TM-05-02 | validate |
| Đổi điều hướng Chạy thử/Hủy | TM-05-03 | navigate |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn (prefill nhân bản) | Sai field prefill | TM-01-01 |
| OP-05 | Kiểm tra cú pháp / Lưu / Chạy thử / Hủy | Sai validate/điều hướng | TM-05-01 |
| OP-07 | Lỗi cú pháp | Copy sai | TM-07-01 |

---

## 8. UAT tối thiểu (nguồn SPEC §11)

| ID | Given | When | Then |
|---|---|---|---|
| UAT-FORM02-01 | Biểu thức hợp lệ (biến tồn tại, ngoặc khớp) | Lưu & Kích hoạt | `trangThai = 'Hoạt động'` |
| UAT-FORM02-02 | Biến `{XYZ}` không tồn tại | Kiểm tra cú pháp | Lỗi hiển thị đúng biến |
| UAT-FORM02-03 | Lưu nháp | — | `trangThai = 'Nháp'` |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- **Deep-link "FORM-01 → Nhân bản → FORM-02 edit"** — chưa truyền query-param công thức nguồn thật
  qua router (routing hiện tại của dự án chưa hỗ trợ query param giữa 2 screen `@Bean` độc lập ở
  mức đơn giản này); MVP prefill cố định "bản sao #30 Dupont ROE" làm ví dụ minh hoạ luồng, không
  đúng 100% công thức user vừa chọn ở FORM-01. Ghi nhận giới hạn, không tự chế cơ chế truyền state
  phức tạp (event bus/global store) ngoài scope BA.
- **SPEC §8 rule 3 "Công thức đóng băng → read-only"** — không áp dụng trực tiếp ở FORM-02 MVP vì
  màn này luôn tạo **bản sao mới** (không mở lại để sửa bản gốc đã đóng băng); nếu tương lai có
  "Sửa công thức đã lưu" thật, cần bổ sung rule khoá form theo `trangThai` nguồn.
- **Nhóm P1–P5** dùng thống nhất với FORM-01 (xem BA fn-form-001 §9) thay vì gọi tên khác.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `GET/POST/PUT /formulas/custom`, `POST /formulas/validate-syntax` — cần schema lưu công thức tùy chỉnh (biểu thức, biến, phiên bản) và engine validate cú pháp thật (hiện chỉ regex ngoặc khớp + kiểm tra biến tồn tại ở FE).
- **Quy tắc nghiệp vụ:** cơ chế truyền công thức nguồn thật từ FORM-01 "Nhân bản" sang FORM-02 (hiện router chưa hỗ trợ query-param giữa 2 screen độc lập, MVP prefill cố định "#30 Dupont ROE"); rule khoá form khi sửa lại công thức đã lưu có trạng thái Đóng băng (chưa áp dụng ở MVP vì FORM-02 luôn tạo bản sao mới) — cần chốt nếu tương lai có tính năng "Sửa công thức đã lưu".
- **Nguồn dữ liệu thật:** danh mục biến hợp lệ (KNOWN_VARIABLES) cần đồng bộ thật với SET-FORM-01 thay vì duplicate hard-code.
- **Cấu hình/pháp lý:** không có ngưỡng pháp lý riêng cho màn này.
