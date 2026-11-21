# P9 — Screen Implementation & Gap Closure

## 1. Identity
- **ID**: P9
- **Tên**: Screen Implementation & Gap Closure
- **Mục tiêu**: Sửa gap theo thứ tự ưu tiên từ scorecard P3, nâng từng screen lên ≥90% + đạt 8 hard gates, bổ sung đầy đủ loading/empty/error/validation states.
- **Trạng thái**: **TODO**

## 2. Business Rationale
P3 scorecard cho thấy 0/86 screens đạt ≥90%. Cần sửa gap domain, data, interaction, layout, accessibility theo vòng nhỏ (≤3 screens/vòng) cho đến khi có ≥5 screens promotion-ready.

## 3. Dependencies
- **Tiên quyết**: P3, P4, P5, P6, P7, P8 (ALL must be DONE)
- **Có thể chạy song song**: Không (cần tất cả input)
- **Điều kiện mở khóa**: P3=DONE ✓, P4=DONE, P5=DONE, P6=DONE ✓, P7=DONE ✓, P8=DONE ✓

## 4. Scope
- **Được phép sửa**: Prototype screens (`index.vue`, `*.vm.ts`, `*.style.css`), thêm `*.test.ts`, `../evidence/P09-gap-closure.md`, `STATUS.md`
- **Loại trừ**: **KHÔNG** sửa `uk.fn/fn.web/view/**` (promotion = P10), **KHÔNG** tạo backend mới, **KHÔNG** thêm dependency

## 5. Sources of Truth
- `evidence/P03-quality-scorecard.md` — điểm, tier, gate status từng screen
- `evidence/P04-shared-component-integration.md` — component mapping
- `evidence/P05-formula-engine.md` — formula provenance
- `evidence/P06-backend-api-integration.md` — endpoint map + NO_BACKEND_ENDPOINT
- `evidence/P07-data-realness.md` — data lineage + phantom live data risk
- `evidence/P08-mathml-presentation.md` — presentation findings
- `.claude/screens/PROTOTYPE-LAW.md` — i18n, đơn vị, chart, formula, biên
- `.claude/governance/LAW.md` — UI rules chung
- `README.md` §E — Q1–Q8 + 8 hard gates
- `.claude/work/STATUS.md` — FIN-001..FIN-019 (pending: FIN-002, 003, 004, 007, 010, 012, 013, 016, 018, 019)

## 6. Current State
- **0 promotion candidates** (P3 max 68.8%)
- **35 screens no test** (hard gate Q5)
- **50 screens Q1<3** (PARTIAL/SHELL, hard gate Q1)
- **18 SHELL screens** (hard gate Q8)
- **FIN tasks pending**: console.log (FIN-002), alert() (FIN-003), i18n (FIN-004), tests (FIN-007), aria (FIN-010), i18n parity (FIN-012), WACC (FIN-016), layout (FIN-018), bulk actions (FIN-019)

## 7. Execution Steps
1. **Select priority screens** from P3 scorecard: FULL depth first (36 screens), then PARTIAL
2. **Work in small cycles** (≤3 screens/cycle):
   - Read SPEC.md for each screen
   - Identify gaps: domain fidelity (Q1), interaction (Q5), layout (Q3), data viz (Q4), a11y (Q8)
   - Fix gaps: wire backend endpoints (P6), add mock badges (P7), implement formula provenance (P5), map components (P4)
   - Add missing states: loading, empty, error, validation
   - Ensure i18n: all UI strings via `t(key)`, vi/en parity 0 lệch
   - Remove console.log, alert() placeholders
   - Write ≥1 `*.test.ts` per screen
   - Run vue-tsc --noEmit PASS
   - Re-score Q1–Q8
3. **Repeat** until ≥5 screens ≥90% + 8 hard gates + tests
4. **If blocked**: NO_BACKEND_ENDPOINT → document finding, skip screen; SPEC_CONFLICT → stop screen, report

## 8. Deliverables
- `../evidence/P09-gap-closure.md` with:
  - [G1] ≥5 screens raised to ≥90% + 8 hard gates + tests
  - [G2] Before/after Q1–Q8 scores per fixed screen
  - [G3] 100% new UI strings via t(key); vi/en parity = 0 lệch
  - [G4] 0 console.log, 0 alert() in modified files (grep proof)
  - [G5] Each promotion candidate has ≥1 *.test.ts PASS
  - [G6] `npm run uk -- check` → exit 0 (verify-architecture + vue-tsc 4 config)
  - [G7] `npm run uk -- test` → exit 0
  - [G8] Remaining screens list with specific reasons
  - [G9] Evidence file
- `STATUS.md` updated (P09 = DONE)

## 9. Acceptance Criteria
- [ ] G1: ≥5 screens promotion-ready (≥90%, all hard gates, has test, not SHELL)
- [ ] G2: Before/after score table for each fixed screen
- [ ] G3: i18n parity verified (script/count)
- [ ] G4: grep proves 0 console.log, 0 alert() in modified files
- [ ] G5: Test file per promotion candidate, test PASS
- [ ] G6: `npm run uk -- check` exit 0
- [ ] G7: `npm run uk -- test` exit 0
- [ ] G8: Incomplete screens documented with reasons
- [ ] G9: Evidence file, STATUS.md updated

## 10. Tests
- `cd uk.vue/src/main/webapp && npm run uk -- check`
- `cd uk.vue/src/main/webapp && npm run uk -- test`
- Per-screen `*.test.ts` via vitest

## 11. Evidence
- `../evidence/P09-gap-closure.md`

## 12. Exit Conditions
- **PASS**: All G1–G9 met
- **FAIL**: Any criterion not met
- **BLOCKED**: NO_BACKEND_ENDPOINT for screen → document + skip; SPEC_CONFLICT → stop + report
- **DOMAIN_GAP**: If business rule unclear → mark DOMAIN_GAP, escalate to investment-architecture

## 13. Checkpoint
- Phase P9 = BLOCKED (waiting for P4, P5 to complete)
- After P4, P5 DONE: P9 becomes READY

## 14. Next Task
P10 (depends on P9)

## 15. Legacy Mapping
- P09-gap-closure.md (T12 Prompt Pack)
- T02–T12 (merged): console.log, i18n, tests, layout, accessibility, FKB, polish, orchestration, fidelity
- FIN-002, 003, 004, 007, 010, 012, 013, 016, 018, 019 → merged into P9