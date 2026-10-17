# GLOBAL_FINDINGS — Finora Prototype Quality Gaps (2026-10-17)

> Each finding has: ID · scope · evidence · expected · actual (if reproduced) · root cause
> hypothesis · severity · suggested task hook · dependency · verification method.
> **Status values**: `VERIFIED` (file/grep evidence), `DERIVED` (inferred from multiple
> evidence), `UNVERIFIED` (claimed by manifest, not re-checked), `MOCK` (intentional).
> **Severity**: P0 = blocks core flow or loses data · P1 = core flow degraded · P2 =
> visible defect / a11y / presentation · P3 = polish.

---

## F-NAV — Navigation & Routing

### F-NAV-001 · UNVERIFIED · P2
- **Finding**: `PFL-003a` and `PFL-004a` screens are listed as planned (per
  `SCREEN_AUDIT_MANIFEST.md` "Remaining Items") but have no `index.vue`, no `*.vm.ts`,
  no router entry.
- **Evidence**: `find views/pfl/ -name "*.vue"` returns only 001, 002/a, 002/b, 002/c,
  002/d. `router/index.ts` has no `pfl/003/a` or `pfl/004/a` import.
- **Expected**: Either SPEC + view + route, or removal from inventory.
- **Root cause hypothesis**: SPEC written but not implemented (analogous to DAT-104A).
- **Suggested task**: FIN-NAV-001 (decide build vs remove).
- **Verification**: grep `views/pfl/` and `router/index.ts` after task.

### F-NAV-002 · VERIFIED · P2
- **Finding**: 7 screens have view + route but **no SPEC.md** in `.claude/screens/`:
  GOV-002A, SET-001A, SET-002A, SET-003A, SET-004A, plus `auth/` and `screens/`.
- **Evidence**: `SCREEN_GAP_MATRIX.md` "RUNTIME_PRESENT_SPEC_MISSING" rows.
- **Expected**: Either backfill SPEC or mark as legacy/non-feature.
- **Suggested task**: FIN-NAV-002 (decide per screen, do not auto-create SPECs).

### F-NAV-003 · VERIFIED · P2
- **Finding**: `DAT-104A` SPEC exists but view + route are missing.
- **Evidence**: `SCREEN_GAP_MATRIX.md` "SPEC_PRESENT_RUNTIME_MISSING" row.
- **Suggested task**: FIN-NAV-003 (build view per SPEC, or remove SPEC if out of scope).

### F-NAV-004 · UNVERIFIED · P2
- **Finding**: `auth/` and `screens/` views in `views/` are not registered in router.
  May be dead code or utility views.
- **Evidence**: `router/index.ts` has no `views/auth/` or `views/screens/` import.
- **Suggested task**: FIN-NAV-004 (audit purpose, remove or wire).

---

## F-INTERACT — Interaction & Handlers

### F-INTERACT-001 · VERIFIED · P1
- **Finding**: 17 `console.log` calls remain in `src/views/**` after P0/P1 rounds.
- **Evidence**: grep across views.
- **Files** (verified):
  - `acc/101/a/acc101.vm.ts`
  - `cfn/101/a/cfn101.vm.ts`
  - `dat/101/a/dat101.vm.ts`
  - `dat/102/a/dat102.vm.ts`
  - `dat/103/a/dat103.vm.ts`
  - `pfl/002/a/index.vue`
  - `pfl/002/a/pfl002.vm.ts`
  - `set/001/d/index.vue`
- **Note**: Some `console.log` are diagnostic (Vue dev warnings style), others are dead
  handler stubs. Without reading each in context, cannot assign priority. **Per-file
  classification required** in task.
- **Suggested task**: FIN-INTERACT-001.

### F-INTERACT-002 · VERIFIED · P1
- **Finding**: 41 `alert(...)` calls across `src/views/**`. Many are placeholder
  for unimplemented actions (e.g. `alert(t('ACC001_4') + ' — ' + t('ACC001_2') +
  '\n\nExport format: CSV / XLSX\n\n(ACC-003 modal placeholder)')`).
