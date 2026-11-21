# MAP — migration map sang `uk-design`

> Lần hợp nhất: **2026-09-25**.
> Mục tiêu: audit migration sau này **không cần** mở lại lịch sử git.

---

## 1. KẾT QUẢ

```text
.claude/skills/
└── uk-design/          ← skill DUY NHẤT (27 file: 3 root + 24 section)
    ├── SKILL.md        entry point
    ├── RULES.md        canonical rule source (137 ID, M/R/O, §7 conflict register 8 mục)
    ├── MAP.md          file này
    ├── design/         5 file   (A. Core design)
    ├── screen/         6 file   (B. Screen architecture)
    ├── responsive/     2 file   (G. Viewport / responsive)
    ├── workflow/       4 file   (C. Design workflow)
    ├── implementation/ 4 file   (D. Functional UI)
    └── qa/             3 file   (E. QA / audit)
```

`.claude/skills/` **không còn** skill nào khác.

**Trước:** 16 thư mục (14 skill + `rules/` 50 file + `RULES.md` + `MAP.md`) ≈ 148 file · ~500 KB
**Sau:** 1 thư mục · 27 file · ~130 KB

---

## 1b. PRECEDENCE SAU HỢP NHẤT

```text
message user
  > .claude/LAW.md                      (living UI SoT — không đổi)
  > .claude/skills/uk-design/           (skill SoT duy nhất)
  > .claude/fn-uk-constitution.md       (path-scoped)
  > .claude/archive/**                  (tra cứu, KHÔNG override)
```

---

## 2. MIGRATED — 15 skill → uk-design

| Skill cũ | → Section | → File | Ghi chú |
|----------|-----------|--------|---------|
| `fn-ui-stack` (SKILL + `principles/` + `grammar-engine/` + `slash/` + `reports/`) | A · D | `design/`, `implementation/`, `screen/` | 51 file → 12 file. Đã merge `constitution/00–13` vào `design/`, patterns vào `screen/patterns.md`, slash vào `implementation/`, lint vào `qa/audit.md` |
| `fn-set` | B | `screen/form.md` | Giữ nguyên checklist + SoT table |
| `fn-main` | B | `screen/dashboard.md` | Giữ checklist + priority fleet |
| `fn-fix` | C · D | `workflow/implementation.md` | Gộp với `screen-coder` |
| `fn-commands` | C | `implementation/commands.md` | Router + lane + bans |
| `fn-audit` | E | `qa/audit.md` | Ripgrep patterns + lint + UI-DECISION template |
| `screen-agent` | C | `workflow/*.md` (orchestration) | Rút gọn: chỉ giữ luật, bỏ dev-stack/MVVM dài → `implementation/ui-stack.md` §8 |
| `screen-ba` | C | `workflow/discovery.md` | B1–B9 + output template |
| `screen-coder` | C | `workflow/implementation.md` | Nguyên tắc vàng + self-check |
| `screen-design` | A · B | `screen/architecture.md` + `design/` | Cấu trúc thư mục màn, SPEC template, i18n, context prefix |
| `screen-discovery` | C | `workflow/discovery.md` | D1–D4 |
| `screen-review` | E | `workflow/review.md` + `qa/review.md` | Tách: review chung vs review UI |
| `screen-unit-test` | E | `qa/testing.md` | Baseline + Predict + visual validation |
| `uk-viewport-upgrade` | G | `responsive/viewport.md` | + anatomy UK 8 vùng |
| `fn-formula` | — | **KHÔNG migrate** | Xem §5 |

---

## 3. MERGED — file nguồn → file đích

### 3.1 `fn-ui-stack/principles/constitution/`

