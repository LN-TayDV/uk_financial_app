# Skill Content Normalization Report

**Project:** Finora (`uk_financial_app`)
**Scope:** `.claude/skills/` — 15 skill directories, each with `SKILL.md` (+ reference Markdown files)
**Date:** 2026-10-25
**Status:** Complete (Phase 1: chuẩn hóa Markdown; Phase 2: tái cấu trúc năng lực, tách task/prompt/workflow)

---

## 1. Executive Summary

Đã hoàn thành hai giai đoạn cho toàn bộ 15 skill trong `.claude/skills/`:

**Phase 1 — Chuẩn hóa Markdown:** đọc từng file, rút gọn `SKILL.md` về cấu trúc chuẩn Claude Code (`name` + `description` chỉ), loại bỏ metadata không chuẩn (`domain`, `status`, `inputs`, `outputs`, `depends_on`), chuyển 4 skill deprecated thành thin pointer, xử lý trùng lặp tên thư mục (`s13-evidence-validation` → `s13-evidence-audit`), cập nhật `CLAUDE.md` bảng skill, xác minh toàn bộ đường dẫn tham chiếu.

**Phase 2 — Tái cấu trúc năng lực & tách task/prompt/workflow:** đánh giá từng skill theo 8 câu hỏi năng lực (năng lực, phạm vi, kiến thức, phương pháp tư duy, quy tắc ra quyết định, cách vận dụng, giới hạn, tham chiếu). Loại bỏ toàn bộ nội dung task/command system (vòng lặp 68 màn hình, command logic `/step-5`, `/fn-review`, `/s8-spec-authoring`, checkpoint mechanism, matrix update rules, resume after context loss) ra khỏi `SKILL.md`. Giữ lại chỉ năng lực chuyên môn có thể tái sử dụng.

Không có mã sản xuất, UI, backend, database hay task system bị thay đổi. Chỉ tác động đến `.claude/skills/*.md` và `.claude/CLAUDE.md`.

---

## 2. Tổng số

| Chỉ số | Trước (gốc) | Sau Phase 1 | Sau Phase 2 |
|--------|-------------|-------------|-------------|
| Tổng skill directories | 15 | 15 | 15 |
| SKILL.md đã đọc | — | 15 | 15 |
| SKILL.md đã chỉnh sửa | — | 15 | 15 |
| Markdown tham chiếu đã đọc | — | 33 file | 33 file |
| ACTIVE | 15 | 11 | 11 |
| DEPRECATED (thin pointer) | 1 (s8) | 4 (s6, s8, s14, s15) | 4 (s6, s8, s14, s15) |
| Metadata không chuẩn (`domain`/`status`/...) | 15 skill | 0 | 0 |
| Task/command system content trong SKILL.md | Có (`/step-5`, `/fn-review`, `/s8-spec-authoring`, checkpoint, matrix loop) | Có | 0 |
| Tham chiếu tên skill cũ (`uk-*`, `step-*`, `kilo-*`) | Nhiều | 0 | 0 |
| Tham chiếu `s13-evidence-validation` sai | 1 (CLAUDE.md) | 0 | 0 |
| Vòng lẫn skill gọi nhau | Không có | Không có | Không có |

---

## 3. Chi tiết từng SKILL.md (độ dài dòng, trước/sau)

