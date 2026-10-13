# Migration Checkpoint
**Updated:** 2026-10-12
**Master Task:** `C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\tasks\MIGRATE_TO_VUEJS_COMPLETE_SCREEN_PROTOTYPE.md`

## Trạng thái tổng thể
**STATUS: IN_PROGRESS**

## Inventory
- Tổng số HTML: ~75 (từ quét .claude/screens)
- Tổng số Screen ID đã xác minh: 77
- Đã migrate full 3-file pattern: 14 (PFL001, PFL002, ACC001, SEC002, ORD002, ACC101, ACC102 + SYS101-107)
- Pre-existing (Finora-based, cần review lại): HOM001, SEC001, ORD001, SET001-004
- Chưa bắt đầu: ~52

## Danh sách đã hoàn thành (thực sự từ HTML source)

| Screen ID | Module Path | Status | Notes |
|-----------|-------------|--------|-------|
| PFL001 | view/pfl/001/a | PASS | index.vue + pfl001.vm.ts + pfl001.style.css; build PASS |
| PFL002 | view/pfl/002/a | PASS | Full 5-tab portfolio detail; build PASS |
| ACC001 | view/acc/001/a | PASS | Cash flow movements + 3 ALGOs, SVG charts; build PASS |
| SEC002 | view/sec/002/a | PASS | Security detail VNM, 4 tabs, watchlist toggle; build PASS |
| ORD002 | view/ord/002/a | PASS | Order detail ORD-001, progress bar, fills table; build PASS |
| ACC101 | view/acc/101/a | PASS | Account settings, dirty state, INV-SET-003 warning; build PASS |
| ACC102 | view/acc/102/a | PASS | Transaction detail GD-001, INV-TXN-V-004 reconciliation, timeline; build PASS |
| **SYS101** | view/sys/101/a | **PASS** | Company settings + BCTC form, MST validation, 3 sections; build PASS |
| **SYS102** | view/sys/102/a | **PASS** | Tax rate model, WACC/VAT settings; build PASS |
| **SYS103** | view/sys/103/a | **PASS** | Bank accounts list, default account select; build PASS |
| **SYS104** | view/sys/104/a | **PASS** | Permission matrix, role×screen, click to cycle; build PASS |
| **SYS105** | view/sys/105/a | **PASS** | Analysis period wire block, filters; build PASS |
| **SYS106** | view/sys/106/a | **PASS** | Locale settings full impl, live preview, validation, toast; build PASS |
| **SYS107** | view/sys/107/a | **PASS** | Language & format wire, placeholder; build PASS |
| **ACC003** | view/acc/003/a | **PASS** | Cash flow export modal, 4 states (idle/generating/success/error), format radio, date range, spinner |
| **ACC005** | view/acc/005/a | **PASS** | Cash flow description code catalogue, master-detail CRUD, 10 items, confirm dialog, toast, pagination |
| **ORD002B** | view/ord/002/b | **PASS** | Order create form, BUY/SELL toggle, MARKET/LIMIT, stock autocomplete, fee calc, summary panel, submit state |

## ScreenTemplate.vue
**CREATED:** `src/views/screens/ScreenTemplate.vue`
- Wrap mỗi screen với AppSidebar + AppHeader + content slot
- Props: `screenId`, `title`
- **BLOCKER FIX:** ~75 views import `@/views/screens/ScreenTemplate.vue` — build trước đây FAILED với `error TS2307` — GIỜ ĐÃ PASS

## Cấu trúc file (3-file pattern)

| Pattern | Ví dụ | Ghi chú |
|---------|--------|---------|
| `index.vue` | view/sec/002/a/index.vue | Entry file — router import `@/views/{ctx}/{num}/{var}/index.vue` |
| `{screen}.vm.ts` | sec002.vm.ts | Logic, i18n vi/en, types, mock data, actions |
| `{screen}.style.css` | sec002.style.css | Styles copy từ HTML source, scoped dưới `.{screen}` class |

**QUY ƯỚC (user-confirmed):** Entry file luôn là `index.vue` — KHÔNG đặt tên `{screen}.vue`.
Router giữ nguyên pattern: `const SEC002 = () => import('@/views/sec/002/a/index.vue')`.

## SYS101-107 Chi tiết

### SYS101 — Doanh nghiệp & BCTC (view/sys/101/a)
- `index.vue` + `sys101.vm.ts` + `sys101.style.css`
- 3 sections: Thông tin pháp lý, Thông tư BCTC, Thông tin liên hệ
- Validation MST (10 hoặc 13 chữ số)
- Dirty state với confirm dialog
- i18n vi/en đầy đủ

### SYS102 — Thuế suất Mô hình (view/sys/102/a)
- `index.vue` + `sys102.vm.ts` + `sys102.style.css`
- Tax rate, VAT method, VAT period settings
- Simple form với dirty state

### SYS103 — Ngân hàng (view/sys/103/a)
- `index.vue` + `sys103.vm.ts` + `sys103.style.css`
- Bank account list với default badge
- Default account selector

### SYS104 — Phân quyền (view/sys/104/a)
- `index.vue` + `sys104.vm.ts` + `sys104.style.css`
- Permission matrix: 7 screens × 4 roles
- Click để cycle edit/view/none
- Role icons với color coding

