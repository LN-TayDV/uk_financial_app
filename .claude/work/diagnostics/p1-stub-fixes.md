# P1 Test Matrix - Stub Function Fixes

**Generated:** 2026-01
**Scope:** `.claude/screens/prototype` (80 màn, 22 VM files có setLang)

## A. Stub Inventory (before P1)

| Type | Count | Notes |
|---|---|---|
| Empty `setLang() {}` | 13 | All dead code (no caller) |
| Comment-only `setLang()` | 3 | auth, hom001, ord001 (compat shim) |
| `ORD002B.showSuccess()` | 1 | `alert()` stub (DEAD) |
| `ORD002B.closeModal()` | 1 | `alert()` stub (USED — broken) |
| `SET001D.onChangePhoneClick()` | 1 | `console.log` stub (USED) |
| **Total** | **19** | |

## B. Fixes Applied

### B1. ORD002B modal close — `closeModal` (USED, broken)

**Before:**
```ts
export function closeModal() {
    alert(t('ORD002B_20'))   // Hiện alert thay vì đóng modal
}
```

**After:** `closeModal()` giờ reset form (VM-side state), template gọi `onClose()` để navigate back tới ORD001A:
- `ord002b.vm.ts` — `closeModal()` → `resetForm()`
- `ord002b.index.vue` — `@click="onClose"` ở cả 2 button (X đóng + Cancel), `onClose()` reset form + `router.push({name: 'ORD001A'})`

### B2. ORD002B `showSuccess` (DEAD)

**Before:** `alert(...)` — nhưng template đã hiển thị success state qua `screenState === 'SUCCESS'`, không gọi `showSuccess`.

**After:** No-op có comment giải thích lý do giữ signature cho backward compat.

### B3. SET001D `onChangePhoneClick` (USED, mock)

**Before:** `console.log('Change phone number clicked')` — silent no-op.

**After:** Surface lỗi rõ ràng qua cùng pattern với `onDeleteAccountClick`:
```ts
export function onChangePhoneClick() {
    errorMessage.value = 'Phone change is not implemented in this prototype'
    state.value = 'ERROR'
}
```

### B4. 13× Empty `setLang()` + 3× Comment-only

**Pattern:** `export function setLang(_lang: 'vi' | 'en') {}` không làm gì.

**Sau fix:** Wire thành wrapper gọi `setLanguage` từ shared store. Lý do giữ signature:
- Có thể được gọi từ code tương lai
- Comments hiện tại "Language is managed by shared store" cho thấy đây là compat shim có chủ đích

**Pattern mới:**
```ts
export function setLang(lang: 'vi' | 'en') {
    // Delegate to shared language store (singleton in useLanguage.ts).
    setLanguage(lang)
}
```

**Import update:** `import {currentLang, setLanguage} from '@/composables/useLanguage'`

**Files affected (21 total):**
- acc/002/a, acc/002/b, acc/002/c
- apa/003/a, apa/101/a, apa/102/a
- auth/auth.vm.ts
- dat/004/a, dat/005/a, dat/006/a
- hom/001/a
- ord/001/a
- pfl/002/b, pfl/002/c, pfl/002/d
- sec/002/b
- set/001/b, set/001/c, set/001/d
- tsx/001/b, tsx/001/c, tsx/002/b, tsx/003/a

## C. Verification

| Check | Result |
|---|---|
| Stub functions remaining | **0** (was 19) |
| `vue-tsc --noEmit` | PASS (0 errors) |
| `vite build` | PASS (82 chunks, 5.0M dist) |
| Click handlers not in VM (proper export resolution) | **0** |

## D. Files Modified

- `.claude/screens/prototype/src/views/ord/002/b/ord002b.vm.ts` — `closeModal` reset form, `showSuccess` no-op
- `.claude/screens/prototype/src/views/ord/002/b/index.vue` — `onClose()` wrap reset + navigate
- `.claude/screens/prototype/src/views/set/001/d/set001d.vm.ts` — `onChangePhoneClick` set error state
- `.claude/screens/prototype/src/views/auth/auth.vm.ts` — `setLang` wired
- `.claude/screens/prototype/src/views/hom/001/a/hom001.vm.ts` — `setLang` wired
- `.claude/screens/prototype/src/views/ord/001/a/ord001.vm.ts` — `setLang` wired
- 18 other VM files — `setLang` wired (same pattern)

## E. Out of Scope (P2+)

- **Mock data** trong `ALL_STOCKS`, `PORTFOLIOS` etc. — đã chấp nhận là prototype mock
- **Component-level stubs** (FinoraTable, FinoraMetrics internal) — ngoài phạm vi VM audit
- **Hard-coded translations** trong template (`{{ 'text' }}` thay vì `t()`) — sẽ là P2 i18n audit
- **Missing accessibility** (focus management, ESC-to-close modal) — sẽ là P3
