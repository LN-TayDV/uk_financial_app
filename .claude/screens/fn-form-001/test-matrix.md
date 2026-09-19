# fn-form-001 — Ma trận test theo thao tác màn hình

> **BA + Coder dùng chung** — vì chưa có backend, mọi test ở đây là **FE-only**.
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method | Pattern |
|----|---------------|--------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Đổi nhóm P1–P5 / tìm kiếm | `setNhom()`/`filtered` | P-02 filter client |
| OP-05 | Tính thử / Nhân bản / Đóng băng | `tinhThu()`/`nhanBan()`/`toggleDongBang()` | P-03 mock action |
| OP-07 | Empty state (tìm không thấy) | — | P-05 empty state |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-01-01 | Mock 39 công thức | Mở màn | Grid hiện đủ cột #, Tên, Nhóm, Trạng thái, Phiên bản | Thiếu cột/dòng | 🟠 | FE render |
| TM-01-02 | Mặc định chọn #30 | Mở màn | Panel chi tiết hiện Dupont ROE | Sai công thức mặc định | 🟡 | FE render |

### OP-02 — Lọc nhóm/tìm kiếm

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-02-01 | Đang xem Tất cả | Bấm tab "P4" | Grid rỗng — P4 không có công thức | Không empty state | 🟡 | FE render |
| TM-02-02 | — | Gõ "30" vào Tìm kiếm | Grid còn lại đúng #30 | Filter sai | 🟡 | FE render |

### OP-05 — Tính thử / Nhân bản / Đóng băng

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-05-01 | Chọn #30 | Bấm Tính thử | Kết quả 22.5% + 4 dòng log đúng số DATA-02 | Sai công thức/số | 🔴 | FE render |
| TM-05-02 | Chọn #88 WACC | Bấm Tính thử | Thông báo "chưa hỗ trợ" | Vẫn hiện số giả | 🔴 | FE render |
| TM-05-03 | Chọn bất kỳ | Bấm Nhân bản | Điều hướng `FORM002_A` | Sai screenId | 🟠 | FE render |
| TM-05-04 | Trạng thái Hoạt động | Bấm Đóng băng | Badge đổi "Đóng băng" | Không đổi trạng thái | 🟡 | FE render |

### OP-07 — Empty state

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-07-01 | Tìm kiếm không khớp | Gõ "zzz" | "Không tìm thấy công thức." | Copy khác SPEC | 🟡 | FE render |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Catalog VM | TM-01-* |
| Filter/tab | TM-02-* |
| Tính thử/Nhân bản/Đóng băng | TM-05-* |
| Empty state | TM-07-01 |

---

## 4. Cách BA/Coder dùng khi task

**BA §9 thêm:**

```markdown
- OP liên quan: OP-0X
- TM regression: TM-xx, TM-yy
- Risk ID: R-FN-FORM-001-xx
```

**Coder sau code:**

- [ ] Chạy TM BA liệt kê (manual)
- [ ] Không TM 🔴 fail
