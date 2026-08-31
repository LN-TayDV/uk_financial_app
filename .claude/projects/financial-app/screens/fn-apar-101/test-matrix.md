# fn-apar-101 — Ma trận test theo thao tác màn hình

> **BA + Coder dùng chung** — vì chưa có backend, mọi test ở đây là **FE-only**: render đúng
> field/layout theo SPEC.md, KHÔNG phải test tính đúng nghiệp vụ (chưa có logic thật để test).
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Đổi tab (Hạn mức / Chuẩn aging) | `setTab()` | P-02 tab switch |
| OP-05 | Sửa/Thêm/Lưu/Hủy đối tác | tương ứng BA §2.5 | P-03 mock CRUD |
| OP-07 | Empty state | — | P-05 empty state |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-01-01 | Mock đủ field BA §2.1 | Mở màn | Hiển thị đủ field/control theo SPEC §5 | Thiếu field | 🟠 | FE render |
| TM-01-02 | 9 đối tác (5 KH + 4 NCC) | Mở màn | Tên khớp `data004.a.vm.ts`, không lệch chữ | Tên lệch nguồn | 🔴 | FE render |

### OP-02 — Đổi tab

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-02-01 | Đang ở tab "Hạn mức đối tác" | Bấm tab "Chuẩn aging" | Chỉ 1 panel hiện — không hiện cả 2 cùng lúc | Bug "Tier 0" | 🔴 | FE render |

### OP-05 — CRUD

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-05-01 | Chọn 1 dòng đối tác | Bấm "Sửa" | Form nạp đúng dữ liệu dòng đó | Sai field/không nạp | 🟡 | FE render |
| TM-05-02 | Đang sửa | Bấm "Lưu" | Grid cập nhật đúng giá trị mới | Không cập nhật/field sai | 🟡 | FE render |
| TM-05-03 | Bấm "Thêm đối tác" | Điền form mới | Dòng mới thêm vào grid | Không thêm/field rỗng | 🟡 | FE render |

### OP-07 — Empty state

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-07-01 | Mock rỗng | Mở màn | Empty state đúng copy SPEC §10 | Thiếu link/copy sai | 🟡 | FE render |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Mock data VM (đối tác) | TM-01-* |
| Tab switch | TM-02-01 |
| CRUD | TM-05-* |
| Empty state | TM-07-01 |

---

## 4. Cách BA/Coder dùng khi task

**BA §9 thêm:**

```markdown
- OP liên quan: OP-0X
- TM regression: TM-xx, TM-yy
- Risk ID: R-FN-APAR-101-xx
```

**Coder sau code:**

- [ ] Chạy TM BA liệt kê (manual — chưa có Gradle task riêng)
- [ ] Không TM 🔴 fail
