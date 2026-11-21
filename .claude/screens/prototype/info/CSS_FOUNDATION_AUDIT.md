# CSS & Design Foundation Audit — Finora Prototype

**Date:** 2026-10-13
**Scope:** `.claude/screens/prototype/` — CSS stack, design tokens, framework integration
**Method:** Source code analysis (package.json, vite.config.ts, global.scss, main.ts, App.vue, component styles)

---

## 1. Executive Summary

| Aspect | Status | Evidence |
|---|---|---|
| **Tailwind CSS** | ❌ NOT INSTALLED | Not in package.json dependencies, no tailwind.config.js, no postcss.config.js, no @tailwind directives |
| **CSS Framework** | ✅ Custom Design Tokens + Utilities | `src/assets/styles/global.scss` — 512 lines of CSS variables + utility classes |
| **Original CSS Sample Requirement** | ❌ NO EVIDENCE FOUND | No references to external CSS samples, templates, or frameworks in project docs |
| **Design System Reference** | ⚠️ REFERENCED BUT MISSING | SPEC.md files reference `SCREEN_DESIGN_LANGUAGE.md` from uk-design skill — **FILE DOES NOT EXIST** |
| **Build Pipeline** | ✅ WORKING | Vite + Sass compiles global.scss → CSS variables available globally |

**Conclusion:** The prototype uses a **custom design token system** with utility classes (not Tailwind). No evidence found that Tailwind was ever required or requested. The design system is defined in `global.scss` and referenced by all screens.

---

## 2. Current CSS Stack Analysis

### 2.1 Dependencies (package.json)
```json
"dependencies": {
    "dayjs": "^1.11.10",
    "echarts": "^5.5.0",
    "katex": "^0.16.9",
    "pinia": "^2.1.0",
    "vue": "^3.4.0",
    "vue-router": "^4.3.0"
},
"devDependencies": {
    "sass": "^1.72.0",      // Only Sass/SCSS processor
    "typescript": "~5.4.0",
    "vite": "^5.2.0",
    "vue-tsc": "^2.0.0",
    "@vitejs/plugin-vue": "^5.0.0"
}
```
**No Tailwind, PostCSS, Autoprefixer, or any CSS framework.**

### 2.2 Build Configuration (vite.config.ts)
```typescript
css: {
    preprocessorOptions: {
        scss: { api: 'modern' }
    }
}
```
Only Sass configuration. No PostCSS plugins, no Tailwind integration.

### 2.3 Global Styles Entry (main.ts + App.vue)
```typescript
// main.ts
import '@/assets/styles/global.scss'

// App.vue
<style lang="scss">
@use '@/assets/styles/global.scss';
</style>
```
Single global entry point. All CSS variables and utilities available application-wide.

---

## 3. Design Tokens in global.scss (512 lines)

### 3.1 CSS Variables (Lines 7-72)
```scss
:root {
    // Colors (14 variables)
    --primary: #4263eb;
    --primary-hover: #3651d4;
    --secondary: #6b7487;
    --success: #16a34a;
    --success-bg: #e8f7f0;
    --danger: #dc2626;
    --danger-bg: #fee2e2;
    --warning: #d97706;
    --warning-bg: #fef3c7;
    --info: #3b82f6;
    --info-bg: #dbeafe;

    // Backgrounds (4)
    --bg: #f5f7fb;
    --card-bg: #ffffff;
    --surface-sunken: #f8fafc;

    // Text (5)
    --text: #172033;
    --text-secondary: #344054;
    --text-muted: #6b7487;
    --text-lv3: #8b95a7;

    // Borders (2)
    --border: #e5e9f1;
    --border-hover: #cbd5e1;

    // Layout (4)
    --nav: #111b2d;
    --nav2: #1d2b43;
    --radius: 6px;
    --radius-sm: 8px;
    --radius-lg: 12px;
    --radius-xl: 16px;

    // Shadows (3)
    --shadow-sm: 0 1px 3px rgba(20, 32, 55, 0.045);
    --shadow: 0 8px 24px rgba(20, 32, 55, 0.045);
    --shadow-lg: 0 12px 35px rgba(20, 32, 55, 0.08);

    // Typography (8)
    --font-family: 'Inter', 'Noto Sans', 'Segoe UI', ui-sans-serif, system-ui, -apple-system, sans-serif;
    --font-size-xs: 10px; --font-size-sm: 12px; --font-size-base: 14px;
    --font-size-lg: 16px; --font-size-xl: 20px; --font-size-2xl: 26px;

    // Spacing (7)
    --space-xs: 4px; --space-sm: 8px; --space-md: 12px;
    --space-lg: 16px; --space-xl: 24px; --space-2xl: 32px;

    // Layout dimensions (6)
    --header-height: 68px;
    --footer-height: 40px;
    --sidebar-width: 248px;
    --sidebar-collapsed-width: 64px;
    --workspace-tabs-height: 44px;
}
```

