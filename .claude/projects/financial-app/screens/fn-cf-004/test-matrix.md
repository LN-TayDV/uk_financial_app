# fn-cf-004 — Ma trận test theo thao tác màn hình

> FE-only — render đúng field/layout theo SPEC.md, không phải test nghiệp vụ thật.
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Xem badge trạng thái TCTD | `checkContractStatus()` | P-02 đối chiếu |
| OP-03 | Xuất Excel | `exportExcel()` | P-03 mock action |
| OP-04 | → SET-CF-03 | `goToSetCf03()` | P-04 navigate |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-01-01 | Mock 3 hợp đồng, 1 TCTD chưa có trong danh sách | Mở màn | Banner cảnh báo + badge đỏ đúng dòng | Badge sai dòng/không hiện banner | UAT-CF04-01 | 🔴 | FE render | sửa VM mock |
| TM-01-02 | Mock hedge ratio 45% (< mục tiêu 60%) | Mở màn | KPI hedge ratio hiện màu cảnh báo | Không đổi màu | UAT-CF04-02 | 🟠 | FE render | sửa KPI logic |

### OP-02 — Badge trạng thái TCTD sau khi "thêm" TCTD (mô phỏng)

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-02-01 | Mock thêm 1 TCTD vào danh sách cấp phép (mô phỏng, không gọi API) | Reload/re-render | Badge hợp đồng đó chuyển "Hợp lệ" | Badge không cập nhật | UAT-CF04-03 | 🟡 | FE render | sửa `checkContractStatus` |

### OP-03 — Xuất Excel

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-03-01 | Đang có danh mục hợp đồng | Bấm Xuất Excel | File có đủ cột (Loại/TCTD/Ngoại tệ/Số tiền/Tỷ giá/Đáo hạn/TT) | Thiếu cột | — | 🟡 | FE render | sửa `exportExcel` |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Mock contracts/TCTD | TM-01-01, TM-02-01 |
| KPI hedge ratio | TM-01-02 |
| Export | TM-03-01 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-01-01 | Mở màn, xác nhận banner + badge đỏ đúng dòng có TCTD chưa xác minh |
| TM-01-02 | Quan sát màu KPI hedge ratio |
| TM-02-01 | Sửa mock thêm TCTD, re-render, quan sát badge đổi |
| TM-03-01 | Xuất file, mở kiểm tra cột |

---

## 5. Cách BA/Coder dùng khi task

**Coder sau code:**

- [ ] Chạy TM BA liệt kê
- [ ] Không TM 🔴 fail (đặc biệt TM-01-01 — trọng tâm VB-17)
