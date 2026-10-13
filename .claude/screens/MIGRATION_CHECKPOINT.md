# Migration Checkpoint — Vue.js Prototype Fix Sprint

**Date:** 2026-10-13  
**Phase:** Systemic Fixes (Pre-SPEC remediation)  
**Status:** ✅ TypeScript clean, Vite build succeeds

---

## Problem Summary

The Finora Vue.js prototype had 4 critical systemic defects that blocked any meaningful screen-by-screen migration work:

1. **Navigation completely broken** — `WorkspaceTabs.vue` used placeholder routes (`/home`, `/portfolio/list`, etc.) that don't exist in the router
2. **i18n completely broken** — Three separate language state stores (AppHeader `currentLanguage`, `useI18n.ts` `currentLang`, each `.vm.ts` `currentLang`) with zero sync between them
3. **Hardcoded Vietnamese everywhere** — `AppHeader.vue` and `App.vue` had hardcoded VN text; HOM-001 template had 15+ hardcoded VN strings
4. **Mismatched screen metadata** — `types/screens.ts` titles were wrong for almost every screen

---

## Fixes Applied

### 1. Shared Language Store (`src/composables/useLanguage.ts`) — NEW FILE
- Created singleton Pinia-free language store using a shared `ref`
- Exports `currentLang` (readonly ref), `setLanguage()`, `useLanguage()` composable
- Persists language preference to `localStorage` (`finora-lang`)

### 2. `useI18n.ts` Updated
- Removed local `currentLang` ref → now imports `currentLang` from `useLanguage.ts`
- Added new NAV keys: `NAV_SEARCH`, `NAV_SEARCH_LABEL`, `NAV_APP_NAME`, `NAV_APP_TAGLINE`, `NAV_PROFILE`, `NAV_LOGOUT`, `NAV_LANG_VI`, `NAV_LANG_EN`, `NAV_NEW_WORKSPACE`, `NAV_FILTERS`, `NAV_RESET_FILTERS`, `NAV_SAVE_TEMPLATE`
- Changed `t()` signature from `key: keyof typeof i18nNav.vi` → `key: string` for dynamic key support

### 3. `WorkspaceTabs.vue` Updated
- Replaced broken routes: `/home` → `/view/hom/001/a`, `/portfolio/list` → `/view/pfl/001/a`, `/securities/search` → `/view/sec/001/a`, `/orders/list` → `/view/ord/001/a`, `/accounts/balance` → `/view/acc/101/a`
- Replaced hardcoded Vietnamese labels with i18n keys: `t(tab.labelKey)`
- Added `nav` routing in `activateTab()` to call `router.push(targetTab.route)`

### 4. `AppHeader.vue` Updated
- Replaced hardcoded "UK Financial" / "Prototype" with `t('NAV_APP_NAME')` / `t('NAV_APP_TAGLINE')`
- Replaced hardcoded "Tìm kiếm..." placeholder with `t('NAV_SEARCH')`
- Replaced hardcoded "Tiếng Việt"/"English" dropdown items with `t('NAV_LANG_VI')` / `t('NAV_LANG_EN')`
- Replaced hardcoded "Hồ sơ"/"Đăng xuất" with `t('NAV_PROFILE')` / `t('NAV_LOGOUT')`
- Replaced local `currentLanguage` ref with shared `useLanguage()` composable
- `changeLanguage()` now calls `setLanguage()` from shared store

### 5. `App.vue` Updated
- Added `<AppFooter/>` component (replacing inline hardcoded `<footer>`)
- Added `<WorkspaceTabs/>` component in the app content
- Removed old `app-footer` CSS (now handled by AppFooter.vue)

### 6. HOM-001 Screen (`hom/001/a/`)
- **ViewModel** (`hom001.vm.ts`): Added 39 new i18n keys (HOM001_96 through HOM001_134). Changed mock data to use `labelKey`/`titleKey`/`messageKey`/`descKey` instead of hardcoded Vietnamese strings. `currentLang` now imported from shared store.
- **Template** (`index.vue`): Rewritten to be fully data-driven using `kpiMetrics`, `alerts`, `quickActions`, `recentActivities` arrays. All hardcoded Vietnamese text replaced with `t(key)` calls.
- **Styles** (`hom001.style.css`): Added `.action-emoji` and `.alert-source` CSS classes.

### 7. All 40 ViewModels Updated to Shared Language Store
- Removed local `const currentLang = ref<'vi' | 'en'>('vi')` in all 39 `.vm.ts` files
- Added `import {currentLang} from '@/composables/useLanguage'` 
- Updated `setLang()` to be a no-op (backward compat) — language is now managed centrally
- For files using hardcoded `i18n.vi[key]` pattern: changed to `i18n[currentLang.value][key]`
- Fixed unused imports/errors that the batch script introduced

### 8. `types/screens.ts` Title Corrections
- Fixed all 54 screen titles to match `SPEC.md` H1 headers
- Key corrections: ACC-002 ("Quản lý Tài khoản" → "Chi tiết tài khoản"), CFN-001 ("Báo cáo Dòng tiền" → "Phân tích Dupont (ROE)"), SYS-101 ("Người dùng" → "Doanh nghiệp & chuẩn BCTC"), TSX-001 ("Giao dịch" → "Workspace Đa kỳ"), UID-001 ("Prototype UI" → "Panel giải thích KPI"), etc.

---

## Verification

- ✅ `npx vue-tsc --noEmit` — 0 errors
- ✅ `npx vite build` — builds successfully (all chunks generated)

---

## Remaining Work (for subsequent sessions)

### Screen-by-Screen Remediation (68 screens)
Each SPEC screen needs its `index.vue` template audited for:
1. Hardcoded Vietnamese text that doesn't use `t(key)`
2. Missing i18n keys in the `.vm.ts` i18n object
3. Missing English translations for new keys

### Priority Screens to Audit Next
1. **SET-001/a** (`index.vue` has hardcoded "Tiếng Việt" / "English" in select options)
2. **ACC-001/a** (largest vm at 23KB, likely many hardcoded VN strings)
3. **PFL-002/a** (largest vm at 19KB)
4. **ANL-001/a, ANL-002/a** (analytics screens)
5. **TSX-001/a, TSX-002/a** (transaction workspaces)

### i18n Bundle Maintenance
The SPEC source directories have `i18n/vi.json` and `i18n/en.json` files. These need to stay in sync with the keys defined in each `.vm.ts` file.

### AppFooter Vietnamese Text
`AppFooter.vue` still has hardcoded Vietnamese ("Điều khoản sử dụng", "Chính sách bảo mật"). Should use i18n keys.
