# Finora Work — Workflow Guide (Outside Tasks)

> **Nguồn chính thức duy nhất** cho workflow Finora → `uk.fn` production.
> Thư mục này chứa tài liệu hướng dẫn chung, checkpoint, roadmap và evidence.
> Thư mục `.claude/work/tasks/` chứa file task canonical P1–P12 **và** chuỗi nghiên cứu sách BR-01…BR-07.

---

## Cấu trúc thư mục

```
.claude/work/
├── README.md              ← File này (hướng dẫn workflow)
├── CHECKPOINT.md          ← Trạng thái thực thi (single source of truth)
├── ROADMAP.md             ← Dependency graph P1→P12, hard gates, legacy mapping
├── STATUS.md              ← Status tracker chi tiết từng task
├── evidence/              ← Bằng chứng từng phase (P01–P12)
│   ├── FIN-P01-discovery.md
│   ├── P02-audit-domains.md
│   ├── P03-quality-scorecard.md
│   ├── P04-shared-component-integration.md
│   ├── P05-formula-engine.md
│   ├── P06-backend-api-integration.md
│   ├── P07-data-realness.md
│   └── P08-mathml-presentation.md
├── evidence/book-research/← Bằng chứng chuỗi nghiên cứu sách (BR-01…BR-07)
│   ├── BR-01-book-inventory.md
│   ├── BR-02-benninga-ch03-wacc.md   (sample artifact, có thể có thêm)
│   └── evidence-registry.md          ← sổ đăng ký bằng chứng (stable evidence_id)
└── tasks/                 ← Task canonical P1–P12 + chuỗi nghiên cứu sách BR-01…BR-07
    ├── P1-repository-discovery.md
    ├── P2-domain-design-audit.md
    ├── P3-quality-scorecard.md
    ├── P4-shared-component-integration.md
    ├── P5-formula-engine.md
    ├── P6-backend-api-integration.md
    ├── P7-data-realness.md
    ├── P8-mathml-presentation.md
    ├── P9-gap-closure.md
    ├── P10-controlled-promotion.md
    ├── P11-regression-verification.md
    ├── P12-independent-review.md
    ├── BR-01-book-inventory-extraction.md
    ├── BR-02-chapter-evidence-extraction.md
    ├── BR-03-theory-validation.md
    ├── BR-04-domain-impact-trace.md
    ├── BR-05-verification-regression.md
    ├── BR-06-master-matrix-acceptance.md
    └── BR-07-domain-data-modeling-foundation.md
```

---

## Quick Start (Phase Execution Protocol)

### Điều kiện tiên quyết

1. Đọc `.claude/work/ROADMAP.md` (dependency graph đầy đủ)
2. Đọc `.claude/work/CHECKPOINT.md` (trạng thái hiện tại)

### Trạng thái hiện tại (2026-10-26)

#### Chuỗi P1–P12 (development → production)

| Phase | Tên | Status | Dependencies |
|-------|-----|--------|--------------|
| P1 | Repository & Architecture Discovery | DONE | — |
| P2 | T12 Domain & Design Audit (86 screens) | DONE | P1 |
| P3 | Screen Quality Scorecard (90% Gate) | DONE | P1, P2 |
| P4 | Shared Component Integration Map | DONE | P1 |
| P5 | Financial Formula Engine & Provenance | DONE (partial evidence) | P1 |
| P6 | Python Backend & API Integration | DONE | P1 |
| P7 | Real Data, Lineage & Scientific Computing | DONE | P1 |
| P8 | MathML & Financial Information Presentation | DONE | P1, P3 |
| P9 | Screen Implementation & Gap Closure | IN_PROGRESS | P3, P4, P5, P6, P7, P8 |
| P10 | Controlled Promotion | BLOCKED | P9 + user approval |
| P11 | Regression & Integration Verification | BLOCKED | P10 |
| P12 | Independent Review & Release Readiness | BLOCKED | P11 |