### SYS105 — Kỳ phân tích & báo cáo (view/sys/105/a)
- `index.vue` + `sys105.vm.ts` + `sys105.style.css`
- Wire block hiển thị spec
- Placeholder cho full implementation

### SYS106 — Cài đặt Ngôn ngữ & Địa phương (view/sys/106/a)
- `index.vue` + `sys106.vm.ts` + `sys106.style.css`
- **Full implementation từ HTML source**
- 4 sections: Locale Identity, Date Format, Number Format, Currency Format
- Live preview panel (sticky)
- Validation: separator conflict, ISO 4217 symbol
- Toast notification
- Error banner
- Dirty state với Save/Cancel buttons

### SYS107 — Ngôn ngữ & định dạng (view/sys/107/a)
- `index.vue` + `sys107.vm.ts` + `sys107.style.css`
- Wire block placeholder
- Readonly MVP display

## UI Library
**Status:** USING CSS FROM HTML SOURCE + CUSTOM STYLES
- Lấy trực tiếp CSS variables từ HTML mock, scope dưới `.{screen}` class (vd `.sys106`)
- CSS vars đặt trong `.{screen}` selector, KHÔNG dùng `:root` (tránh xung đột)
- Không có UI library bên ngoài; charts = inline SVG tự tính toán

## Kiểm thử
- Build: **PASS** (vue-tsc --noEmit && vite build, 1.73s)
- TypeScript: **PASS** (noUnusedLocals strict)
- Runtime: **NOT TESTED**

## Lỗi còn tồn tại
1. ~52 screens chưa migrate (ACC/ANL/APA → CAS/CFN/DAT → FRM/GOV/SET/TAX/TSX/UID/PFL variants)
2. Pre-existing views (APA/CAS/CFN/DAT/FRM/GOV/TAX/TSX/UID/SET/ANL/HOM/SEC001/ORD001) — thiếu vm.ts + style.css hoặc cần migrate lại theo 3-file pattern
3. HTML @import còn lại chỉ nằm trong uk.vue (production, ngoài scope cho phép)

## Sass deprecation — ĐÃ FIX (2026-10-12)
- `vite.config.ts`: thêm `css.preprocessorOptions.scss.api: 'modern'` (bỏ legacy-js-api warnings)
- `App.vue`: `@import` → `@use '@/assets/styles/global.scss'` (global.scss là plain CSS, an toàn)
- Build stderr giờ sạch: 0 deprecation/error

## HTML đã xóa
**NONE** - Chưa xóa HTML nào (chỉ xóa sau khi Vue view đạt acceptance criteria)

## Bước tiếp theo (theo thứ tự ưu tiên)
1. ~~SYS101-SYS107~~ ✅ ĐÃ XONG
2. ~~ACC003/ACC005~~ ✅ ĐÃ XONG
3. ~~ScreenTemplate.vue~~ ✅ ĐÃ XONG (blocker fix)
4. Review pre-existing views → tạo vm.ts + style.css đầy đủ
5. Continue: ORD002B → ANL/APA → CAS/CFN/DAT → FRM/GOV/SET/TAX/TSX/UID/PFL variants
6. Final build + xóa HTML mocks sau acceptance

## Build Status
**✓ BUILD PASS** (npm run build → 0 TypeScript errors, 0 deprecation warnings)
- Trước: `error TS2307: Cannot find module '@/views/screens/ScreenTemplate.vue'` — ~75 files
- Sau: `✓ built in 2.26s` — 0 errors

**Note:** Nếu VS Code hiển thị `TS2307: Cannot find module '@/views/.../index.vue'` mà CLI build PASS → false positive từ VS Code Language Service cache. Fix bằng `Ctrl+Shift+P` → "TypeScript: Restart TS Server" hoặc reload window.

## Quy tắc cần nhớ khi tiếp tục

1. **3-file pattern:** `index.vue` (entry) + `{screen}.vm.ts` + `{screen}.style.css`
2. **Entry file:** `index.vue` — router import sẵn, KHÔNG cần đổi router khi migrate
3. **Screen ID format:** `{CONTEXT}{NUMBER}{SECTION}` không có dấu gạch ngang
4. **Module path:** `view/{context}/{number}/{variant}`
5. **Data source:** Luôn đọc HTML source trong `.claude/screens/{CONTEXT}/{NUMBER}/{VARIANT}/{screen}-{number}.html`
6. **i18n:** Lấy từ `i18nData` object trong HTML script (vi/en), key `{SCREEN}_{n}`
7. **Mock data:** Lấy từ `DomainDataSource` trong HTML script
8. **Styles:** Copy CSS từ HTML `<style>` block vào `{screen}.style.css`, prefix `.{screen}`
9. **Build:** `npm run build` trong `.claude/screens/prototype` sau mỗi screen
10. **PowerShell:** dùng `;` thay vì `&&`
11. **ScreenTemplate import:** `@/views/screens/ScreenTemplate.vue` (KHÔNG phải `@/components/`)
12. **goBack pattern:** dùng `useRouter()` trong `<script setup>` của index.vue, KHÔNG gọi router ở module scope vm.ts
13. **TypeScript strict:** KHÔNG dùng unused imports/vars, phải khai báo type rõ ràng

## Checkpoint cũ (để tham khảo)
File: `CHECKPOINT.md` (cũ)
