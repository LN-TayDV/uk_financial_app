# Production Migration Plan — DDD screen designs → `uk.fn` production

**Repo:** `C:\Users\PC\Documents\AI_project\uk_financial_app` (Finora)  
**Plan file:** `.kilo/plans/1795482586037-production-migration-plan.md`  
**Mode:** Plan only — no source edits, no writes to `uk.fn/fn.web/view/`, no promotion without explicit `OK PROMOTE TO PRODUCTION`.

---

## 1. Context & verified current state

### Boundaries (AGENTS.md / CLAUDE.md / CHECKPOINT.md)

| Area | Role | Permission |
|---|---|---|
| `uk.core` | Django common lib (`nts.arc`, `application`) + thin host | READ-ONLY |
| `uk.fn/fn.ctx` | BE DDD feature incl. `FormulaCatalog` (#1–521) | READ-ONLY |
| `uk.fn/fn.web` + `uk.vue` | Vue-TS FE | READ-ONLY |
| `uk.fn/shr` | shared | — |
| `uk.fn/fn.web/view/` | production view tree = EMPTY (0 files, deleted @ f91e4f16) | FORBIDDEN until P10 + user approval |
| `programs.json` | absent; runtime registry = Python `ProgramsManager` (`_PROGRAMS`, 62 entries, `uk.core/application/web/navigation/`) | — |
| `.claude/screens/{CTX}/{NNN}/**` spec content | evidence-gated edits only | ✅ w/ `evidence_id`/`#ID`/user directive |
| `.claude/screens/` tree layout, `REGISTRY.md`, `prototype/` | READ-ONLY | ❌ |
| `.claude/work/tasks/`, `.claude/work/evidence/` | writable workflow state | FULL |

### P-state (SoT = `work/STATUS.md` / `CHECKPOINT.md` / `ROADMAP.md`)

| Phase | Status | Note |
|---|---|---|
| P1–P8 | DONE | discovery, audit, scorecard, components, formula, backend, data realness, MathML |
| P9 | DONE | gap closure; ≥5 screens promotion-ready (ACC005, APA001, ANL001 + 2 more) |
| P10 | DONE | controlled promotion applied — 3 production files created (`acc005`, `apa001`, `anl001`); sync → "35 types, 35 screens" |
| P11 | BLOCKED | regression verification blocked by real TS errors in `apa001.a.vm.ts` and `anl001.a.vm.ts` (missing exports) |
| P12 | BLOCKED | independent review & release readiness — waits P11 |
| BR-01…BR-07 | DONE | independent book-research track, no production edits |

### P10 production artifacts (created, need fixes)

| File | Status | Issue |
|---|---|---|
| `uk.fn/fn.web/src/main/webapp/view/acc/005/a/acc005.a.vm.ts` | Created | No known TS errors |
| `uk.fn/fn.web/src/main/webapp/view/acc/005/a/index.vue` | Created | No known TS errors |
| `uk.fn/fn.web/src/main/webapp/view/acc/005/a/acc005.a.vm.test.ts` | Created | No known TS errors |
| `uk.fn/fn.web/src/main/webapp/view/apa/001/a/apa001.a.vm.ts` | Created | **Missing exports**: `clearBucketFilter`, `exportExcel`, `filterOverdue`, `isBucketSelected`, `toggleBucket`, `buckets`, `closeDetail`, `dsoRange`, `dsoTrend`, `explainDso`, `filteredInvoices`, `formatCurrency`, `goToCashFlow`, `openDetail`, `openSource`, `reloadData`, `refreshData`, `selectedInvoice`, `selectedInvoiceId` |
| `uk.fn/fn.web/src/main/webapp/view/apa/001/a/index.vue` | Created | Missing exports from template bindings |
| `uk.fn/fn.web/src/main/webapp/view/anl/001/a/anl001.a.vm.ts` | Created | **Missing exports**: `attributionRows`, `changePeriod`, `currentPeriod`, `loadData`, `metricTraces`, `onExport`, `onRefresh`, `selectPortfolio`, `switchTab`, `totalAttribution`, `t`, `fmtMoney`, `fmtPct`, `driftStatus`, `portfolios`/`portfolio`, `periodLabels`, `evidenceLabel`, `fmtComparisonValue` |
| `uk.fn/fn.web/src/main/webapp/view/anl/001/a/index.vue` | Created | Missing exports: `allocations`, `alphaClass`, `alphaValue`, `asOfLabel`, `betaClass`, `betaValue`, `breachCount`, `comparisonRows`, `currentTab`, `holdings`, `performanceSeries`, `risk`, `screenState`, `selectedPortfolio`, `showToast`, `toastMessage`, `toastType`, `totalDrift`, `totalDriftClass`, `totalReturnClass`, `totalReturnValue`, `treynorValue`, `trendMatrix`, `ytdClass`, `ytdValue`, `driftThreshold`, `previewTrades` |

### Verification state

- BE pytest: 317 passed, 12 failed (all pre-existing, unrelated to P10)
- `npm run uk -- check` verify-tsconfig: OK
- `npm run uk -- check` verify-ports: FAILED (missing `application-local/dev/prod.properties` — env issue)
- `vue-tsc --noEmit` root: no errors in new production files (root tsconfig may not cover view dir)
- `vue-tsc -p ts-config-view.json`: found REAL TS errors above
- `ts-config-screen-package.json` and `ts-config-tools.json`: exit code 2

---

## 2. Locked decisions

1. Keep existing P1→P12 chain as the migration backbone; do **not** re-run DONE phases.
2. P10 artifacts are in production view but blocked by TS errors; **fix exports before P11 can pass**.
3. No write to `uk.fn/fn.web/view/` beyond P10's 3 screens until user gives `OK PROMOTE TO PRODUCTION` for additional screens.
4. New-screen sequence Domain → Entity Research → Entity Model → Data → Calculation → Analytics → Screen → Integration → Validation maps to skills **s4 → s5 → s7 → s10 → s11 → s12 → s13**.
5. `.claude/screens/` tree layout, `REGISTRY.md`, `prototype/` stay read-only.
6. `.claude/work/tasks/`, `.claude/work/evidence/` are writable workflow state.

---

## 3. Plan tasks (P11 → Pn)

### P11 — Fix TS exports & regression verification

**Objective:** Resolve missing exports in `apa001.a.vm.ts` and `anl001.a.vm.ts` so `vue-tsc -p ts-config-view.json` passes cleanly; then run full BE/FE regression suite.

**Dependencies:** P10 DONE (production files exist)

**Tasks:**

1. **P11.1 — Fix `apa001.a.vm.ts` exports**
   - Add all missing exports referenced by `index.vue` template bindings: `clearBucketFilter`, `exportExcel`, `filterOverdue`, `isBucketSelected`, `toggleBucket`, `buckets`, `closeDetail`, `dsoRange`, `dsoTrend`, `explainDso`, `filteredInvoices`, `formatCurrency`, `goToCashFlow`, `openDetail`, `openSource`, `reloadData`, `refreshData`, `selectedInvoice`, `selectedInvoiceId`
   - Match types to existing ScreenModel class members; do not invent new domain logic
   - Verification: `vue-tsc -p ts-config-view.json` no errors for `apa/001/a/**`

2. **P11.2 — Fix `anl001.a.vm.ts` exports**
   - Add all missing exports: `attributionRows`, `changePeriod`, `currentPeriod`, `loadData`, `metricTraces`, `onExport`, `onRefresh`, `selectPortfolio`, `switchTab`, `totalAttribution`, `t`, `fmtMoney`, `fmtPct`, `driftStatus`, `portfolios`/`portfolio`, `periodLabels`, `evidenceLabel`, `fmtComparisonValue`
   - Match types to existing ScreenModel class members; do not invent new domain logic
   - Verification: `vue-tsc -p ts-config-view.json` no errors for `anl/001/a/**`

3. **P11.3 — Fix `index.vue` exports** (both screens)
   - Ensure all template-referenced bindings are exported from `<script setup>`: allocations, alphaClass, alphaValue, asOfLabel, betaClass, betaValue, breachCount, comparisonRows, currentTab, holdings, performanceSeries, risk, screenState, selectedPortfolio, showToast, toastMessage, toastType, totalDrift, totalDriftClass, totalReturnClass, totalReturnValue, treynorValue, trendMatrix, ytdClass, ytdValue, driftThreshold, previewTrades (ANL001); buckets, closeDetail, dsoRange, dsoTrend, explainDso, filteredInvoices, formatCurrency, goToCashFlow, openDetail, openSource, reloadData, refreshData, selectedInvoice, selectedInvoiceId (APA001)
   - Verification: `vue-tsc -p ts-config-view.json` clean

4. **P11.4 — Full regression suite**
   - BE: `pytest uk.core` → 317+ passed, 0 new failures
   - FE: `npm run uk -- test` → vitest suite PASS
   - Type-check: `vue-tsc -p ts-config-view.json` → 0 errors
   - Sync: `node build/cli/uk.cjs sync` → "35 types, 35 screens" (or updated count)

5. **P11.5 — Report**
   - Output: `evidence/P11-regression-report.md`
   - Acceptance: TS clean, BE/FE green, sync OK; `STATUS.md` P11→DONE

---

### P12 — Independent review & release readiness

**Objective:** PASS/FAIL/BLOCKED classification; spot-check 5 screens; U1–U17 compliance.

**Dependencies:** P11 DONE

**Tasks:**

1. **P12.1 — U1–U17 audit** (LAW.md) on all production screens (`acc/005/a`, `apa/001/a`, `anl/001/a`)
2. **P12.2 — Spot-check 5 screens** for domain→entity→data→calculation→API→frontend traceability
3. **P12.3 — Source→dest mapping report** (master prompt §5) + missing-items list
4. **P12.4 — Release-readiness report**: `evidence/P12-release-readiness.md`; `STATUS.md` P12→DONE

---

### P13 — Batch migration of remaining KEEP screens (optional, user-gated)

**Objective:** Migrate additional screens from `.claude/screens/` to `uk.fn/fn.web/view/` production following the P1→P12 chain.

**Dependencies:** P12 DONE + `OK PROMOTE TO PRODUCTION`

**Candidate screens** (KEEP per `SCREEN_DISPOSITION_MATRIX.md`):

| Context | Screen | Status | Rationale |
|---|---|---|---|
| ACC | 005 | DONE (P10) | Cash flow & liquidity |
| APA | 001 | DONE (P10) | AR/AP aging |
| ANL | 001 | DONE (P10) | Portfolio analytics |
| PFL | 002(c,d) | KEEP | Portfolio variants |
| SEC | 001,003 | KEEP | Security screens |
| CAS | 001 | KEEP | Cash (SoT owner after D-01) |
| CFN | 101 | KEEP | Financial ratios |
| DAT | 001–006,101–104 | KEEP | Data screens |
| FRM | 001,002 | KEEP | Formula screens |
| GOV | 001 | KEEP | Governance |
| HOM | 001 | KEEP | Home |
| SET | 001 | KEEP | Settings |
| SYS | 101–106 | KEEP | System |
| TAX | 001,002 | KEEP | Tax |
| TSX | 001,101,102 | KEEP | Time-series |
| UID | 001,002 | KEEP | UI components |

**Migration sequence per screen** (s4→s5→s7→s10→s11→s12→s13):

1. Read `.claude/screens/{CTX}/{NNN}/a/SPEC.md` + `domain/design.md`
2. s4: Domain → Business Concept → Entity Research → Entity Model → Data → Calculation → Analytics → API → Screen mapping
3. s5: Domain design (bounded context, entity/VO/enum, relationship, business rule, use case, DTOs)
4. s7: Screen design (SPEC.md + HTML mock)
5. s10: UI layer (Vue component/store/controller/i18n)
6. s11: i18n bundle (vi.json + en.json)
7. s12: Review/audit (§36A, §36B, §36D)
8. s13: Evidence audit (verify evidence, reject fabrication)
9. Create production files: `{screenId}.a.vm.ts`, `index.vue`, `{screenId}.a.vm.test.ts`
10. Run `node build/cli/uk.cjs sync` → verify codegen
11. Run `vue-tsc -p ts-config-view.json` → 0 errors
12. Run vitest per-screen + BE pytest
13. Submit diff proposal; await `OK PROMOTE TO PRODUCTION`

---

## 4. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| TS export errors block P11 | High | P11.1–P11.3 fix exports before regression |
| `application-*.properties` missing blocks verify-ports | Medium | Document as env issue; not code-blocking |
| `programs.json` absent; runtime registry = Python `ProgramsManager` | Medium | Sync may not register new screens; assess, do not auto-create registry |
| 60 MOCK screens / 4 NO_BACKEND_ENDPOINT | Medium | Never upgrade MOCK/UNVERIFIED to VERIFIED |
| Out-of-gate `view/apar/**` deletion (baseline `dbb3fbd3`) | Low | Leave as-is; no rollback action |
| P13 requires `OK PROMOTE TO PRODUCTION` | High | Stop at P12 until user approval |

---

## 5. Validation

- Type-check: `vue-tsc -p ts-config-view.json` → 0 errors for all production view files
- BE: `pytest uk.core` → no new failures vs baseline (317 passed, 12 pre-existing)
- FE: `npm run uk -- test` → vitest suite PASS; per-screen `*.a.vm.test.ts` PASS
- Sync: `node build/cli/uk.cjs sync` → expected output "N types, N screens"
- Gates: Q1–Q9 + U1–U17 (LAW.md) on all production screens
- Evidence: mapping source→dest report + missing-items list (master prompt §5)

---

## 6. Open questions (resolve before P13 execution)

1. Which additional screens beyond the 3 P10 screens does the user want migrated in P13? (P12 must pass first)
2. Confirm `programs.json` absence is acceptable — runtime `ProgramsManager` handles 62 entries; new screens may need manual registration in Python `uk.core/application/web/navigation/`
3. Confirm `ts-config-screen-package.json` and `ts-config-tools.json` exit code 2 are pre-existing issues unrelated to P10/P11

---

## 7. Next immediate action

**P11.1–P11.3:** Fix missing TS exports in `apa001.a.vm.ts`, `anl001.a.vm.ts`, and their `index.vue` files. This requires source-code edits — **Plan Mode cannot perform this.** Switch to an implementation-capable agent to:

1. Read `uk.fn/fn.web/src/main/webapp/view/apa/001/a/apa001.a.vm.ts` and `index.vue`
2. Read `uk.fn/fn.web/src/main/webapp/view/anl/001/a/anl001.a.vm.ts` and `index.vue`
3. Add missing exports matching existing ScreenModel class members
4. Run `vue-tsc -p ts-config-view.json` to confirm 0 errors
5. Then proceed with P11.4 regression suite

Once P11 is DONE, proceed to P12, then request `OK PROMOTE TO PRODUCTION` for P13 batch migration.