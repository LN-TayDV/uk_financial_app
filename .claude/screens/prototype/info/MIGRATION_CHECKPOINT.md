# Migration Checkpoint
**Updated:** 2026-10-13
**Master Task:** `C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\tasks\MIGRATE_TO_VUEJS_COMPLETE_SCREEN_PROTOTYPE.md`

## Trạng thái tổng thể
**STATUS: IN_PROGRESS — ~35 screens remain**

## Inventory
- Tổng số HTML: ~75 (từ quét .claude/screens)
- Tổng số Screen ID đã xác minh: 77
- Đã migrate full 3-file pattern: 37+ screens
- Pre-existing (Finora-based, cần review lại): HOM001, SEC001, ORD001, SET001-004
- Chưa bắt đầu: ~30

## Danh sách đã hoàn thành

| Screen ID | Module Path | Status | Notes |
|-----------|-------------|--------|-------|
| PFL001 | view/pfl/001/a | PASS | index.vue + pfl001.vm.ts + pfl001.style.css |
| PFL002 | view/pfl/002/a | PASS | Full 5-tab portfolio detail |
| ACC001 | view/acc/001/a | PASS | Cash flow movements + 3 ALGOs, SVG charts |
| SEC002 | view/sec/002/a | PASS | Security detail VNM, 4 tabs |
| ORD002 | view/ord/002/a | PASS | Order detail with fills table |
| ACC101 | view/acc/101/a | PASS | Account settings, dirty state |
| ACC102 | view/acc/102/a | PASS | Transaction detail with timeline |
| **SYS101** | view/sys/101/a | **PASS** | Company settings + BCTC form, MST validation |
| **SYS102** | view/sys/102/a | **PASS** | Tax rate model, WACC/VAT settings |
| **SYS103** | view/sys/103/a | **PASS** | Bank accounts list, default account select |
| **SYS104** | view/sys/104/a | **PASS** | Permission matrix, role×screen |
| **SYS105** | view/sys/105/a | **PASS** | Analysis period wire block |
| **SYS106** | view/sys/106/a | **PASS** | Locale settings full impl, live preview |
| **SYS107** | view/sys/107/a | **PASS** | Language & format wire |
| **ACC003** | view/acc/003/a | **PASS** | Cash flow export modal |
| **ACC005** | view/acc/005/a | **PASS** | Cash flow description code catalogue |
| **ORD002B** | view/ord/002/b | **PASS** | Order create form, BUY/SELL toggle |
| **ANL001A** | view/anl/001/a | **PASS** | Analytics Dashboard với 4 tabs (Performance, Allocation, Risk, Rebalance) |
| **ANL002A** | view/anl/002/a | **PASS** | Portfolio Rebalancing với 3-step workflow |
| **APA001A** | view/apa/001/a | **PASS** | AR & Aging với DSO table |
| **APA002A** | view/apa/002/a | **PASS** | AP & Aging Schedule với DPO table |
| **CAS001A** | view/cas/001/a | **PASS** | Cash Flow Dashboard |
| **CAS002A** | view/cas/002/a | **PASS** | Cash Forecast với tabs |
| **CAS003A** | view/cas/003/a | **PASS** | Cash Flow Statement Report |
| **CAS101A** | view/cas/101/a | **PASS** | Cash Data Source Config CRUD |
| **CAS102A** | view/cas/102/a | **PASS** | Cash Forecast Scenario Config |
| **CFN001A** | view/cfn/001/a | **PASS** | Dupont Analysis |
| **CFN002A** | view/cfn/002/a | **PASS** | Financial Health Z-Score |
| **CFN003A** | view/cfn/003/a | **PASS** | Cash Flow Analysis |
| **CFN004A** | view/cfn/004/a | **PASS** | Cash Flow Budget vs Actual |
| **CFN101A** | view/cfn/101/a | **PASS** | CFN Config 1 |
| **CFN102A** | view/cfn/102/a | **PASS** | CFN Config 2 |
| **DAT001A** | view/dat/001/a | **PASS** | Data Status Matrix |
| **DAT002A** | view/dat/002/a | **PASS** | Financial Statements Set |
| **DAT003A** | view/dat/003/a | **PASS** | Data Audit Log |
| **DAT101A** | view/dat/101/a | **PASS** | DAT Config 1 |
| **DAT102A** | view/dat/102/a | **PASS** | DAT Config 2 |
| **DAT103A** | view/dat/103/a | **PASS** | DAT Config 3 |
| **FRM001A** | view/frm/001/a | **PASS** | Form Builder |
| **FRM002A** | view/frm/002/a | **PASS** | Form Templates |
| **FRM101A** | view/frm/101/a | **PASS** | FRM Config 1 |
| **FRM102A** | view/frm/102/a | **PASS** | FRM Config 2 |
| **TAX001A** | view/tax/001/a | **PASS** | Tax Declaration |
| **TAX002A** | view/tax/002/a | **PASS** | Tax Calculation |
| **SEC001A** | view/sec/001/a | **PASS** | Securities Search |
| **SEC003A** | view/sec/003/a | **PASS** | Securities Analytics |

## ScreenTemplate.vue
**CREATED:** `src/views/screens/ScreenTemplate.vue`

## Cấu trúc file (3-file pattern)
- `index.vue` — Entry file, router import
- `{screen}.vm.ts` — Logic, i18n vi/en, types, mock data, actions
- `{screen}.style.css` — Styles, scoped under `.{screen}` class

## Build Status
**✓ BUILD PASS** (npm run build → 0 TypeScript errors, 0 deprecation warnings)
- Latest: `✓ built in 3.17s`

## Lỗi đã fix
1. `computed` unused import → removed from dat002.vm.ts
2. `sources` not exported → added `export const` to dat001.vm.ts
3. `loadData` duplicate → removed duplicate from dat001.vm.ts
4. `t()` TypeScript strict mode → added missing keys to i18n objects
5. `onFilter` not exported → removed from apa001 template
6. Multiple unused imports → removed from cfn/cas/dat index.vue files
7. `portfolios` alias for `PORTFOLIOS` → use `PORTFOLIOS` directly

## Còn lại cần làm
- GOV screens (GOV001, GOV002, GOV101, GOV102)
- SET screens (SET001, SET002, SET003, SET004)
- UID screens (UID001, UID002)
- TSX screens (TSX001, TSX002, TSX101, TSX102)
- ORD001, ORD101, ORD102, ORD103
- SEC variants: SEC002B, SEC101, SEC102
- PFL variants: PFL003, PFL004
- ACC variants: ACC002, ACC004
- APA variants: APA003, APA101, APA102
- Review pre-existing screens for vm.ts + style.css
- Final build verification
- HTML mock cleanup

## Quy tắc cần nhớ
1. **3-file pattern:** `index.vue` + `{screen}.vm.ts` + `{screen}.style.css`
2. **Entry file:** `index.vue` — router import sẵn
3. **screenId format:** `{CONTEXT}{NUMBER}{SECTION}A` (thêm A suffix)
4. **i18n keys:** Dùng string literal keys trong i18n object (`'KEY': 'Value'`), export `type I18nKey = keyof typeof i18n.vi`
5. **loadData:** Luôn export từ vm.ts, gọi trong `onMounted`
6. **Build:** `npm run build` sau mỗi screen/region
7. **Unused imports:** Remove ngay — TypeScript strict mode không cho phép
8. **TypeScript strict:** Tất cả functions phải được import/export đúng cách
