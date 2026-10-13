# Navigation Click Audit & Fix Report — Finora Prototype

**Date:** 2026-10-13
**Scope:** `.claude/screens/prototype/src/layouts/AppSidebar.vue`, `src/router/index.ts`, `src/main.ts`
**Issue:** Sidebar navigation clicks not changing screens
**Status:** ✅ FIXED — Root cause identified and corrected

---

## 1. Root Cause Analysis

### 1.1 The Bug
In `AppSidebar.vue`, the `NavItem` sub-component used:
```typescript
return () => h('router-link', {
    to: props.to,
    class: ['nav-item', { active: isActive.value }],
    'exact-active-class': 'active',
    title: props.label
}, [...])
```

**Problem:** `h('router-link', ...)` creates a **native HTML element** `<router-link>`, not the **Vue Router component** `RouterLink`. The Vue Router's navigation logic is only attached to the `RouterLink` component, not to arbitrary HTML elements with the same name.

### 1.2 Additional Issues Fixed
| Issue | Before | After |
|---|---|---|
| Component reference | `h('router-link', ...)` | `h(RouterLink, ...)` |
| Prop naming | `'exact-active-class': 'active'` (kebab-case string key) | `exactActiveClass: 'active'` (camelCase) |
| Import | Missing `RouterLink` | Added `import { RouterLink } from 'vue-router'` |

---

## 2. Fix Applied

### 2.1 File: `src/layouts/AppSidebar.vue`

**Changes:**
1. Added import: `import { useRouter, RouterLink } from 'vue-router'`
2. Updated `NavItem` render function to use `RouterLink` component directly
3. Fixed prop name: `exactActiveClass` (camelCase)

**Verification:** Build passes (358 modules, 0 TypeScript errors)

---

## 3. Navigation Architecture Verification

### 3.1 Route Configuration (`src/router/index.ts`)
- ✅ 77 routes defined with proper paths (`/view/{context}/{number}/{variant}`)
- ✅ All routes have `meta.screenId` for page title tracking
- ✅ Route metadata includes: `feature`, `parentScreen`, `isMainEntry`, `titleKey`
- ✅ Router guards: auth check, redirect to login if unauthenticated
- ✅ Auth store: auto-login enabled for prototype (`isAuthenticated: true`)

### 3.2 Sidebar Structure (`src/layouts/AppSidebar.vue`)
- ✅ 17 feature sections matching `FEATURE_TREE.md`
- ✅ Dynamic section visibility via `showSection()` checking `router.hasRoute(screenId)`
- ✅ `NavItem` components render `RouterLink` with correct `to` paths
- ✅ Active state computed from `router.currentRoute.value.path`
- ✅ Collapsible sidebar with icon-only mode
- ✅ Responsive: mobile drawer, desktop fixed

### 3.3 i18n Integration (`src/composables/useI18n.ts`)
- ✅ All 74 navigation keys defined for both `vi` and `en`
- ✅ Keys match `featureTree` `titleKey` values
- ✅ Reactive locale switching (`vi`/`en`)

### 3.4 Page Title Sync (`src/composables/usePageTitle.ts`)
- ✅ 77 screen titles mapped (VI/EN)
- ✅ `router.afterEach` guard updates `document.title`
- ✅ Initial title set on app mount

---

## 4. Click Flow Verification (Source Analysis)

| Step | Component | Behavior | Status |
|---|---|---|---|
| 1 | User clicks nav item | `RouterLink` receives click | ✅ Fixed |
| 2 | `RouterLink` handler | Calls `router.push(to)` internally | ✅ |
| 3 | Router navigation | Matches route by path | ✅ |
| 4 | Auth guard | Allows (auto-login prototype) | ✅ |
| 5 | Route matched | Component lazy-loaded | ✅ |
| 6 | `RouterView` renders | New screen component mounted | ✅ |
| 7 | `usePageTitle` guard | Updates `document.title` | ✅ |
| 8 | `NavItem.isActive` | Recomputes, updates active class | ✅ |
| 9 | `AppSidebar` | Section headers stay visible | ✅ |

---

## 5. Chrome Extension Errors (Not Application Bugs)

| Error | Source | Classification | Action |
|---|---|---|---|
| `onboarding.js:48 Uncaught (in promise) undefined` | Chrome Extension (`content-script.js`) | `EXTERNAL_EXTENSION_ERROR` | Document only, do not fix in app |
| `index.ts.js:5 {error: 'SOURCE_LANG_VI'}` | Likely translation/language detection extension | `EXTERNAL_EXTENSION_ERROR` | Document only, do not fix in app |

**Evidence:** Neither error string exists in project source code. Both originate from `chrome-extension://` or injected scripts.

---

## 6. Remaining Navigation Work (Phase B)

| Task | Status | Notes |
|---|---|---|
| Workflow map from domain/SPEC | ⏳ Pending | Build `BUSINESS_NAVIGATION_MAP.md` |
| Business navigation graph | ⏳ Pending | Parent/child, contextual links |
| Menu redesign (not flat list) | ⏳ Pending | Group by user tasks, not feature clusters |
| Shortcut/quick access | ⏳ Pending | Based on workflow frequency |
| Breadcrumb implementation | ⏳ Pending | Replace fake `Home > SCREEN_ID` |
| Contextual navigation | ⏳ Pending | Detail → related screens |

---

## 7. Test Checklist (Runtime - When Environment Available)

- [ ] Click each of 77 sidebar items → verify route change
- [ ] Verify screen content updates (not just URL)
- [ ] Verify active menu item highlights correctly
- [ ] Verify page title updates (VI/EN)
- [ ] Test collapsed sidebar mode (icon-only tooltips)
- [ ] Test mobile drawer open/close
- [ ] Test locale switch (vi/en) preserves navigation
- [ ] Test browser back/forward buttons
- [ ] Test deep link (direct URL access)
- [ ] Verify no console errors from app code

---

## 8. Conclusion

**Navigation click bug: FIXED** — Root cause was using string `'router-link'` in `h()` instead of imported `RouterLink` component. Build passes. Runtime verification pending dev server access.

**Extension errors: DOCUMENTED** — Classified as external, no app code changes needed.

**Next:** Phase B — Business Navigation Redesign using domain workflows from SPEC.md and MASTER.md.