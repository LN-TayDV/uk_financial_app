# fn-cf-103 — Ma trận test theo thao tác màn hình

> FE-only — render đúng field/layout theo SPEC.md, không phải test nghiệp vụ thật.
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Thêm TCTD (modal) | `addCounterparty()` | P-02 CRUD |
| OP-03 | Sửa TCTD (modal) | `editCounterparty(id)` | P-02 CRUD |
| OP-04 | Lưu biên độ giao dịch | `saveBienDo()` | P-02 CRUD |
| OP-05 | Xem MAIN-CF-04 | `goToCf04()` | P-04 navigate |

---

## 2. Ma trận test chi tiết

### OP-02 — Thêm 1 TCTD mới

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-02-01 | Modal mở, điền tên + loại hình | Bấm Lưu (trong modal) | Dòng mới xuất hiện trong danh sách | Modal không mở, hoặc lưu không thêm dòng | UAT-SETCF03-01 | 🔴 | FE render | sửa `addCounterparty`/`saveCounterparty` |

### OP-03 — Xóa/thay đổi ảnh hưởng fn-cf-004 (ghi chú, mock độc lập)

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-03-01 | Xóa 1 TCTD đang có hợp đồng mở (theo mock riêng của fn-cf-004) | Lưu | **Ghi chú rõ trong UI**: đây là demo độc lập, không tự động cập nhật fn-cf-004 thật | Ngộ nhận đã đồng bộ 2 chiều | UAT-SETCF03-02 | 🟡 | FE render (ghi chú) | sửa copy/docs |

### OP-04 — Lưu biên độ giao dịch

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-04-01 | Đổi % biên độ | Bấm Lưu | Giá trị mới lưu vào state | Không lưu / reset về cũ | — | 🟡 | FE render | sửa `saveBienDo` |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| CRUD TCTD (modal) | TM-02-01 |
| Biên độ giao dịch | TM-04-01 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-02-01 | Mở modal, điền form, lưu, kiểm tra danh sách |
| TM-04-01 | Đổi %, lưu, reload xem còn giữ giá trị (trong phiên) |

---

## 5. Cách BA/Coder dùng khi task

**Coder sau code:**

- [ ] Chạy TM BA liệt kê
- [ ] Modal Thêm/Sửa hoạt động thật (không TM 🔴 fail)
