# fn-cf-003 — Ma trận test theo thao tác màn hình

> FE-only — render đúng field/layout theo SPEC.md, không phải test nghiệp vụ thật.
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn (mặc định RANGE_5Y) | `mount()` | P-01 render mock |
| OP-02 | Đổi ViewMode | `setViewMode()` | P-02 toggle |
| OP-03 | Xuất PDF | `exportPdf()` | P-03 mock action |
| OP-04 | Đối chiếu CF-01 | `goToCf01()` | P-04 navigate |
| OP-05 | Năm thiếu trong dải 5Y | — | P-05 badge |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn mặc định RANGE_5Y

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-01-01 | Mock đủ 5 năm B03 | Mở màn | Bảng **đúng 5 cột năm** + line 5Y | Rút gọn còn 2 cột (vi phạm SPEC §8.4) | UAT-CF03-03 | 🔴 | FE render | sửa VM mock |

### OP-02 — Đổi ViewMode

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-02-01 | Đang ở RANGE_5Y, đã chọn `kyBaoCao` | Đổi sang FILING_2COL | Bảng đổi 2 cột, **giữ nguyên `kyBaoCao`** | Mất kỳ đang chọn | UAT-CF03-01 | 🟠 | FE render | sửa `setViewMode` |

### OP-03 — Xuất PDF

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-03-01 | UI đang ở RANGE_5Y | Bấm Xuất PDF | File build theo **FILING_2COL** của kỳ neo, không phải 5Y | Xuất nhầm view đang hiển thị | UAT-CF03-04 | 🔴 | FE render | sửa `exportPdf` |

### OP-05 — Năm thiếu trong dải 5Y

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-05-01 | Mock thiếu 1 năm (vd 2023) | Mở RANGE_5Y | Cột 2023 trống + badge "Thiếu" | Cột trắng không badge, hoặc bị bỏ hẳn khỏi bảng | UAT-CF03-05 | 🟡 | FE render | sửa render cột thiếu |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Mock 5 năm | TM-01-01, TM-05-01 |
| ViewMode toggle | TM-02-01 |
| Export PDF | TM-03-01 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-01-01 | Mở màn, đếm đúng 5 cột năm |
| TM-02-01 | Đổi view, kiểm tra kỳ neo không đổi |
| TM-03-01 | Xuất PDF khi đang ở RANGE_5Y, xác nhận file là 2 cột |
| TM-05-01 | Xóa tạm 1 năm mock, quan sát badge |

---

## 5. Cách BA/Coder dùng khi task

**Coder sau code:**

- [ ] Chạy TM BA liệt kê
- [ ] Không TM 🔴 fail (đặc biệt TM-01-01, TM-03-01 — vi phạm quyết định G4)
