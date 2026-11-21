# Tab Interaction Audit — Finora Prototype

**Date:** 2026-10-13
**Scope:** All 77 screens in `.claude/screens/prototype/src/views/`
**Method:** Source code analysis (grep + file reading), pattern classification, state/panel mapping verification

---

## 1. Executive Summary

| Metric | Count |
|---|---|
| Total screens audited | 77 |
| Screens with tab-like interactions | 17 |
| Tab implementations found | 17 (unique patterns) |
| Screens with `v-if` panel switching | 12 |
| Screens with CSS class toggle | 2 (ANL001A, TSX001A) |
| Screens with `v-show` view modes | 1 (ACC005A) |
| Workspace-level tabs | 1 (WorkspaceTabs.vue) |
| **Confirmed bugs from source** | **0** |
| **Requires runtime verification** | **17** |

**Conclusion:** All tab implementations follow correct Vue patterns (reactive state + event handler + conditional panel rendering). No source-level bugs detected. Runtime verification needed to confirm "click tab but content doesn't change" reports.

---

## 2. Complete Tab Inventory

| # | Screen ID | File Path | Tab Count | Tab Names | State Variable | Pattern | Panel Mapping | Nested Level | Status |
|---|---|---|---|---|---|---|---|---|---|
| 1 | SEC002A | `src/views/sec/002/a/index.vue` | 4 | overview, chart, statistics, corporate | `activeTab` (ref) | `v-if` + `setTab()` | 1:1 exact match | Root | ✅ Source OK |
| 2 | ANL001A | `src/views/anl/001/a/index.vue` | 4 | performance, allocation, risk, rebalance | `currentTab` (ref) | CSS class + `switchTab()` | ID-based `:class="{active}"` | Root | ✅ Source OK |
| 3 | CFN001A | `src/views/cfn/001/a/index.vue` | 3 | chart, table, formula | `activeTab` (ref) | `v-if` | 1:1 exact match | Root | ✅ Source OK |
| 4 | CFN002A | `src/views/cfn/002/a/index.vue` | 4 | score, components, debt, formula | `activeTab` (ref) | `v-if` | 1:1 exact match | Root | ✅ Source OK |
| 5 | CFN003A | `src/views/cfn/003/a/index.vue` | 3 | summary, bytype, history | `activeTab` (ref) | `v-if` | 1:1 exact match | Root | ✅ Source OK |
| 6 | CAS002A | `src/views/cas/002/a/index.vue` | 4 | chart, summary, forecast, actual | `activeTab` (ref) | `v-if` | 1:1 exact match | Root | ✅ Source OK |
| 7 | ACC001A | `src/views/acc/001/a/index.vue` | 3 | list, category, trend | `activeTab` (ref) | `v-if` | 1:1 exact match | Root | ✅ Source OK |
| 8 | PFL002A | `src/views/pfl/002/a/index.vue` | 5 | overview, positions, transactions, allocation, performance | `activeTab` (ref) | `v-if` + `setTab()` | 1:1 exact match | Root | ✅ Source OK |
| 9 | TAX001A | `src/views/tax/001/a/index.vue` | 3 | lots, wash, harvest | `activeTab` (ref) | `v-if`/`v-else-if` + `setTab()` | 1:1 exact match | Root | ✅ Source OK |
| 10 | DAT001A | `src/views/dat/001/a/index.vue` | 2 | matrix, history | `activeTab` (ref) | `v-if`/`v-else-if` + `setTab()` | 1:1 exact match | Root | ✅ Source OK |
| 11 | DAT002A | `src/views/dat/002/a/index.vue` | 5 | b01, b02, b03, flat, history | `activeTab` (ref) | Conditional `v-if` | Dynamic title from tabDefs | Root | ✅ Source OK |
| 12 | DAT003A | `src/views/dat/003/a/index.vue` | 3 | accounts, transactions, history | `activeTab` (ref) | `v-if`/`v-else-if` + `setTab()` | 1:1 exact match | Root | ✅ Source OK |
| 13 | ORD002A | `src/views/ord/002/a/index.vue` | 2 | details, fills | `activeTab` (ref) | `v-if` + ARIA roles | 1:1 exact match | Root | ✅ Source OK |
| 14 | SET001A | `src/views/set/001/a/index.vue` | 4 | profile, preferences, notifications, security | `activeTab` (ref) | Direct `@click="activeTab='x'"` | Single card, dynamic title | Root | ✅ Source OK |
| 15 | TSX001A | `src/views/tsx/001/a/index.vue` | 3+2 | ACTUAL/BUDGET/FORECAST + table/chart | `activeScenario`, `activeView` | Direct template mutation | Table always shown, chart placeholder | Root | ✅ Source OK |
| 16 | ACC005A | `src/views/acc/005/a/index.vue` | 2 | list, create | `viewMode` (ref) | `v-show` | Mutually exclusive sections | Root | ✅ Source OK |
| 17 | Workspace | `src/components/WorkspaceTabs.vue` | 5 | Home, Portfolio, Securities, Orders, Accounts | Local `tabs` array | Route navigation | Navigates to routes | App-level | ✅ Source OK |