| Nguồn | → Đích | Cách merge |
|-------|--------|-----------|
| `00-simplicity.md` | `design/principles.md` | Giữ SIMP-001…010, COMPLEXITY-001, FINAL-SIMP-TEST nguyên văn |
| `01-layout.md` | `design/layout-grid-density.md` | PURPOSE-001, LAYOUT-DECISION-003, TREE, SPLIT, DISCLOSE |
| `02-hierarchy.md` | `design/principles.md` §6 | L0–L5, T1–T5, HIER-001…006. `HIER-004` đã merge vào `SIMP-004` |
| `03-grid.md` | `design/layout-grid-density.md` §2 | GRID-001…006 |
| `04-density.md` | `design/layout-grid-density.md` §3 | D1–D4, DENS-001…005 |
| `05-financial-data.md` | `design/layout-grid-density.md` §5 | FIN-001…005 |
| `06-tables.md` | `screen/table.md` | TABLE-FIRST-001, TABLE-002…006 |
| `07-charts.md` | `screen/dashboard.md` §6 | CHART-001…004, CHART-SCALE-001 |
| `08-interaction.md` | `screen/navigation.md` + `implementation/interaction.md` | IX-001…007 + BTN-HEIGHT-001 + CRITERIA-GAP-001 |
| `09-responsive.md` | `responsive/responsive-rules.md` | RESP-001…003 |
| `10-navigation.md` | `screen/navigation.md` | NAV-001…004, NAV-SCALE-001 |
| `11-accessibility.md` | `design/accessibility.md` | A11Y-001…004 |
| `12-spatial.md` | `design/spatial-relational.md` §2 | SPACE-001…015 + CRITERIA-GAP-001 |
| `13-relational.md` | `design/spatial-relational.md` §1 | REL-001…011 + REL-TEST |

### 3.2 `fn-ui-stack/principles/` (khác)

| Nguồn | → Đích |
|-------|--------|
| `anti-patterns/*` (13 file) | `qa/audit.md` §8 (bảng map) + severity |
| `patterns/*` (10 file) | `screen/patterns.md` (PATTERN-001…010) |
| `validators/*` (6 file) | `qa/audit.md` §3–7 (layout/hierarchy/density/financial/IA) |
| `audits/screen-type-map.md` | `screen/architecture.md` §7 |
| `audits/CONSTITUTIONAL-AUDIT.md` | `workflow/review.md` §3 (15 câu audit) |
| `audits/FINAL-RULE-COVERAGE.md` | `RULES.md` (bảng rule) + `MAP.md` |
| `grammar/UI-RULE-CONFLICT-MATRIX.md` | `RULES.md` §7 Conflict register (rút gọn còn 7 conflict thực) |
| `grammar/FINANCIAL-UI-DESIGN-GRAMMAR.md` | `design/principles.md` + `design/spatial-relational.md` (narrative → executable rules) |
| `grammar/UK-*.md` (4 file) | `responsive/viewport.md` §7,§8 (evidence gate) + `screen/architecture.md` |
| `grammar/UI-REFACTOR-QUALITY-GATE.md` | `qa/review.md` |

### 3.3 `fn-ui-stack/grammar-engine/`

| Nguồn | → Đích |
|-------|--------|
| `SKILL.md` | `workflow/design.md` (absolute rules, component gate, spatial L0–L8, scoring) |
| `FINANCIAL-UI-GRAMMAR-ENGINE.md` (492 dòng, RULE 1–63) | `workflow/design.md` §4–§8 + `design/principles.md` |
| `UK-UI-GRAMMAR.md` | `responsive/viewport.md` §7–§8 (anatomy + evidence) |
| `templates/UI-DECISION.md` | `qa/audit.md` §10 |

### 3.4 `fn-ui-stack/slash/`

| Nguồn | → Đích |
|-------|--------|
| `fn-ui.md` | `workflow/design.md` (12 phase + MANDATORY + visual audit + DONE checklist) |
| `fn-ui-governance.md` | `workflow/review.md` §3 |
| `fn-screen-shell.md` | `implementation/ui-stack.md` §2–§4 (shell + hard rules) |
| `fn-component-selection.md` | `implementation/ui-stack.md` §5 |
| `fn-component-interaction.md` | `implementation/interaction.md` |
| `fn-financial-layout.md` | `implementation/patterns.md` |
| `fn-financial-screens.md` | `screen/architecture.md` §7 (screen type map) |

