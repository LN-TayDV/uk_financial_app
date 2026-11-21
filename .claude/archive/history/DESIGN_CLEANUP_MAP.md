# DESIGN_CLEANUP_MAP

> **PHASE A — AUDIT ONLY.** Không có move / rename / delete nào được thực hiện.
> Ngày audit: 2026-09-25 · Phạm vi: Design / UI-UX / Screen Architecture (`.claude/**`).
> Baseline đo được: **3.066 file / 29.348 KB** trong `.claude/` (trong đó `archive/` = 2.623 file / 27.564 KB).

Action: `KEEP` · `MOVE` · `MERGE` · `RENAME` · `ARCHIVE` · `DELETE` · `REVIEW`

---

## 0. Chuẩn phân loại

| Mã | Nghĩa | Nghĩa runtime |
|----|-------|---------------|
| `RUNTIME-REQUIRED` | Claude cần để thực hiện task Design hiện tại | nạp mỗi task / theo path |
| `RUNTIME-OPTIONAL` | chỉ cần khi skill chỉ định tên file | nạp có điều kiện |
| `REFERENCE-ONLY` | người tra cứu tay | không nạp |
| `ARCHIVE-ONLY` | lịch sử | không nạp |
| `DEAD` | không còn ý nghĩa với architecture hiện tại | **phải ra khỏi mọi path** |

---

## 1. ACTIVE RUNTIME PATH (đã xác minh, không giả định)

```text
[Agent session]
      │  auto-load
      ▼
AGENTS.md  (root, 72 dòng)  ──── entry duy nhất
      │  @import
      ▼
.claude/fn-router.md  (47 dòng)  ──── lane routing A–E + slash map
      │
      ├─ Lane C (mặc định) ──► .claude/LAW.md (36 dòng)  ── SSOT
      │                            │
      │                            ▼
      │            .claude/skills/uk-design/SKILL.md   (entry duy nhất)
      │                            │
      │                            ▼
      │            .claude/skills/uk-design/RULES.md   (137 rule ID)
      │                            │
      │                            ▼
      │            workflow/ implementation/ screen/ design/ responsive/ qa/
      │                            │
      │                            ▼
      │            uk.fn/fn.web/.../view/{ctx}/{NNN}/{s}/*.vue|.vm.ts|.style.css
      │
      ├─ path-scoped ──► .claude/fn-uk-constitution.md  (uk.fn/**/view/**)
      │                  .claude/fn-be-python-ddd.md    (uk.core/**, uk.fn/fn.ctx/**)
      │                  .claude/fn-formula.md          (formula BE)
      │
      └─ Lane A/B/E ──► .claude/archive/fn-sceen/MASTER.md
                         .claude/rules/09-product-ba/      ← ⚠ xem #4
                         .claude/archive/fn-screen/        ← Lane E, cấm ở C
```

**Đã xác minh:** `uk-design/**` = **0 dead link** trong 27 file.
**Đã xác minh:** `rules/**` = **342 dead link / 34 file** (100% file có dead link).

---

## 2. BẢNG MIGRATION — `.claude/` root

