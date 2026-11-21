# P2 Test Matrix - Mock Data Centralization & i18n Hardening

**Generated:** 2026-01
**Scope:** `.claude/screens/prototype` (80 màn)

## A. Mock Data Audit (before P2)

| Issue | Files Affected | Notes |
|---|---|---|
| Inline `const ALL_X: T[]` with 6+ entries | 1 (ORD002B) | Defined locally instead of using `@/mocks/*` |
| Hardcoded dates `'2026-XX-XX'` | 20 | Realistic for prototype, accepted as-is |
| Hardcoded Vietnamese names | 2 (SET001A, SET001B) | Placeholder for partner names, accepted |
| Centralized mocks already exist | 4 dirs | `mocks/securities`, `mocks/orders`, `mocks/portfolio`, `mocks/accounts` |

## B. Mock Data Refactor

**B1. Created `src/mocks/securities/searchable.ts`**
- New file: `SearchableStock` interface + `searchableStocksMock` array (10 Vietnamese tickers)
- Extends existing `mocks/securities/` directory
- Documented as "subset of Security fields used by symbol autocomplete in order create form"

**B2. ORD002B refactored to use centralized mock**
- Removed inline `const ALL_STOCKS = [...]` (6 entries)
- Now imports `searchableStocksMock` from `@/mocks/securities/searchable`
- Backward-compatible: `SearchableStock` re-exported as `Stock` type alias
- Added comment: "Re-use the centralized autocomplete stock list ... so the symbol dropdown shows a consistent set of Vietnamese tickers across the prototype"

## C. i18n Hardening (Tier 1)

**Scope:** 5 priority screens with the most user-visible hardcoded Vietnamese/English text

| Screen | Strings Fixed | Keys Added |
|---|---|---|
| ACC001A | 2 | `ACC001_SURPLUS`, `ACC001_DEFICIT` |
| ACC002A | 6 | `ACC002A_PERIOD_Q1/Q2/Q3`, `ACC002A_TYPE_TRADE/DIVIDEND`, `ACC002A_COL_REFERENCE` |
| ACC102A | 1 | `ACC102_RETRY` |
| APA101A | 1 | `APA101_BACK` |
| APA102A | 3 | `APA102_BACK`, `APA102_RETRY`, `APA102_LABEL` |
| **Total** | **13 strings** | **14 new keys (vi + en)** |

**Pattern:** Each key added to both `i18n.vi` and `i18n.en` blocks in the corresponding VM. Template uses `{{ t('KEY') }}` instead of literal text.

## D. Out of Scope (P3+)

- **48 screens** still have 205+ hardcoded strings (mix of buttons, column headers, body text, formulas)
- **20 VM files** still have inline hardcoded dates (prototype-only)
- **Long body text** in tooltip/help text and chart captions
- **Mock services** (KnowledgeProvider.ts, etc.) — ngoài phạm vi
- **Component-level** (FinoraTable, FinoraMetrics, etc.) — chưa audit

## E. Verification

| Check | Result |
|---|---|
| `vue-tsc --noEmit` | PASS (0 errors) |
| `vite build` | PASS (82 chunks, 5.0M dist, includes new keys) |
| `/view/acc/001/a` ... `/view/ord/002/b` routes | All HTTP 200 |
| `ACC001_SURPLUS` in dist | Found in `index-DYxtLpcR.js` |

## F. Files Modified

### Mock data
- `src/mocks/securities/searchable.ts` (NEW) — 10-entry stock autocomplete mock
- `src/views/ord/002/b/ord002b.vm.ts` — Import & use `searchableStocksMock`

### i18n hardening
- `src/views/acc/001/a/acc001.vm.ts` — +2 keys (vi + en)
- `src/views/acc/001/a/index.vue` — 2 hardcoded strings wrapped
- `src/views/acc/002/a/acc002.vm.ts` — +6 keys (vi + en)
- `src/views/acc/002/a/index.vue` — 6 hardcoded strings wrapped
- `src/views/acc/102/a/acc102.vm.ts` — +1 key (vi + en)
- `src/views/acc/102/a/index.vue` — 1 hardcoded string wrapped
- `src/views/apa/101/a/apa101.vm.ts` — +1 key (vi + en)
- `src/views/apa/101/a/index.vue` — 1 hardcoded string wrapped
- `src/views/apa/102/a/apa102.vm.ts` — +3 keys (vi + en)
- `src/views/apa/102/a/index.vue` — 3 hardcoded strings wrapped

## G. Architectural Notes

- **Naming convention** for keys: `{SID}_{KEYNAME}` where SID is the screen ID (e.g., `ACC102A`)
- **Pre-existing pattern** in codebase: `ACC002A_N` (with suffix A) for ACC002, but `ACC001_N` (no suffix) for ACC001. The repo has **two conventions** that have not been unified — kept as-is for backward compatibility
- **i18n architecture** is local per VM (each VM defines its own `i18n = { vi, en }` object). This is intentional: keeps translations co-located with screen logic. A global i18n catalog (e.g., `useI18n` composable) would be a larger refactor — out of scope for P2
