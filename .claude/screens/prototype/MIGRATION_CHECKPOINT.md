# Migration Checkpoint
**Updated:** 2026-10-12
**Master Task:** `C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\tasks\MIGRATE_TO_VUEJS_COMPLETE_SCREEN_PROTOTYPE.md`

## Trạng thái tổng thể
**STATUS: IN_PROGRESS**

## Inventory
- Tổng số HTML: ~75 (từ quét .claude/screens)
- Tổng số Screen ID đã xác minh: 77
- Đã migrate full 3-file pattern: 7 (PFL001, PFL002, ACC001, SEC002, ORD002, ACC101, ACC102)
- Pre-existing (Finora-based, cần review lại): HOM001, SEC001, ORD001, SET001-004
- Chưa bắt đầu: ~59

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

## Cấu trúc file (3-file pattern)

| Pattern | Ví dụ | Ghi chú |
|---------|--------|---------|
| `index.vue` | view/sec/002/a/index.vue | Entry file — router import `@/views/{ctx}/{num}/{var}/index.vue` |
| `{screen}.vm.ts` | sec002.vm.ts | Logic, i18n vi/en, types, mock data, actions |
| `{screen}.style.css` | sec002.style.css | Styles copy từ HTML source, scoped dưới `.{screen}` class |

**QUY ƯỚC (user-confirmed):** Entry file luôn là `index.vue` — KHÔNG đặt tên `{screen}.vue`.
Router giữ nguyên pattern: `const SEC002 = () => import('@/views/sec/002/a/index.vue')`.

## Mapping đã xác minh

### Router (router/index.ts)
- Tất cả 77 routes đã có dynamic imports → `index.vue` của từng module path
- meta: `{ requiresAuth: true, screenId: '{SCREEN_ID}' }`

### Screen Registry (types/screens.ts)
- 77 screens từ quét HTML trong .claude/screens

## Chi tiết từng screen đã migrate

### PFL001 — Danh sách danh mục (view/pfl/001/a)
- `index.vue` (248 dòng) + `pfl001.vm.ts` (276) + `pfl001.style.css` (451)
- viewPortfolio → `router.push({ name: 'PFL002', query: { id: p.id } })`

### PFL002 — Chi tiết danh mục (view/pfl/002/a)
- `index.vue` (542) + `pfl002.vm.ts` (493) + `pfl002.style.css` (129)
- 5 tabs: overview / positions / transactions / allocation / performance
- i18n PFL002A_1–92; types: PortfolioDetail, Position, Transaction, PerformanceData, AllocationItem, SectorTarget, RebalanceTrade, ActivityItem

### ACC001 — Chi tiết dòng tiền & thanh khoản (view/acc/001/a)
- `index.vue` (417) + `acc001.vm.ts` (574) + `acc001.style.css` (466)
- ALGO-001 getCashFlowMovements (filter/sort/cumulative/breach), ALGO-002 getCategoryBreakdown, ALGO-003 getTrendAnalysis
- SAFETY_THRESHOLD=120; SVG bar chart (category) + line chart (trend)

### SEC002 — Chi tiết chứng khoán (view/sec/002/a)
- `index.vue` (183) + `sec002.vm.ts` (304) + `sec002.style.css` (329)
- ALGO-SEC002 SecurityDetail → priceHeader + tabs; ALGO-SEC003 WatchlistToggle
- 4 tabs: overview / chart / statistics / corporate; VNM mock; watchlist ☆/★; Buy/Sell

### ORD002 — Chi tiết lệnh (view/ord/002/a)
- `index.vue` (204) + `ord002.vm.ts` (270) + `ord002.style.css` (373)
- ALGO-ORD04 getOrderDetail, ALGO-ORD05 getFillHistory, ALGO-ORD06 progressPct
- ORD-001 VNM BUY MARKET 100/50 PARTIAL; progress bar; tabs details/fills; goBack → ORD001
- Deviation: `.detail-grid--flush` thêm padding `var(--uk-app-gap)` (source card__body padding:0 gây chạm mép)

### ACC101 — Cài đặt tài khoản (view/acc/101/a)
- `index.vue` (170) + `acc101.vm.ts` (278) + `acc101.style.css` (346)
- ALGO-006 AccountSettingsDto → settingsForm; ALGO-007 BankAccountsList → bankAccountsTable
- INV-SET-003: withdraw > 50% deposit → warning visible
- Dirty state (Save/Cancel disabled); save 800ms → toast ACC101_16 (3s); cancel restore original
- Toggle email-on-large-change hiển thị/ẩn threshold input (inline style → `.threshold-group`)

### ACC102 — Chi tiết giao dịch (view/acc/102/a)
- `index.vue` (183) + `acc102.vm.ts` (299) + `acc102.style.css` (331)
- ALGO-005 TransactionDetailDto → detailCard; GD-001 DEPOSIT +50.000.000 COMPLETED
- INV-TXN-V-004: checkBalanceReconciliation (balanceBefore + netAmount === balanceAfter)
- Timeline 3 bước (done/current pulse); duration 30 phút; fmtDateTime slice ISO (no timezone drift)
- goBack → ACC002 ('/acc/account' trong HTML mock); error state + retry (giữ theo HTML)

## UI Library
**Status:** USING CSS FROM HTML SOURCE + CUSTOM STYLES
- Lấy trực tiếp CSS variables từ HTML mock, scope dưới `.{screen}` class (vd `.sec002`)
- CSS vars đặt trong `.{screen}` selector, KHÔNG dùng `:root` (tránh xung đột)
- Không có UI library bên ngoài; charts = inline SVG tự tính toán

## Kiểm thử
- Build: **PASS** (vue-tsc --noEmit && vite build, 1.76s) — cập nhật sau ACC101/ACC102
- TypeScript: **PASS** (noUnusedLocals strict)
- Runtime: **NOT TESTED**

## Lỗi còn tồn tại
1. ~59 screens chưa migrate
2. HTML @import còn lại chỉ nằm trong uk.vue (production, ngoài scope cho phép)

## Sass deprecation — ĐÃ FIX (2026-10-12)
- `vite.config.ts`: thêm `css.preprocessorOptions.scss.api: 'modern'` (bỏ legacy-js-api warnings)
- `App.vue`: `@import` → `@use '@/assets/styles/global.scss'` (global.scss là plain CSS, an toàn)
- Build stderr giờ sạch: 0 deprecation/error

## HTML đã xóa
**NONE** - Chưa xóa HTML nào (chỉ xóa sau khi Vue view đạt acceptance criteria)

## Bước tiếp theo (theo thứ tự ưu tiên)
1. SYS101-SYS107
2. Remaining ACC/ANL/APA → CAS/CFN/DAT → FRM/GOV/SET/TAX/TSX/UID/PFL variants
3. Review lại HOM001/SEC001/ORD001/SET001-004 (pre-existing, chưa theo 3-file pattern chuẩn)
4. Final build + xóa HTML mocks sau acceptance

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
11. **ScreenTemplate import:** `@/views/screens/ScreenTemplate.vue` (KHÔNG phải `@/components/`) — placeholder cũ dùng đúng path này
12. **goBack pattern:** dùng `useRouter()` trong `<script setup>` của index.vue, KHÔNG gọi router ở module scope vm.ts

## Checkpoint cũ (để tham khảo)
File: `CHECKPOINT.md` (cũ)
