# fn-sys-101 — Ma trận test theo thao tác màn hình

> FE-only — render đúng field/layout theo SPEC.md, không phải test nghiệp vụ thật.
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Đổi CheDoKeToan | `onChangeCheDoKeToan()` | P-02 modal cảnh báo |
| OP-03 | Lưu | `saveCompanyInfo()` | P-03 CRUD |
| OP-04 | Hủy | `cancelEdit()` | P-03 reset |

---

## 2. Ma trận test chi tiết

### OP-03 — Lưu (form hợp lệ)

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-01-01 | Form đủ 7 field | Bấm Lưu | Mock state cập nhật đúng | Không validate BB, lưu thiếu field | UAT-SETSYS01-01 | 🟠 | FE render | sửa `saveCompanyInfo` |
| TM-01-02 | Bỏ trống 1 field BB | Bấm Lưu | Validation lỗi, không lưu | Cho lưu thiếu field | — | 🟠 | FE render | sửa validation |
| TM-01-03 | Nhập `NamTaiChinhBatDau` ngoài 1–12 | Bấm Lưu | Chặn nhập ngoài khoảng | Cho nhập số ngoài 1–12 | — | 🟡 | FE render | sửa input type |

### OP-02 — Đổi CheDoKeToan

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-02-01 | Đổi giá trị Thông tư | onChange | Modal cảnh báo remap hiện (text tĩnh) | Không hiện modal | UAT-SETSYS01-02 | 🟠 | FE render | sửa `onChangeCheDoKeToan` |

### OP-04 — Hủy

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-04-01 | Đã sửa form | Bấm Hủy | Form khôi phục giá trị ban đầu | Không reset đúng | — | 🟡 | FE render | sửa `cancelEdit` |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Form 7 field | TM-01-01, TM-01-02, TM-01-03 |
| Modal remap | TM-02-01 |
| Hủy | TM-04-01 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-01-01/02/03 | Điền form, bấm Lưu, quan sát kết quả |
| TM-02-01 | Đổi Thông tư, quan sát modal |
| TM-04-01 | Sửa form, bấm Hủy, quan sát reset |

---

## 5. Cách BA/Coder dùng khi task

**Coder sau code:**

- [ ] Chạy TM BA liệt kê
- [ ] Cả 2 nút (Lưu/Hủy) + modal remap phản hồi đúng