### 3.5 `rules/06-visual-system/` (phần UI)

| Nguồn | → Đích | Ghi chú |
|-------|--------|---------|
| `01_jp-visual/SKILL.md` | `design/visual-system.md` §4–§8 | 3 vùng modal · border grammar · gap · equal gaps · màu · L1 vs modal · stacking |
| `02_design-cell-gap/SKILL.md` | `design/visual-system.md` §2–§3 | Token map `--fd-*` (đánh dấu **SPA Lane E**) + gap grammar L1 |

---

## 4. DEDUPLICATED — rule trùng đã gộp

| Rule trùng | Nguồn gốc | Xử lý |
|-----------|-----------|--------|
| Removal pass | `SIMP-004` **+** `HIER-004` | Giữ `SIMP-004`. `HIER-004` đánh dấu "= SIMP-004, đã merge" |
| Criteria row gap / baseline | `SPACE-015 CRITERIA-GAP-001` **+** `08-interaction CRITERIA-GAP-001` **+** `fn-screen-shell R-body-09b` | 1 canonical tại `design/spatial-relational.md`. Gap value → theo `LAW.md` |
| Button height | `08-interaction BTN-HEIGHT-001` **+** `fn-screen-shell R-area-04` **+** `anti-patterns/per-screen-button-height.md` | 1 canonical `RULES.md` §3. Anti-pattern giữ ở `qa/audit.md` §8 |
| Layout chain | `12-spatial SPACE-002` **+** `grammar-engine RULE 62` | 1 tại `design/spatial-relational.md` §2 |
| Component gate 7 câu | `grammar-engine §9` **+** `grammar-engine/SKILL.md` §Component gate | 1 tại `workflow/design.md` §5 |
| Modality overload | `IX-004` **+** `PATTERN-009 anti` + `AP-009` | Rule ở `RULES.md`; anti ở `qa/audit.md` §8 |
| Entity tabs | `NAV-SCALE-001` **+** `AP-008` **+** `PATTERN-010 anti` | Rule ở `RULES.md`; anti ở `qa/audit.md` §8 |
| Screen type map | `audits/screen-type-map.md` **+** `fn-financial-screens.md` | 1 tại `screen/architecture.md` §7 |
| Authority stack | `fn-ui-stack/principles/SKILL.md` + `grammar-engine/SKILL.md` + `FINAL-UI-CONSTITUTION` claim | 1 tại `RULES.md` §1 + `SKILL.md` §1 (theo `LAW.md`) |
| Governing ops | `.claude/skills/RULES.md` (cũ) | Tan vào `RULES.md` + `implementation/commands.md` + `RULES.md` §5–§6 |
| Lane index | `.claude/skills/MAP.md` (cũ) | Tan vào `SKILL.md` §2–§3 + `implementation/commands.md` §3 |

---

## 5. NOT MIGRATED — cố ý giữ ngoài uk-design

| Thứ mục | Lý do | Xử lý |
|---------|-------|-------|
| `.claude/skills/fn-formula/` (1 file) | Nội dung là **Python `FormulaCatalog` / native / eval / wave test** — **không có UI**. Đưa vào uk-design sẽ vi phạm ranh giới trách nhiệm | **Relocate** → `.claude/fn-formula.md` (cùng convention `fn-router.md`, `fn-*-ddd.md`). Đã cập nhật 3 reference |
| `.claude/skills/rules/**` (50 file) | Corpus **FIRDE/SPA Lane B/E**: product BA research, decision spine, Gate #0–26, R0–R26 recursive, domain module catalog, UX dictionary, spec-pack. **Không phải UI design**. Gộp sẽ phá vỡ `uk-design` và vi phạm "no blind copy" | **Relocate** → `.claude/rules/` (ra khỏi namespace skills/). Zero nội dung mất. Đã sửa 16 file có path prefix cũ |

> Ghi chú: `rules/06-visual-system/` **có** phần UI đã được trích (xem §3.5). Phần còn lại giữ nguyên tại `.claude/rules/`.
> Xem conflict `RULES.md` §7 **C-06**, **C-07**.

