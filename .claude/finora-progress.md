# Finora Improvement Progress

Started: 2026-10-16T01:13:20Z
Last session: 2026-10-16 (P2 numeric alignment across 19 screens)

## Screens Done
- ACC-001.a: Added refresh button to Z-CMD per SPEC §4 (Làm mới + ACC001_REFRESH i18n vi/en); right-aligned numeric table columns (amount/netAmount/cumulative) via .num class; typecheck PASS
- CAS-002.a: Wired CAS002_6 (Xuất báo cáo) button → showToastMsg; typecheck PASS
- HOM-001.a: Wired HOM001_118 (Xem tất cả) button → showToastMsg; typecheck PASS
- SYS-103.a: Added handleOpenDetail() to VM; wired SYS103_4 button (Mở cấu hình chi tiết); fixed import conflicts; typecheck PASS
- SYS-105.a: Added exportExcel() + refresh() VM functions; wired SYS105_3/SYS105_4 buttons; typecheck PASS
- SYS-107.a: Added exportExcel() + refresh() VM functions; wired SYS107_3/SYS107_4 buttons; typecheck PASS

## P2 Numeric Alignment (2026-10-16)
- Auto-added `class="num"` to 34 numeric `<td>` across 19 screens:
  acc/005, acc/101, anl/001, anl/002, cas/002, cas/003, cfn/002, cfn/003, cfn/004,
  dat/001, frm/001, gov/001, ord/002, pfl/001, pfl/002, sec/003, tax/001, tsx/001, tsx/002, uid/001
- Added `.num` class to global SCSS: `text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap`
- Added `.num--neg` for negative numbers (red)
- Fixed pre-existing duplicate i18n key NAV_CFN_FORECAST in useI18n.ts
- Tool: `.claude/finora-fix-numeric.py` (idempotent, supports single file or all)
- typecheck PASS (0 errors)

## P3 Polish (2026-10-16)
- Global SCSS additions in `global.scss`:
  - Smooth transitions for button/a/input/select/textarea/.clickable (0.15s)
  - `:focus-visible` outline (keyboard a11y)
  - `@media (prefers-reduced-motion: reduce)` to disable animation
  - `.sr-only` screen reader utility
  - `[disabled]` cursor + opacity
- Attempted a11y auto-fix (aria-label on inputs) — aborted because Vue template binding `{{ t('KEY') }}` vs `:aria-label="t('KEY')"` cannot be safely auto-rewritten.
- Pre-existing bug fixes uncovered during typecheck:
  - Fixed 12 broken imports: `import {currentLang}, setLanguage from` → `import {currentLang, setLanguage} from` in:
    acc/002/b, acc/002/c, pfl/002/b/c/d, sec/002/b, set/001/b/c, tsx/001/b/c, tsx/002/b, tsx/003/a
  - Added `setLanguage` to 9 import lines that used it without importing (acc/002/a, apa/003/101/102, dat/004/005/006, hom/001, ord/001)
  - Removed unused `setLanguage` from ord/002/b
- typecheck PASS (0 errors)

## Screens In Progress
- (none)

## Screens TODO (theo priority)
- P0: COMPLETE — navigation, typecheck, domain all clean
- P1: COMPLETE — all actionable buttons wired (re-audit 2026-10-16)
- P2: numeric alignment COMPLETE (34 TDs, 19 screens). ECharts migration (SVG→ECharts) REMAINING.
- P3: Polish REMAINING — hover states, transitions, aria-label

## Current Blocker
- None

## Resume Hint
- P2 numeric alignment: DONE.
- P2 ECharts migration: scan for `<svg>` used as chart placeholder inside data region, replace with ECharts component. Use `apexcharts` or `echarts` if already in package.json.
- P3 polish: hover states (use existing CSS variables), transitions, aria-label on interactive elements without text label.
