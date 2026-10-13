# SOURCE MAP — Comprehensive Source Inventory

> Generated: 2026-10-13
> Scope: `.claude/screens/` — Migration to Vue.js Finora Prototype

---

## 1. SCREEN CATALOG (from MATRIX.md)

**Total Unique Screens**: 63
**Total SPEC.md Files**: 75 (with variants)
**Total HTML Stubs**: 79 (17 Tier 1, 9 Tier 2, 53 Tier 3)
**uk-review Status**: PASS (all 75 SPEC files)

### Screen List by Context

| Context | Screens (ID + Variants) | SPEC Status | Prototype Status |
|---------|------------------------|-------------|------------------|
| **HOM** | HOM001 (a) | ✅ DONE | ✅ Implemented |
| **PFL** | PFL001 (a), PFL002 (a,b,c,d) | ✅ DONE | ✅ Implemented |
| **SEC** | SEC001 (a), SEC002 (a,b), SEC003 (a) | ✅ DONE | ✅ Implemented |
| **ORD** | ORD001 (a), ORD002 (a,b) | ✅ DONE | ✅ Implemented |
| **ACC** | ACC001 (a), ACC002 (a,b,c), ACC003 (a), ACC005 (a), ACC101 (a), ACC102 (a) | ✅ DONE | ✅ Implemented |
| **ANL** | ANL001 (a), ANL002 (a) | ✅ DONE | ✅ Implemented |
| **APA** | APA001 (a), APA002 (a), APA003 (a), APA101 (a), APA102 (a) | ✅ DONE | ✅ Implemented |
| **CAS** | CAS001 (a), CAS002 (a), CAS003 (a), CAS101 (a), CAS102 (a) | ✅ DONE | ✅ Implemented |
| **CFN** | CFN001 (a), CFN002 (a), CFN003 (a), CFN004 (a), CFN101 (a), CFN102 (a) | ✅ DONE | ✅ Implemented |
| **DAT** | DAT001-006 (a), DAT101-103 (a) | ✅ DONE | ✅ Implemented |
| **FRM** | FRM001 (a), FRM002 (a), FRM101 (a), FRM102 (a) | ✅ DONE | ✅ Implemented |
| **GOV** | GOV001 (a) | ✅ DONE | ✅ Implemented |
| **SET** | SET001 (b,c,d), SET002 (a), SET003 (a), SET004 (a) | ✅ DONE | ✅ Implemented |
| **SYS** | SYS101-107 (a) | ✅ DONE | ✅ Implemented |
| **TAX** | TAX001 (a), TAX002 (a) | ✅ DONE | ✅ Implemented |
| **TSX** | TSX001 (a,b,c), TSX002 (a,b), TSX003 (a), TSX101 (a), TSX102 (a) | ✅ DONE | ✅ Implemented |
| **UID** | UID001 (a), UID002 (a) | ✅ DONE | ✅ Implemented |

---

## 2. SOURCE LOCATIONS

### 2.1 SPEC Files (Source of Truth for Implementation)
```
.claude/screens/{CONTEXT}/{NUMBER}/{VARIANT}/SPEC.md
```
All 75 SPEC files verified present with 14 sections (§1-§14) including §36A, §36B, §36D, I18N.

### 2.2 Domain Artifacts
```
.claude/screens/{CONTEXT}/{NUMBER}/{VARIANT}/domain/design.md
.claude/screens/{CONTEXT}/{NUMBER}/{VARIANT}/entity/design.md
.claude/screens/{CONTEXT}/{NUMBER}/{VARIANT}/domain/service/
.claude/screens/{CONTEXT}/{NUMBER}/{VARIANT}/domain/usecase/
```

### 2.3 HTML Mocks (Tier 1 Quality - Approved Design)
```
.claude/screens/{CONTEXT}/{NUMBER}/{VARIANT}/{context-lowercase}-{number}.html
```
Plus uk-html templates for reference patterns.

### 2.4 I18N Files
```
.claude/screens/{CONTEXT}/{NUMBER}/{VARIANT}/i18n/vi.json
.claude/screens/{CONTEXT}/{NUMBER}/{VARIANT}/i18n/en.json
```
Format: wrapped registry `{screenId, screenName, keys, enum}` with numeric prefix `SCREENID_N`.

### 2.5 Prototype Vue Implementation
```
.claude/screens/prototype/src/views/{context-lower}/{number}/{variant}/
├── index.vue          # Main component
├── {screenid}.vm.ts   # ViewModel (state, types, logic, i18n)
└── {screenid}.style.css # Scoped styles
```

### 2.6 Shared Foundation
```
.claude/screens/prototype/src/
├── main.ts
├── App.vue
├── router/index.ts
├── layouts/
│   ├── AppSidebar.vue
│   ├── AppHeader.vue
│   └── AppFooter.vue
├── views/screens/ScreenTemplate.vue
├── components/
├── store/
├── types/
├── mocks/
└── assets/styles/global.scss
```

---

## 3. PROTOTYPE IMPLEMENTATION STATUS

### 3.1 Screens Implemented (All 63 contexts with variants)

From router/index.ts: **75 route entries** matching all SPEC variants.

### 3.2 File Naming Convention Check

| Screen | Vue File | ViewModel | CSS | Convention Match |
|--------|----------|-----------|-----|------------------|
| HOM001A | index.vue | hom001.vm.ts | hom001.style.css | ✅ `{screenid-lower}.vm.ts` |
| ACC001A | index.vue | acc001.vm.ts | acc001.style.css | ✅ |
| ACC002A | index.vue | acc002.vm.ts | acc002.style.css | ✅ |
| ACC002B | index.vue | acc002b.vm.ts | acc002b.style.css | ⚠️ variant suffix in filename |
| PFL002A | index.vue | pfl002.vm.ts | pfl002.style.css | ✅ |
| PFL002B | index.vue | pfl002b.vm.ts | pfl002b.style.css | ⚠️ variant suffix |

