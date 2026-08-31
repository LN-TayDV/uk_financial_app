# fn-cf-002 — Ma trận test theo thao tác màn hình

> FE-only — render đúng field/layout theo SPEC.md, không phải test nghiệp vụ thật.
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Chạy dự báo | `runForecast()` | P-02 tính mock |
| OP-03 | Lưu phiên bản | `saveVersion()` | P-02 mock action |
| OP-04 | Khóa phiên bản | `lockVersion()` | P-03 mock action (local only) |
| OP-05 | Mở khóa | `unlockVersion()` | P-03 mock action |
| OP-06 | So sánh 2 phiên bản | `compareVersions()` | P-04 overlay |
| OP-07 | ? Explain | `openExplain()` | P-05 panel tĩnh |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-01-01 | Mock kịch bản Cơ sở mặc định | Mở màn | Bảng 13W + Actual 12M hiển thị đúng cột | Thiếu cột/tuần | UAT-CF02-01 | 🟠 | FE render | sửa VM mock |

### OP-02 — Chạy dự báo

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-02-01 | Đổi kịch bản sang Thận trọng | Bấm Chạy dự báo | Số liệu 13W đổi theo hệ số kịch bản | Không tính lại / công thức sai | UAT-CF02-01 | 🟠 | FE render | sửa `runForecast` |

### OP-04 — Khóa phiên bản (E2)

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-04-01 | Có breach (ngayChamNguong ≠ null) | Bấm Khóa | Badge "HOME: ● đang phát" hiện **trong chính màn này** | Badge sai trạng thái, hoặc code chạm module HOME thật | UAT-CF02-02 | 🔴 | FE render | sửa `lockVersion` |
| TM-04-02 | Không breach | Bấm Khóa | Không hiện badge "đang phát" | Hiện sai badge dù không breach | UAT-CF02-05 | 🟠 | FE render | sửa `lockVersion` |
| TM-04-03 | Đã khóa + breach | Bấm Mở khóa | Badge biến mất ngay | Badge không tắt | UAT-CF02-06 | 🟠 | FE render | sửa `unlockVersion` |

### OP-06 — So sánh 2 phiên bản

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|-----|------|----------|
| TM-06-01 | Có ≥2 version mock đã lưu | Bấm So sánh | Overlay 2 line đúng version chọn | Overlay sai version | UAT-CF02-03 | 🟡 | FE render | sửa `compareVersions` |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Mock forecast (weeklyRows) | TM-01-01, TM-02-01 |
| Lock/unlock | TM-04-* |
| Compare | TM-06-01 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-01-01, TM-02-01 | Mở màn, đổi kịch bản, quan sát số liệu |
| TM-04-* | Bấm khóa/mở khóa, quan sát badge — xác nhận KHÔNG có network call/side-effect ngoài màn |
| TM-06-01 | Lưu 2 version, bấm so sánh |

---

## 5. Cách BA/Coder dùng khi task

**Coder sau code:**

- [ ] Chạy TM BA liệt kê
- [ ] Xác nhận TM-04-* không tạo side-effect cross-module
- [ ] Không TM 🔴 fail
