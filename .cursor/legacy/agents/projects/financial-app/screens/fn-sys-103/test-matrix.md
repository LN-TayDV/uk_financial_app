# fn-sys-103 — Ma trận test theo thao tác màn hình

> FE-only — render đúng field/layout theo SPEC.md, không phải test nghiệp vụ thật.
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Chọn TK mặc định | `selectDefaultAccount(id)` | P-02 form |
| OP-03 | Lưu | `saveBankDefault()` | P-02 form |
| OP-04 | Hủy | `cancelEdit()` | P-02 reset |
| OP-05 | Mở cấu hình chi tiết | `openCf101()` | P-03 navigate |

---

## 2. Ma trận test chi tiết

### OP-03 — Lưu

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-01-01 | Chọn TK có trong mock list | Bấm Lưu | Mock state cập nhật TK mặc định | Không lưu / lưu TK không hợp lệ | UAT-SETSYS03-01 | 🟠 | FE render | sửa `saveBankDefault` |

### OP-05 — Mở cấu hình chi tiết

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-02-01 | Bấm link | Click | Navigate đúng route `fn-cf-101` | Link chết / sai route | UAT-SETSYS03-02 | 🟠 | FE render | sửa `openCf101` |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Dropdown TK mặc định | TM-01-01 |
| Link cấu hình chi tiết | TM-02-01 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-01-01 | Chọn TK, bấm Lưu, quan sát kết quả |
| TM-02-01 | Bấm link, quan sát navigate |

---

## 5. Cách BA/Coder dùng khi task

**Coder sau code:**

- [ ] Chạy TM BA liệt kê
- [ ] Link + dropdown phản hồi đúng, không dựng thêm CRUD
