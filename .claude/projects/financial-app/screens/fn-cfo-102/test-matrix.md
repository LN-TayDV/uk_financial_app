# fn-cfo-102 — Ma trận test theo thao tác màn hình

> **BA + Coder dùng chung** — vì chưa có backend, mọi test ở đây là **FE-only**: render đúng
> field/layout theo SPEC.md, KHÔNG phải test tính đúng nghiệp vụ (chưa có logic thật để test).
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` | P-01 render mock |
| OP-02 | Đổi tab/bộ lọc/kỳ (nếu có) | `selectTab()`/`applyFilter()` | P-02 filter client |
| OP-05 | Action chính (theo BA §2.3) | tương ứng BA §2.3 | P-03 mock action |
| OP-07 | Empty state | — | P-05 empty state |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-01-01 | Mock đủ field BA §2.1 | Mở màn | Hiển thị đủ field/control theo SPEC §5 | Thiếu field | 🟠 | FE render |
| TM-01-02 | Mock đủ dữ liệu (BA §10) | Mở màn | Số liệu khớp SPEC §4 wireframe + cross-reference BA §10 | Sai field/label/số liệu lệch màn khác | 🟡 | FE render |

### OP-05 — Action chính

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-05-01 | Đang xem màn | Bấm nút hành động chính (BA §2.3) | Xử lý đúng theo mock, đúng field | Sai field/logic mock | 🟡 | FE render |

### OP-07 — Empty state

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-07-01 | Mock rỗng | Mở màn | Empty state đúng copy SPEC §10 | Thiếu link/copy sai | 🟡 | FE render |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Mock data VM | TM-01-* |
| Empty state | TM-07-01 |
| Action chính | TM-05-01 |

---

## 4. Cách BA/Coder dùng khi task

**BA §9 thêm:**

```markdown
- OP liên quan: OP-0X
- TM regression: TM-xx, TM-yy
- Risk ID: R-FN-CFO-102-xx
```

**Coder sau code:**

- [ ] Chạy TM BA liệt kê (manual — chưa có Gradle task riêng)
- [ ] Không TM 🔴 fail
