# P0 Test Matrix - Finora Navigation & Screen Interaction

**Generated:** 2026-01
**Scope:** `.claude/screens/prototype` (80 màn, Vue 3 + TypeScript)

## A. Navigation Coverage

| Status | Count | Description |
|---|---|---|
| ✅ Routes in router | 80 | All view files have routes |
| ✅ View files in views/ | 80 | All routes have files |
| ✅ Sidebar entries | 80 | All 80 màn accessible from sidebar |
| ❌ Orphans (was 40) | 0 | Fixed: added 4 missing routes, expanded sidebar tree |

## B. Routes Added (was missing router)

| Screen | Path | Parent |
|---|---|---|
| GOV002A | /view/gov/002/a | GOV001A |
| SET002A | /view/set/002/a | SET001A |
| SET003A | /view/set/003/a | SET001A |
| SET004A | /view/set/004/a | SET001A |

## C. Sidebar Drill-down Added

38 routes cũ không có trong sidebar đã được thêm dưới dạng `isChild: true`:

- PFL: PFL002A, PFL002B, PFL002C, PFL002D
- SEC: SEC002A, SEC002B
- ORD: ORD002A, ORD002B
- ACC: ACC002A, ACC002B, ACC002C, ACC003A, ACC102A
- ANL: ANL002A
- APA: APA003A, APA102A
- CAS: CAS002A, CAS003A, CAS102A
- CFN: CFN102A
- DAT: DAT002A, DAT003A, DAT004A, DAT005A, DAT006A
- FRM: FRM002A, FRM102A
- SET: SET001B, SET001C, SET001D
- SYS: SYS102A, SYS107A
- TAX: TAX002A
- TSX: TSX001B, TSX001C, TSX002A, TSX002B, TSX003A
- GOV: GOV002A
- SET: SET002A, SET003A, SET004A

## D. Interaction Fixes

| Screen | Issue | Fix |
|---|---|---|
| PFL001A | Thiếu button "Tạo mới" / "Xuất Excel" trong header | Thêm header__actions với 2 button |
| ORD001A | `openNewOrder()` chỉ log, không navigate | Đổi thành return route name, template dùng router.push |

## E. Build Verification

| Check | Result |
|---|---|
| `vue-tsc --noEmit` | PASS (0 errors) |
| `vite build` | PASS (82 chunks, 5.0M dist) |
| `curl /view/*` (22 routes test) | All HTTP 200 |

## F. Stub Functions (not fixed yet — out of P0 scope)

`ORD002B.showSuccess`, `ORD002B.closeModal`, `SET001D.onChangePhoneClick` — không ảnh hưởng navigation chính.

## G. Files Modified

- `src/router/index.ts` — +4 routes (GOV002A, SET002A, SET003A, SET004A)
- `src/layouts/AppSidebar.vue` — featureTree mở rộng với isChild, NavItem prop mới, CSS .nav-item--child
- `src/composables/useI18n.ts` — +38 nav keys (vi + en)
- `src/views/pfl/001/a/index.vue` — header actions với Tạo mới + Xuất Excel
- `src/views/ord/001/a/index.vue` — `onCreateOrder()` push tới ORD002B
- `src/views/ord/001/a/ord001.vm.ts` — `openNewOrder()` returns route name