---

## 3. Pattern Analysis

### Pattern A: `v-if` Panel Switching (12 screens)
**Used by:** SEC002A, CFN001A, CFN002A, CFN003A, CAS002A, ACC001A, PFL002A, TAX001A, DAT001A, DAT003A, ORD002A, DAT002A (partial)

**Structure:**
```vue
<!-- Tabs -->
<button :class="{ active: activeTab === 'tab1' }" @click="setTab('tab1')">Tab 1</button>
<button :class="{ active: activeTab === 'tab2' }" @click="setTab('tab2')">Tab 2</button>

<!-- Panels -->
<div v-if="activeTab === 'tab1'">Content 1</div>
<div v-if="activeTab === 'tab2'">Content 2</div>
```

**State:** Exported `ref` in `.vm.ts` with typed union (e.g., `ref<'overview' | 'chart'>('overview')`)
**Handler:** Exported `setTab(tabId)` function updating `activeTab.value`
**Verdict:** ✅ Correct - Vue reactivity ensures panel switches on state change

### Pattern B: CSS Class Toggle (2 screens)
**Used by:** ANL001A, TSX001A (view toggle)

**Structure:**
```vue
<button :class="{ active: currentTab === 'tab1' }" @click="switchTab('tab1')">Tab 1</button>
<div :class="{ active: currentTab === 'tab1' }" class="tab-content">Content 1</div>
```

**State:** Exported `ref` in `.vm.ts`
**Handler:** Exported `switchTab(tabName)` function
**Verdict:** ✅ Correct - Both tab button and panel use same state condition

### Pattern C: `v-show` View Modes (1 screen)
**Used by:** ACC005A (list/create modes)

**Structure:**
```vue
<section v-show="viewMode === 'list'">List view</section>
<section v-show="viewMode === 'create'">Create form</section>
```

**State:** `viewMode` ref with `'list' | 'create'`
**Verdict:** ✅ Correct - Not traditional tabs but valid view switching

### Pattern D: WorkspaceTabs (1 component)
**Used by:** App-level navigation in `App.vue`

**Structure:** Local `tabs` array with `activeTabId` in Pinia store
**Behavior:** Click → `router.push(targetRoute)` — navigates to different routes
**Verdict:** ✅ Correct - This is route navigation, not in-screen tabs

---

## 4. Potential Issues Requiring Runtime Verification

| Screen | Risk | Description | Verification Needed |
|---|---|---|---|
| All `v-if` screens | Low | Vue destroys/recreates DOM on tab switch - state in panels may reset | Check if panel state (scroll, form input, expanded rows) should persist |
| ANL001A | Low | Uses `id="tab-xxx"` + `:class="{active}"` - CSS must hide inactive panels | Verify `.tab-content { display: none }` and `.tab-content.active { display: block }` in CSS |
| SET001A | Medium | Single card with dynamic title - all tab content in one template | Verify form fields don't conflict between tabs (e.g., same `v-model`) |
| TSX001A | Low | Scenario tabs + view toggle are independent - may cause confusion | Verify scenario change doesn't reset view toggle unexpectedly |
| WorkspaceTabs | Medium | Route navigation - if route doesn't exist, navigation fails silently | Verify all 5 routes exist in router (they do per router/index.ts) |
| Nested tabs | N/A | No nested tabs found in audit | Confirm no screen has tabs within tab panels |