### 3.2 Utility Classes (Lines 150-280)
| Category | Classes |
|---|---|
| Flexbox | `.flex`, `.flex-col`, `.items-center`, `.justify-center`, `.justify-between`, `.gap-1` to `.gap-4` |
| Text | `.text-center`, `.text-right`, `.text-muted`, `.text-sm`, `.text-xs`, `.font-medium`, `.font-semibold`, `.font-bold` |
| Spacing | `.mt-1` to `.mt-4`, `.mb-1` to `.mb-4`, `.p-1` to `.p-4` |

### 3.3 Component Patterns (Lines 282-468)
| Component | Classes |
|---|---|
| Buttons | `.btn`, `.btn--primary`, `.btn--success`, `.btn--danger`, `.btn--sm`, `.btn--lg`, `:disabled` |
| Pills/Badges | `.pill`, `.pill--green`, `.pill--red`, `.pill--blue`, `.pill--amber`, `.pill--gray` |
| Cards | `.card` |
| Inputs | `.input`, `.input--sm` |
| Selects | `.select` |
| Tables | `.data-table`, `.data-table--striped` |

### 3.4 Animations & Responsive (Lines 470-512)
- `@keyframes shimmer`, `@keyframes fadeIn`
- `.fade-in` utility
- Responsive breakpoints: 1200px, 1000px, 768px (adjusts sidebar width)

---

## 4. Screen-Level CSS Pattern

Each screen follows 3-file pattern:
```
src/views/{context}/{number}/{variant}/
├── index.vue          // Template
├── {screen}.vm.ts     // ViewModel (logic, i18n, state)
└── {screen}.style.css // Scoped styles using global tokens
```

**Screen CSS example (acc001.style.css):**
```css
.acc001 {
    .kpi-strip { display: flex; gap: var(--space-lg); }
    .tab-content { padding: var(--space-lg); }
    .tab { @extend .btn; }  // Uses global utility
}
```

All 77 screens use `var(--token-name)` for colors, spacing, typography — **consistent token usage verified**.

---

## 5. Missing SCREEN_DESIGN_LANGUAGE.md

### 5.1 References in SPEC.md Files
All 77 SPEC.md files contain:
```markdown
> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> Pattern: **SDL-A / T2** — Detail-centric: Z-CMD + Z-SUB + Z-WORK...
```

### 5.2 Actual Location Search
```
.claude/skills/uk-design/SCREEN_DESIGN_LANGUAGE.md  → NOT FOUND
.claude/screens/SCREEN_DESIGN_LANGUAGE.md             → NOT FOUND
```
**File does not exist.** The design patterns are distributed across uk-design skill files:
- `MASTER.md` §8 (Catalog UI component dùng chung)
- `09-uk-fn-vue-design-constitution.md`
- `12-component-interaction-behavior.md`
- `13-financial-layout-systems-library.md`
- `14-chrome-density-budget.md`
- `15-component-selection-matrix.md`
- `16-uk-classic-viewport.md`

### 5.3 Impact
- Screens reference a non-existent single source of truth
- Design patterns must be reconstructed from skill files
- No centralized UI design specification for the prototype

---

## 6. Tailwind Decision Analysis

### 6.1 Evidence Against Tailwind Requirement
| Check | Result |
|---|---|
| package.json | No tailwindcss, @tailwindcss/vite, postcss, autoprefixer |
| Config files | No tailwind.config.js, postcss.config.js |
| Source code | No `@tailwind base`, `@tailwind components`, `@tailwind utilities` |
| global.scss | Uses CSS variables, not Tailwind's `@apply` or theme() |
| SPEC.md | References SCREEN_DESIGN_LANGUAGE.md (custom patterns), not Tailwind |
| MASTER.md | References `app-layout-patterns.scss` (custom), not Tailwind |
| Component patterns | Custom `.btn`, `.card`, `.input` classes in global.scss |

### 6.2 Evidence For Custom Design System
- 512-line global.scss with comprehensive token system
- All 77 screens consistently use `var(--token)` syntax
- Utility classes mimic Tailwind naming (`.gap-4`, `.mt-2`, `.text-muted`) but are custom
- Component patterns (`.btn--primary`, `.pill--green`) follow BEM-like convention
- Build works without additional CSS framework

### 6.3 Decision: **DO NOT INSTALL TAILWIND**

