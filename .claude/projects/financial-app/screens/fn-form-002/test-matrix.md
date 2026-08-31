# fn-form-002 — Ma trận test theo thao tác màn hình

> FE-only. Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method | Pattern |
|----|---------------|--------|---------|
| OP-01 | Load màn (prefill) | field init | P-01 render mock |
| OP-05 | Kiểm tra cú pháp / Lưu / Chạy thử / Hủy | tương ứng | P-03 mock action |
| OP-07 | Lỗi cú pháp | — | P-05 empty/error state |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-01-01 | Mở màn lần đầu | — | Prefill "bản sao #30 Dupont ROE", trạng thái Nháp | Sai prefill | 🟡 | FE render |

### OP-05 — Hành động chính

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-05-01 | Biểu thức hợp lệ (biến tồn tại) | Kiểm tra cú pháp | `syntaxOk = true` | Báo lỗi sai | 🔴 | FE render |
| TM-05-02 | Thêm `{XYZ}` không tồn tại | Kiểm tra cú pháp | Lỗi đúng biến `{XYZ}` | Không phát hiện | 🔴 | FE render |
| TM-05-03 | Cú pháp hợp lệ | Lưu & Kích hoạt | `trangThai = 'Hoạt động'` | Không đổi trạng thái | 🟠 | FE render |
| TM-05-04 | Bất kỳ | Chạy thử / Hủy | Điều hướng đúng `FORM102_A`/`FORM001_A` | Sai screenId | 🟠 | FE render |

### OP-07 — Lỗi cú pháp

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-07-01 | Ngoặc không khớp | Kiểm tra cú pháp | "Ngoặc không khớp trong biểu thức." | Copy sai | 🟡 | FE render |

---

## 3. Bảng regression

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Prefill VM | TM-01-01 |
| Validate cú pháp | TM-05-01, TM-05-02, TM-07-01 |
| Điều hướng | TM-05-04 |

---

## 4. Cách BA/Coder dùng khi task

**Coder sau code:** chạy TM BA liệt kê (manual), không TM 🔴 fail.