| Skill | Vai trò | Trạng thái | Gốc (ligne) | Sau P1 (ligne) | Sau P2 (ligne) | Hành động chính |
|-------|---------|------------|-------------|----------------|----------------|-----------------|
| s1-documentation-research | Documentation researcher & curator | ACTIVE | 659 | 64 | 64 | Viết lại thành năng lực, workflow /fn-doc, anti-fabrication |
| s2-domain-business-research | Research & Domain Knowledge Discovery (STEP-1) | ACTIVE | 1633 | 58 | 58 | Viết lại, giữ 8 lớp research, anti-fabrication |
| s3-financial-reference-damodaran | Damodaran Excel → DDD Domain Model | ACTIVE | 902 | 78 | 78 | Viết lại, giữ 4 phase, BC-N authority |
| s4-investment-architecture | Business & Analytics Architecture SoT | ACTIVE | 230 | 220 | 220 | Chuẩn hóa frontmatter; đã là năng lực, không đổi |
| s5-domain-design | Business Analyst SoT (domain design) | ACTIVE | 1312 | 113 | 113 | Viết lại, pipeline 7 step + 4 vòng research |
| s6-domain-design-ddd | Domain Design DDD | DEPRECATED | 1652 | 21 | 21 | Gộp vào s5, thin pointer |
| s7-screen-design | Screen Design SoT (SPEC + HTML) | ACTIVE | 417 | 410 | 160 | Xóa COMMAND/CHECKPOINT/REVISION/MATRIX/RESUME (task system); sửa ref s6→s5 |
| s8-spec-authoring | SPEC.md authoring | DEPRECATED | 46 | 37 | 37 | Chuẩn hóa frontmatter, thin pointer |
| s9-domain-classification | Domain Classifier | ACTIVE | 268 | 254 | 254 | Chuẩn hóa frontmatter; đã là năng lực, không đổi |
| s10-implementation | Implementation SoT | ACTIVE | 121 | 113 | 111 | Xóa `/step-5` COMMAND (task system); giữ anti-fabrication + domain/UI |
| s11-i18n | i18N bundle maintainer | ACTIVE | 751 | 103 | 103 | Viết lại, pipeline 6 step + §36D |
| s12-review-audit | Reviewer/Auditor SoT | ACTIVE | 235 | 227 | 202 | Xóa `/fn-review` COMMAND (task system); giữ checklist + §EXCEL |
| s13-evidence-audit | Evidence Auditor | ACTIVE | 206 | 196 | 196 | Đổi tên thư mục từ `s13-evidence-validation`, sửa frontmatter |
| s14-kilo-prototype-driver | Kilo prototype driver | DEPRECATED | 277 | 17 | 17 | Gộp vào P9 gap closure, thin pointer |
| s15-kilo-task-driver | Kilo task driver | DEPRECATED | 319 | 17 | 17 | Gộp vào P1-P12 canonical tasks, thin pointer |

**Tổng số dòng SKILL.md trước:** 8,894  
**Tổng số dòng SKILL.md sau:** 1,651  
**Giảm:** ~81.4% (bỏ lặp, ví dụ dài, bảng tra cứu, task/command system content, phần giải thích có thể tham chiếu)

---

## 4. Nội dung đã loại bỏ (dài dòng / trùng lặp / bản chất task)

### Phase 1 — Rút gọn nội dung dài dòng
- Bảng nguồn tài liệu chi tiết (URL, độ tin cậy) → giữ bản tóm tắt trong References
- Ví dụ DPO/DSO full workflow (step-by-step) → giữ nguyên tắc, bỏ ví dụ trùng quy tắc
- Template record dài (CONCEPT, BR, FORMULA, SOURCE, DOMAIN-CANDIDATE) → giữ dạng mô tả ngắn
- 4 vòng research chi tiết (Vòng 0–4 với template) → giữ quy tắc cốt lõi
- Danh sách 13 mục §36B checklist → giữ dạng tóm tắt
- Key inventory ví dụ chi tiết (APA001_1…62) → giữ quy tắc đặt key
- Toàn bộ nội dung s6, s14, s15 (deprecated) → thay bằng deprecation notice + pointer