### 5b. Obsolete ngoài `skills/` — KHÔNG migrate (ghi nhận, không tự sửa)

| Path | Vấn đề | Xử lý |
|------|--------|-------|
| `.claude/projects/financial-app/**` | Đã bị **xoá khỏi repo**. `workflow.md` · `risk-matrix.md` · `test-matrix.md` · `workflow-coder-map.md` · `registry.md` · `overview.md` · `scan-report.md` · `uk-viewport-review.md` — tất cả vô hiệu | **Ghi nhận `RULES.md` §7 C-08 (OPEN)**. `workflow/discovery.md` + `workflow/review.md` vẫn mô tả chúng → agent sẽ báo "không tìm thấy" thay vì tự bịa. **Không tạo lại file.** |
| `.claude/domain/` | Đã bị **xoá khỏi repo**. `GUIDE.md` cũ trỏ tới — đã sửa | Cập nhật `GUIDE.md` |
| `.claude/docs/` → `archive/docs/` | Đã move (chưa commit) | Đã sửa 13 reference trong uk-design |

---

## 6. OBSOLETE — không migrate, không giữ

| Nội dung | Lý do |
|----------|-------|
| `fn-ui-stack/reports/cf-*.md` (7 file report lịch sử) | Report đã hoàn thành, không phải rule. Giữ trong git history |
| `principles/audits/pilot-cf001.md`, `pilot-cf002.md` | Pilot cũ đã kết tinh thành `NAV-SCALE-001` + `AP-008` |
| `FNAL-UI-CONSTITUTION` claim "SOLE AUTHORITY" | superseded bởi `LAW.md` (conflict C-04) |
| "SPA Gate là SoT cho Vue" | cấm ở Lane C (`LAW.md` MUST NOT) |
| "Current CF implementation là target" | INVALID baseline — chỉ là INPUT (grammar engine RULE 1.1) |
| Pixel dogma `left=300px` | WEAKEN — UK dùng 240–360 là tham số, quan hệ mới là luật |

---

## 7. REDUNDANT — đã xác nhận trùng tuyệt đối

| Trùng | Xử lý |
|-------|-------|
| `screen-design` §2 section convention vs `screen/architecture.md` §4 | 1 bản |
| `screen-design` CSS variables (`:root` hex) vs `LAW.md` token | Bỏ bản hex — `LAW.md` là SoT. Giữ *vibe* trong `design/visual-system.md` |
| `screen-design` "Wireframe đơn giản" vs `workflow/design.md` inventory-first | Giữ inventory-first (mới hơn, nghiêm hơn) |
| `fn-audit` scan table vs `RULES.md` bans | Giữ ripgrep pattern ở `qa/audit.md`; ban ở `RULES.md` — khác vai trò, không trùng |

---

## 8. REFERENCE ĐÃ CẬP NHẬT

| File | Thay đổi |
|------|----------|
| `CLAUDE.md` | Phase table → `uk-design`; bỏ `Skill(screen-*)` · `Skill(fn-screen-shell)` · `Skill(vue-ui-components)`; path `archive/` |
| `AGENTS.md` | `Skill(fn-fix)` / `/fn-ui` / `Skill(fn-screen)` → `uk-design`; skill duy nhất nêu rõ |
| `.claude/fn-router.md` | Bảng lệnh + lane + ops index → `uk-design`; thêm note consolidation |
| `.claude/GUIDE.md` | **Viết lại** — bảng nhu cầu, cấu trúc `.claude/`, câu hỏi thường gặp |
| `.claude/CONSOLIDATION.md` | Sửa 12 reference + thêm **Round 5** (2026-09-25) |
| `.claude/fn-be-python-ddd.md` | `Skill: fn-formula` → `.claude/fn-formula.md` |
| `CLAUDE_RULE_SKILL_REGISTRY.md` | **Viết lại** — 15 dòng skill cũ → 4 dòng `uk-design` + bảng "ĐÃ XOÁ" |
| `uk.vue/.../screen-runtime/types/README.md` | `skills/screen-agent/SKILL.md` → `uk-design/implementation/ui-stack.md` §8 |
| `.claude/rules/**` (16 file) | `skills/rules/` → `.claude/rules/`; `skills/fn-screen/` → `archive/fn-screen/`; `skills/RULES.md`+`MAP.md` → `skills/uk-design/` |
| `.claude/skills/uk-design/**` (13 file) | Path `docs/ fn-sceen/ fn-run/ framework/ projects/` → `archive/…` hoặc đánh dấu C-08 |

