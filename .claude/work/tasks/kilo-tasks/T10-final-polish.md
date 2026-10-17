# T10: FINAL POLISH & VERIFY — 80 VIEWS (RỦI RO THẤP - UI/UX + DOMAIN)

**Độ khó:** ⭐⭐ Dễ
**Thời gian:** 45-60 phút
**Mục tiêu:** Polish cuối cùng, verify toàn bộ, tạo evidence summary.

---

## BỨC TRANH

Sau T01-T09, prototype đã:
- 0 TypeScript errors
- i18n đầy đủ
- Test coverage cơ bản
- Layout chuẩn
- FKB integrated
- UI tokens thống nhất
- A11y cơ bản
- FKB formulas ở views quan trọng

T10 là polish cuối:
1. **Responsive check** (mobile/tablet)
2. **Empty state đẹp** (icon + message + action)
3. **Loading skeleton** (khi async)
4. **Toast notification** (success/error feedback)
5. **Final evidence report**

## BƯỚC 1: Responsive check

```bash
cd .claude\screens\prototype
# Check xem có media queries không
grep -rl "@media" src\views\ 2>/dev/null | wc -l
```

Cho mỗi view list/table:
- Thêm `@media (max-width: 768px)` cho mobile
- Stack filter toolbar vertically
- Ẩn bớt cột (chỉ hiện cột quan trọng nhất)

```css
@media (max-width: 768px) {
  .toolbar { flex-direction: column; align-items: stretch; }
  .table th:nth-child(n+4), .table td:nth-child(n+4) { display: none; }
}
```

## BƯỚC 2: Empty state đẹp

```html
<div v-if="rows.length === 0" class="empty-state">
  <div class="empty-icon" aria-hidden="true">📭</div>
  <h3>Không có dữ liệu</h3>
  <p>Thử thay đổi bộ lọc hoặc tạo mới</p>
  <button class="btn btn--primary" @click="clearFilters">Xóa bộ lọc</button>
</div>
```

## BƯỚC 3: Loading skeleton

```html
<div v-if="loading" class="skeleton" aria-busy="true" aria-live="polite">
  <div v-for="i in 5" :key="i" class="skeleton-row" />
</div>
```

```css
.skeleton-row {
  height: 40px;
  background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
  background-size: 200% 100%;
  animation: skeleton 1.5s infinite;
  margin-bottom: 8px;
  border-radius: 4px;
}

@keyframes skeleton {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

## BƯỚC 4: Toast composable

Tạo `src/composables/useToast.ts` (nếu chưa có):

```typescript
import { ref } from 'vue'

interface Toast {
  id: number
  type: 'success' | 'error' | 'warning' | 'info'
  message: string
  duration: number
}

const toasts = ref<Toast[]>([])
let nextId = 1

export function useToast() {
  function show(message: string, type: Toast['type'] = 'info', duration = 3000) {
    const id = nextId++
    toasts.value.push({ id, type, message, duration })
    setTimeout(() => {
      toasts.value = toasts.value.filter(t => t.id !== id)
    }, duration)
  }
  
  return {
    toasts,
    success: (msg: string) => show(msg, 'success'),
    error: (msg: string) => show(msg, 'error', 5000),
    warning: (msg: string) => show(msg, 'warning'),
    info: (msg: string) => show(msg, 'info'),
  }
}
```

Add vào App.vue (nếu có):
```html
<TransitionGroup name="toast" tag="div" class="toast-container">
  <div
    v-for="t in toasts"
    :key="t.id"
    :class="['toast', `toast--${t.type}`]"
    role="alert"
  >
    {{ t.message }}
  </div>
</TransitionGroup>
```

## BƯỚC 5: Final verification

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit > ..\..\work\tasks\kilo-tasks\logs\T10-tsc.txt 2>&1
npx vitest run > ..\..\work\tasks\kilo-tasks\logs\T10-vitest.txt 2>&1
npx vite build > ..\..\work\tasks\kilo-tasks\logs\T10-build.txt 2>&1
```

## BƯỚC 6: Final evidence summary

Tạo `logs/T10-evidence.txt`:

```
=== FINAL EVIDENCE — SAU 10 TASKS ===

=== STATIC CHECKS ===
vue-tsc: <0 errors>
vitest: <X tests passed>
vite build: <PASS/FAIL with details>

=== TỔNG KẾT THEO 80 VIEWS ===
Type errors fixed: <N>
i18n keys added: <N>
console.log removed: <N>
Tests added: <N>
Layouts standardized: <N>
FKB metrics integrated: <N>
FKB formulas applied: <N>
CSS variables unified: <N>
A11y attributes added: <N>
Empty states: <N>
Loading skeletons: <N>
Toast notifications: yes/no

=== KẾT QUẢ ===
Tất cả 80 views: OK
FKB integrated: 22 views
Production build: PASS
Test coverage: <N> tests
```

## GIỚI HẠN

- 80 views polish (chỉ những view **chưa có** các tính năng trên)
- Tối đa **30 dòng sửa** mỗi view
- KHÔNG thêm view mới
- KHÔNG sửa logic

## GHI KẾT QUẢ

`logs\T10.txt`:
```
Responsive breakpoints: <N>
Empty states added: <N>
Loading skeletons: <N>
Toast composable: yes/no
Final vue-tsc: 0 errors
Final vitest: <N> passed
Final vite build: PASS
Evidence file: logs/T10-evidence.txt
```

**Đây là task cuối. Sau task này, prototype đạt mức "production-ready prototype".**