| Artifact | Current role | Current relevance | Runtime? | Action | Target | Reason |
|---|---|---|---|---|---|---|
| `LAW.md` | LAW, SSOT Lane C | active | Yes | **KEEP** | — | authority cao nhất, 36 dòng, không trùng lặp |
| `fn-router.md` | router lane + slash | active | Yes | **KEEP** | — | được AGENTS.md `@import` |
| `fn-uk-constitution.md` | path-scoped R1–R12 | active | path | **KEEP** | — | 1.1 KB, không trùng LAW |
| `fn-be-python-ddd.md` | path-scoped BE | active | path | **KEEP** | — | BE, ngoài scope UI nhưng còn dùng |
| `fn-formula.md` | formula SSOT | active | path | **KEEP** | — | không có UI content |
| `settings.local.json` | tool permission | tooling | No | **KEEP** | — | không phải design artifact |
| `launch.json` | tool config | tooling | No | **KEEP** | — | không phải design artifact |
| `UniversalK-UI-Design-Constitution.md` | JSF/XHTML evidence, 35.9 KB | **obsolete stack** | Reference | **MOVE** | `.claude/archive/reference/jsf-evidence/` | Evidence về Knockout/Facelets/xhtml — stack đã bị `AGENTS.md` cấm (`Forbidden: Gradle/JDK`). Là file `.md` lớn nhất trong `.claude/` root nhưng **không ai** trong active path cần đọc. `uk-design/implementation/commands.md:70` chỉ dùng nó như **cấm** ("không copy JSF từ … vào .vue") |
| `GUIDE.md` | "Tôi cần X → đọc file này" | **duplicate** | Weak | **MERGE → DELETE** | — | Bảng tra cứu trùng 3 nơi: `GUIDE.md` §SKILLS, `fn-router.md` §Slash, `uk-design/SKILL.md` §3+§4. Cả 3 đều còn sống → giữ `uk-design/SKILL.md` (canonical). Thêm: GUIDE trỏ `CLAUDE.md` là "CẦN NGAY" nhưng entry thật là `AGENTS.md` |
| `CONSOLIDATION.md` | log Round 1–5 | **history** | No | **ARCHIVE** | `.claude/archive/history/CONSOLIDATION.md` | Nội dung = nhật ký consolidation đã **xong** (Round 5 = 2026-09-25). Sau khi archive, giá trị runtime = 0. Giữ như lịch sử, không nằm trong active path |
| `CLAUDE_RULE_SKILL_REGISTRY.md` (root) | bảng KEEP/Relocate/Deleted | **duplicate + stale** | No | **MERGE → ARCHIVE** | `.claude/archive/history/CLAUDE_RULE_SKILL_REGISTRY.md` | Nội dung lặp `CONSOLIDATION.md` Round 5 + `uk-design/MAP.md` §2. Còn chứa 4 dòng sai so với hiện trạng (xem #3) |

---

## 3. BẢNG MIGRATION — root `CLAUDE.md` (ngoài `.claude/` nhưng là active runtime)

| Artifact | Current role | Current relevance | Runtime? | Action | Target | Reason |
|---|---|---|---|---|---|---|
| `CLAUDE.md` | entry file (Claude Code) | **stale, 3 dead link, trùng AGENTS.md** | Yes (Claude Code) | **MERGE → DELETE** | nội dung còn giữ → `.claude/archive/framework/CLAUDE-legacy.md` | Xem chi tiết #3 |

**3 dead link đã kiểm chứng:**

| Link | Trạng thái |
|---|---|
| `.claude/projects/financial-app/registry.md` | ❌ không tồn tại (đã xoá) |
| `.claude/archive/fn-sceen/legacy-fn-financial-analysis/README.md` | ❌ không tồn tại |
| `.claude/screens/{screenId}/AGENT.md` | ❌ template, không có file thật |

**4 assertion sai so với hiện trạng:**

1. Dòng 3: `> SSOT quy trình: .claude/archive/framework/` — **archive không thể là SSOT**. 28/40 file trong đó chứa `gradle|java|JVM|mvn`; `uk-design/qa/testing.md:100` còn trỏ tới `archive/framework/stack/uk-monorepo/gradle-test-guide.md` — trái `AGENTS.md` *"Forbidden: Gradle/JDK toolchain"*.
2. Dòng 13: bắt đọc `archive/fn-sceen/ARCHITECTURE.md` (606 dòng) "trước khi grep" → đẩy **archive vào đầu runtime path**.
3. Dòng 42–43: trỏ registry + `AGENT.md` đã xoá.
4. Dòng 95–111: bảng "Tra cứu nhanh" 17 dòng trỏ vào 9 path trong `archive/`.

**Nguyên nhân gốc:** `AGENTS.md` (72 dòng, đúng, mới) đã thay thế `CLAUDE.md`, nhưng `CLAUDE.md` chưa bị hạ cấp → **2 entry file cạnh tranh nhau, một cái stale**.

---

## 4. BẢNG MIGRATION — `.claude/rules/` (50 file / 422 KB)

| Artifact | Current role | Current relevance | Runtime? | Action | Target | Reason |
|---|---|---|---|---|---|---|
| `rules/08-validation/01_gate/**` | SPA Gate #0–29 | **obsolete** | Lane E only | **ARCHIVE** | `.claude/archive/fn-screen/gate/` | `LAW.md` MUST NOT: *"Gate SPA #0–29 / build-spa / spa.html ở lane C hoặc D"* |
| `rules/01-constitution/02_recursive-deployment/**` | R0–R26 recursive | **obsolete** | Lane E only | **ARCHIVE** | `.claude/archive/fn-screen/recursive/` | cùng lý do |
| `rules/08-validation/06_agent-skills/01_spa-recursive-ux/**` | SPA recursive UX | **obsolete** | Lane E only | **ARCHIVE** | `.claude/archive/fn-screen/` | cùng lý do |
| `rules/08-validation/02_reference-ux/**` (45 KB) | UX reference pack | **obsolete path** | Lane E | **ARCHIVE** | `.claude/archive/fn-screen/ux-reference/` | 26/26 link chết → `SPA-REFERENCE-UX.md`, `SPA-SCREEN-ROLE-MAP.md`… không còn |
| `rules/08-validation/03_control-grammar/**` (17.7 KB) | control grammar | **obsolete** | Lane E | **ARCHIVE** | `.claude/archive/fn-screen/` | 5 dead link |
| `rules/10-domain/**` (10 file, ~115 KB) | catalog domain HOME/GOV/DATA/CFO/CF/APAR/FORM/SYS/TS | **obsolete + duplicate** | No | **ARCHIVE** | `.claude/archive/fn-sceen/financial-screens/` | Link chết tới `00-nguyen-tac-chung.md`, `00-quy-tac-bang-time-series-da-ky.md` — 2 file này **đã tồn tại** ở `archive/fn-sceen/financial-screens/`. Nội dung domain đã bị thay bằng `.claude/screens/**`. Mô tả kiến trúc `spa.html` + `build-spa.ps1` đã chết |
| `rules/09-product-ba/**` (4 file, ~70 KB) | FIRDE / product BA | **obsolete** | Lane B | **ARCHIVE** | `.claude/archive/fn-screen/product-ba/` | 1 link chết/2 file; tham chiếu `mock/IMPORT-SCHEMAS.md`, `catalog/formulas-map.md` không tồn tại |
| `rules/06-visual-system/**` | JP visual + cell gap | **đã migrate** | No | **ARCHIVE** | `.claude/archive/fn-sceen/` | `uk-design/MAP.md` §3.5 đã trích phần UI sang `design/visual-system.md`; phần còn lại là corpus Lane E |
| `rules/01-constitution/{01,03,04,05,06}` | constitution/ADR/recursive | **obsolete** | Lane E | **ARCHIVE** | `.claude/archive/fn-screen/` | R0–R26 + ADR của pipeline SPA |
| `rules/02,03,04,05,07/**` (9 file) | stub/mục lục 0.6–4.4 KB | **obsolete** | No | **ARCHIVE** | `.claude/archive/fn-screen/` | stub, mọi link chết |
| `rules/README.md` | mục lục cha→con | **obsolete** | No | **DELETE** | — | mô tả taxonomy đã bỏ |

**Kết luận `rules/`:** toàn bộ 50 file là **corpus FIRDE/SPA của Lane B·E** — kiến trúc mà `LAW.md` **cấm** ở lane Design, và mà Round 5 đã chủ động đẩy ra khỏi `skills/`. Chúng đang nằm ở `.claude/rules/` — **ngoài `archive/` nhưng lại là archive**. Đây là vi phạm rõ nhất của PRINCIPLE 5.

**Ghi chá conflict cần resolve:** `fn-router.md:31` (Lane B → `.claude/rules/09-product-ba/`) vs `fn-router.md:47` (*"`rules/` cũ không còn"*). Hai dòng trái nhau trong cùng một file.

---

## 5. BẢNG MIGRATION — `.claude/skills/uk-design/` (27 file / 175 KB)

| Artifact | Type | Relevance | Runtime? | Action | Reason |
|---|---|---|---|---|---|
| `SKILL.md` | skill entry | active | **REQUIRED** | **KEEP** | 0 dead link; precedence table đúng |
| `RULES.md` (21.9 KB) | rules | active | **REQUIRED** | **KEEP** | 137 rule ID, 0 trùng; §7 conflict register |
| `design/*.md` (5 file) | design | active | REQUIRED/conditional | **KEEP** | triết lý + visual system |
| `screen/*.md` (6 file) | screen | active | conditional | **KEEP** | screen architecture |
| `responsive/*.md` (2 file) | responsive | active | conditional | **KEEP** | — |
| `workflow/*.md` (4 file) | workflow | active | **REQUIRED** | **KEEP** *có điều kiện* | xem #6 |
| `implementation/*.md` (4 file) | implementation | active | conditional | **KEEP** | — |
| `qa/*.md` (3 file) | QA | active | conditional | **KEEP** | — |
| `MAP.md` (15.6 KB) | migration log | **history** | No | **ARCHIVE** → `.claude/archive/history/uk-design-MAP.md` | Nội dung = nhật ký 15 skill → 1 skill. Sau khi Round 5 xong, giá trị runtime = 0. `AGENTS.md:9` còn dặn *"Đừng đọc `uk-design/MAP.md`"* → đã là non-runtime nhưng vẫn nằm trong `skills/` |
| `ui-stack.md:3` | broken provenance | — | No | **EDIT** | trỏ `fn-ui-stack/SKILL.md` (đã xoá) |
| `implementation/ui-stack.md:16` `patterns.md:6` `interaction.md:7` `architecture.md:47` `viewport.md:11` | trỏ `archive/fn-sceen/vue-ui-components/*` làm "SoT chi tiết" | reference | conditional | **REVIEW** | đang để **archive đóng vai SoT** trong skill sống |

**Kết luận `skills/`:** healthy, **0 dead link**, không có skill trùng, không có skill chỉ chứa documentation. **Giữ nguyên 27 file.** Đây là phần duy nhất của `.claude/` đã đúng.

---

## 6. BẢNG MIGRATION — `.claude/screens/` (366 file / 1.187 KB)

| Artifact | Role | Relevance | Runtime? | Action | Target | Reason |
|---|---|---|---|---|---|---|
| `REGISTRY.md` | "SSOT screen registry" | **inaccurate + has dead policy** | Yes (referenced by GUIDE) | **EDIT** (không xoá) | — | 3 vấn đề: (a) liệt kê `SET-002/003`, `TAX-001b/c`, `ANL-001b/c/d` — **không tồn tại** trên đĩa; (b) đánh dấu ✅ cho `SEC-002c` (không có `SPEC.md`), `SEC-003` (không có HTML), `PFL-002b/c/d` (không có HTML), `SET-001/a` (không có `SPEC.md`); (c) **§CSS VARIABLES (SSOT)** khai báo `--primary: #2563eb` … — bị `uk-design/MAP.md §7` ghi là *"Bỏ bản hex — `LAW.md` là SoT"*, và trái `LAW.md` *"UK chrome: nts-* SoT = KO sass"* |
| `_MASTER_SCREEN_INDEX.md` | status tracker | **obsolete** | No | **DELETE** | — | Trùng `REGISTRY.md` (cùng ngày 2026-09-20, cùng bảng context, cùng danh sách). "SCREENS CẦN BỔ SUNG" liệt kê 10 màn **đã tồn tại**. Trạng thái `⚠️ Cũ` stale |
| `UK-HTML/*.html` (13 file / 205 KB) | prototype UK | **DEAD** | No | **ARCHIVE** | `.claude/archive/prototypes/uk-html/` | **0 reference** từ bất kỳ file active nào (`CLAUDE_RULE_SKILL_REGISTRY.md` liệt kê nhưng không có doc nào trỏ tới). Nằm trong `screens/` → bị hiểu là SSOT màn hình |
| `HOM GOV DAT SYS TSX UID APA CAS CFN FRM` (spec) | screen spec | partly valid | conditional | **KEEP + EDIT links** | — | Có code tương ứng trong `uk.fn/fn.web/.../view/` |
| `PFL SEC ORD ACC TAX ANL SET` (spec, 27 màn) | screen spec | **DEAD** | No | **REVIEW** → có thể `ARCHIVE` | — | **Không có code FE nào.** Grep `uk.fn` + `uk.vue` + `uk.fn/fn.ctx` (1.541 file) với pattern `<CTX>-\d{3}`: PFL=0, SEC=0, ORD=0, ACC=0, TAX=0, SET=0, TSX=0, UID=0, ANL=0. Đây là taxonomy **broker/trading** (Portfolio/Security/Order/Account/Tax) không tồn tại trong sản phẩm |
| `*/a/SPEC.md` (177 file) | BA spec | partly valid | conditional | **EDIT links** | — | **187 dead link**. Link cha (`00-home.md`, `01-phan-he-dong-tien.md`, `04-nguon-du-lieu.md`…) và id (`CF-02`, `MAIN-CF-01`, `HOME-00`) theo taxonomy `archive/fn-sceen/financial-screens/`, không theo `.claude/screens/` |

**Quan hệ với code — đã kiểm chứng, không giả định:**

| `.claude/screens/` context | code thật ở `uk.fn/fn.web/.../view/` | verdict |
|---|---|---|
| HOM, GOV, DAT, APA, CAS, CFN, SYS | `home/ gov/ data/ apar/ cf/ cfo/ sys/` | khớp (có lệch id: SYS 106 vs 107) |
| PFL, SEC, ORD, ACC, TAX, ANL, SET, TSX, UID | — | **không có code** |
| FRM | `form/` (chỉ `101`) | partial |
| — (thiếu) | `cbm/ sbiz/ func/ demo/` | **4 context trong code không có spec** |

**Kết luận:** `.claude/screens/` đang tự nhận "SSOT" nhưng **lệch với code ở 2 chiều** — 27 màn không có code, 4 context có code không có spec. Đây là artifact reference-only (wireframe HTML), **không phải SoT runtime cho Design**; SoT UI runtime là `uk.fn/**/view/**` (đã ghi đúng trong `CONSOLIDATION.md §1a`).

---

## 7. BẢNG MIGRATION — `.claude/archive/` (2.623 file / 27.564 KB)

> Toàn bộ `archive/` đã nằm đúng chỗ (không load runtime). Vấn đề **không phải** ở vị trí, mà ở **4 folder bị trỏ ngược từ active path** và **1 folder trùng code 100%**.

| Artifact | Files | KB | Overlap với code | Action | Reason |
|---|---|---|---|---|---|
| `archive/extra-screens/**` | 578 | 4.987 | **450 byte-identical · 128 revision cũ · 0 file duy nhất** | **DELETE** | Bản mirror stale của `uk.fn/fn.web/.../view/`. Context khớp 100% (apar, cbm, cf, cfo, demo, func, sbiz). Không có file nào chỉ tồn tại ở archive. Nằm trong git history |
| `archive/fn-screen/**` | 1.563 | 10.380 | 0 | **KEEP (archive)** | SPA prototype FIN001–48. Giá trị lịch sử thật. Nhưng `LAW.md` + `uk-design` cấm ở Lane C — giữ nguyên trong archive |
| `archive/research/**` | 106 | 8.495 | 0 | **KEEP (archive)** | Nghiên cứu domain/formula. Chứa `Pro Excel…xlsx` 1.3 MB + `UK-VIEW-COVERAGE.md` 61 KB mà `responsive/viewport.md` (skill sống) dùng làm **gate QA-08** → giữ |
| `archive/docs/**` | 48 | 1.814 | 0 | **KEEP (archive)** | `ui-grammar` + `ui-governance`; `uk-design` trỏ làm L2/L4 reference |
| `archive/financial-screens-walkthrough/**` | 90 | 554 | 0 | **REVIEW** | 44 file trùng tên với code (bản cũ). Là "walkthrough lịch sử" theo `CONSOLIDATION.md §1a` |
| `archive/fn-sceen/**` | 45 | 663 | 0 | **KEEP — nhưng giảm vai trò** | Đang bị `uk-design/{interaction,patterns,ui-stack,architecture,viewport}.md` trỏ như **"SoT chi tiết"** → phải hạ xuống REFERENCE |
| `archive/framework/**` | 40 | 148 | 0 | **ARCHIVE thêm 1 lớp + chặn truy cập** | 28/40 file chứa gradle/java/JVM. **Đang bị `CLAUDE.md` + `uk-design/{discovery,review,testing}.md` trỏ như quy trình bắt buộc** |
| `archive/deep-research-skills-master/**` | 42 | 126 | 0 | **KEEP (archive)** | clone 3rd-party, không liên quan UK |
| `archive/cursor-rules-mdc-source/**` | 5 | 6 | 0 | **KEEP (archive)** | nguồn `.mdc` gốc, `AGENTS.md:14` trỏ tới như history |
| `archive/fn-sceen-vue-ui-tools/**` | 25 | 112 | 0 | **KEEP (archive)** | — |
| `archive/pre-merge/**` | 24 | 103 | 0 | **REVIEW → DELETE** | bản `agents/`+`skills/` trước merge; `uk-design` đã hợp nhất |
| `archive/skills-merged/**` | 9 | 30 | 0 | **REVIEW → DELETE** | 9 `SKILL.md` của skill đã merge vào `uk-design` |
| `archive/screens-legacy/**` | 23 | 70 | 14 trùng tên | **REVIEW → DELETE** | 9 file duy nhất; 14 file là revision code cũ |
| `archive/uk-core-refactor-java/**` | 12 | 29 | 0 | **KEEP (archive)** | lịch sử migrate Java→Python |
| `archive/fn-sceen-uk-viewport-reviews/**` | 4 | 20 | 0 | **KEEP (archive)** | `responsive/viewport.md:67` trỏ tới |
| `archive/fn-run/**` | 6 | 8 | 0 | **KEEP — nhưng fix content** | `commands.md:27` trỏ `queue.yaml`; `implementation.md:86-89` trỏ `queue.yaml/done.json/report.md/VALIDATE.md` — kiểm tra tồn tại |
| `archive/plans/**` | 1 | 8 | 0 | **REVIEW** | 1 file |
| `.claude/worktrees/` | 0 | 0 | — | **DELETE (folder rỗng)** | không có file |

---

## 8. Conflict cần resolve (traced, không giả định)

| ID | Conflict | Nguồn A | Nguồn B | Verdict theo evidence |
|---|---|---|---|---|
| X-01 | Token/color SSOT | `screens/REGISTRY.md §CSS VARIABLES` khai "SSOT" hex | `LAW.md` *"nts-* SoT = KO sass"* + `MAP.md §7` *"Bỏ bản hex"* | **LAW thắng** → xoá block hex khỏi REGISTRY |
| X-02 | Quy trình SoT | `CLAUDE.md:3` *"SSOT quy trình = archive/framework/"* | `AGENTS.md` (entry thật) + `uk-design/workflow/*` | **CLAUDE.md stale** → archive `CLAUDE.md` |
| X-03 | Stack test | `uk-design/qa/testing.md:100` → `archive/framework/.../gradle-test-guide.md` | `AGENTS.md` *"Forbidden: Gradle/JDK"* | **AGENTS.md thắng** → sửa `testing.md` sang `npm test` / `pytest` |
| X-04 | `rules/` còn hay mất | `fn-router.md:31` Lane B → `rules/09-product-ba/` | `fn-router.md:47` *"`rules/` cũ không còn"* | **Cả 2 sai** → `rules/` ra khỏi active path |
| X-05 | Screen taxonomy | `.claude/screens/**` tự nhận SSOT (17 context) | `uk.fn/fn.web/.../view/` (12 context, code thật) | **Code thắng** → `.claude/screens/` hạ xuống REFERENCE |
| X-06 | Entry file | `CLAUDE.md` (113 dòng) | `AGENTS.md` (72 dòng) | **AGENTS.md thắng** |
| X-07 | C-08 path drift | `RULES.md §7 C-08` = OPEN, `.claude/projects/` đã xoá | `CLAUDE.md`, `MAP.md`, `CONSOLIDATION.md` vẫn trỏ | **Đóng C-08** bằng cách xoá reference, không restore file |

---

## 9. ĐỀ XUẤT CẤU TRÚC TỐI THIỂU

```text
.claude/
├── LAW.md                      ← SSOT duy nhất (Lane C)            [KEEP]
├── fn-router.md                ← lane + slash routing              [KEEP]
├── fn-uk-constitution.md        ← path-scoped uk.fn/**/view/**      [KEEP]
├── fn-be-python-ddd.md         ← path-scoped uk.core, fn.ctx       [KEEP]
├── fn-formula.md               ← path-scoped formula               [KEEP]
│
├── skills/uk-design/           ← 25 file (bỏ MAP.md)              [KEEP]
│   ├── SKILL.md  RULES.md
│   ├── design/ screen/ responsive/ workflow/ implementation/ qa/
│
├── screens/                    ← REFERENCE (không phải SoT)
│   ├── REGISTRY.md             ← sửa: bỏ hex, sửa status
│   └── {CTX}/{NNN}/{s}/        ← spec + html + domain/entity + i18n
│
└── archive/                    ← không bao giờ nạp runtime
    ├── reference/              ← jsf-evidence (UniversalK), prototypes/uk-html
    ├── history/                ← CONSOLIDATION.md, uk-design-MAP.md,
    │                              CLAUDE_RULE_SKILL_REGISTRY.md, CLAUDE-legacy.md
    ├── fn-screen/              ← SPA Lane E + rules/** gộp vào
    ├── fn-sceen/  research/  docs/  framework/  …
    └── (extra-screens, pre-merge, skills-merged, screens-legacy → DELETE)
```

**Đường thiết kế tối giản (7 bước, không tầng trung gian):**

```text
TASK → LANE (fn-router) → SCOPE → CANONICAL RULES (LAW → uk-design/RULES)
      → DESIGN / SCREEN ARCHITECTURE → DATA/LOGIC MAPPING (fn-uk-constitution)
      → IMPLEMENTATION (uk.fn/**/view/**) → REVIEW (qa/review.md)
```

---

## 10. Thứ tự thực hiện Phase B (đề xuất, chưa chạy)

```text
B1  Sửa assertion sai trong file SỐNG trước (REGISTRY hex, testing.md gradle,
    ui-stack provenance, C-08 close) — zero-risk, giảm mâu thuẫn ngay.
B2  Fix dead link trong `uk-design/workflow/*` (discovery/review/implementation)
    → trỏ `archive/framework` hoặc inline tối thiểu.
B3  Di chuyển tài liệu lịch sử vào `archive/history/`: CONSOLIDATION.md,
    uk-design/MAP.md, CLAUDE_RULE_SKILL_REGISTRY.md, CLAUDE.md.
B4  Di chuyển `rules/**` (50 file) → `archive/fn-screen/` + `archive/product-ba/`.
B5  Di chuyển `screens/UK-HTML/` → `archive/prototypes/uk-html/`.
B6  Xoá `.claude/archive/extra-screens/` (578 file, mirror code 100%).
B7  Xoá `_MASTER_SCREEN_INDEX.md`, `GUIDE.md`; dọn folder rỗng.
B8  Verify: link check toàn `.claude/`, grep `rules/`, `archive/framework`,
    `UK-HTML`, `extra-screens` → 0 hit ngoài `archive/`.
```

**Bước nào được bỏ nếu user không đồng ý:** B6 (giữ trong git history thay vì xoá file) là bước có rủi ro cao nhất về mặt lịch sử — cần xác nhận.

---

## 11. Con số

| Chỉ số | Hiện tại | Sau cleanup (ước tính) | Giảm |
|---|---|---|---|
| File trong `.claude/` | 3.066 | ~2.470 | −596 |
| KB trong `.claude/` | 29.348 | ~21.600 | −7.7 MB |
| File trong **active path** (root + skills) | 37 | 34 | −3 |
| File trong **`.claude/rules/`** | 50 | 0 | −50 |
| Dead link trong active tree | 187 (screens) + 0 (skills) | 0 | −187 |
| Folder chứa code mirror trùng lặp | 1 (578 file) | 0 | −1 |

---

# PHASE B — RESULT

> Thực thi ngày **2026-09-25**. Tất cả số liệu dưới đây là **đo thực tế** sau cleanup, không phải ước tính.
> Không có con số nào được quy đổi KB → token.

## Deleted

| Mục | Số lượng | Lý do |
|---|---|---|
| `.claude/archive/extra-screens/**` | 578 file | 578/578 **byte-identical** với `uk.fn/fn.web/.../view/**` (đối chiếu theo **relative path**); 0 file unique; 0 reference; 578 blob còn trong git history |
| `.claude/screens/_MASTER_SCREEN_INDEX.md` | 1 file | Trùng `REGISTRY.md`; 0 reference; 0 git-tracked |
| `.claude/GUIDE.md` | 1 file | Bảng tra cứu trùng `uk-design/SKILL.md` §3–§4; trỏ `CLAUDE.md` + `uk-design/MAP.md` đã xoá |
| `.claude/worktrees/` | 0 file | Rỗng |
| `CLAUDE.md` (root) | 1 file | D4 — merge phần còn đúng vào `AGENTS.md`, 0 load/import dependency |

## Moved

| Source | Destination |
|---|---|
| `CLAUDE.md` | `archive/history/CLAUDE.md` |
| `CLAUDE_RULE_SKILL_REGISTRY.md` | `archive/history/CLAUDE_RULE_SKILL_REGISTRY.md` |
| `.claude/CONSOLIDATION.md` | `archive/history/CONSOLIDATION.md` |
| `.claude/skills/uk-design/MAP.md` | `archive/history/MAP.md` |
| `.claude/UniversalK-UI-Design-Constitution.md` | `archive/reference/jsf-evidence/UniversalK-UI-Design-Constitution.md` |
| `.claude/rules/09-product-ba/**` | `archive/product-ba/09-product-ba/**` (5 file) |
| `.claude/rules/{01-constitution,02-business-decision,03-truth-evidence,04-simulation,05-experience,06-visual-system,07-screen-builder,08-validation}/**` | `archive/fn-screen/rules/**` (34 file, giữ nguyên quan hệ sibling) |
| `.claude/rules/10-domain/**` | `archive/fn-sceen/financial-screens/domain-catalog/**` (10 file) |
| `.claude/rules/README.md` | `archive/fn-screen/rules/README.md` — **giữ** thay vì DELETE (xem Intentionally Retained) |
| `.claude/screens/UK-HTML/**` | `archive/prototypes/uk-html/**` (13 file) |

## Merged

| Source | → Canonical | Nội dung merge |
|---|---|---|
| `CLAUDE.md` | `AGENTS.md` | "Luật cứng khi sửa màn hình" (7 luật) · catalogue component/layout có sẵn (3 path) · dashboard-pattern + program-manager-registration · `uk.fn/shr` = shared · `uk.com`/`uk.at` đã gộp (verify: cả 2 thư mục **không tồn tại**) · `.claude/screens/**` = REFERENCE |
| `GUIDE.md` | `uk-design/SKILL.md` | Không cần merge thêm — SKILL §3 (slash) + §4 (tra cứu) đã phủ capability |

## References Removed

| File | Reference đã bỏ/sửa |
|---|---|
| `uk-design/SKILL.md` | `fn-ui-stack/SKILL.md` · `docs/ui-governance/*` · `rules/**` · `CLAUDE.md` → `../../archive/…` + `../../../AGENTS.md` |
| `uk-design/RULES.md` | **C-08** (`.claude/projects/`) đóng · C-06 trỏ `archive/history/MAP.md` · **C-13** mới (rules archive) · **C-14** mới (`archive/framework` pointers) |
| `uk-design/implementation/ui-stack.md` | `fn-ui-stack/SKILL.md` (skill đã xoá) |
| `uk-design/implementation/testing.md` | `gradle-test-guide.md` → lệnh `pytest` / `npm test` thật |
| `uk-design/implementation/commands.md` | `rules/09-product-ba/` → archive path |
| `uk-design/workflow/discovery.md`, `review.md` | `.claude/projects/**` |
| `fn-router.md` | `rules/09-product-ba/` (Lane B) → đánh dấu **KHÔNG ACTIVE** · `/firde` inactive · "imported by `CLAUDE.md`" → `AGENTS.md` |
| `fn-uk-constitution.md` | trỏ `CLAUDE.md` → `AGENTS.md` |
| `LAW.md` | `CONSOLIDATION.md` → `archive/history/CONSOLIDATION.md` |
| `AGENTS.md` | "Đừng đọc `uk-design/MAP.md`" → `archive/history/MAP.md` |
| `uk.vue/.../vue-ui/CLAUDE.md` | `Skill(vue-ui-components)` → link 3 section file `uk-design/implementation/*` |
| `uk.vue/.../build/cli/run-view-vm-tests.cjs` | comment trỏ `CLAUDE.md` → `AGENTS.md` (**không** đổi `PRODUCT_MODULES` — ngoài scope) |
| `screens/REGISTRY.md` | **§CSS VARIABLES (SSOT)** — 15 dòng hex token đã gỡ (C-09) · bảng context sửa theo filesystem thật |
| 43 file `screens/**/SPEC.md` | Link parent-doc → `archive/fn-sceen/financial-screens/` (đúng depth) |
| `archive/framework/quality/ui-research-standard.md`, `archive/fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md` | Link `UniversalK` → `archive/reference/jsf-evidence/` |

## Dead Links — BEFORE → AFTER

| Vùng | BEFORE | AFTER |
|---|---|---|
| **`.claude/skills/uk-design/**` (active skill)** | 0 | **0** ✅ |
| **`.claude/` root `.md` (active)** | 3 (`CLAUDE.md`) | **0** ✅ |
| **`AGENTS.md` / `fn-router.md` / `LAW.md` / `SKILL.md`** | — | **0** ✅ |
| **`.claude/rules/**`** (đã archive) | 342 / 34 file | *không còn ở active path* |
| **`.claude/screens/**` (REFERENCE)** | 187 | **86** (−101) |
| `archive/**` | — | 20 (history/reference — nội dung lịch sử, cố ý giữ nguyên) |

**Active runtime = 0 dead link.** 86 còn lại nằm **chỉ** trong `screens/**` (REVIEW, xem dưới).

## Runtime Path — BEFORE → AFTER

```text
BEFORE (37 artifact, có 2 entry cạnh tranh + tầng chết)
AGENTS.md ─┐
CLAUDE.md ─┴→ fn-router.md → LAW.md → uk-design/SKILL.md → RULES.md
   └─ rules/ (50 file, FIRDE, 342 dead link) ← tầng ngoài archive
   └─ uk-design/MAP.md, CONSOLIDATION.md, GUIDE.md, UniversalK… ← ở active path

AFTER (34 artifact, 1 entry, không tầng chết)
AGENTS.md → fn-router.md → LAW.md → uk-design/SKILL.md → RULES.md
   → {design,screen,responsive,workflow,implementation,qa}
   → uk.fn/fn.web/.../view/{ctx}/{NNN}/{s}/
Path-scoped: fn-uk-constitution.md · fn-be-python-ddd.md · fn-formula.md
REFERENCE: .claude/screens/**   |   HISTORY: .claude/archive/**
```

Trace verified: cả 5 node đầu tồn tại; `@.claude/fn-router.md` trong `AGENTS.md` resolve OK; 6 section dir đều có file.

## Canonical Sources (cuối cùng)

| Vai trò | Canonical |
|---|---|
| Entry | `AGENTS.md` (duy nhất) |
| UI SoT | `.claude/LAW.md` |
| Router | `.claude/fn-router.md` |
| Design skill | `.claude/skills/uk-design/` (26 file) |
| Design rule | `.claude/skills/uk-design/RULES.md` (C-01…C-14) |
| Path-scoped | `fn-uk-constitution.md` · `fn-be-python-ddd.md` · `fn-formula.md` |
| Screen implementation | `uk.fn/fn.web/.../view/**` |
| Screen REFERENCE | `.claude/screens/**` (352 file) — code thắng khi conflict |
| History | `.claude/archive/history/` (4 file) |
| Bằng chứng JSF | `.claude/archive/reference/jsf-evidence/` |

## Con số đo thực tế

| Chỉ số | BEFORE | AFTER | Δ |
|---|---|---|---|
| File trong `.claude/` | 3.066 | **2.499** | **−567** |
| KB trong `.claude/` | 29.348 | **24.562** | **−4.786 KB** |
| `.claude/archive/` | 2.623 file / 27.564 KB | **2.113 file / 23.279 KB** | −510 / −4.285 |
| File trong `.claude/rules/` (active) | 50 | **0** | −50 |
| `.claude/skills/uk-design/` | 27 file | **26 file** | −1 (`MAP.md` → history) |
| Dead link — active path | 3 | **0** | −3 |
| Dead link — `screens/**` | 187 | **86** | −101 |
| Code mirror trùng lặp | 578 file | **0** | −578 |
| Entry file ở root | 2 (`AGENTS` + `CLAUDE`) | **1** (`AGENTS`) | −1 |

**Không suy ra token reduction từ các số trên.**

## Remaining Risks

1. **`archive/framework/` (40 file) — 28/40 chứa `gradle`/`java`/`JVM`.** Vẫn còn 3 pointer từ `uk-design/{discovery,review,testing}.md` nhưng **đã hạ xuống reference-only** (C-14). `testing.md` đã bỏ hoàn toàn pointer Gradle. Rủi ro: agent đọc `archive/framework/quality/*.md` theo thói quen cũ. Giảm thiểu: `LAW.md` §PRECEDENCE + `RULES.md C-04/C-14` đã chặn.
2. **86 dead link còn lại trong `screens/**`** — xem REVIEW.
3. **`archive/financial-screens-walkthrough/` (90 file) — chưa xử lý.** Phase A xếp `REVIEW`; không có yêu cầu delete trong DELETE list nên giữ nguyên.
4. **Mojibake có sẵn** trong một số `.claude/screens/**/*.md` (Vietnamese text double-encoded từ trước). Cleanup này **không** gây ra và **không** sửa (ngoài scope; cần một task riêng).

## REVIEW

| Mục | Số link | Vì sao chưa xử lý |
|---|---|---|
| `../MAIN-*/SET-*/HOME-00/…` trong `screens/**` | 46 | Trỏ taxonomy cũ đã bị đổi tên. Tồn tại ở **3** nơi (`archive/financial-screens-walkthrough/screens/screens/`, `archive/fn-screen/spa/`, `archive/fn-screen/spa/_src/`) → **không thể chọn target duy nhất mà không đoán**. Cần BA quyết ánh xạ `MAIN-*`/`SET-*` → `{CTX}/{NNN}` |
| `../001/a/SPEC.md`, `./b/SPEC.md` | ~28 | Sibling-spec link viết sai depth. Đã thử sửa tự động → **sai** (target mơ hồ: màn cùng `CTX` hay khác `NNN`?). Đã revert, giữ nguyên |
| `ba-prototype/**` | 7 | Folder `ba-prototype` **không còn ở bất kỳ đâu** trong `.claude/` — không có target để trỏ |
| `_GAP-REVIEW.md` | 2 | Chỉ còn 1 bản ở `archive/financial-screens-walkthrough/screens/screens/` — có thể trỏ, nhưng doc nguồn đã bị đổi cấu trúc |
| `archive/pre-merge/` · `archive/skills-merged/` · `archive/screens-legacy/` | 56 file / 203 KB | Dependency = 0 ✅, git-tracked đủ ✅ → **đủ điều kiện DELETE**. **Giữ** vì `skills-merged/` là provenance của 136 rule ID trong `RULES.md`; xoá mất khả năng verify cách dẫn rule. Lợi ích từ xoá = 203 KB (0,8% `.claude/`) — không đáng đánh đổi |

## Intentionally Retained

| Artifact | Lý do |
|---|---|
| **27 màn chưa có code** (`PFL SEC ORD ACC TAX ANL SET TSX UID`) | **D3 = KEEP**, hạ vai trò `REFERENCE`. Ghi rõ trong `AGENTS.md` + `screens/REGISTRY.md` |
| Context có code nhưng không có spec (`cbm sbiz func demo`) | Ghi vào bảng context của `REGISTRY.md` để lệch 2 chiều được nhìn thấy |
| `archive/fn-sceen/` | 5 skill sống trỏ tới → giữ, hạ vai trò `REFERENCE` |
| `archive/framework/` | Còn pointer (xem Remaining Risk 1) — chưa cắt hết thì chưa xoá |
| `archive/{fn-screen,research,docs,cursor-rules-mdc-source,financial-screens-walkthrough,plans,skills-merged,pre-merge,screens-legacy}/` | Lịch sử; đều git-tracked |
| `.claude/rules/README.md` → `archive/fn-screen/rules/README.md` | Audit đề xuất DELETE. **Giữ** vì nó là index của 50 file corpus vừa archive — xoá thì archive mất mô tả cấu trúc |
| `uk.vue/.../vue-ui/CLAUDE.md` · `screen-runtime/CLAUDE.md` | Hygiene **path-scoped** (đọc khi sửa trong `vue-ui/`), khác scope với entry root. Không phải entry cạnh tranh |
| `uk.com` / `uk.at` trong `PRODUCT_MODULES` của `run-view-vm-tests.cjs` | Ngoài scope (không refactor code). Chỉ **comment** được sửa |
| `nts.uk.com.web` / `nts.uk.at.web` trong code | Đây là **tên WAR**, không phải thư mục module. Không liên quan cleanup |

## Kết luận D1 → D5

| | Default | Đã áp dụng | Căn cứ |
|---|---|---|---|
| **D1** `archive/extra-screens/` | DELETE | **DELETE** (578 file) | Verify path-accurate: 578/578 byte-identical · 0 unique · 0 ref · git OK |
| **D2** `.claude/rules/` | ARCHIVE | **ARCHIVE** (theo nhóm) | 0 FIRDE ref trong code · 0 command `/firde` · 0 FIRDE skill |
| **D3** 27 màn chưa có code | KEEP/REFERENCE | **KEEP/REFERENCE** | Không xoá; ghi rõ trong REGISTRY + AGENTS |
| **D4** `CLAUDE.md` | DELETE | **DELETE** (đã archive) | 0 load/import dependency; merge vào `AGENTS.md`; sửa 2 file còn trỏ |
| **D5** FIRDE / Lane B | nếu inactive → archive | **INACTIVE → archive toàn bộ** | `uk.fn`/`uk.vue`/`uk.core` = 0 hit; `.kilo/command` không có `/firde`; `.claude/skills/` chỉ có `uk-design` |

## Sai lệch so với Phase A (đã đo lại)

| Phase A | Thực tế | Nguyên nhân |
|---|---|---|
| `extra-screens`: 450 identical / **128 khác** | **578/578 identical, 0 khác** | Phase A so khớp theo **tên file** → `index.vue` trùm nhau giữa các màn. Đối chiếu lại theo **relative path** |
| Dead link `.claude/screens/**`: 187 | **86** (sau khi sửa 101 link parent-doc thật) | Phase A đếm link chết; 101 link trong đó **có target** ở `archive/fn-sceen/financial-screens/` nhưng sai depth |
| `rules/**` → `archive/fn-screen/` hoặc `archive/product-ba/` | Tách **3** nhóm theo domain | `10-domain/` thuộc domain `fn-sceen`, không phải `fn-screen` |
| `rules/README.md`: DELETE | **MOVE** (giữ index) | Xem Intentionally Retained |
| Sau cleanup ~2.470 file / ~21.600 KB | **2.499 file / 24.562 KB** | Giữ 3 folder pre-consolidation (56 file) + `rules/` toàn bộ **đã archive** chứ không xoá |

**Acceptance criteria §17: đạt**, ngoại trừ *"dead references được xử lý"* — active path = 0, còn 86 trong `screens/**` đã ghi REVIEW với lý do cụ thể.

---

# PHASE C — RESULT (C1–C5, 2026-09-25)

Baseline = sau Phase B. Báo cáo đầy đủ: `RUNTIME_CONTEXT_AUDIT.md` (cùng thư mục).

## Root cause đã xử lý

> 84,5% context reachable từ `AGENTS.md` là ARCHIVE — không phải vì archive tồn tại,
> mà vì **active file link vào archive** (4 directory link + 11 archive link).

## C1 — Audit file ra khỏi runtime closure

| File | Từ | Đến | Ghi chú |
|---|---|---|---|
| `RUNTIME_CONTEXT_AUDIT.md` | `.claude/` | `archive/history/` | 0 active reference trước khi move |
| `DESIGN_CLEANUP_MAP.md` | `.claude/` | `archive/history/` | **file này mới là thủ phạm gốc** (link từ `RULES.md C-08/C-14`) |

Cả 2 link dangling đã **xoá** (không repoint sang archive khác). Root `.claude/` còn 7 file runtime.

## C2 — 11 archive link từ active file

Phân loại trước khi xoá:

| Loại | Số | Xử lý |
|---|---|---|
| **B** historical / provenance | 8 | **REMOVE** — giữ mệnh đề, bỏ path |
| **C** directory link (ép `ls` subtree) | 3 | **REMOVE** — 4 subtree, 710 KB |
| **A** runtime dependency (file cụ thể) | 0 ở always-read file | 5 file cụ thể giữ ở **section file** (đọc on-demand) |

Đã **repoint 3 link về `uk-design`** sau khi xác minh capability tồn tại:
`07-financial-dashboard-visual-patterns` → `screen/dashboard.md` · `15-component-selection-matrix` → `implementation/patterns.md` · `06-program-manager-registration` → `screen/navigation.md`.

5 capability file giữ lại (mỗi file 1 section file trỏ, không fan-out):
`12-component-interaction-behavior` · `13-financial-layout-systems-library` · `15-component-selection-matrix` · `16-uk-classic-viewport` · `SCREEN-ROLE-MAP`.

## C3 — SKILL.md fan-out

§4 đổi từ **22 dòng link từng file** → **8 dòng group table** (`workflow` `implementation` `screen` `design/responsive` `qa` + `RULES.md`).
Kèm quy tắc chọn: *mở đúng 1 group → đúng 1 file*. Không gom nội dung, không mega-doc.
`SKILL.md` **nhỏ hơn**: 8.970 → 7.762 B. Fan-out còn lại = **7 link** ở §3 (slash → section) — đây là task-level selection, giữ nguyên.

## C4 — De-sceen 9 active file

Sửa từng dòng, không bulk-replace. Phân loại trước khi sửa:

| Nhóm | Xử lý |
|---|---|
| Path thật (6) | `fn-sceen` → `fn-screen` |
| Bare name trong prose (3) | `fn-sceen/` → `fn-screen/` (tránh dạy sai tên corpus) |
| Substring `.cursor/fn-sceen/` | **KHÔNG sửa** — corpus Cursor khác |
| Substring `fn-sceen-vue-ui-tools/`, `fn-sceen-uk-viewport-reviews/` | **KHÔNG sửa** — tên folder khác |

Active `fn-sceen` = **0**.

## C5 — Canonicalize filesystem

So sánh theo SHA-256 trước khi merge:

| | files | bytes |
|---|---|---|
| `archive/fn-screen/` (canonical) | 1.597 | 10.868.932 |
| `archive/fn-sceen/` (merge) | 56 | 799.056 |
| Cùng relative path + hash khác | **0** | — |
| Chỉ có trong `fn-sceen` | **56** (100% unique) | 799.056 |

→ move **56/56**, 0 conflict, 0 duplicate tạo. `fn-screen` = **1.653 file**. Xoá 13 dir rỗng của `fn-sceen/`.

Reference hợp lệ hỏng sau move: **1** → sửa
(`archive/reference/jsf-evidence/UniversalK-UI-Design-Constitution.md`).
`archive/history/*` **không** rewrite (provenance; sửa sẽ làm sai hồ sơ audit; 0 runtime impact).

## Metrics thực tế (đo, không phải projection)

| Metric | BEFORE C1 | AFTER C5 |
|---|---|---|
| Runtime closure — files | 51 | **38** |
| Runtime closure — size | 307 KB | **221 KB** |
| **Runtime → Archive — files** | **213** | **0** |
| **Runtime → Archive — size** | **1.673 KB** | **0 KB** |
| SKILL.md fan-out | 24/26 section file | **0** (§4) + 7 (§3 task map) |
| AGENTS.md resolvable archive link | 3 | **0** |
| Active `fn-sceen` | 9 file | **0** |
| `archive/fn-sceen/` | 56 file / 780 KB | **không tồn tại** |
| Total `.claude/` | 2.500 file / 24.588 KB | 2.500 file / 24.587 KB |

Projection của audit (38 file / ~200 KB / archive ~0) — **file count và archive đạt đúng**, size 221 KB vs ~200 KB (cao hơn 21 KB vì 5 capability file + section files vẫn nằm trong closure).

Total file **không đổi** — C1–C5 là thay đổi *context graph*, không phải xoá file. Không file nào bị xoá ngoài 13 dir rỗng.

**Token reduction: NOT DIRECTLY MEASURED.**

## Not touched (đúng phạm vi)

`archive/research/**` (R1) · `archive/fn-screen/spa/_src/**` mirror ~1,44 MB (R2) · 2.020 orphan · 739 duplicate · 86 dead link trong `screens/**` · mojibake · 101 bare-name `fn-sceen` trong `screens/**` (prose, không phải path).