**Cần chạy tiếp:** P9 (IN_PROGRESS). P4 và P5 đã DONE. P10–P12 BLOCKED chờ P9. BR-07 DONE.

#### Chuỗi BR-01…BR-06 (nghiên cứu sách + hiệu chỉnh domain — track độc lập)

Chuỗi BR **không block** P1–P12 và **không sửa code production** (`uk.fn`/`uk.vue`/`uk.core`). Kết quả của BR (change records, test evidence) được P5/P9/P2/P11 tiêu thụ khi đến phase của chúng.

| Task | Tên | Status | Depends on | Nhóm | Thứ tự chạy trong chuỗi BR |
|------|-----|--------|------------|------|---------------------------|
| BR-01 | Book Inventory & Extraction Verification | DONE | — | A — Inventory | 1 |
| BR-02 | Chapter-by-Chapter Evidence Extraction | DONE | BR-01 | B — Chapter evidence | 2 |
| BR-03 | Theory & Financial-Method Validation | DONE | BR-02 | C — Validation | 3 |
| BR-04 | Domain Impact Trace & Change Proposal | DONE | BR-03 | D+E — Impact + proposal | 4 |
| BR-05 | Verification, Regression & Change Execution | DONE | BR-04 | F — Verify/regression | 5 |
| BR-06 | Master Matrix Linkage & Acceptance Gate | DONE | BR-05 | Matrix + gate | 6 (đóng gate) |
| BR-07 | Domain Data Modeling & Structured Financial Visualization Foundation | DONE | BR-01–BR-06 | Foundation | 7 (đã hoàn tất) |

**Quy tắc chạy BR:** BR-01…BR-07 đã DONE. BR chain không block P1–P12.

**Có thể chạy song song:** P4 (READY) có thể chạy cùng lúc với BR-07 (không xung phạm vi). Các chương còn lại của BR-02 có thể tiếp tục theo nhu cầu (không bắt buộc đọc toàn bộ sách).

---

## Thứ tự chạy tiếp theo (Next Run Order)

### Track P1–P12 (production → uk.fn)
1. P9 — Screen Implementation & Gap Closure (IN_PROGRESS)
2. P10 — Controlled Promotion (BLOCKED, chờ P9 + user approval "OK PROMOTE TO PRODUCTION")
3. P11 — Regression & Integration Verification (BLOCKED, chờ P10)
4. P12 — Independent Review & Release Readiness (BLOCKED, chờ P11)

### Track BR (nghiên cứu sách, độc lập, không sửa production)
BR-01…BR-07 đều DONE. Không còn track BR đang chạy.

---

## Cách chạy một phase (trong phiên Claude mới)

Khi user yêu cầu chạy `Pn` hoặc `BR-0n`:

1. Đọc `.claude/work/CHECKPOINT.md` (trạng thái hiện tại)
2. Đọc đúng file định nghĩa task: `.claude/work/tasks/Pn-....md` hoặc `.claude/work/tasks/BR-0n-....md`
3. Đọc các evidence liên quan tại `.claude/work/evidence/` (hoặc `.claude/work/evidence/book-research/` cho BR)
4. Kiểm tra `git status` và `git diff`
5. Thực hiện công việc theo task file
6. Chạy kiểm thử, cập nhật checkpoint + STATUS.md, báo cáo kết quả

### Ví dụ chạy BR-01 (đầu tiên của chuỗi sách)

```
# Kilo đọc file task:
.claude/work/tasks/BR-01-book-inventory-extraction.md
```

### Ví dụ chạy P4

```
# Kilo đọc file task:
.claude/work/tasks/P4-shared-component-integration.md
```

---

## Hard Gates (Không thể bù bằng điểm số)

