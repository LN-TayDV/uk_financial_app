# Responsive — breakpoint & collapse rules

> Canonical rule: [`../RULES.md`](../RULES.md) §5 (RESP-*).

---

## 1. Posture: desktop-first

`uk.fn` là ứng dụng **desktop-first** (mật độ cao cho công việc tài chính).
Chưa có mobile rule chính thức.

**RESP-003 (M):** Không bịa touch target phá desk density. Không tự thêm breakpoint không có bằng chứng nhu cầu.
Khi nào có yêu cầu thật → thêm rule ở đây, **không** vá rải trong màn.

> **Không mâu thuẫn với [`viewport.md`](./viewport.md):** UK viewport review yêu cầu *anatomy* (zones, scroll owner)
> sát ảnh UK — đó là **độ chính màn**, không phải breakpoint policy. Cả hai cùng hướng desktop-first.
> Xem `../RULES.md` §7 **C-05**.

---

## 2. Breakpoint

| Nguyên tắc | Rule |
|------------|------|
| Không hardcode pixel rời rạc | Dùng token / biến, không `max-width: 1400px` lặp lại 30 file |
| Layout fluid trong page | Cột co giãn theo container; **chiều cao grid theo row** (`minRows`/`maxRows`), không theo cha |
| Một scroll owner | Mỗi vùng chính đúng 1 scroll — xem [`../screen/table.md`](../screen/table.md) §4 |
| Ưu tiên registered layout | `app-*-layout` / `app-page-layout` xử lý co giãn, không tự viết `@media` trong màn |
| Mà `align="start"` + `max-width` | Màn grid chính không `stretch` vô hạn |
| Grid chiều cao | `RESP-08` — `minRows: 10, maxRows: 15`; cao theo row, **không** theo cha |

**Cấm** `@media` rải rác trong `view/**` để sửa một vấn đề thuộc grammar → sửa ở layout/SoT.

---

## 3. Collapse

| ID | Rule | Cấp |
|----|------|-----|
| RESP-001 | Collapse phải **giữ hierarchy và luồng quyết định** — không phải xếp dọc mù | M |
| RESP-002 | Khi collapse, phải nêu rõ: cái gì giữ primary · cái gì xuống dưới · cái gì scroll · cái gì ẩn | R |

### Sai

```text
table ‖ chart
      ↓
chart
      ↓
table        ← thứ tự ngẫu nhiên, PRIMARY đổi theo viewport
```

### Đúng

```text
table ‖ chart        (wide)
├─ PRIMARY (giữ primary) + SUPPORTING xuống dưới
└─ scroll owner vẫn 1
```

---

## 4. Viewport-first gate

Viewport đầu phải trả lời: **đang ở đâu · đang làm gì · cần thông tin gì · bước kế tiếp là gì**.
Phải scan quá nhiều vùng để hiểu → **FAIL** (không phụ thuộc kích thước cửa sổ).

---

## 5. Checklist

- [ ] Đây là màn desktop-first, không bịa mobile rule
- [ ] Không `@media` rải rác vá vấn đề thuộc grammar
- [ ] Chiều cao grid theo row, không theo cha
- [ ] Một scroll owner duy nhất
- [ ] Collapse giữ nguyên PRIMARY anchor
- [ ] Đã nêu rõ: giữ / xuống dưới / scroll / ẩn
- [ ] Viewport đầu trả lời được 4 câu
- [ ] Width theo token, không magic number lặp lại