**Issue**: Variant suffixes (`.b`, `.c`, `.d`) appear in ViewModel/CSS filenames but SPEC convention says `{screenId-lowercase}.vm.ts` and `{screenId-lowercase}.style.css`. Variants should be distinguished by folder structure only.

### 3.3 ScreenTemplate.vue
- **Exists**: Yes at `prototype/src/views/screens/ScreenTemplate.vue`
- **Used by**: Some screens (HOM001, ACC001) but NOT all
- **Props**: `screenId`, `title`, `subtitle` + `actions` slot
- **Includes**: AppSidebar, AppHeader, breadcrumb, screen-id-badge

---

## 4. NAVIGATION CURRENT STATE

### 4.1 AppSidebar.vue Menu Structure (Hardcoded Routes)
```vue
<!-- Current menu uses WRONG routes - not matching router paths -->
<router-link to="/home">                    → Should be /view/hom/001/a
<router-link to="/portfolio/list">          → Should be /view/pfl/001/a
<router-link to="/securities/search">       → Should be /view/sec/001/a
<router-link to="/orders/list">             → Should be /view/ord/001/a
<router-link to="/transactions/list">       → No matching route
<router-link to="/analytics/portfolio">     → Should be /view/anl/001/a
<router-link to="/accounts/balance">        → Should be /view/acc/001/a
<router-link to="/cash/deposit">            → No matching route
<router-link to="/tax">                     → Should be /view/tax/001/a
<router-link to="/data/import">             → Should be /view/dat/001/a
<router-link to="/approval/list">           → Should be /view/apa/001/a
<router-link to="/forms/list">              → Should be /view/frm/001/a
<router-link to="/system/users">            → Should be /view/sys/101/a
<router-link to="/governance">              → Should be /view/gov/001/a
<router-link to="/settings/general">        → Should be /view/set/001/a
<router-link to="/design/prototype">        → Should be /view/uid/001/a
```

**CRITICAL ISSUE**: Sidebar routes do NOT match actual router paths. All menu links are broken.

### 4.2 Router Paths (Actual)
All routes follow pattern: `/view/{context-lower}/{number}/{variant}`
Example: `/view/hom/001/a`, `/view/pfl/002/a`, `/view/acc/001/a`

---

## 5. IDENTIFIED GAPS & BLOCKERS

### 5.1 Critical (Block Migration)
1. **Navigation completely broken** - Sidebar routes don't match router
2. **Inconsistent ScreenTemplate usage** - Some screens use it, others don't
3. **Variant naming inconsistency** - ViewModel/CSS files have variant suffixes
4. **No breadcrumb synchronization** - ScreenTemplate has hardcoded "Home / {screenId}"
5. **AppHeader not integrated** - App.vue doesn't use AppHeader/AppSidebar layout

### 5.2 Major (Affect Quality)
1. **i18n not centralized** - Each ViewModel has own `t()` function and i18n object
2. **Mock data in ViewModels** - Hardcoded LOCKED_V2 data, not from domain service
3. **Missing state machine implementation** - Only basic loading/loaded states
4. **No error boundaries or retry logic** - Basic error handling only
5. **Chart implementation uses inline SVG** - Not reusable chart components

### 5.3 Minor (Polish)
1. **CSS design tokens** - Mix of `--uk-app-*` and legacy `--primary`, `--bg` etc.
2. **Responsive breakpoints** - Not consistently implemented
3. **Accessibility** - Partial ARIA, missing some labels

---

## 6. PRIORITY SCREENS FOR PHASE 1 (from task)

| Screen | SPEC | Domain | Prototype | Gaps |
|--------|------|--------|-----------|------|
| PFL001 | ✅ | ✅ | ✅ | Need review vs SPEC |
| PFL002 (a,b,c,d) | ✅ | ✅ | ✅ | Variants b/c/d are stubs |
| ACC001 | ✅ | ✅ | ✅ | Need review vs SPEC |
| SEC002 (a,b) | ✅ | ✅ | ✅ | Need review vs SPEC |
| ORD002 (a,b) | ✅ | ✅ | ✅ | Need review vs SPEC |
| ACC101 | ✅ | ✅ | ✅ | Need review vs SPEC |
| ACC102 | ✅ | ✅ | ✅ | Need review vs SPEC |
| ACC003 | ✅ | ✅ | ✅ | Need review vs SPEC |
| ACC005 | ✅ | ✅ | ✅ | Need review vs SPEC |
| SYS101-107 | ✅ | ✅ | ✅ | Need review vs SPEC |

---

## 7. NEXT ACTIONS

1. **Fix Navigation** - Update AppSidebar.vue routes to match router
2. **Standardize ScreenTemplate** - Ensure all screens use it consistently
3. **Fix file naming** - Remove variant suffixes from ViewModel/CSS filenames
4. **Centralize i18n** - Create shared i18n composable
5. **Review each priority screen** against its SPEC and domain design
6. **Implement missing functionality** per SPEC binding sheets

---

## 8. DESIGN SYSTEM REFERENCE

**SCREEN_DESIGN_LANGUAGE.md** (SDL) — SoT for UI patterns
- SDL-A: Decision Dashboard + Hub (HOM001)
- SDL-A/T1: Master-detail CRUD (ACC001)
- SDL-B: Filter + Multi-result
- SDL-C: Form/Wizard
- SDL-G: Modal/Dialog

**CSS Tokens** (from uk-design):
- `--uk-app-*` (19 tokens) — Tier 1 standard
- Legacy `--primary`, `--bg`, `--card-bg` — Tier 2/3

---

*End of Source Map*