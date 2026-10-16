# Finora Improvement Progress

Started: 2026-10-15T17:12Z

## Screens Done
- SEC-002.b: Added missing `totalVolume`, `hoveredPoint`, `setHoveredPoint` imports; wired @mousemove/@mouseleave hover handlers on candle+bar SVG elements — 8x TS2339 fixed
- APA-102.a: Replaced `as` type hack with proper `FormNotificationSettings` interface; simplified `recipientsArray` computed; removed unused `bucketsValid`/`recipientsValid` imports — 3x TS2322 + 2x TS6133 fixed
- PFL-002.b: Added 'CLOSED' state to `ScreenState` type (modal closed state was in code but not type) — 2x TS2367/TS2345 fixed
- DAT-006.a: Extended matrix card v-if to include 'PUBLISHING' state alongside 'PREVIEW_RESULT' — 1x TS2367 fixed
- SET-001.c: Removed invalid `_computed` import (not a real Vue export) — 1x TS2724 fixed
- BusinessModeSelector.vue: Removed unused `useLanguage` import — TS6133 fixed
- ACC-002.b: Removed unused `errors` import — TS6133 fixed
- ACC-002.c: Removed unused `errors` and `formatDateTime` imports — 2x TS6133 fixed
- APA-003.a: Prefixed unused `receiptId` parameter with `_` — TS6133 fixed
- APA-101.a: Removed unused `partners` import — TS6133 fixed
- TSX-001.b: Removed unused `retry` import — TS6133 fixed
- TSX-001.c: Removed unused `errorMessage`, `fileBlob`, `isOverLimit` imports — 3x TS6133 fixed
- TSX-003.a: Removed unused `grainOptions`, `metricIds`, `setMode` imports — 3x TS6133 fixed

## Screens In Progress
- (none)

## Screens TODO (theo priority)
- P0: (all P0 typecheck errors resolved)
- P1: ACC-002.b, ACC-002.c, TSX-001.b, TSX-001.c, TSX-003.a, APA-101.a, APA-003.a (audit UI/UX: buttons, tabs, modals, i18n parity)
- P2: (pending audit)
- P3: (pending audit)

## Current Blocker
- (none)

## Resume Hint
- All 13 typecheck errors resolved. Next: audit P1 screens for UI/UX broken (buttons without @click, tabs without content change, i18n key parity).
