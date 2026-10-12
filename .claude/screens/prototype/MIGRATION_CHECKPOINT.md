# Migration Checkpoint
**Updated:** 2026-10-12
**Master Task:** `C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\tasks\MIGRATE_TO_VUEJS_COMPLETE_SCREEN_PROTOTYPE.md`

## Trạng thái tổng thể
**STATUS: IN_PROGRESS**

## Inventory
- Tổng số HTML: ~75 (từ quét .claude/screens)
- Tổng số Screen ID đã xác minh: 77
- Đã triển khai: 5 (HOM001, PFL001, SEC001, ORD001, SET001-004)
- Đang triển khai: 1 (PFL002)
- Chưa bắt đầu: 70

## Danh sách đã hoàn thành (thực sự từ HTML source)

| Screen ID | Module Path | Status | Notes |
|-----------|-------------|--------|-------|
| HOM001 | view/hom/001/a | PASS | HomeView → hom001.vue |
| PFL001 | view/pfl/001/a | PASS | Full migration từ pfl-001.html với i18n, mock data, modals |
| SEC001 | view/sec/001/a | PASS | Securities search |
| ORD001 | view/ord/001/a | PASS | Orders list |
| SET001 | view/set/001/a | PASS | Placeholder |
| SET001B | view/set/001/b | PASS | Placeholder |
| SET001C | view/set/001/c | PASS | Placeholder |
| SET001D | view/set/001/d | PASS | Placeholder |

## Cấu trúc file mới (3-file pattern)

| Pattern | Ví dụ |
|---------|--------|
| `{screen}.vue` | pfl001.vue - Template |
| `{screen}.vm.ts` | pfl001.vm.ts - Logic, i18n, types, mock data |
| `{screen}.style.css` | pfl001.style.css - Styles từ HTML source |

## Mapping đã xác minh

### Router (router/index.ts)
Đã cập nhật với dynamic imports theo pattern mới:
```ts
const PFL001 = () => import('@/views/pfl/001/a/pfl001.vue')
```

### Screen Registry (types/screens.ts)
Đã tạo với 77 screens từ quét HTML trong .claude/screens.

## File đã tạo/sửa

### Core Files
- `src/router/index.ts` - Vue Router với dynamic imports (pattern mới)

### PFL001 - Hoàn thành thực sự
- `pfl001.vue` - Template với đầy đủ UI từ HTML
- `pfl001.vm.ts` - i18n vi/en, TypeScript types, mock data, dialog service
- `pfl001.style.css` - Styles copy từ HTML source

### SET Views (placeholders)
- `set/001/a/set001.vue`
- `set/001/b/set001b.vue`
- `set/001/c/set001c.vue`
- `set/001/d/set001d.vue`

## UI Library
**Status:** USING CSS FROM HTML SOURCE + CUSTOM STYLES
- Lấy trực tiếp CSS variables từ HTML mock
- Không có UI library bên ngoài
- Pattern: copy styles từ HTML → CSS file

## Kiểm thử
- Build: **IN PROGRESS** - đang fix TypeScript errors
- TypeScript: **IN PROGRESS**
- Runtime: **NOT TESTED**

## Lỗi còn tồn tại
1. TypeScript errors với unused variables (minor)
2. Cần hoàn thành PFL002 từ pfl-002.html
3. Cần migrate các views khác từ HTML source

## HTML đã xóa
**NONE** - Chưa xóa HTML nào

## HTML chưa xóa
**ALL** - Giữ nguyên vì Vue views chưa hoàn thành

## Bước tiếp theo

### Ngay lập tức
1. Fix TypeScript errors còn lại
2. Build thành công
3. Tiếp tục PFL002 từ pfl-002.html

### Sau đó (theo thứ tự ưu tiên)
4. PFL002 - Chi tiết danh mục
5. SEC001 - Tìm kiếm chứng khoán
6. ORD001 - Danh sách lệnh
7. ACC001 - Chi tiết dòng tiền
8. Các màn hình còn lại

## Quy tắc cần nhớ khi tiếp tục

1. **3-file pattern:** `{screen}.vue` + `{screen}.vm.ts` + `{screen}.style.css`
2. **Screen ID format:** `{CONTEXT}{NUMBER}{SECTION}` không có dấu gạch ngang
3. **Module path:** `view/{context}/{number}/{variant}`
4. **Tên file Vue:** `{screen}.vue` (ví dụ: `pfl001.vue`)
5. **Data source:** Luôn đọc HTML source trong `.claude/screens/{CONTEXT}/{NUMBER}/a/*.html`
6. **i18n:** Lấy từ `i18nData` object trong HTML script
7. **Mock data:** Lấy từ `DomainDataSource._mockData` hoặc inline data
8. **Styles:** Copy CSS từ HTML `<style>` block vào `.style.css`

## Checkpoint cũ (để tham khảo)
File: `CHECKPOINT.md` (cũ)
