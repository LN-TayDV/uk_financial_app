# Accessibility & state

> Canonical rule: [`../RULES.md`](../RULES.md) §2 (A11Y) + §4 (IX).

---

## 1. Nguyên tắc

UI tài chính mật độ cao → accessibility **không được** là lý do phá desk density.
Nó là **điều kiện chấp nhận được**, không phải phép tắc đánh đổi.

---

## 2. A11Y-001 — Không chỉ dựa vào màu (P0)

Mọi tín hiệu **pos / neg / warn / critical / selected** phải có **một** kênh thứ hai:

```text
màu  +  (ký hiệu ↑↓ | dấu +/− | icon | nhãn chữ | underline)
```

Áp dụng cho: KPI card · ô bảng · badge trạng thái · biến động · khoản vay/quỹ · giá tăng/giảm.
Ngoại lệ: màu nền bảng zebra mang tính **trang trí**, không mang nghĩa → OK.

---

## 3. A11Y-002 — Nhãn & caption (P1)

- **Metric card:** phải có label, không chỉ số trần.
- **Chart:** caption nêu **câu hỏi được trả lời**, không mô tả hình dạng.
  Sai: *"Biểu đồ cột xanh"*. Đúng: *"Doanh thu theo quý — quý nào giảm?"*
- **Bảng:** header cột đủ ngữ nghĩa; cột rỗng cần nhãn "—" kèm nghĩa, không để trống trơn.

---

## 4. A11Y-003 — Keyboard & focus

Chi tiết: [`../implementation/interaction.md`](../implementation/interaction.md). Tóm tắt:

| ID | Rule |
|----|------|
| R-ix-01 | Composite = **1** Tab stop; mũi tên bên trong; **cấm** `tabindex>0` |
| R-ix-02 | Dùng `:focus-visible`, **không** chỉ `:focus` |
| R-ix-03 | Button: Enter + Space · Link: Enter · click = handler chính |
| R-ix-06 | Focus: dialog trap/restore · đổi tab không nhảy chrome |
| R-ix-07 | Mọi click-action phải keyboard được (trừ ADR gesture) |

---

## 5. A11Y-004 — Trạng thái bắt buộc (M)

Mọi **vùng chính** phải có đủ 4 trạng thái:

```text
EMPTY      → có hướng dẫn + bước kế tiếp, KHÔNG chiếm cực lớn
LOADING    → qua useAjax().loading, KHÔNG overlay tự chế
ERROR      → qua dialog / StatusMessage, KHÔNG banner full-width cắt toolbar
DISABLED   → chữ vẫn đọc được (forms-shim.scss) — KHÔNG làm mờ tới mất contrast
```

**In-content warning** (`#alert` / `c-error`) dùng cho lỗi cục bộ theo ngữ pháp warning/alert.
Lỗi cần quyết định → dialog.

---

## 6. States của control (R-ix-04)

```text
rest · hover · focus-visible · active · disabled · loading · inactive
```

- **`loading` ≠ `disabled`** — loading vẫn cho đọc label; disabled thì không.
- Vùng grid/detail rỗng dùng **light empty** ("Chọn một dòng…"), không panel trống khổng lồ (vi phạm `SPACE-011`).

---

## 7. Pre-commit checklist

- [ ] Tín hiệu màu có kênh thứ hai
- [ ] Metric có label; chart có caption câu hỏi
- [ ] Composite 1 Tab stop; `:focus-visible` có hiệu ứng nhìn thấy
- [ ] Vùng chính có đủ empty / loading / error / disabled
- [ ] Focus trả về đúng chỗ sau khi đóng dialog
- [ ] Không dùng màu đơn độc để nêu pos/neg/status
