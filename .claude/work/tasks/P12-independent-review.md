# P12 — Independent Review & Release Readiness

## 1. Identity
- **ID**: P12
- **Tên**: Independent Review & Release Readiness
- **Mục tiêu**: Review toàn bộ bằng chứng, phân loại từng hạng mục PASS/FAIL/BLOCKED/NOT_VERIFIED, và đưa ra quyết định cuối cùng về release readiness. **Reviewer độc lập (Claude) — Kilo cung cấp bằng chứng.**
- **Trạng thái**: **TODO**

## 2. Business Rationale
Cổng cuối cùng trước khi kết luận production-ready. Phải kiểm chứng lại độc lập, không tin báo cáo tự khai. Phát hiện violation thì tạo prompt sửa lỗi.

## 3. Dependencies
- **Tiên quyết**: P11 (regression verification PASS)
- **Có thể chạy song song**: Không
- **Điều kiện mở khóa**: P11 = DONE (all tests PASS)

## 4. Scope
- **Được phép sửa**: `../evidence/P12-independent-review.md`, `../evidence/P12-remediation-prompts.md`, `STATUS.md` — **KHÔNG sửa code** (trừ khi viết prompt sửa lỗi)
- **Loại trừ**: Không tự sửa code để làm xanh gate

## 5. Sources of Truth
- `evidence/P01` … `evidence/P11` — toàn bộ evidence files
- `.claude/work/STATUS.md` — trạng thái cuối
- `evidence/P03-quality-scorecard.md` — scorecard (nguồn sự thật cho quality gate)
- `evidence/P10-controlled-promotion.md` — batch + rollback plan
- `evidence/P11-regression-verification.md` — test results
- `.claude/work/README.md` §Hard Gates (90% gate + Q1–Q9 + U1–U17) và §Production Gate (promotion)
- `.claude/screens/PROTOTYPE-LAW.md` — đối chiếu vi phạm luật
- `.claude/governance/LAW.md` — path-scope production
- `uk.vue/src/main/webapp/screen-runtime/CLAUDE.md` — gate bắt buộc

## 6. Current State
- **Pending**: All P1–P11 must complete first

## 7. Execution Steps
1. **Independent verification** (chạy lại ít nhất 3 lệnh):
   - `npm run uk -- check` → exit 0
   - `npm run uk -- test` → exit 0
   - `cd uk.core && python -m pytest` → exit 0
2. **Spot-check 5 promoted screens**: Read files, verify:
   - Uses `Nts*` components (not `Finora*`)
   - Has `@Bean` / `defineScreenRegistration`
   - i18n vi/en parity
   - Has `*.test.ts` PASS
   - No `Finora*` import in production view
   - No `console.log` / `alert(` in modified files
   - No new `eval`/`new Function` outside INV-006
3. **Verify each hard gate** on each promoted screen
4. **Cross-check** each P1–P11 acceptance criterion with evidence
5. **Verify rollback plan** feasible (read, don't execute)
6. **Check PROTOTYPE-LAW.md** §3–§7 violations
7. **Classify each item**: PASS / FAIL / BLOCKED / NOT_VERIFIED
8. **Create remediation prompts** for unhandled findings → `../evidence/P12-remediation-prompts.md`
9. **Final decision**: `RELEASE_READY` / `NOT_READY` / `BLOCKED` with reasoning
10. **Spot-check U1–U17** on 5 screens (especially U2/U3 B1/B2 chrome, U5 gap, U6 cards, U7 units, U8 table‖chart, U10 max-width, U12 formula)
11. **Verify Q9 — Design & UX Review (bổ sung 2026-11-05, WP3)**: mỗi màn được promote phải có review record tại `.claude/screens/SCREEN_MASTER/review/screens/{SCREEN_ID}.md`, **không rỗng**, với:
    - checklist §1–§8 có verdict + evidence
    - ma trận component: mọi component có trên màn đều có dòng; "Behaviour verified" không còn `NO`
    - checklist §4.8 (phương án bố cục thay thế) **không rỗng**
    - critique §5 (điểm chưa tối ưu) **có nội dung** hoặc có bằng chứng giữ nguyên
    - 0 finding CRITICAL/HIGH mở trong `UX_UI_ISSUE_REGISTER.md`
    - 5 trạng thái nghiệm thu (trừ `SCREEN_ACCEPTANCE_PASS`) đã đánh dấu

    Một màn **thiếu** review record → `Q9 = FAIL` → **không được promote**, không phải "chưa
    kiểm tra". Không có ngoại lệ.
12. **Cross-check the design claims, not just the commands**: với 5 màn spot-check, đọc thẳng
    review record và đối chiếu với prototype thật — verdict trong record có khớp hành vi
    code không. Không tin lời khai của record.

## 8. Deliverables
- `../evidence/P12-independent-review.md` with:
  - [I1] Classification table: every P1–P11 item → PASS/FAIL/BLOCKED/NOT_VERIFIED + evidence
  - [I2] ≥3 independent verification commands re-run (exit code + output)
  - [I3] Spot-check table: 5 screens × 6 criteria (Nts component, @Bean, i18n, test, no Finora*, no console.log)
  - [I4] Grep: no `Finora*` in production view
  - [I5] Each promoted screen has `*.test.ts` PASS — list test names
  - [I6] Rollback plan feasibility assessment
  - [I7] Unhandled findings list: severity (BLOCKER/MAJOR/MINOR) + file:line
  - [I8] `../evidence/P12-remediation-prompts.md` — fix prompts per finding (format: task file chuẩn — objective · input · dependency · output · acceptance · verification · status)
  - [I9] Final decision + conditions for RELEASE_READY
  - [I10] STATUS.md updated + final report
  - [I11] U1–U17 spot-check table: 5 screens × 17 rules → PASS/VIOLATION/N/A
  - [I12] Q9 table: mỗi màn promoted × 9 điều kiện Q9 → PASS/FAIL + evidence path
- `STATUS.md` updated (P12 = DONE)
- `../evidence/P12-remediation-prompts.md`

## 9. Acceptance Criteria
- [ ] I1: Complete classification table for all P1–P11 items
- [ ] I2: ≥3 independent commands re-run with output
- [ ] I3: 5-screen spot-check table complete
- [ ] I4: Grep proves no Finora* in production
- [ ] I5: Test list per promoted screen
- [ ] I6: Rollback plan assessed
- [ ] I7: Findings with severity + location
- [ ] I8: Remediation prompts created (proper format)
- [ ] I9: Final decision with reasoning
- [ ] I10: STATUS.md + final report (10 items)
- [ ] I11: U1–U17 spot-check on 5 screens

## 10. Tests
- Re-run: `npm run uk -- check`, `npm run uk -- test`, `cd uk.core && python -m pytest`
- Spot-check manual verification (not automated)

## 11. Evidence
- `../evidence/P12-independent-review.md`
- `../evidence/P12-remediation-prompts.md`

## 12. Exit Conditions
- **PASS**: All I1–I11 met, decision = RELEASE_READY
- **NOT_READY**: Decision = NOT_READY with conditions
- **BLOCKED**: Decision = BLOCKED with blockers
- **FAIL**: Evidence missing for mandatory item → NOT_VERIFIED, cannot PASS

## 13. Checkpoint
- Phase P12 = BLOCKED (waiting for P11)
- After P11 PASS: P12 becomes READY

## 14. Next Task
**WORKFLOW COMPLETE** — Final report delivered

## 15. Legacy Mapping
- P12-independent-review.md (T12 Prompt Pack)
- T12 final verification
- Independent review per IFWST/Cát Truồi model