| Gate | Yêu cầu | Áp dụng |
|------|---------|---------|
| Q1 | Domain fidelity ≥ 3/4 | Tất cả FULL/PARTIAL |
| Q2 | Backend wiring (service import) | Tất cả màn consume backend |
| Q3 | Formula provenance (#N → FormulaCatalog) | Tất cả màn công thức |
| Q4 | i18n vi/en parity (0 lệch) | Tất cả màn i18n |
| Q5 | Test coverage ≥ 1 *.test.ts | Tất cả promotion candidate |
| Q6 | vue-tsc --noEmit PASS | Tất cả VM/.vue đã sửa |
| Q7 | No console.log debug | Tất cả file đã sửa |
| Q8 | No SHELL screen promoted | 18 màn SHELL |
| **Q9** | **Design & UX review record tồn tại và không rỗng** — `SCREEN_MASTER/review/screens/{SCREEN_ID}.md`; **0 finding CRITICAL/HIGH mở**; 6 trạng thái nghiệm thu đã đánh dấu | **Mọi promotion candidate** (bổ sung 2026-11-05, WP3) |
| U1–U17 | LAW.md MUST/MUST NOT | Tất cả màn production (P09–P12) |

**BR chain:** không áp hard gate Q1–Q8/U1–U17 (BR không sửa màn/production). BR-06 đóng gate nhận các tiêu chí G1–G10 của yêu cầu nghiên cứu sách (xem file task BR-06).

**Q9 (WP3, 2026-11-05):** hard gate này thêm một trục **thiết kế/UX** vào bộ Q1–Q8 — trước đó bộ hard gate **hoàn toàn là cấu trúc/kỹ thuật**, nên một màn có thể đạt 100% điểm mà không từng được ai review thiết kế. Q9 là **điều kiện vắng mặt** (không thể bù bằng điểm khác). Chi tiết: `.claude/screens/SCREEN_MASTER/audit/WORKFLOW_DESIGN_REVIEW_AUDIT.md`; 6 trạng thái nghiệm thu: `.claude/skills/s12-review-audit/SKILL.md` §36E.

---

## Ranh giới bảo hộ (Production Gate)

| Khu vực | Quyền | Ghi chú |
|---------|-------|---------|
| `.claude/work/tasks/` | ✅ FULL | Chỉ task canonical P1–P12 và BR-01…BR-06 |
| `.claude/screens/{CTX}/{NNN}/**` spec content | ✅ evidence-gated | `SPEC.md`/`domain/`/`entity/`/`i18n/`/HTML mock — sửa kèm `evidence_id`/`#ID`/chỉ thị user (rule 2026-11-04) |
| `.claude/screens/` tree layout · `REGISTRY.md` · `prototype/` | ❌ READ-ONLY | Cấm move/rename/delete; regenerate prototype, không sửa tay |
| `uk.vue` | ❌ READ-ONLY (cho đến P4/P9) | Shared component lib |
| `uk.core` | ❌ READ-ONLY (cho đến P9) | Backend |
| `uk.fn/fn.ctx` | ❌ READ-ONLY | FormulaCatalog SSOT |
| `uk.fn/fn.web/view/` | ❌ FORBIDDEN (cho đến P10 approval) | Production target |
| `scripts/` | ❌ READ-ONLY | Data scripts |
| `.claude/knowledge/books/*.pdf` | ❌ READ-ONLY | 3 cuốn sách, chỉ đọc, không sửa |

**Không tự sửa `uk.fn`. Không tự promote vào production trước khi user phê duyệt rõ ràng. BR chain KHÔNG được tự sửa code production; bất kỳ thay đổi domain nào từ BR-04 chỉ thực hiện khi đã được phê duyệt và nằm trong quyền, ngược lại đánh dấu BLOCKED + lý do.**

> **Cập nhật rule 2026-11-04 (user directive):** `.claude/screens/{CTX}/{NNN}/**` **spec content** (SPEC.md · domain/ · entity/ · i18n/ · HTML mock) được phép sửa khi **evidence-gated** (mang `evidence_id` BR / FormulaCatalog `#ID` / chỉ thị user). Cây layout + `REGISTRY.md` + `prototype/` vẫn READ-ONLY. Chi tiết: `CLAUDE.md` §2. Các dòng "BR KHÔNG sửa screens" trong task BR-04/06/07 là đúng theo quyền thời điểm 2026-10 (chưa có rule mới); từ 2026-11-04, spec edit theo BR evidence vẫn phải **đăng ký change record + được user phê duyệt** — không tự động.

---

## Tiếp sau khi gián đoạn phiên

1. Đọc `.claude/CURRENT.md` (glance + resume entry)
2. Đọc `.claude/work/STATUS.md` cho trạng thái task (SoT — nơi ghi trạng thái)
3. Đọc `.claude/work/CHECKPOINT.md` cho gates + blocker cụ thể
4. Đọc `.claude/work/evidence/P{last}-*.md` (P phase) hoặc `.claude/work/evidence/book-research/` (BR phase) cho ngữ cảnh
5. Resume từ phase READY tiếp theo — hiện tại là **P9 (IN_PROGRESS)**; P10 chờ user approval

---

## Legacy Mapping (Hệ thống cũ → Official)

| Hệ thống cũ | Phân loại | Ánh xạ sang |
|-------------|-----------|-------------|
| T01–T12 | SUPERSEDED / MERGE_INTO_TASK | P1–P12 |
| FIN-001–FIN-019 | KEEP_CANONICAL / MERGE_INTO_TASK | P1–P12 |
| P01–P12 (T12 Pack) | REPLACED | P1–P12 (this workspace) |
| BR-01…BR-06 | MỚI (không trùng P1–P12) | `.claude/work/tasks/BR-0*.md` |
| BR-07 | MỚI | `.claude/work/tasks/BR-07-domain-data-modeling-foundation.md` |
| `master-audit-task.md` | MERGE_INTO_TASK | `tasks/SCREEN-MASTER-TASK.md` PART 0 |

Chi tiết tại `.claude/work/ROADMAP.md` §Task Classification.

---

## Governance References

- `.claude/CLAUDE.md` → `.claude/governance/AGENTS.md` → `fn-router.md` → `LAW.md`
- `.claude/screens/` = tree layout protected (không move/rename/xóa); **spec content sửa được khi evidence-gated** (`evidence_id`/`#ID`/chỉ thị user) — rule 2026-11-04; `REGISTRY.md` + `prototype/` vẫn READ-ONLY
- `uk.fn/fn.web/view/` = EMPTY, được bảo hộ cho đến khi P10 user approval
- FormulaCatalog = `uk.fn/fn.ctx/fml/dom/formula/` (SSOT #1–521)
- 3 Sách tài chính = `.claude/knowledge/books/` (đã kiểm tra inventory qua BR-01)
- Sổ bằng chứng sách = `.claude/work/evidence/book-research/evidence-registry.md` (stable evidence_id)

---

## Contact / Escalation

- **Phase bị block**: Kiểm tra `.claude/work/STATUS.md` cho trạng thái + `.claude/work/CHECKPOINT.md` cho blocker cụ thể
- **Tranh chấp phạm vi**: dùng `.claude/CLAUDE.md` §2 Scope and Permissions + `.claude/governance/fn-router.md`
- **Khoảng trống nghiệp vụ**: Escalate lên `investment-architecture` skill (`skills/s4-investment-architecture/`)
- **Violation LAW UI**: Tham khảo `governance/LAW.md` U1–U17
- **BR chain**: Xem `.claude/work/tasks/BR-0*.md` và `STATUS.md` §Book Research Chain
- **Chuỗi SCRE-MASTER (khác P1–P12)**: `tasks/SCREEN-MASTER-TASK.md` (PART 0 = execution framework) + `evidence/P04-screen-architecture.md`

---

**Cập nhật lần cuối**: 2026-10-27 (P4/P5 reconciled to DONE; BR-07 reconciled to DONE per acceptance report PASS; P9 IN_PROGRESS)
**Next Review**: Sau khi P9 đạt G1 (≥5 screens promotion-ready)