- **Evidence**: grep `alert(`.
- **Suggested task**: FIN-INTERACT-002 (per-screen, replace with proper modal OR mark as
  `TBD-prototype-only`).
- **Verification**: per-file content inspection.

### F-INTERACT-003 · UNVERIFIED · P2
- **Finding**: `router.push` only appears 5 times across 80 routes. Either most
  navigation is via `<router-link>` / `useNavigationContext()` (idiomatic) or many
  intended actions silently do nothing.
- **Evidence**: grep `router.push(`.
- **Suggested task**: FIN-INTERACT-003 (audit; confirm the 5 are sufficient).

---

## F-I18N — Internationalization

### F-I18N-001 · VERIFIED · P2
- **Finding**: 127 template lines contain hardcoded Vietnamese text (upper-bound count).
  P2 round only fixed 13 in 5 screens. 48+ screens have 205+ hardcoded strings
  remaining (per `p2-mock-i18n.md`).
- **Evidence**: grep + P2 diagnostic.
- **Suggested task**: FIN-I18N-001 (catalog the 205+ strings, batch by subsystem).
- **Caveat**: not all 127 are user-facing. Audit before bulk fix.

### F-I18N-002 · VERIFIED · P3
- **Finding**: Two i18n key conventions coexist in the same codebase:
  - `ACC001_N` (no suffix) for ACC-001
  - `ACC002A_N` (with suffix) for ACC-002
  Not unified. (Per `p2-mock-i18n.md` §G.)
- **Suggested task**: FIN-I18N-002 (decide convention; rename lower-risk side; do NOT
  mass-rename without audit of i18n-extractor / SPEC references).

### F-I18N-003 · UNVERIFIED · P2
- **Finding**: en / vi parity not audited. We don't know how many `t('KEY')` calls
  have a `vi` translation but no `en`, or vice versa. `useLanguage` composable falls
  back silently on miss (typical pattern; needs verification).
- **Suggested task**: FIN-I18N-003 (build parity script: collect `t('KEY')` from all
  `*.vue` + all `*.vm.ts`; check both `i18n.vi[KEY]` and `i18n.en[KEY]`; report deltas).

---

## F-LAYOUT — Layout & Visual

### F-LAYOUT-001 · VERIFIED · P2
- **Finding**: Two `<div class="chart-echarts">Chart placeholder</div>` in
  `acc/001/a/index.vue` (lines 111, 138) and similar in other screens. P2 plan
  calls for ECharts migration (per `finora-progress.md`).
- **Suggested task**: FIN-LAYOUT-001 (ECharts migration: scan for `<svg>` and
  `.chart-*` placeholders; replace with `<apexchart>` or `<echart>` component
  using local mock data).
- **Dependency**: package.json must already have apexcharts or echarts. Verify
  before scheduling.

### F-LAYOUT-002 · PARTIAL · P3
- **Finding**: P3 polish (transitions, focus-visible, prefers-reduced-motion,
  sr-only, [disabled] cursor) applied globally. aria-label on inputs was
  aborted because Vue template `{{ t('KEY') }}` vs `:aria-label="t('KEY')"`
  cannot be safely auto-rewritten.
- **Evidence**: `finora-progress.md` P3 section.
- **Suggested task**: FIN-LAYOUT-002 (manual per-screen pass for aria-label on
  inputs/buttons that lack visible text).

### F-LAYOUT-003 · UNVERIFIED · P3
- **Finding**: `null` subdirectory exists in `ord/001/a/` (verified). Likely
  accidental; cosmetic. Possibly a tracked-file artifact.
- **Suggested task**: FIN-LAYOUT-003 (remove empty `null/` dirs if not in use).

---

## F-DATA — Data, Mock & State

### F-DATA-001 · VERIFIED · P1
- **Finding**: `MOCK` data is scattered inline in 80+ VM files. Only 4
  centralization dirs exist: `mocks/securities`, `mocks/orders`,
  `mocks/portfolio`, `mocks/accounts`. P2 added `mocks/securities/searchable.ts`.