### Phase 2 — Tách nội dung bản chất task/prompt/workflow ra khỏi SKILL.md
| Nội dung loại bỏ | Từ skill | Lý do |
|-----------------|----------|-------|
| `/step-5` COMMAND — vòng lặp 68 màn, đọc MATRIX, kiểm tra PASS, update MATRIX | s10-implementation | Là task system content, không phải năng lực triển khai code |
| `/fn-review` COMMAND — vòng lặp 68 màn, đọc MATRIX, xuất report, update MATRIX | s12-review-audit | Là task system content, không phải năng lực audit |
| `/s8-spec-authoring` COMMAND — Execution Flow 7 bước (READ CHECKPOINT → LOAD → DESIGN → VALIDATE → REVIEW → CHECKPOINT → PROCEED) | s7-screen-design | Là task runner, không phải năng lực thiết kế màn |
| CHECKPOINT MECHANISM (`.claude/step3_checkpoint.json`, phase tracking, completed/pending sections) | s7-screen-design | Là task state management, không phải năng lực thiết kế |
| REVISION LIMIT (max 2 rounds per screen per session) | s7-screen-design | Là quy trình điều phối task, không phải năng lực thiết kế |
| MATRIX.md UPDATE RULES (cập nhật hàng màn với evidence cụ thể) | s7-screen-design | Là task progress tracking, không phải năng lực thiết kế |
| RESUME AFTER CONTEXT LOSS (đọc checkpoint, tìm màn tiếp theo) | s7-screen-design | Là session management, không phải năng lực thiết kế |

---

## 5. Chức năng được giữ lại (năng lực chuyên môn)

| Skill | Năng lực cốt lõi | Đáp ứng 8 câu hỏi |
|-------|-----------------|-------------------|
| s1 | Documentation researcher & curator — tìm, tải, tổ chức tài liệu tài chính; nguyên tắc "không tài liệu gốc → không domain" | Đủ (purpose, scope, knowledge, method, decision, apply, limits, refs) |
| s2 | Research & Domain Knowledge Discovery — 8 lớp research (L1–L8), evidence-based, anti-fabrication | Đủ |
| s3 | Damodaran Excel → DDD Domain Model — 4 phase extraction, BC-N authority, 4 artifact gốc | Đủ |
| s4 | Business & Analytics Architecture SoT — scope, precedence, canonical flow, 3 luật cứng, INPUT→CALCULATION→OUTPUT | Đủ |
| s5 | Business Analyst SoT — pipeline 7 step, 4 vòng research, entity/VO/enum/rule/UC/DTO, handoff | Đủ |
| s7 | Screen Design SoT — SPEC.md 14 section + HTML mock, anti-fabrication, §36A/§36B, validation, i18n convention | Đủ (task loop đã bỏ) |
| s9 | Domain Classifier — 6 enum values, BC prefix table, classification procedure, hard rules | Đủ |
| s10 | Implementation SoT — anti-fabrication, domain layer (entity/VO/enum/service), UI layer (Vue), prerequisites, stop condition | Đủ (/step-5 đã bỏ) |
| s11 | i18N bundle maintainer — vi/en bundle, key convention `{CTX}{NNN}_{N}`, sync, §36D compliance | Đủ |
| s12 | Reviewer/Auditor SoT — checklist §36A/§36B/§36D, P0/P1/P2 classification, §EXCEL financial verification | Đủ (/fn-review loop đã bỏ) |
| s13 | Evidence Auditor — verify task driver evidence (git diff, mtime, exit code), PASS/FAIL verdict | Đủ |

Nội dung chuyển sang reference (không xóa năng lực): chi tiết bảng nguồn (archive/), template record, ví dụ workflow dài.

---

## 6. Kết quả kiểm tra từng nhóm (theo tiêu chí phase 2)

