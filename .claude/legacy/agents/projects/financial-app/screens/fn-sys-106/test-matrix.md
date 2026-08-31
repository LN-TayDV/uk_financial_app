# fn-sys-106 — Ma trận test theo thao tác màn hình

> FE-only — render đúng field/layout theo SPEC.md, không phải test nghiệp vụ thật.
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Đổi đơn vị tiền | `selectCurrency(code)` | P-02 form |
| OP-03 | Lưu | `saveLocale()` | P-02 CRUD |
| OP-04 | Hủy | `cancelEdit()` | P-03 reset |

---

## 2. Ma trận test chi tiết

### OP-01 — Xem 3 label MVP-lock

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-01-01 | Load màn | Xem `NgonNgu`/`DinhDangNgay`/`DinhDangTien` | Hiển thị readonly, không có input/handler sửa | Bị dựng thành input cho sửa | UAT-SETSYS07-01 | 🟠 | FE render | sửa render label |

### OP-02 — Đổi đơn vị tiền

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-02-01 | Load màn lần đầu (chưa lưu) | Xem dropdown | Mặc định là VND | Mặc định sai / trống | — | 🟡 | FE render | sửa default |
| TM-02-02 | Chọn đơn vị khác rồi Lưu | Bấm Lưu | Mock state cập nhật đúng lựa chọn | Không lưu / lưu sai | UAT-SETSYS07-02 | 🟠 | FE render | sửa `saveLocale` |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Label MVP-lock | TM-01-01 |
| Đơn vị tiền mặc định | TM-02-01, TM-02-02 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-01-01 | Xem 3 label, thử tương tác (không có gì xảy ra) |
| TM-02-01/02 | Đổi đơn vị tiền, bấm Lưu, quan sát kết quả |

---

## 5. Cách BA/Coder dùng khi task

**Coder sau code:**

- [ ] Chạy TM BA liệt kê
- [ ] 3 label vẫn readonly, dropdown đơn vị tiền hoạt động đúng
