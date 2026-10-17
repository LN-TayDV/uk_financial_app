# T17: ADD CHECKBOX + BULK ACTIONS TỚI ORD-001

**Độ khó:** ⭐⭐⭐⭐ Khá khó
**Thời gian:** 25-35 phút
**Yêu cầu:** T14 PASS
**Mục tiêu:** Thêm cơ chế selection + bulk action cho ORD-001.

---

## NHIỆM VỤ

File: `src/views/ord/001/a/index.vue` + `ord001.vm.ts`

### Thêm vào

1. **Cột checkbox đầu table** (chỉ khi có selection logic)
2. **State**:
   ```typescript
   const selectedOrderIds = ref<Set<string>>(new Set())
   ```
3. **Computed**:
   - `hasSelection` = selectedOrderIds.size > 0
   - `isAllSelected` = filteredOrders.every(o => selectedOrderIds.has(o.id))
4. **Methods**:
   - `toggleOrder(id)` — add/remove from set
   - `toggleAll()` — select all / deselect all
   - `clearSelection()` — reset
5. **Toolbar** (khi `hasSelection`):
   - "Bulk cancel" button
   - "Bulk export" button
   - "X đã chọn" label
6. **Confirmation modal** trước khi bulk cancel (dùng pattern APA nếu có)

### Bước 1: Đọc file hiện tại

```bash
cd .claude\screens\prototype
cat src/views/ord/001/a/ord001.vm.ts
cat src/views/ord/001/a/index.vue
```

### Bước 2: Đọc pattern APA (nếu có)

Tìm file APA có modal confirm để copy pattern:
```bash
grep -rl "confirm\|modal" src/views/apa 2>/dev/null
```

### Bước 3: Implement

Thêm vào `ord001.vm.ts`:
```typescript
export const selectedOrderIds = ref<Set<string>>(new Set())
export const hasSelection = computed(() => selectedOrderIds.value.size > 0)

export function toggleOrder(id: string): void {
  const set = selectedOrderIds.value
  if (set.has(id)) set.delete(id)
  else set.add(id)
  // trigger reactivity
  selectedOrderIds.value = new Set(set)
}

export function toggleAll(orderIds: string[]): void {
  const allSelected = orderIds.every(id => selectedOrderIds.value.has(id))
  if (allSelected) {
    selectedOrderIds.value = new Set()
  } else {
    selectedOrderIds.value = new Set(orderIds)
  }
}

export function clearSelection(): void {
  selectedOrderIds.value = new Set()
}

export function bulkCancel(): void {
  // TODO: implement when backend available
  // For now: log + clear
  console.warn('Bulk cancel:', [...selectedOrderIds.value])
  clearSelection()
}
```

Thêm vào `index.vue`:
- Checkbox ở header (select all)
- Checkbox ở mỗi row
- Bulk action buttons trong toolbar (chỉ hiện khi `hasSelection`)

### Bước 4: Verify

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit  # 0 errors
npx vitest run       # 46 passed (KHÔNG giảm)
npx vite build       # PASS
```

### Bước 5: Nếu có preview

Mở `/view/ord/001/a`, check 1 row → toolbar hiện bulk actions, click "Select all" → tất cả selected.

## GIỚI HẠN

- **1 file** chính + 1 vm file
- KHÔNG thêm bulk action backend (chưa có)

## GHI KẾT QUẢ

`logs\T17.txt`:
```
Files modified:
  - src/views/ord/001/a/index.vue
  - src/views/ord/001/a/ord001.vm.ts
Selection state: Set<string>
Methods added: toggleOrder, toggleAll, clearSelection, bulkCancel
vue-tsc: 0 errors
vitest: 46 passed
vite build: PASS
```

**KHÔNG sửa layout khác. CHỈ ORD-001. KHÔNG touch APA/CAS/CFN.**