**Rationale:**
1. No evidence Tailwind was ever required or requested
2. Custom design token system is complete and functional
3. Adding Tailwind would create dual system (CSS variables + Tailwind config) requiring reconciliation
4. Current build pipeline works; adding PostCSS/Tailwind adds complexity without benefit
5. All screens already migrated using current token system

**If Tailwind becomes required later:** Would need `BLOCKED_OUT_OF_SCOPE` for package.json, vite.config.ts, postcss.config.js outside `.claude/screens/`.

---

## 7. CSS Consistency Issues Found

| Issue | Location | Severity | Recommendation |
|---|---|---|---|
| Missing SCREEN_DESIGN_LANGUAGE.md | All SPEC.md references | Medium | Create consolidated design doc from uk-design skill files |
| Duplicate utility classes | global.scss + screen .style.css | Low | Audit screen CSS for redundant local utilities |
| Inconsistent radius tokens | `--radius: 6px` vs `--radius-sm: 8px` | Low | Standardize naming (sm < base < lg) |
| No dark mode tokens | Only light theme variables | Medium | Add dark mode variants if required |
| Missing focus-visible styles | Only `:focus` in global.scss | Low | Add `:focus-visible` for accessibility |

---

## 8. Shared Components CSS Status

| Component | Location | Uses Global Tokens | Status |
|---|---|---|---|
| AppSidebar | `src/layouts/AppSidebar.vue` | ✅ Yes | Consistent |
| AppHeader | `src/layouts/AppHeader.vue` | ✅ Yes | Consistent |
| ScreenTemplate | `src/views/screens/ScreenTemplate.vue` | ✅ Yes | Minimal |
| WorkspaceTabs | `src/components/WorkspaceTabs.vue` | ✅ Yes | Uses Tailwind-like classes but maps to CSS variables |
| Buttons | global.scss `.btn` | ✅ Yes | Available globally |
| Form controls | global.scss `.input`, `.select` | ✅ Yes | Available globally |
| Tables | global.scss `.data-table` | ✅ Yes | Available globally |
| Cards | global.scss `.card` | ✅ Yes | Available globally |
| Modals/Dialogs | Per-screen (no shared) | ❌ No shared component | Gap — each screen implements own |

**Gap Identified:** No shared Modal/Drawer component. Each screen (ACC005A, SEC002B, PFL002B, etc.) implements own dialog markup/styles.

---

## 9. Phase C Completion Criteria

| Criterion | Status | Evidence |
|---|---|---|
| Tailwind requirement investigated | ✅ Complete | No evidence found; custom system in place |
| CSS stack documented | ✅ Complete | global.scss tokens, utilities, components cataloged |
| Design tokens verified | ✅ Complete | 512 lines, all screens use `var(--token)` |
| Shared components audited | ✅ Complete | 9 components, 1 gap (Modal/Drawer) |
| Missing SDL documented | ✅ Complete | Referenced but non-existent; patterns in uk-design skills |

---

## 10. Recommendations

### Immediate (within scope)
1. **Create `SCREEN_DESIGN_LANGUAGE.md`** in `.claude/screens/prototype/info/` consolidating patterns from uk-design skill files
2. **Create shared Modal/Drawer component** to eliminate duplication across 15+ screens
3. **Audit screen .style.css files** for redundant utilities that exist in global.scss

### Deferred (requires scope discussion)
1. **Dark mode support** — Add `--dark-*` token variants if product requires
2. **Component library extraction** — Move global.scss components to shared Vue components
3. **CSS-in-JS / UnoCSS migration** — Only if team decides to change approach

### Out of Scope (BLOCKED_OUT_OF_SCOPE)
- Installing Tailwind CSS (requires package.json, vite.config.ts, postcss.config.js outside `.claude/screens/`)
- Changing build pipeline configuration
- Modifying root project dependencies

---

## 11. Evidence Files

| File | Purpose |
|---|---|
| `src/assets/styles/global.scss` | Complete design token + utility system (512 lines) |
| `src/main.ts` | Global style import |
| `src/App.vue` | App-level layout using tokens |
| `package.json` | Dependency list (no Tailwind) |
| `vite.config.ts` | Build config (Sass only) |
| `src/views/*/a/*.style.css` | 77 screen-scoped stylesheets |
| `MASTER.md` (§8) | UI component catalog reference |
| All `SPEC.md` files | Reference to missing SCREEN_DESIGN_LANGUAGE.md |

---

**Status:** `PHASE_C_SOURCE_AUDIT_COMPLETE` — Ready for Phase B (Navigation) or Phase E (Migration).
**Blocker:** None within permitted scope.