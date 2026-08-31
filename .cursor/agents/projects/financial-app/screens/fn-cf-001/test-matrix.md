# fn-cf-001 — Ma trận test theo thao tác màn hình

> **BA + Coder dùng chung** — vì chưa có backend, mọi test ở đây là **FE-only**: render đúng
> field/layout theo SPEC.md, KHÔNG phải test tính đúng nghiệp vụ (chưa có logic thật để test).
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Đổi tab tài khoản | `selectAccount(id)` | P-02 filter client |
| OP-03 | Đổi bộ lọc (loại tiền, ngày) | `applyFilter()` | P-02 filter client |
| OP-04 | Bấm Làm mới số dư | `refreshPosition()` | P-03 mock action (no-op) |
| OP-05 | Bấm Xuất Excel | `exportExcel()` | P-03 mock action |
| OP-06 | Bấm Xem dự báo | `goToForecast()` | P-04 navigate |
| OP-07 | Tab trống (chưa cấu hình NH) | — | P-05 empty state |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-01-01 | Mock có 2+ tài khoản | Mở màn | Đủ tab tài khoản + tab "Tổng quan danh mục" + "+Thêm" | Thiếu tab | UAT-CF01-01 | 🟠 | FE render | sửa VM mock |
| TM-01-02 | Mock summary | Mở màn | KPI "Tổng số dư khả dụng"/"Hệ số thanh toán nhanh" hiển thị đúng field | Sai field/label | — | 🟡 | FE render | sửa VM/UI |

### OP-02 — Đổi tab tài khoản

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-02-01 | Có tab VCB/TCB/Quỹ TM | Click tab khác | Bảng GD + KPI đổi theo đúng tài khoản đó | Không filter đúng, giữ data cũ | UAT-CF01-01 | 🟠 | FE render | sửa `selectAccount` |

### OP-05 — Xuất Excel

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-05-01 | Đang xem 1 tab | Bấm Xuất Excel | File có đủ cột grid hiện tại | Thiếu cột / sai định dạng số VN | UAT-CF01-03 | 🟡 | FE render | sửa `exportExcel` |

### OP-07 — Empty state

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-07-01 | Mock accounts rỗng | Mở màn | Empty state "Chưa liên kết TK NH. [Cấu hình ngay]" | Thiếu link/copy sai | UAT-CF01-02 | 🟡 | FE render | sửa empty state |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Mock data VM | TM-01-*, TM-02-01 |
| Empty state | TM-07-01 |
| Export | TM-05-01 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-01-01, TM-01-02 | Mở màn, quan sát tab + KPI |
| TM-02-01 | Click từng tab, so field |
| TM-05-01 | Bấm xuất, mở file kiểm tra cột |
| TM-07-01 | Set mock rỗng tạm, quan sát empty state |

---

## 5. Cách BA/Coder dùng khi task

**BA §9 thêm:**

```markdown
- OP liên quan: OP-0X
- TM regression: TM-xx, TM-yy
- Risk ID: R-CF001-xx
```

**Coder sau code:**

- [ ] Chạy TM BA liệt kê (manual — chưa có Gradle task riêng)
- [ ] Không TM 🔴 fail
