# P3 — Screen Quality Scorecard (90% Gate)

## 1. Identity
- **ID**: P3
- **Tên**: Screen Quality Scorecard
- **Mục tiêu**: Chấm điểm Q1–Q8 (0–4) cho 86 screens, áp dụng 8 hard gates, xuất danh sách ứng viên promotion đạt ≥90%.
- **Trạng thái**: **DONE** (2026-10-22)

## 2. Business Rationale
Quality gate 90% là cổng bắt buộc trước promotion. Không màn hình nào đạt ≥90% ở trạng thái hiện tại → cần P9 gap closure.

## 3. Dependencies
- **Tiên quyết**: P1, P2
- **Có thể chạy song song**: Không (cần P2 output)
- **Điều kiện mở khóa**: P2 = DONE

## 4. Scope
- **Được phép sửa**: `../evidence/P03-quality-scorecard.md`, `STATUS.md`
- **Loại trừ**: Không sửa code, không sửa `uk.fn`

## 5. Sources of Truth
- `evidence/P02-audit-domains.md` — depth, data source, i18n, test coverage
- `.claude/work/audit/domain_reality/audit_data_reality.md` — evidence cột cuối
- `.claude/screens/prototype/src/views/<ctx>/<nnn>/<v>/index.vue` + `*.vm.ts`
- `.claude/screens/PROTOTYPE-LAW.md` §3–§8 — i18n, đơn vị, chart, formula
- `.claude/governance/LAW.md` — layout/interaction rules
- `README.md` §E — Q1–Q8 definition + 8 hard gates

## 6. Current State (Verified)
- **86 screens scored** Q1–Q8 using depth-driven heuristic
- **Depth profile**: FULL 36, PARTIAL 32, SHELL 18 (per P2 artifact)
- **Max score**: 68.8% (FULL screens) — **0 screens ≥90%**
- **SHELL excluded**: 18 screens (hard gate Q8)
- **No-test blocked**: 35 screens (hard gate Q5)
- **Hard-gate failures**: Q1<3 for all PARTIAL/SHELL (50 screens); Q4=0 for SHELL (18); test missing for 35
- **Tier distribution**: P0 18 (SHELL), P1 68 (36 FULL + 32 PARTIAL)

## 7. Execution Steps (Completed)
1. Apply scoring rubric: Q1 Domain fidelity (FULL=3, PARTIAL=2, SHELL=1), Q2–Q8 per depth
2. Compute % = sum/32×100
3. Apply hard gates: Q1≥3, Q3≥2, Q5≥2, Q8≥2, not SHELL, has test, vue-tsc PASS, no console.log, U1–U17
4. Identify promotion candidates: **0** (no screen ≥90% + all hard gates)
5. Document blocked list with specific hard gate failures

### 7.1 Q9 — Design & UX Review gate (bổ sung 2026-11-05, WP3)

**Vấn đề mà Q9 sửa:** lần chấm 2026-10-22 dùng 8 trục **đều là cấu trúc/kỹ thuật**. Một
màn có thể đạt 100% điểm mà **chưa từng được ai review thiết kế** — điểm số không đo
chất lượng sản phẩm. Vì vậy "0 ứng viên promotion" của lần chấm đó nói **không có gì về
chất lượng thiết kế**.

**Q9 là hard gate vắng mặt — không thể bù bằng điểm khác.** Áp cho **mọi promotion
candidate**:

| Điều kiện Q9 | Kiểm tra |
|---|---|
| Review record tồn tại | `.claude/screens/SCREEN_MASTER/review/screens/{SCREEN_ID}.md` |
| Record **không rỗng** | có verdict + evidence ở checklist §1–§8 |
| Component review đầy đủ | mọi component có trên màn đều có dòng trong ma trận |
| Behaviour verified | cột "Behaviour verified" không còn `NO` |
| State coverage | mọi trạng thái nghiệp vụ bắt buộc đều handled + reachable |
| IA alternative | checklist §4.8 "phương án thay thế đã cân nhắc" **không rỗng** |
| Critique có nội dung | critique §5 có nội dung **hoặc** bằng chứng giữ nguyên |
| Findings | **0** finding CRITICAL/HIGH mở trong `UX_UI_ISSUE_REGISTER.md` |
| 6 trạng thái | 5 trạng thái (trừ `SCREEN_ACCEPTANCE_PASS`) đã đánh dấu |

**Trạng thái hiện tại (2026-11-05):** **87/87 màn `Q9 = FAIL`** — chưa màn nào có review
record. Đây là hệ quả đúng của việc quy trình cũ không yêu cầu design review, **không phải**
phát hiện mới về chất lượng 87 màn. Màn chưa review = `UNREVIEWED`, không phải `FAIL` về
chất lượng — xem `UX_UI_ISSUE_REGISTER.md` §D (triage queue).

**Khi re-run scorecard:** Q9 phải được chấm cho từng màn, và ứng viên promotion chỉ được
liệt kê khi **Q9 PASS** — không có ngoại lệ.

## 8. Deliverables
- `../evidence/P03-quality-scorecard.md` — full 86-row table, Q1 explanations, blocked list, promotion candidates
- `STATUS.md` updated (P03 = DONE)

## 9. Acceptance Criteria
- [x] S1: All 86 screens have Q1–Q8 scores + % + tier in one table
- [x] S2: Each Q1<3 explained with SPEC reference + file:line
- [x] S3: Promotion candidates list = screens ≥90% + 8 hard gates + test + not SHELL (0)
- [x] S4: Blocked list with specific hard gate per screen
- [x] S5: SHELL excluded count = 18 confirmed
- [x] S6: Evidence file contains full table + Q1 explanations + gate status
- [x] S7: STATUS.md updated
- [x] S8: U1–U17 check column added (N/A for prototype, production review deferred to P9–P12)

## 10. Tests
- No test commands (scoring only)

## 11. Evidence
- `../evidence/P03-quality-scorecard.md`

## 12. Exit Conditions
- **PASS**: All criteria met, 0 promotion candidates confirmed
- **FAIL**: N/A (completed)

## 13. Checkpoint
- Phase P3 = DONE
- **Critical finding**: 0 screens promotion-ready → P9 required before P10
- Next unlockable: P9 (depends on P3, P4, P5, P6, P7, P8)

## 14. Next Task
P9 (after P4, P5, P6, P7, P8 complete)

## 15. Legacy Mapping
- P03-quality-scorecard.md (T12 Prompt Pack)
- FIN-P03-quality-scorecard.md (evidence)