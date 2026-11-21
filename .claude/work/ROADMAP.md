# Finora Official Roadmap — P1 → P12

> **Nguồn chính thức duy nhất** cho toàn bộ công việc Finora → `uk.fn` production.
> Tham chiếu: `STATUS.md` (trạng thái thực thi), `evidence/` (bằng chứng).
> **Không** duy trì roadmap song song ở `.claude/screens`, `uk.fn`, hay thư mục khác.
>
> **SoT trạng thái:** `STATUS.md` là nơi ghi trạng thái task. File này chỉ giữ
> dependency graph + hard gate + legacy mapping; **không** lặp lại trạng thái phase.

---

## Dependency Graph (Thực tế từ audit P01–P08)

```
P01 (Discovery)
   ├──► P02 ─┐
   ├──► P03 ─┤
   ├──► P04 ─┤
   ├──► P05 ─┤
   ├──► P06 ─┤
   ├──► P07 ─┤
   └──► P08 ─┴──► P09 (Gap Closure) ──► P10 (Controlled Promotion)
                                            │  ⚠ user approval: "OK PROMOTE TO PRODUCTION"
                                            ▼
                                         P11 (Regression)
                                            │
                                            ▼
                                         P12 (Independent Review)
```

> **BR chain (BR-01…BR-07)** là track độc lập: không block P1–P12, không sửa production.
> Đã DONE; change records sẵn sàng cho P5/P9/P11 (xem `STATUS.md`).

---

## Phase Overview

