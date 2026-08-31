# fn-cf-101 — Ma trận test theo thao tác màn hình

> FE-only — render đúng field/layout theo SPEC.md, không phải test nghiệp vụ thật.
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Sửa | `editAccount(id)` | P-02 CRUD |
| OP-03 | Xóa liên kết | `deleteAccount(id)` | P-02 CRUD + confirm |
| OP-04 | Kiểm tra kết nối | `testConnection()` | P-03 mock async |
| OP-05 | Lưu | `saveAccount()` | P-02 CRUD |
| OP-06 | Hủy | `cancelEdit()` | P-02 reset |

---

## 2. Ma trận test chi tiết

### OP-05 — Lưu (form hợp lệ)

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-05-01 | Form hợp lệ + test kết nối OK | Bấm Lưu | `fn-cf-001` (mock riêng) sẽ hiện tab TK tương ứng nếu đồng bộ thủ công | Không lưu / lưu sai field | UAT-SETCF01-01 | 🟠 | FE render | sửa `saveAccount` |
| TM-05-02 | Số TK trùng với dòng có sẵn | Bấm Lưu | Validation lỗi, không lưu | Không validate, lưu trùng | UAT-SETCF01-02 | 🟠 | FE render | sửa validation |

### OP-03 — Xóa

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-03-01 | Chọn xóa 1 TK | Confirm modal | Dòng biến mất khỏi danh sách | Xóa nhầm dòng / không hỏi confirm | UAT-SETCF01-03 | 🟡 | FE render | sửa `deleteAccount` |

### OP-04 — Kiểm tra kết nối

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-04-01 | Bấm nút | — | Hiện trạng thái loading → "thành công" (mock) | Không phản hồi gì (nút chết) | — | 🟠 | FE render | sửa `testConnection` |

### OP-05b — Mặc định TenChuTK

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-05-03 | Mở form Thêm mới | — | `TenChuTK` prefill = tên DN (mock), cho phép sửa | Để trống bắt gõ tay | — | 🟡 | FE render | sửa default value |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| CRUD form | TM-05-01, TM-05-02, TM-03-01 |
| Test connection | TM-04-01 |
| Default TenChuTK | TM-05-03 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-05-01/02/03 | Điền form, bấm Lưu, quan sát kết quả |
| TM-03-01 | Bấm Xóa, xác nhận modal |
| TM-04-01 | Bấm Kiểm tra kết nối, quan sát trạng thái |

---

## 5. Cách BA/Coder dùng khi task

**Coder sau code:**

- [ ] Chạy TM BA liệt kê
- [ ] Cả 5 nút phản hồi đúng