- **Evidence**: `p2-mock-i18n.md` + `src/mocks/` ls.
- **Suggested task**: FIN-DATA-001 (catalog all `const mock*` and `const ALL_*`
  in VMs; batch-create centralized files by domain; refactor VMs to import).
- **Priority**: not P0 because data shape is correct; the issue is maintainability
  and reusability. P1 because re-fetches cannot be tested without a centralized
  source.

### F-DATA-002 · UNVERIFIED · P2
- **Finding**: `pfl/003/a` and `pfl/004/a` empty directories exist. May be tracked
  in git history with `.gitkeep` files. Cannot tell without git log. (Also see
  F-NAV-001.)
- **Suggested task**: FIN-NAV-001 (combined).

### F-DATA-003 · VERIFIED · P3
- **Finding**: 20 VM files contain hardcoded `'2026-XX-XX'` style dates
  (per `p2-mock-i18n.md` §A). Accepted as prototype-only — not a defect.
- **No task**: explicitly out of scope per prior round.

---

## F-TEST — Test Infrastructure

### F-TEST-001 · VERIFIED · P1
- **Finding**: Test coverage is 4 files / 46 tests across 81 views. Only
  ACC (002a, 102a) and ORD (001a, 002a) are covered. The 46/46 PASS is real for
  these screens, but **77 of 81 views have zero tests** — any refactor risks
  silent regression.
- **Suggested task**: FIN-TEST-001 (T1 — write `*.test.ts` for the 8 highest-risk
  VMs: PFL-001a, PFL-002a, SEC-001a, SEC-002a, SEC-003a, ORD-002b, FRM-001a,
  ACC-001a). Use existing 4 test files as pattern.
- **Priority P1**: regressions in PFL/SEC/ORD workflows would block trade
  execution and portfolio analysis. FRM-001a and ACC-001a are flagged as
  defective elsewhere.

### F-TEST-002 · VERIFIED · P3
- **Finding**: No browser/E2E test layer. `vue-tsc --noEmit` and `vite build`
  cannot catch click-handler regressions.
- **Suggested task**: FIN-TEST-002 (deferred — needs Playwright/Cypress setup.
  Document as out-of-scope for P0–P2, plan for P3+).

### F-TEST-003 · VERIFIED · P2
- **Finding**: Test files are in `views/{ctx}/{nnn}/{v}/` next to source
  (`acc/002/a/acc002.test.ts`). This is unusual. Most Vue projects keep tests
  in `__tests__/` or alongside `*.spec.ts`. The current location works but
  `vitest.config.ts` glob pattern matches anyway.
- **No task**: convention is consistent; no defect.

---

## F-ARCH — Architecture & Shared

### F-ARCH-001 · VERIFIED · P1
- **Finding**: Two `setLang` conventions exist (per `p1-stub-fixes.md`):
  - Some VMs export `setLang()` shim that delegates to `setLanguage()`.
  - `useLanguage` is the canonical store.
  - Some VMs still have empty `setLang() {}` per `p1-stub-fixes.md` §B4 (was
    wired in P1, but new VMs may re-introduce).
- **Suggested task**: FIN-ARCH-001 (rule: any new VM must use `setLanguage()`
  directly, no local `setLang` shim. Add lint rule if feasible.).

### F-ARCH-002 · VERIFIED · P2
- **Finding**: Per-VM `i18n = { vi, en }` object is the canonical pattern
  (per `p2-mock-i18n.md` §G). No global catalog. Translators must visit every
  VM to update. This is intentional and a deliberate trade-off vs. a global
  i18n.
- **No task**: by design. Document in CONTRIBUTING.

### F-ARCH-003 · UNVERIFIED · P1
- **Finding**: SCREEN_GAP_MATRIX.md was generated 2026-10-12. Multiple findings
  may already be fixed in P0/P1/P2 rounds (which were 2026-10-16 per
  finora-progress.md). Cannot tell without re-audit.
