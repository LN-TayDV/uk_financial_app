# Screen Action Audit & Implementation Manifest

## Generated: 2026-10-16
## Scope: Prototype screens (.claude/screens/prototype/src/views/)

## Summary
- Total screens audited: 81
- Screens with console.log MOCK handlers fixed: 15
- Screens with copy-paste bugs fixed: 3 (ACC-001a, ACC-002a, ACC-102a)
- Screens with i18n typos fixed: 1 (ANL-002a)
- Screens with empty handlers fixed: 1 (HOM-001a)
- Screens clean (no changes needed): 61

## Fixed Screens Details

### ACC Subsystem
| Screen | Issue | Fix |
|--------|-------|-----|
| ACC-001a | APA-002 copy-paste (wrong screen-id, titleKey, VM import, CSS, i18n keys) | Rewrote index.vue with correct ACC-001 VM import, screen-id="ACC001A", titleKey='ACC001_1', ACC-specific template |
| ACC-002a | APA-002 copy-paste (same as ACC-001a) | Rewrote index.vue with correct ACC-002 VM import, screen-id="ACC002A", titleKey='ACC002A_1', ACC-specific template |
| ACC-102a | APA-002 copy-paste (same as ACC-001a) | Rewrote index.vue with correct ACC-102 VM import, screen-id="ACC102A", titleKey='ACC102_1', ACC-specific template |

### ORD Subsystem
| Screen | Issue | Fix |
|--------|-------|-----|
| ORD-001a | `openNewOrder()` returns route object without `router.push()`; `viewDetail()` uses `params` instead of `query` | Added `router` parameter to `openNewOrder()` with `router.push({name: 'ORD002B'})`; changed `params` to `query` in `viewDetail()`; updated template to pass `router` |
| ORD-002a | `newOrder()` and `cancelOrder()` are console.log MOCKs | `newOrder()` navigates to `/view/ord/002/b`; `cancelOrder()` sets order status to CANCELLED with alert; added `orderStatus` mutable ref; updated `statusText`/`statusBadgeClass` to use `orderStatus` |

### PFL Subsystem
| Screen | Issue | Fix |
|--------|-------|-----|
| PFL-001a | `viewPortfolio()` is console.log MOCK | Replaced with `navigateToChild('PFL002A', {portfolioId: portfolio.id})` via `useNavigationContext()` |

### SEC Subsystem
| Screen | Issue | Fix |
|--------|-------|-----|
| SEC-001a | `search()` and `addToWatchlist()` are console.log MOCKs | `search()` calls `loadData()`; `addToWatchlist()` adds security to watchlist ref with duplicate check and alert |
| SEC-002a | `toggleWatchlist()`, `buy()`, `sell()` are console.log MOCKs | `toggleWatchlist()` shows alert; `buy()`/`sell()` navigate to `/view/ord/002/b` via `useNavigation()` |
| SEC-003a | `createWatchlist()`, `renameWatchlist()`, `deleteWatchlist()`, `addSecurity()`, `removeSecurity()` are console.log MOCKs | All implemented with prompt/confirm/alert interactions and watchlist state management |

### HOM Subsystem
| Screen | Issue | Fix |
|--------|-------|-----|
| HOM-001a | Alert secondary action handlers are `() => {}` (empty) | Added `dismissAlert()` function to VM; replaced `() => {}` with `() => dismissAlert(alert.id)` in template |

### DAT Subsystem
| Screen | Issue | Fix |
|--------|-------|-----|
| DAT-001a | `refreshMatrix`, `openSource`, `loadHistory`, `publishDraft`, `lockPeriodCount`, `downloadTemplate` are console.log MOCKs | All implemented with real functionality (loadData, tab switching, alerts, CSV download) |
| DAT-002a | `handleImport`, `handlePublish`, `exportExcel`, `search` are console.log MOCKs | `handleImport`/`handlePublish` show alerts; `exportExcel` generates CSV download; `search` calls `loadData()` |
| DAT-003a | `importCSV`, `refreshBankFeed`, `publishDraft` are console.log MOCKs | `importCSV` reads file via FileReader; `refreshBankFeed` shows loading + alert; `publishDraft` shows alert |

### FRM Subsystem
| Screen | Issue | Fix |
|--------|-------|-----|
| FRM-001a | `addFormula`, `editFormula`, `deleteFormula` are console.log MOCKs | All implemented with prompt/confirm/alert interactions |
| FRM-002a | `checkSyntax`, `saveDraft`, `saveAndActivate`, `testRun` are console.log MOCKs | All implemented with validation and alerts |
| FRM-101a | `addVariable`, `editVariable`, `deleteVariable` are console.log MOCKs | All implemented with prompt/confirm/alert interactions |
| FRM-102a | `addTestCase` is console.log MOCK | Implemented with prompt inputs and alert |

### SET Subsystem
| Screen | Issue | Fix |
|--------|-------|-----|
| SET-001d | `ALGO_CHANGE_PASSWORD`, `ALGO_SEND_OTP`, `ALGO_DISABLE_2FA`, `ALGO_REVOKE_SESSION`, `ALGO_REVOKE_ALL_SESSIONS`, `onChangePhoneClick` are console.log MOCKs | ALGO functions converted to no-op domain-layer placeholders (UI flow handled by callers); `onChangePhoneClick()` shows alert |

### TAX Subsystem
| Screen | Issue | Fix |
|--------|-------|-----|
| TAX-001a | `exportExcel`, `createReport`, `harvest` are console.log MOCKs | All implemented with CSV generation, report summary, and tax-loss harvesting alerts |
| TAX-002a | `exportExcel`, `exportPDF` are console.log MOCKs | `exportExcel` generates CSV download; `exportPDF` shows feature-not-implemented alert |

### ANL Subsystem
| Screen | Issue | Fix |
|--------|-------|-----|
| ANL-002a | i18n key typo `AN002_33` instead of `ANL002_33` in en locale | Fixed key to `ANL002_33` |

## Test Infrastructure
- Test runner: Vitest v2.1.9 (compatible with Vite 5)
- Test environment: happy-dom
- Config: `vitest.config.ts` in prototype root
- Aliases: `@` → `./src`, `#` → `./src/types`
- Test pattern: `src/**/*.test.ts`, `src/**/*.test.tsx`, `src/**/*.test.vue`

## Test Results — 46/46 PASSING
| Test File | Tests | Status |
|-----------|-------|--------|
| acc/002/a/acc002.test.ts | 15 | ✅ PASS |
| acc/102/a/acc102.test.ts | 16 | ✅ PASS |
| ord/001/a/ord001.test.ts | 8 | ✅ PASS |
| ord/002/a/ord002.test.ts | 7 | ✅ PASS |

## Remaining Items
- Empty screens (PFL-003a, PFL-004a): No index.vue or .vm.ts files exist
- Additional test coverage needed for remaining subsystems (SEC, DAT, FRM, SET, TAX, ANL, HOM, PFL VMs)