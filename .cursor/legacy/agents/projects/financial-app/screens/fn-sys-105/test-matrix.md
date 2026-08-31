# fn-sys-105 — Ma trận test theo thao tác màn hình

> FE-only — render đúng field/layout theo SPEC.md, không phải test nghiệp vụ thật.
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Đổi kỳ | `selectPeriod(periodId)` | P-02 form |
| OP-03 | Nhập hạn nộp | `updateDeadline(date)` | P-02 form |
| OP-04 | Lưu | `saveCurrentPeriod()` | P-02 CRUD |
| OP-05 | Hủy | `cancelEdit()` | P-03 reset |

---

## 2. Ma trận test chi tiết

### OP-02 — Đổi kỳ

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-01-01 | Chọn kỳ có trong `periodSpine` mock | Chọn dropdown | `kyHienTai` cập nhật đúng | Cho chọn kỳ ngoài spine | UAT-SETSYS05-01 | 🟠 | FE render | sửa `selectPeriod` |
| TM-01-02 | Kỳ thiếu BCTC (mock) | Xem badge | Badge hiện *"Thiếu"* | Badge sai màu/label | UAT-SETSYS05-02 | 🟡 | FE render | sửa badge mapping |

### OP-03 — Nhập hạn nộp

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-02-01 | Nhập ngày hợp lệ / để trống | Nhập | Validate đúng định dạng, cho phép trống | Validate sai | — | 🟡 | FE render | sửa `updateDeadline` |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Đổi kỳ | TM-01-01, TM-01-02 |
| Hạn nộp BCTC | TM-02-01 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-01-01/02 | Đổi kỳ, quan sát dropdown/badge |
| TM-02-01 | Nhập ngày hạn nộp |

---

## 5. Cách BA/Coder dùng khi task

**Coder sau code:**

- [ ] Chạy TM BA liệt kê
- [ ] Lưu/Hủy phản hồi đúng, badge chỉ mock cố định