- **Suggested task**: FIN-ARCH-003 (re-run the gap matrix and produce a
  delta report: which of the 7 SCREEN_GAP_MATRIX findings are still open).

---

## F-DOC — Documentation & Workflow

### F-DOC-001 · VERIFIED · P2
- **Finding**: `SCREEN_GAP_MATRIX.md` is in `.claude/step3/` but is generated,
  not source-of-truth. The router, screen-tree, and Vue views are SoT. Without
  re-running, the gap matrix is stale.
- **Suggested task**: FIN-DOC-001 (move it under `diagnostics/` or rename to
  `SCREEN_GAP_MATRIX_2026-10-12.md` to avoid confusion with future runs).

### F-DOC-002 · VERIFIED · P3
- **Finding**: Per-finora-progress.md, P3 polish is "REMAINING — hover states,
  transitions, aria-label". No follow-up file exists.
- **Suggested task**: FIN-DOC-002 (create a P3-RESUME.md checklist from the
  current state so the next round knows what's left).

---

## F-USER — User-Reported Pain Points (DERIVED, not yet reproduced)

These match the user's narrative in the master task prompt. They are flagged
as **DERIVED** because I have not reproduced them in this round; they are
inferred from inventory + manifest.

### F-USER-001 · DERIVED · P1
- **Claim**: "Có những màn hình tồn tại trong mã nguồn nhưng không thể truy cập
  qua UI." Likely F-NAV-001, F-NAV-002, F-NAV-003.
- **Suggested task**: FIN-NAV-001/002/003.

### F-USER-002 · DERIVED · P1
- **Claim**: "Có các nút hoặc tab không hoạt động như kỳ vọng." Likely
  F-INTERACT-001 (console.log), F-INTERACT-002 (alert placeholders), and
  F-INTERACT-003 (low router.push count).
- **Suggested task**: FIN-INTERACT-001/002/003.

### F-USER-003 · DERIVED · P2
- **Claim**: "Chất lượng layout và nghiệp vụ chưa đồng nhất." Likely
  F-LAYOUT-001 (ECharts), F-I18N-001 (mixed languages), F-DATA-001 (mock
  scatter).
- **Suggested task**: FIN-LAYOUT-001, FIN-I18N-001, FIN-DATA-001.

### F-USER-004 · DERIVED · P2
- **Claim**: "i18n, dữ liệu MOCK và kiểm thử có thể chưa phản ánh đúng trạng
  thái thực tế." Likely F-I18N-003 (en/vi parity), F-DATA-001 (mock scatter),
  F-TEST-001 (77/81 untested).
- **Suggested task**: FIN-I18N-003, FIN-DATA-001, FIN-TEST-001.

---

## Finding count by severity

| Severity | Count | Notes |
|---|---|---|
| P0 | 0 | No data-loss or financial-calculation defects identified in this round. |
| P1 | 7 | F-INTERACT-001/002, F-DATA-001, F-TEST-001, F-ARCH-001, F-ARCH-003 + 1 (F-USER derived) |
| P2 | 13 | F-NAV×4, F-INTERACT-003, F-I18N×3, F-LAYOUT-001, F-DATA-002, F-TEST-003, F-ARCH-002, F-DOC-001 |
| P3 | 5 | F-LAYOUT-002, F-LAYOUT-003, F-DATA-003, F-TEST-002, F-DOC-002 |

**Total: 25 findings (including 4 DERIVED user-pain consolidations).**

## Findings that should NOT be auto-fixed

- **F-DATA-003** (intentional hardcoded dates, accepted) — out of scope.
- **F-ARCH-002** (per-VM i18n by design) — do not refactor.
- **F-TEST-002** (E2E infrastructure) — out of scope for P0–P2.
- **F-I18N-002** (key naming convention) — needs human decision; do not auto-rename.

These are tracked so the backlog doesn't accidentally re-raise them.
