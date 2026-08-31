# fn-cfo-011 — Ma trận test theo thao tác màn hình

> **BA + Coder dùng chung** — vì chưa có backend, mọi test ở đây là **FE-only**: render đúng
> field/layout theo business-analysis.md, KHÔNG phải test tính đúng nghiệp vụ (số liệu là copy nguyên
> từ Excel, không có logic tính toán nghiệp vụ để test).
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Xem bảng lịch sử gọi vốn + Exit scenario | — | P-02 render đúng số liệu Excel |
| OP-03 | Xem banner/ghi chú ngữ cảnh | — | P-03 render cảnh báo |
| OP-05 | Xuất Excel / ? Build-up / → CFO-09 | tương ứng BA §2.6 | P-04 mock action / điều hướng thật |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-01-01 | Mock đủ field BA §2.1 | Mở màn | Hiển thị đủ 4 KPI card + 2 bảng | Thiếu field | 🟠 | FE render |

### OP-02 — Bảng số liệu

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-02-01 | Bảng lịch sử gọi vốn 4 dòng | Xem bảng | Khớp CHÍNH XÁC business-analysis.md §2.2 (từng ô $, %, cổ phần) | Số liệu lệch Excel | 🔴 | FE render |
| TM-02-02 | Bảng Exit scenario 5 dòng | Xem bảng | Khớp CHÍNH XÁC §2.3, dòng Tổng = $2.580.679/100%/$25.025.373/9,70x | Số liệu lệch Excel | 🔴 | FE render |
| TM-02-03 | 4 KPI card | Xem KPI | Tổng vốn=$2.580.679, Định giá vòng 2=$10.333.757, Sở hữu sáng lập=55,46%, ROI Exit=9,70x | Sai công thức/copy | 🟠 | FE render |

### OP-03 — Ghi chú ngữ cảnh (⚠️ quan trọng nhất)

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-03-01 | Mở màn | Xem banner đầu trang | Có dòng "USD, thời điểm sáng lập — không quy đổi VNĐ, không phản ánh định giá công ty hiện tại" | Thiếu banner | 🔴 | FE render |
| TM-03-02 | Xem mục Exit (bảng + KPI liên quan) | Xem | Có nhãn "(giả định)" đi kèm mọi chỗ nhắc Exit | Thiếu nhãn | 🔴 | FE render |

### OP-05 — Action chính

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-05-01 | Đang mở màn | Bấm "→ Xem Cổ tức/Phát hành" | Điều hướng `CFO009_A` thật | Điều hướng sai/no-op | 🟡 | FE render |
| TM-05-02 | Đang mở màn | `git diff --stat` sau khi code | Chỉ 3 file mới dưới `view/cfo/011/a/` | File khác bị sửa ngoài phạm vi | 🔴 | Git diff check |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Mock data VM (bảng số liệu) | TM-01-*, TM-02-* |
| Banner/ghi chú | TM-03-* |
| Điều hướng | TM-05-01 |
| Bất kỳ sửa nào | **TM-05-02 (git diff check) — luôn chạy cuối cùng** |

---

## 4. Cách BA/Coder dùng khi task

**BA §9 thêm:**

```markdown
- OP liên quan: OP-0X
- TM regression: TM-xx
- Risk ID: R-FN-CFO-011-xx
```

**Coder sau code:**

- [ ] Chạy TM BA liệt kê (manual — chưa có Gradle task riêng)
- [ ] **Bắt buộc chạy TM-05-02 (`git diff --stat` chỉ có 3 file mới)**
- [ ] Không TM 🔴 fail
