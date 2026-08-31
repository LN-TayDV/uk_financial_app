# fn-cf-102 — Ma trận test theo thao tác màn hình

> FE-only — render đúng field/layout theo SPEC.md, không phải test nghiệp vụ thật.
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Thêm kịch bản | `addScenario()` | P-02 CRUD |
| OP-03 | Sửa | `editScenario(id)` | P-02 CRUD |
| OP-04 | Lưu (đặt mặc định) | `saveScenario()` | P-02 CRUD + ràng buộc |
| OP-05 | Hủy | `cancelEdit()` | P-02 reset |

---

## 2. Ma trận test chi tiết

### OP-04 — Lưu với 2 kịch bản, đặt mặc định

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-04-01 | 2 kịch bản mock có sẵn, tick Mặc định 1 dòng | Bấm Lưu | Dòng còn lại tự bỏ tick mặc định (chỉ 1) | 2 dòng cùng mặc định | UAT-SETCF02-01 | 🔴 | FE render | sửa `saveScenario` |
| TM-04-02 | Để trống `NguongTienMatAnToan` | Bấm Lưu | Validation lỗi, không lưu | Không validate | UAT-SETCF02-02 | 🟠 | FE render | sửa validation |

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-01-01 | Mock có phương sai dòng tiền hàng ngày | Mở màn | Ngưỡng gợi ý Miller-Orr + Baumol hiển thị cạnh ngưỡng CFO nhập | Thiếu field readonly | UAT-SETCF02-03 | 🟡 | FE render | sửa VM mock |

### OP-02/03 — Thêm/Sửa kịch bản

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-02-01 | Bấm Thêm kịch bản | Nhập tên | Dòng mới xuất hiện, nạp vào form để chỉnh hệ số | Không tạo dòng / không nạp form | — | 🟠 | FE render | sửa `addScenario` |
| TM-03-01 | Bấm Sửa 1 dòng | — | Form nạp đúng hệ số dòng đó | Nạp sai dòng | — | 🟠 | FE render | sửa `editScenario` |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| CRUD scenario | TM-02-01, TM-03-01, TM-04-* |
| Field gợi ý Miller-Orr/Baumol | TM-01-01 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-04-01 | Tick mặc định dòng A, lưu, kiểm tra dòng B tự bỏ tick |
| TM-04-02 | Xóa giá trị ngưỡng, bấm lưu, xem lỗi |
| TM-01-01 | Mở màn, xem field Miller-Orr/Baumol |

---

## 5. Cách BA/Coder dùng khi task

**Coder sau code:**

- [ ] Chạy TM BA liệt kê
- [ ] Không TM 🔴 fail (đặc biệt TM-04-01 — ràng buộc 1 mặc định)