| Phase | Title | Priority | Status | Dependencies | Key Deliverable |
|-------|-------|----------|--------|--------------|-----------------|
| **P1** | Repository & Architecture Discovery | P0 | DONE | — | Architecture map, T12 A-E state, prototype vs production boundary |
| **P2** | T12 Domain & Design Audit (86 screens) | P1 | DONE | P1 | Depth classification (FULL 37 / PARTIAL 36 / SHELL 13 — actual filesystem count per P3), test coverage, i18n parity |
| **P3** | Screen Quality Scorecard (90% Gate) | P1 | DONE | P1, P2 | Q1–Q8 (+ **Q9** design review from WP3) scores, hard-gate status, 0 promotion candidates |
| **P4** | Shared Component Integration Map | P1 | DONE | P1 | `Finora*` → `Nts*` mapping, token mapping, chart rule verification, impact list |
| **P5** | Financial Formula Engine & Provenance | P1 | DONE (PARTIAL) | P1 | Formula provenance table (#N, FM-*, DERIVED-*), reference tests, doc drift log |
| **P6** | Python Backend & API Integration | P1 | DONE | P1 | Endpoint catalog (18 Ninja routers), 14/18 screens mapped, 5/5 API tests PASS |
| **P7** | Real Data, Lineage & Scientific Computing | P1 | DONE | P1 | 4-group classification, phantom live data risk (60 MOCK screens), 5 JSON stores, verify_data.py PASS |
| **P8** | MathML & Financial Information Presentation | P2 | DONE | P1, P3 | Formula display inventory, finite value guards, unit placement, chart pair rule, MathML decision |
| **P9** | Screen Implementation & Gap Closure | P2 | IN_PROGRESS | P3, P4, P5, P6, P7, P8 | ≥5 screens ≥90% + hard gates + tests, i18n parity, no console.log, vue-tsc PASS |
| **P10** | Controlled Promotion (Prototype → Production) | P2 | AWAITING_APPROVAL | P9 + user approval | Batch selection (3–5 screens), diff proposal, compatibility matrix, rollback plan, **await user approval** |
| **P11** | Regression & Integration Verification | P2 | BLOCKED | P10 | Full BE/FE test suite PASS, formula correctness, API contracts, navigation tree |
| **P12** | Independent Review & Release Readiness | P3 | BLOCKED | P11 | PASS/FAIL/BLOCKED classification, spot-check 5 screens, U1–U17 verification, final decision |

---

## Hard Gates (Không thể bù bằng điểm số)

| Gate | Requirement | Applies To |
|------|-------------|------------|
| Q1 | Domain fidelity ≥ 3/4 | All FULL/PARTIAL screens |
| Q2 | Backend wiring (service import) | All backend-consuming screens |
| Q3 | Formula provenance (#N → FormulaCatalog) | All formula screens |
| Q4 | i18n vi/en parity (0 lệch) | All i18n screens |
| Q5 | Test coverage ≥ 1 *.test.ts | All promotion candidates |
| Q6 | vue-tsc --noEmit PASS | All modified VM/.vue files |
| Q7 | No console.log debug | All modified files |
| Q8 | No SHELL screen promoted | 13 SHELL screens |
| **Q9** | **Design & UX review record exists and non-empty** — `SCREEN_MASTER/review/screens/{SCREEN_ID}.md`; **0 open CRITICAL/HIGH findings**; 6 acceptance states marked | **Every promotion candidate** (added 2026-11-05, WP3) |
| U1–U17 | LAW.md MUST/MUST NOT | All production screens (P09–P12) |

> **Q9 detail** (WP3, 2026-11-05): adds a **design/UX** axis to Q1–Q8 — before this, all
> hard gates were purely structural/technical, so a screen could score 100% without ever
> being design-reviewed. Q9 is an **absence condition** (cannot be compensated by other
> scores). Details: `.claude/screens/SCREEN_MASTER/audit/WORKFLOW_DESIGN_REVIEW_AUDIT.md`;
> 6 acceptance states: `.claude/skills/s12-review-audit/SKILL.md` §36E.

---

## Promotion Eligibility (Current State)

> Cập nhật: 2026-11-12 (reconcile với `STATUS.md`). **SoT:** `STATUS.md` + `CHECKPOINT.md`.

| Metric | Value | Status |
|--------|-------|--------|
| Screens scored ≥90% | 0 | ❌ (P3 baseline max 68.8%) |
| Screens with all hard gates (Q1–Q9) | 0 | ❌ |
| Screens with test + not SHELL | có test: 8 màn đã gắn ở P9 cycles | ⚠️ chưa đủ ≥5 promotion-ready |
| Q9 review records | 4 / 87 (APA001 · ANL001 · ACC005 · CFN003; 1 ACCEPT-eligible = ACC005) | ⚠️ 83 backlog |

**Conclusion**: P9 must raise **≥5 screens** to promotion-ready (≥90% + Q1–Q9 + test + not SHELL)
before P10 can open. P10 currently **AWAITING_APPROVAL** (user directive 2026-11-04: "Giữ, chờ P10 batch").

---

## Task Classification & Legacy Mapping

| Legacy Task Group | Classification | Mapped to Official Phase | Notes |
|-------------------|----------------|--------------------------|-------|
| T01 (TypeScript errors) | `SUPERSEDED` | — | Already VERIFIED (0 errors) |
| T02 (console.log) | `MERGE_INTO_TASK` | P9 / FIN-002 | 17 console.log sites |
| T03 (i18n hardcoded) | `MERGE_INTO_TASK` | P9 / FIN-004 | 205+ strings |
| T04 (write tests) | `MERGE_INTO_TASK` | P9 / FIN-007 | 8 high-risk tests |
| T05 (layout standard) | `MERGE_INTO_TASK` | P9 / P3 scoring | Part of Q3 scoring |
| T06 (FKB integration) | `KEEP_AS_REFERENCE` | FIN-014–019 | 3 VERIFIED, 1 TODO (FIN-016) |
| T07 (UI consistency) | `MERGE_INTO_TASK` | P9 / P3 scoring | Part of Q6 scoring |
| T08 (accessibility) | `MERGE_INTO_TASK` | P9 / FIN-010 | Part of Q8 scoring |
| T09 (advanced FKB) | `KEEP_AS_REFERENCE` | FIN-014–019 | Covered by FIN tasks |
| T10 (final polish) | `MERGE_INTO_TASK` | P9 / P11 | Part of polish tier |
| T11 (global orchestration) | `MERGE_INTO_TASK` | P9 | Screen implementation |
| T12 (prototype fidelity) | `MERGE_INTO_TASK` | P9 | Gap closure |
| FIN-001 | `KEEP_CANONICAL` | — | VERIFIED, delta audit done |
| FIN-002 | `MERGE_INTO_TASK` | P9 | console.log classification |
| FIN-003 | `MERGE_INTO_TASK` | P9 | alert() placeholders |
| FIN-004 | `MERGE_INTO_TASK` | P9 | i18n catalog |
| FIN-005 | `MERGE_INTO_TASK` | P4 | ECharts → NtsChart |
| FIN-006 | `MERGE_INTO_TASK` | P7 / P9 | Mock data centralization |
| FIN-007 | `MERGE_INTO_TASK` | P9 | Test writing |
| FIN-008 | `MERGE_INTO_TASK` | P9 | Lint rule |
| FIN-009 | `MERGE_INTO_TASK` | P9 / P10 | Nav gaps → route mapping |
| FIN-010 | `MERGE_INTO_TASK` | P9 | aria-label |
| FIN-011 | `MERGE_INTO_TASK` | P9 | Cleanup null/ dirs |
| FIN-012 | `MERGE_INTO_TASK` | P9 | i18n parity script |
| FIN-013 | `MERGE_INTO_TASK` | P9 | DataSourceClass badges |
| FIN-014 | `KEEP_CANONICAL` | — | VERIFIED (Metrics Explorer) |
| FIN-015 | `KEEP_CANONICAL` | — | VERIFIED (Formula Explorer) |
| FIN-016 | `MERGE_INTO_TASK` | P5 / P9 | WACC live recompute |
| FIN-017 | `KEEP_CANONICAL` | — | VERIFIED (Ref Browser) |
| FIN-018 | `MERGE_INTO_TASK` | P9 | Layout standard |
| FIN-019 | `MERGE_INTO_TASK` | P9 | ORD-001 bulk actions |
| `master-audit-task.md` | `MERGE_INTO_TASK` | `SCREEN-MASTER-TASK.md` PART 0 | Hợp nhất 2026-11-12; file gốc để redirect stub |
| `kilo-tasks/` (T01–T12) | `RETIRED` | P1–P12 | Chỉ còn trong `.claude/worktrees/*`, không có trong checkout này |

---

## Book References (Verified)

| Book | Author | Pages | ISBN | Trạng thái xác minh (BR-01) | Use Case |
|------|--------|-------|------|-----------------------------|----------|
| Advances in Financial Machine Learning | Marcos López de Prado | 393 | 978-1-119-48208-6 | Tồn tại + truy xuất OK; văn bản trích xuất được; metadata xác minh từ pdfinfo; TOC số trang **không hoàn toàn đáng tin cậy** (phải trích dẫn theo trang in đã xác minh) | ML features, cross-validation, feature importance (if ML needed) |
| Algorithmic Trading | Ernie Chan | 225 | 978-1-118-46014-6 | Tồn tại + truy xuất OK; văn bản trích xuất được; metadata xác minh từ pdfinfo | Strategy rationale, backtesting, risk management (if algo trading needed) |
| Financial Modeling (4th Ed.) | Simon Benninga | 1143 | 978-0-262-02728-1 | Tồn tại + truy xuất OK; văn bản trích xuất được; metadata xác minh từ pdfinfo; Ch3 WACC thực tế bắt đầu trang in 77 (không phải p64 như mục lục) | Excel/VBA financial models, formulas, corporate finance (core reference) |

> Nguồn chi tiết: `.claude/work/evidence/book-research/BR-01-book-inventory.md` + `evidence-registry.md` (BR-01). Trích dẫn từ sách phải dùng số trang in đã xác minh từ nội dung, KHÔNG tự tạo hay tin vào mục lục sai lệch. Rule: Chỉ trích xuất khi phase cụ thể yêu cầu. Không đọc toàn bộ sách trong P1.

---

## Checkpoint & Launch Verification

- [x] ROADMAP.md created
- [x] All P1–P12 phases have individual task files (in `work/tasks/`)
- [x] Dependency graph valid — P1–P8 DONE, P9 IN_PROGRESS, P10 AWAITING_APPROVAL, P11/P12 BLOCKED
- [x] Phase P1 (P01) executable — already completed
- [x] No modifications to `uk.fn` (production target protected)
- [x] No parallel task system created
- [x] STATUS.md is single source of truth

---

## Next Phase to Execute

**P9 — Gap Closure** (IN_PROGRESS). Mục tiêu: nâng **≥5 screens** lên promotion-ready
(≥90% + Q1–Q9 + test + not SHELL). Đây là điều kiện BẮT BUỘC để mở P10.

- Task file: `.claude/work/tasks/P9-gap-closure.md`
- Evidence: `.claude/work/evidence/P09-gap-closure.md`
- Trạng thái chi tiết: `STATUS.md` §P9 (SoT)
- P10 chỉ mở khi P9 có ≥5 candidates **và** user "OK PROMOTE TO PRODUCTION".

> **Track phụ (design review / WP):** đã DONE 2026-11-05 — Q9 hard gate + §4.8/§4.9 SPEC.
> Không tạo phase mới; tiêu thụ trong P9/P12.