# fn-sys-104 — Ma trận test theo thao tác màn hình

> FE-only — render đúng field/layout theo SPEC.md, không phải test nghiệp vụ thật.
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Đổi ô ma trận | `updatePermission(module, role, value)` | P-02 grid edit |
| OP-03 | Lưu | `savePermissionMatrix()` | P-02 CRUD |
| OP-04 | Khôi phục mặc định | `restoreDefaultMatrix()` | P-03 reset factory |
| OP-05 | Hủy | `cancelEdit()` | P-03 reset |

---

## 2. Ma trận test chi tiết

### OP-02 — Đổi ô ma trận (QTV)

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-01-01 | Sửa quyền role khác (KTT/CFO/GD) | Đổi ô | Ô cập nhật đúng | Không cập nhật/ sai vai trò | — | 🟡 | FE render | sửa `updatePermission` |
| TM-01-02 | Thử đổi ô QTV thành Xem/Không | Đổi ô | Chặn + lỗi "Không thể thu hẹp QTV" | Cho thu hẹp QTV | UAT-SETSYS04-01 | 🔴 | FE render | sửa validate QTV |

### OP-03 — Lưu

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-02-01 | Ma trận hợp lệ | Bấm Lưu | Mock state cập nhật đúng ma trận | Không lưu / lưu sai | UAT-SETSYS04-02 | 🟠 | FE render | sửa `savePermissionMatrix` |

### OP-04 — Khôi phục mặc định

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-03-01 | Ma trận đã bị sửa khác default | Bấm Khôi phục mặc định | Reset đúng về factory matrix | Nút chết / reset sai | — | 🟠 | FE render | sửa `restoreDefaultMatrix` |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Đổi ô ma trận | TM-01-01, TM-01-02 |
| Lưu | TM-02-01 |
| Khôi phục mặc định | TM-03-01 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-01-01/02 | Đổi ô ma trận, quan sát kết quả/validation |
| TM-02-01 | Bấm Lưu, quan sát mock state |
| TM-03-01 | Bấm Khôi phục mặc định, quan sát reset |

---

## 5. Cách BA/Coder dùng khi task

**Coder sau code:**

- [ ] Chạy TM BA liệt kê
- [ ] QTV không thể bị thu hẹp, cả 3 nút phản hồi đúng
