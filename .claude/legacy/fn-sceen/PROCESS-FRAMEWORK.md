# Screen Agent Framework — Tóm tắt (bản đầy đủ hơn MASTER.md §3)

> Đây là bản tóm tắt cô đọng của `.claude/skills/agents/framework/` (quy trình Screen Agent, trước đây
> `.claude/` — đã merge + xoá `.claude/` ngày 15/07/2026) để tra cứu nhanh trong `fn-sceen` mà
> không cần mở lại toàn bộ framework. **Bản gốc đầy đủ vẫn là SSOT** — các skill
> `.claude/skills/*.md` nay tự chứa (self-contained). Nếu có mâu thuẫn giữa file này và
> `.claude/skills/agents/framework/`, framework luôn thắng.
>
> Xem thêm: [MASTER.md §3](./MASTER.md#3) (bản rút gọn hơn nữa, 1 đoạn).

---

## 1. Mục đích tổng thể

Screen Agent là framework điều phối agent AI (Cursor/Claude Code) làm task gắn **một màn hình cụ thể** trong UK monorepo (Spring Boot `uk.core` + Vue hub `uk.vue` + product WAR `uk.com/uk.fn/uk.at`). Mục tiêu: chống agent "nhảy cóc" vào code khi chưa hiểu nghiệp vụ/rủi ro — bắt buộc đi qua chuỗi **Discovery → BA → Gate user OK → Coder → Review → Test**, có tài liệu truy vết (workflow, risk-matrix, test-matrix) cho từng màn để BA/Coder/Test luôn "cùng một hướng", và chỉ **user** được phép kết luận task đã "giao hàng". Framework nằm trong `framework/` (portable, copy được sang repo UK khác) tách biệt với `projects/financial-app/` (instance dữ liệu riêng của repo này).

## 2. Gate G1–G5 và các Phase

**Gate trước khi nhận task fix** (`framework/README.md`):

| Gate | Điều kiện |
|---|---|
| G1 | Screen ID xác định (hỏi user nếu chưa rõ) |
| G2 | `registry.md` status = `ready` |
| G3 | Tồn tại `screens/{screenId}/AGENT.md` |
| G4 | Đủ barem tài liệu (workflow, fe-map, coder-map, risk-matrix, test-matrix, test-case-catalog, business-analysis, skills×4) |
| G5 | Gradle task `test{ScreenId}` tồn tại |

G2 fail → bắt buộc Discovery → Phase 0 Bootstrap, **cấm** vào thẳng BA/Coder.

**Chuỗi Phase** (`process/standard-fix-process.md` — bao gồm cả template output BA §4.1 / Coder §5.3):

| Phase | Nội dung | Skill |
|---|---|---|
| **0. Discovery/Bootstrap** | Chỉ khi màn chưa `ready`. Quét "nhánh dóng" FE (page/template/store/endpoint.ts) + BE (`@Path`/WebService/Finder/Entity) không đoán, ghi bằng chứng vào `scan-report.md`; sau đó copy 8 file template + 4 skill override vào `screens/{screenId}/`, điền workflow/risk-matrix/test-matrix/test-case-catalog, thêm Gradle task, set registry → `ready`. **Cấm** sửa business code, **cấm** viết `*Test.java` ở phase này. | `screen-discovery` |
| **1. BA** | Đọc workflow + risk-matrix + business-analysis + test-matrix; ra output 9 mục chuẩn (Summary, Bug/hiện trạng, Deliverable, Scope kỹ thuật, Files được sửa, Out of scope, Acceptance criteria Given/When/Then, Phân loại bug-fix/enhancement/**new-logic**, §9 Risk+TM matching); **dừng lại hỏi user OK**, không tự code. | `screen-ba` |
| **⛔ GATE** | User phải trả lời OK/sửa/thiếu-info. Agent **không được** tự coi là OK (trừ user nói rõ "làm luôn không cần confirm"). `new-logic` → dừng hẳn, chờ user tự làm/hướng dẫn. | — |
| **2. Coder** | Đọc `workflow-coder-map.md` (lưu đồ WS→App→Dom→Infra, I/O, khối ✅/⚠️/🔒) + `workflow-fe-map.md` (Vuex/header/blob) + `risk-matrix.md`/`test-matrix.md` (TM predict, domino) trước khi sửa. Chỉ sửa file trong BA §5, "hỏng ở đâu sửa ở đó", không rewrite, không đụng 🔒. Phát sinh logic mới → dừng, báo user. | `screen-coder` |
| **3. Review** | Checklist: diff ⊆ BA scope, Risk ID/TM traceable, không rewrite, không 🔒, DDD boundary OK, API domino đã test. Fail → quay Coder. | `screen-review` |
| **4. Test** | Đối chiếu `test-case-catalog.md` từng TM/đoạn D1–D6 (vigilance V1–V6), viết `*Test.java` **tối thiểu** chỉ cho TM trong BA §9, chạy `./gradlew test{ScreenId}` — phải BUILD SUCCESSFUL. Logic gate: phát hiện code không hợp lý → dừng, quay BA/Coder, không patch lan. FAIL → quay Phase 2, không báo "xong". | `screen-unit-test` |

Track tiến độ bằng `TaskCreate`/`TaskUpdate`, 1 task/phase.

## 3. Luật cứng quan trọng nhất

- **Cấm code trước khi user xác nhận BA OK** — in BA rồi tự chạy tiếp = vi phạm (V1/V2 trong bảng vi phạm).
- **Chỉ sửa surgical** — "hỏng ở đâu sửa ở đó"; cấm rewrite method/class, cấm refactor màn chưa có bug (rủi ro phá TM baseline/predict chưa ai chạm).
- **Không đụng khối 🔒** trong `risk-matrix.md`/`workflow-coder-map.md` (side-effect order, PK, filter master…).
- **Không đổi I/O contract** (JSON/Blob) nếu BA không ghi rõ.
- **Chỉ user kết luận "giao hàng"/"task xong"**. Sau Phase 4 PASS, agent chỉ được nói: *"Phase 4 PASS — chờ user xác nhận giao hàng"*; cấm nói "task xong", "Delivered", "không còn sót". Im lặng của user ≠ OK.
- Task phân loại **`new-logic`** (BA §8) → Coder không tự làm; dừng, chờ user tự code hoặc hướng dẫn từng bước.
- Cấm tạo script `.py`/`.cjs`/`.mjs` rải ngoài `uk.vue/.../build/**` (trừ SSOT `finance-formulas/scripts/`).
- Cấm tạo `.md` one-off mới trong source product — kiến thức agent chỉ ghi vào `.claude/skills/*/SKILL.md` hoặc `.claude/skills/agents/framework/`.
- **Đồng bộ S1–S13**: sửa bất kỳ rule/process nào phải rà soát và cập nhật đồng bộ 13 điểm liệt kê trong `agent-sync-and-delivery.md` (README, STRUCTURE, standard-fix-process, bareme, root `CLAUDE.md`, 6 skill phase, templates, testing docs, AGENTS.md root, v.v.) — cấm sửa 1 file rồi báo xong; dùng `rg "baseline|predict|giao hàng" .claude/skills/agents/ .claude/skills/` để rà mâu thuẫn.
- Vi phạm khác cấm: bỏ BA/GATE (V2), bỏ Review/Gradle (V4), test đặt trong `src/main/java` (V5), kết luận OK khi test FAIL (V6), sửa API không test domino (V7), tự làm new-logic (V8).

## 4. Quy ước code style chính

**Java (BE)** — `code-style-rules.md`, root `CLAUDE.md` § Quy ước code & comment:
- Package `nts.uk.ctx.{context}.{dom,app,infra,ws}`; WS mỏng (thin), không business logic; class `WebService`/`Finder` suffix chuẩn; `@Inject` CDI giữ nguyên trừ task refactor; ưu tiên `Optional`, guard NPE ở boundary WS/DTO; không exception raw cho nghiệp vụ; không wildcard import; line ~120 ký tự.
- Platform code (`nts.arc.*`, `application.*` trong `uk.core`) chỉ sửa khi task platform.
- Không chạy formatter cả project (chưa có Spotless).

**TypeScript/Vue (FE)** — root `CLAUDE.md`, `uk.vue/.../vue-ui/CLAUDE.md`, `uk.vue/.../screen-runtime/CLAUDE.md`:
- `vue-ui` (shared) → diff tối thiểu, ghi rủi ro regression; `view/{module}/{screen}/a/` → riêng màn (index.vue + `*.vm.ts`); `screen-runtime` (boot/routing MVVM) chỉ sửa khi task nêu rõ.
- **Người Việt trước tiên**: mọi chữ user thấy → `vue-ui/src/locale/vi.ts` hoặc i18n BE, không hard-code EN/JA; comment tiếng Việt ngắn giải thích "tại sao".
- Cấm shim `@deprecated` re-export, cấm `.js` cạnh `.ts` trong `src/`, cấm hàm/API trùng SSOT, cấm `Record<string, any>` trên component mới.
- `screen-runtime`: MVVM layer map `registration/ → view-model/ → view/loaders → shell → lifecycle`; API chuẩn `defineScreenRegistration`+`@Bean`, `getModel(screenId)`; cấm `getBean`, `program-routing.ts` (đã xoá), `import.meta.glob` trong `src`.
- Sau khi sửa: `ReadLints`; verify runtime bằng `node build/cli/verify-architecture.cjs` + `run-runtime-tests.cjs`; vue-ui bằng `run-ui-tests.cjs`.

**Chung**: match style file đang sửa (indent/brace/import order), không reformat dòng không liên quan, diff chỉ trong file BA §5 cho phép.

## 5. Testing philosophy — nguyên tắc cốt lõi

Từ `test-case-philosophy.md` + `bug-prediction-matrix-rule.md` + `unit-test-vigilance.md`:

1. **Hai tầng test**: **Baseline** (code hiện tại đã fix, đang chạy đúng — catalog ghi Then theo code/UI thực tế, không đoán ngược) và **Predict** (bug tương lai mà tester/dev chưa cover hết — dự đoán qua 10 pattern P-01…P-10: load, switch context, master dependency, write+generate, 2-step commit, encoding/file, concurrency, FE-only validation, PK composite, shared domain). Mỗi màn `ready` phải có cả 2 loại TM trong `test-matrix.md` + `test-case-catalog.md` (D1–D6/TM).
2. **Bug → map TM-ID → surgical fix**, không sửa ẩu: BA/Coder phải map Risk ID + API domino trước khi đụng code; nếu bug không map được TM có sẵn → thêm TM predict mới, không tự ý sửa.
3. **Phase 4 = cổng logic (logic gate)**: nếu vigilance D1–D6 phát hiện code không hợp lý/mâu thuẫn workflow → **dừng ngay, không patch lan sang file/API khác**, quay lại Phase 1 BA hoặc Phase 2 Coder làm lại; Then đổi hợp lệ thì sửa catalog (cần BA OK), không được sửa test cho dễ pass. Test case sống trong tài liệu agent (`test-matrix.md`/`test-case-catalog.md`), không phải `src/test/java` — Java chỉ là triển khai tối thiểu ở Phase 4, cấm tạo sẵn ở Phase 0.

## 6. Trạng thái registry hiện tại (financial-app)

Từ `registry.md` — chỉ 2 entry `ready`:

| Screen key | Mô tả | View path | Status |
|---|---|---|---|
| `com-demo-001` | UI catalog demo + Finance Formula Calculator (#1–#510) | `uk.com/.../view/demo/001/a/` | **ready** |
| `fn-func` | Corporate finance formulas (RWJ/BKM/BMA/Hull, SSOT #1–#510) | `uk.fn/fn.ctx/func/` | **ready** |

Đánh giá nội bộ (`quality/framework-evaluation.md`): mới 1 màn thật sự có đủ barem đầy đủ (workflow-coder-map, risk-matrix chi tiết) — chưa chứng minh scale sang nhiều màn.

**`fn-fov-001`** (dashboard 5 đèn tín hiệu tài chính) — chưa `ready`, có `scan-report.md` (2026-07-14) kết luận:
- FE: scaffold có (`index.vue` dùng `app-dashboard-layout`+`app-metric-strip-layout`, `fov001.a.vm.ts` — nhưng `signals`/`notifications` là **mock data hard-code**, `mount()` rỗng với TODO gọi API thật); không có Vuex/store riêng, không có API wrapper/ENDPOINTS.
- BE: **hoàn toàn chưa tồn tại** — không có ctx module `fov`; `func` chỉ là formula engine thuần (không domain lưu BCTC theo company/period); `ffr` module rỗng (chỉ marker). Không WebService nào cho `fov/frp/frs/fst`.
- Kết luận: đây là **new-logic** quy mô lớn (phải dựng cả tầng domain BE mới), không phải fix/feature nhỏ trên nền có sẵn → agent phải dừng, đề xuất 3 hướng thu hẹp scope (a. nối 1/5 đèn qua `fn-func` với data giả lập; b. chỉ làm Setting `fov001/b` FE-only; c. dựng hẳn ctx `frp` làm nền) và **chờ user chốt hướng** trước khi viết BA/bootstrap Phase 0 đầy đủ.

## 7. Cấu trúc thư mục framework (copy sang repo mới)

```
.claude/
├── skills/                        # Claude Code Skills — 6 phase, self-contained, portable
│   ├── screen-agent/SKILL.md      # ★ SSOT orchestrator
│   ├── screen-discovery/SKILL.md
│   ├── screen-ba/SKILL.md
│   ├── screen-coder/SKILL.md
│   ├── screen-review/SKILL.md
│   └── screen-unit-test/SKILL.md
├── docs/                           # Domain reference (pháp lý VN, công thức) — trước đây .claude/docs/
└── agents/
    ├── README.md
    ├── framework/                 # ★ PORTABLE — copy sang repo khác nguyên vẹn
    │   ├── README.md              # Gate G1–G5
    │   ├── STRUCTURE.md
    │   ├── discovery/             # codebase-scan-method, scripts scan-screen.sh
    │   ├── process/                # bareme, standard-fix-process, new-screen-bootstrap
    │   ├── testing/                # test-case-philosophy, bug-prediction-matrix, unit-test-vigilance, agent-test-case-rule
    │   ├── quality/                # agent-sync-and-delivery (S1–S13), code-style-rules
    │   ├── stack/uk-monorepo/      # adapter riêng stack (api-conventions, gradle-test-guide, discovery-patterns)
    │   └── templates/              # scaffold Phase 0 (8 file + 4 skill)
    └── projects/financial-app/    # ★ INSTANCE — không copy, tạo mới per-project
        ├── manifest.yaml          # feRoot/beRoot, screen key format, discovery branches
        ├── overview.md
        ├── registry.md
        └── screens/{screenId}/
            ├── AGENT.md · workflow.md · workflow-fe-map.md · workflow-coder-map.md
            ├── risk-matrix.md · test-matrix.md · test-case-catalog.md · business-analysis.md
            └── skills/{ba-requirements,coder,code-review,unit-test}/SKILL.md
```

Hygiene rule theo file-scope (trước đây `.claude/rules/*.mdc` với glob tự-apply: `uk-monorepo-java`,
`uk-monorepo-vue`, `vue-ui-hygiene`, `screen-runtime-hygiene`, `screen-agent-gate`) nay gộp thẳng
vào root `CLAUDE.md` + `CLAUDE.md` gần nhất trong cây thư mục đó — không còn cơ chế glob tự-apply,
agent tự đọc `CLAUDE.md` gần nhất khi sửa file trong vùng đó.

**Quy trình copy** (3 bước, lặp lại ở README/STRUCTURE/framework README): copy `.claude/skills/` + `.claude/skills/agents/framework/` + root `AGENTS.md` → tạo `.claude/skills/agents/projects/{newId}/manifest.yaml` + `registry.md` + `overview.md` → thêm `stack/{stackId}/` mới nếu không phải uk-monorepo → Phase 0 bootstrap từ `framework/templates/` cho từng màn.
