# fn-sys-102 — Ma trận test theo thao tác màn hình

> FE-only — render đúng field/layout theo SPEC.md, không phải test nghiệp vụ thật.
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Sửa % năm | `updateTaxRate(year, rate)` | P-02 CRUD bảng |
| OP-03 | Lưu | `saveTaxModel()` | P-02 CRUD |
| OP-04 | Hủy | `cancelEdit()` | P-02 reset |

---

## 2. Ma trận test chi tiết

### OP-03 — Lưu

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-01-01 | Bảng thuế hợp lệ (0–50%) | Bấm Lưu | `SET-CFO-01` (mock riêng, nếu đối chiếu thủ công) dùng cùng T | Không lưu / lưu sai field | UAT-SETSYS02-01 | 🟠 | FE render | sửa `saveTaxModel` |
| TM-01-02 | Nhập % > 50 hoặc < 0 | Bấm Lưu | Validation lỗi, không lưu | Không validate, lưu sai | — | 🟠 | FE render | sửa validation |

### OP-02 — Sửa năm quá khứ

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-01-03 | Cột năm quá khứ (readonly) | Thử sửa | Input disabled, không cho sửa | Cho sửa năm quá khứ | UAT-SETSYS02-02 | 🟠 | FE render | sửa cờ readonly |

### OP-02b — Đổi meta VAT

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-02-01 | Đổi `PhuongPhapVAT`/`KyKeKhaiVAT` | Chọn dropdown | Option đầy đủ, chọn được | Option mock thiếu | — | 🟡 | FE render | sửa dropdown options |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Bảng thuế TNDN | TM-01-01, TM-01-02, TM-01-03 |
| Meta VAT | TM-02-01 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-01-01/02/03 | Sửa % năm, bấm Lưu, quan sát kết quả |
| TM-02-01 | Chọn dropdown meta VAT |

---

## 5. Cách BA/Coder dùng khi task

**Coder sau code:**

- [ ] Chạy TM BA liệt kê
- [ ] Bảng thuế TNDN đúng readonly/editable theo năm
