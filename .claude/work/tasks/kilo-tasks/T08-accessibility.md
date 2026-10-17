# T08: ACCESSIBILITY & UX POLISH — 80 VIEWS (RỦI RO THẤP - UI/UX)

**Độ khó:** ⭐⭐ Dễ
**Thời gian:** 45-60 phút
**Mục tiêu:** Thêm aria-label, keyboard nav, focus state, error message cho 80 views.

---

## A11Y CHECKLIST

Mỗi view cần:

1. **aria-label** cho icon button (nút không có text)
2. **aria-label** cho search input
3. **role="region"** cho table wrapper
4. **role="tablist"** cho tabs, **role="tab"** cho mỗi tab
5. **aria-selected="true"** cho tab đang active
6. **Keyboard navigation**: Tab order hợp lý
7. **Focus state**: outline rõ ràng
8. **Empty state message**: khi table trống
9. **Loading state**: khi async data
10. **Error state**: khi fail

## BƯỚC 1: Audit a11y hiện tại

```bash
cd .claude\screens\prototype
echo "=== aria-label count ===" && grep -rln "aria-label" src\views\ 2>/dev/null | wc -l
echo "=== role= count ===" && grep -rln "role=" src\views\ 2>/dev/null | wc -l
echo "=== files with icons ===" && grep -rln "<button.*>[^<]\{0,5\}</button>" src\views\ 2>/dev/null | wc -l
```

## BƯỚC 2: Pattern chuẩn

```html
<!-- Search input -->
<input
  v-model="searchText"
  type="search"
  aria-label="Tìm kiếm"
  placeholder="Tìm kiếm..."
/>

<!-- Icon button -->
<button class="icon-btn" aria-label="Đóng" @click="close">
  <span aria-hidden="true">×</span>
</button>

<!-- Table -->
<div class="table-wrap" role="region" aria-label="Danh sách đơn hàng">
  <table>...</table>
</div>

<!-- Tabs -->
<div class="tabs" role="tablist">
  <button
    class="tab"
    role="tab"
    :aria-selected="active === 'a'"
    @click="active = 'a'"
  >Tab A</button>
</div>

<!-- Empty state -->
<tr v-if="rows.length === 0">
  <td colspan="5" class="empty">Không có dữ liệu</td>
</tr>

<!-- Loading state -->
<div v-if="loading" role="status" aria-live="polite">
  Đang tải...
</div>

<!-- Error state -->
<div v-if="error" role="alert">
  {{ error }}
</div>
```

## BƯỚC 3: Với mỗi view

1. Tìm button không có text → thêm aria-label
2. Tìm input không có label → thêm aria-label
3. Tìm table không có role → thêm role="region" + aria-label
4. Tìm tab không có role → thêm role="tab" + aria-selected
5. Tìm data có thể trống → thêm empty state
6. Tìm async load → thêm loading state

## BƯỚC 4: CSS focus state

```css
button:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

button:focus:not(:focus-visible) {
  outline: none;  /* Remove default for mouse click */
}
```

## BƯỚC 5: Verify

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit  # 0 errors
npx vitest run        # ≥ 46 passed
npx vite build        # PASS
```

## GIỚI HẠN

- **80 views**
- Mỗi view: tối đa **30 dòng a11y sửa**
- KHÔNG thêm library (giữ native HTML)

## GHI KẾT QUẢ

`logs\T08.txt`:
```
Views modified: <N/80>
aria-label added: <N>
role= added: <N>
Empty state added: <N>
Loading state added: <N>
Focus CSS added: yes/no
vue-tsc: 0 errors
vitest: ≥ 46 passed
vite build: PASS
```

**Màn đã OK (T01-T05 PASS) → giờ polish a11y. KHÔNG bỏ qua.**
