# fn-form-101 — Ma trận test theo thao tác màn hình

> FE-only. Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method | Pattern |
|----|---------------|--------|---------|
| OP-01 | Load màn | field init | P-01 render mock |
| OP-05 | Thêm/Sửa/Xóa biến | `saveVariable()`/`deleteVariable()` | P-03 mock CRUD |
| OP-07 | Xóa biến in-use | — | P-05 error state |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-01-01 | Mock 14 biến | Mở màn | Grid đủ 14 dòng, đủ cột theo SPEC §5 | Thiếu biến/cột | 🟠 | FE render |

### OP-05 — CRUD

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-05-01 | Thêm biến mã trùng `{DoanhThu}` | Lưu | Lỗi unique | Vẫn lưu trùng | 🔴 | FE render |
| TM-05-02 | Nguồn = BCTC, để trống Chỉ tiêu BCTC | Lưu | Lỗi bắt buộc | Vẫn lưu thiếu | 🟠 | FE render |
| TM-05-03 | Xóa `{DoanhThu}` (đang dùng #17,19,22,25,30) | Xóa | Lỗi "Biến đang được công thức #… sử dụng." | Vẫn xóa được | 🔴 | FE render |

### OP-07 — Error state

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-07-01 | Như TM-05-03 | Xóa biến in-use | Copy đúng SPEC §10 | Copy khác | 🟡 | FE render |

---

## 3. Bảng regression

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Seed 14 biến | TM-01-01 |
| Validate Lưu | TM-05-01, TM-05-02 |
| Validate Xóa | TM-05-03, TM-07-01 |

---

## 4. Cách BA/Coder dùng khi task

**Coder sau code:** chạy TM BA liệt kê (manual), không TM 🔴 fail.