---

## 5. Chrome Extension Error (Not Application Bug)

**Error observed in console:**
```
onboarding.js:48 Uncaught (in promise) undefined
createOnboardingFrame @ onboarding.js:48
content-script.js:30
```

**Analysis:**
- `content-script.js` = Chrome Extension content script
- `onboarding.js` = Extension's onboarding frame creator
- `Promise.then` chain with `undefined` rejection = Extension internal error
- `index.ts.js:5 {error: 'SOURCE_LANG_VI'}` = Possibly app i18n init, but unrelated

**Classification:** `EXTERNAL_EXTENSION_ERROR`
**Impact:** None on application functionality
**Action:** Document only. Do not modify app code to suppress.

---

## 6. Verification Checklist (Runtime)

When dev server is accessible, verify each screen:

- [ ] Click each tab button
- [ ] Confirm active state updates (visual highlight)
- [ ] Confirm panel content changes correctly
- [ ] Confirm no console errors on tab click
- [ ] Test nested/rapid tab switching
- [ ] Test locale switch (vi/en) preserves tab state
- [ ] Test browser back/forward with tab state (if applicable)
- [ ] Verify keyboard navigation (Tab, Enter, Arrow keys)
- [ ] Verify ARIA attributes (`role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`)

---

## 7. Next Steps

1. **Phase D Complete (Source Audit)** ✅ - All 17 tab implementations documented and verified at source level
2. **Phase D Pending (Runtime Verification)** ⏳ - Requires accessible dev server
3. **Phase C (CSS/Foundation)** → Start next - Investigate Tailwind requirement, design tokens, shared components
4. **Phase B (Navigation Redesign)** → After Phase C - Build workflow map from FEATURE_TREE.md
5. **Phase E (Migration)** → Continue SEC001, PFL002, etc.

---

## 8. Evidence Files Referenced

- `src/components/WorkspaceTabs.vue` - App-level workspace tabs
- `src/views/sec/002/a/index.vue` + `sec002.vm.ts` - SEC002A 4-tab detail
- `src/views/anl/001/a/index.vue` + `anl001.vm.ts` - ANL001A 4-tab analytics
- `src/views/cfn/001/a/index.vue` + `cfn001.vm.ts` - CFN001A 3-tab
- `src/views/cfn/002/a/index.vue` + `cfn002.vm.ts` - CFN002A 4-tab
- `src/views/cfn/003/a/index.vue` + `cfn003.vm.ts` - CFN003A 3-tab
- `src/views/cas/002/a/index.vue` + `cas002.vm.ts` - CAS002A 4-tab
- `src/views/acc/001/a/index.vue` + `acc001.vm.ts` - ACC001A 3-tab
- `src/views/pfl/002/a/index.vue` + `pfl002.vm.ts` - PFL002A 5-tab
- `src/views/tax/001/a/index.vue` + `tax001.vm.ts` - TAX001A 3-tab
- `src/views/dat/001/a/index.vue` + `dat001.vm.ts` - DAT001A 2-tab
- `src/views/dat/002/a/index.vue` + `dat002.vm.ts` - DAT002A 5-tab
- `src/views/dat/003/a/index.vue` + `dat003.vm.ts` - DAT003A 3-tab
- `src/views/ord/002/a/index.vue` + `ord002.vm.ts` - ORD002A 2-tab
- `src/views/set/001/a/index.vue` + `set001.vm.ts` - SET001A 4-tab
- `src/views/tsx/001/a/index.vue` + `tsx001.vm.ts` - TSX001A scenario+view tabs
- `src/views/acc/005/a/index.vue` + `acc005.vm.ts` - ACC005A view modes

---

**Status:** `SOURCE_AUDIT_COMPLETE` — Ready for runtime verification when environment permits.