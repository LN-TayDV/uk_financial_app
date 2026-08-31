# fn-apar-002 — Ma trận test theo thao tác màn hình

> **BA + Coder dùng chung** — vì chưa có backend, mọi test ở đây là **FE-only**: render đúng
> field/layout theo SPEC.md, KHÔNG phải test tính đúng nghiệp vụ (chưa có logic thật để test).
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Chip bucket AP | `setBucketFilter()` | P-02 filter client |
| OP-05 | Xuất lịch / Đưa vào CF-02 / Mở DATA | tương ứng BA §2.5 | P-03 mock action / điều hướng thật |
| OP-07 | Empty state | — | P-05 empty state |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-01-01 | Mock đủ field BA §2.1 | Mở màn | Hiển thị đủ field/control theo SPEC §5 | Thiếu field | 🟠 | FE render |
| TM-01-02 | AP khớp `data004.a.vm.ts` | Mở màn | Tổng phải trả = 45 tỷ ₫, 4 dòng aging đúng bucket | Số liệu lệch nguồn | 🔴 | FE render |
| TM-01-03 | Lịch 7 ngày | Mở màn | "Đến hạn 7 ngày" = 18 tỷ ₫ (chỉ INV-AP-2026-201) | Sai cửa sổ ngày | 🟠 | FE render |
| TM-01-04 | Tiết kiệm CK sớm | Mở màn | Tổng = 630 triệu ₫ (2%+1,5%+1%+0% theo `fn-apar-101`) | Sai % nguồn | 🟡 | FE render |

### OP-02 — Chip bucket

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-02-01 | Đang xem Grid aging AP đủ 5 bucket | Bấm chip `>90` | Chỉ hiện dòng PD90P (INV-AP-2026-140) | Filter sai/không lọc | 🟡 | FE render |

### OP-05 — Action chính

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-05-01 | Đang mở màn | Bấm "Mở DATA" | Điều hướng `DATA004_A` thật | Điều hướng sai/no-op | 🟡 | FE render |
| TM-05-02 | Đang mở màn | Bấm "Đưa vào giả định CF-02" | Confirm rồi điều hướng `CF002_A` thật | Điều hướng sai/no-op | 🟡 | FE render |

### OP-07 — Empty state

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-07-01 | Mock rỗng | Mở màn | Empty state đúng copy SPEC §10 | Thiếu link/copy sai | 🟡 | FE render |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Mock data VM (AP/DPO/%CK) | TM-01-* |
| Chip/filter | TM-02-01 |
| Điều hướng | TM-05-* |
| Empty state | TM-07-01 |

---

## 4. Cách BA/Coder dùng khi task

**BA §9 thêm:**

```markdown
- OP liên quan: OP-0X
- TM regression: TM-xx, TM-yy
- Risk ID: R-FN-APAR-002-xx
```

**Coder sau code:**

- [ ] Chạy TM BA liệt kê (manual — chưa có Gradle task riêng)
- [ ] Không TM 🔴 fail