### 8b. Còn lại (có chủ ý)

| Nơi | Vì sao giữ |
|-----|-----------|
| `.claude/archive/**` (~55 file) | Archive — reference only. Sửa sẽ vi phạm nguyên tắc "archive là lịch sử" |
| `.claude/skills/uk-design/MAP.md` · `RULES.md` | Chính là nơi ghi lại tên skill cũ — đây là **bản ghi migration**, không phải broken ref |
| `.kilo/worktrees/mellow-anchor/**` | Git worktree riêng, branch khác — **ngoài phạm vi** |

---

## 9. MỐI QUAN HỆ VỚI TÀI LIỆU NGOÀI SKILLS

Không thuộc phạm vi consolidate, nhưng là SoT mà uk-design trỏ tới:

| Path | Vai trò |
|------|---------|
| `.claude/LAW.md` | **Living UI SoT — thắng uk-design** |
| `.claude/fn-uk-constitution.md` | Path-scoped, `uk.fn/**/view/**` |
| `.claude/fn-be-python-ddd.md` | Path-scoped, `uk.core/**`, `uk.fn/fn.ctx/**` |
| `.claude/fn-formula.md` | BE formula (mới relocate) |
| `.claude/rules/**` | FIRDE/SPA Lane B/E (mới relocate) |
| `.claude/archive/fn-sceen/vue-ui-components/` | U0/U1 · SoT component & layout |
| `.claude/archive/fn-sceen/SCREEN-ROLE-MAP.md` | SoT vai trò bề mặt |
| `.claude/archive/docs/ui-grammar/` | L2 grammar + UK coverage |
| `.claude/archive/docs/ui-governance/` | **Reference only** (không phải SoT) |
| `.claude/archive/fn-run/` | Artifacts queue/done/report/VALIDATE |
| `KHÔNG CÒN — xem C-08` | Registry · scan-report · uk-viewport-review |
| `.claude/archive/framework/` | Process · testing · quality standard |

---

## 10. CÁCH KIỂM TRA MIGRATION (không cần lịch sử git)

```text
1. ls .claude/skills/                    → chỉ có uk-design
2. Đọc RULES.md → 137 rule ID, 0 trùng ID
3. Mỗi ID → section file giải thích chi tiết (spot-check 10 ID ngẫu nhiên)
4. Đối chiếu §2 (15 skill) → mỗi dòng có ít nhất 1 file đích
5. Đối chiếu §4 (11 rule bị dedup) → mỗi dòng chỉ còn 1 canonical
6. Đối chiếu §5 → 2 mục "Not migrated" đã relocate, 0 còn trong skills/
7. Đối chiếu §5b → 3 path drift đã ghi nhận (C-08)
8. Grep `skills/fn-|skills/screen-|Skill(fn-|Skill(screen-` toàn repo
   → chỉ còn hit trong .claude/archive/** và chính MAP.md/RULES.md
9. Link check: mọi markdown link tương đối trong uk-design resolve được
```

**Kết quả lần chạy cuối (2026-09-25):** 1 · 137/0 · 10/10 · 15/15 · 11/11 · 2/2 · 3 ghi nhận · chỉ archive+MAP+RULES · 0 broken link.

---

## 11. LƯU Ý VỀ `.kilo/worktrees/mellow-anchor/`

Thư mục đó là **git worktree riêng** (branch khác), chứa **bản copy** `.claude/skills/` cũ.
**Không** thuộc phạm vi consolidate này và **không** bị sửa.
Khi merge branch, cần chạy lại consolidate trên worktree nếu muốn đồng bộ.