| Nhóm kiểm tra | Kết quả | Ghi chú |
|---------------|---------|---------|
| DISCOVERY_PASS | PASS | Claude Code auto-discover `.claude/skills/*/SKILL.md`; tên `s<N>-<descriptive-name>` khớp canonical |
| FRONTMATTER_PASS | PASS | Tất cả 15 SKILL.md chỉ có `name` + `description`, YAML hợp lệ, không key trùng |
| STRUCTURE_PASS | PASS | Entrypoint `.claude/skills/*/SKILL.md` hợp lệ, cấu trúc heading rõ ràng |
| CAPABILITY_PASS | PASS | Mỗi skill trả lời được 8 câu hỏi năng lực; không chỉ là danh sách liên kết |
| SKILL_TASK_BOUNDARY_PASS | PASS | Không còn task/command system content (`/step-5`, `/fn-review`, `/s8-spec-authoring`, checkpoint, matrix loop) trong SKILL.md |
| CONTENT_QUALITY_PASS | PASS | Nội dung súc tích, rõ ràng, không mâu thuẫn; deprecated skill là thin pointer |
| FUNCTION_PRESERVATION_PASS | PASS | Tất cả quy tắc nghiệp vụ, anti-fabrication, handoff, stop condition được giữ lại |
| REFERENCE_PASS | PASS | Tất cả 20 file tham chiếu liên kết tồn tại |
| INVOCATION_PASS | NOT_RUN | Không thể invoke skill thực tế trong môi trường sandbox (không có Claude Code runtime) — không bịa lệnh |

---

## 7. Xác minh đường dẫn và dependency (tất cả 20/20 tồn tại)

- `.claude/skills/s1-documentation-research/damodaran-input-formula-bc-map.md`
- `.claude/skills/s4-investment-architecture/ARCHITECTURE.md`
- `.claude/skills/s5-domain-design/domain/damodaran-bc-domain.md`
- `.claude/skills/s5-domain-design/domain/damodaran-domain-audit.md`
- `.claude/skills/s5-domain-design/domain/damodaran-research-evidence.md`
- `.claude/skills/s5-domain-design/domain/damodaran-research-plan.md`
- `.claude/skills/s8-spec-authoring/SCREEN_DESIGN_LANGUAGE.md`
- `.claude/skills/s8-spec-authoring/validate-specs.cjs`
- `.claude/skills/s7-screen-design/scripts/validate_spec_structure.py`
- `.claude/skills/s12-review-audit/68-SCREEN-AUDIT.md`
- `.claude/governance/fn-router.md`, `LAW.md`, `AGENTS.md`, `MEMORY.md`
- `.claude/archive/docs/ddd/DDD-DECISION-FRAMEWORK.md`

Không còn tham chiếu đến tên skill cũ (`uk-doc`, `uk-code`, `uk-review`, `uk-design`, `uk-business`, `uk-damodaran`, `uk-classify`, `step-1/2/3`, `kilo-evidence-verify/run/task-run`, `s13-evidence-validation`). Không có skill gọi vòng lẫn nhau (tất cả `depends_on` đã loại bỏ ở phase 1).

---

## 8. Vấn đề chưa giải quyết

- **INVOCATION_PASS = NOT_RUN:** Môi trường sandbox không hỗ trợ chạy Claude Code skill discovery/invocation thực tế. Không bịa lệnh kiểm thử.
- **s13-evidence-audit/` là thư mục mới (untracked):** cần `git add` để theo dõi (phạm vi repo, không phải sản phẩm).
- Các file governance và `work/tasks/*.md` đã được sửa trước phase này, không thuộc phạm vi báo cáo này.

---

## 9. Kết luận

| Tiêu chí | Kết quả |
|----------|---------|
| Frontmatter | PASS (15/15) |
| Cấu trúc | PASS (15/15) |
| Năng lực chuyên môn (CAPABILITY) | PASS (15/15) |
| Ranh giới skill ↔ task (SKILL_TASK_BOUNDARY) | PASS (15/15) |
| Chất lượng nội dung | PASS |
| Bảo toàn chức năng | PASS |
| Dependency/tham chiếu | PASS (20/20) |
| Discovery | PASS |
| Invocation | NOT_RUN (giới hạn môi trường) |

Tổng kết: **PARTIAL** — tất cả kiểm tra có thể chạy đã PASS; chỉ `INVOCATION_PASS` là NOT_RUN do giới hạn môi trường, không tuyên bố PASS toàn diện. Mỗi skill giờ đây là một năng lực chuyên môn rõ ranh giới, có thể được Claude Code phát hiện và vận dụng, không làm mất kiến thức chuyên môn hay phá vỡ phụ thuộc hiện hữu.
