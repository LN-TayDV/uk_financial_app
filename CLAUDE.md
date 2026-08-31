# CLAUDE.md — financial-app (Screen Agent)

> SSOT quy trình: [`.cursor/agents/framework/`](.cursor/agents/framework/) — file này là entry point,
> không sao chép lại nội dung đã có (đúng nguyên tắc "cấm doc rải" của chính framework).

@AGENTS.md

---

## Đọc trước khi khám phá codebase (tránh dò lại từ đầu)

**[`.cursor/fn-sceen/ARCHITECTURE.md`](.cursor/fn-sceen/ARCHITECTURE.md)** (606 dòng) — SSOT kiến trúc UK monorepo:
sơ đồ module (`uk.core`/`uk.vue`/`uk.fn`), layer BE (`dom→app→infra→ws`), luồng
request, **§6 hướng dẫn đầy đủ thêm webapp mới / thêm màn hình mới** (checklist từng bước,
ProgramsManager, sync codegen), **§10 cạm bẫy đã xác minh**. Đọc file này **trước** khi tự
`grep`/`find` khám phá kiến trúc — hầu hết câu hỏi "cấu trúc X ở đâu, làm sao thêm Y" đã có
câu trả lời sẵn ở đó.

---

## Quy trình bắt buộc — mọi task gắn màn hình

Task nêu screen key (`fn-demo-001`, `fn-*`, …), path FE (`pages/...`, `*.vm.ts`), hoặc bug UI
trên một màn cụ thể → **bắt buộc** theo thứ tự, không nhảy bước kể cả bug nhỏ:

**Discovery (nếu màn chưa `ready`) → BA → ⛔ GATE (user OK) → Coder → Review → Test**

Chi tiết gate G1–G5: [`.cursor/agents/framework/README.md`](.cursor/agents/framework/README.md)

| Phase | Làm gì trong Claude Code | Skill (SSOT) |
|---|---|---|
| 0. Discovery/Bootstrap | Chỉ khi registry status ≠ `ready` | `Skill(screen-discovery)` |
| 1. BA | Ra BA doc, **dừng lại và hỏi user** — không tự coi là OK | `Skill(screen-ba)` |
| 2. Coder | Sửa surgical, chỉ file trong BA §5 | `Skill(screen-coder)` |
| 3. Review | Tự review theo checklist trước khi báo cáo | `Skill(screen-review)` |
| 4. Test | Chạy `npm test` / screen unit test, phải PASS | `Skill(screen-unit-test)` |

Dùng `TaskCreate`/`TaskUpdate` để track checklist từng phase (1 task/phase, cập nhật
`in_progress` → `completed`) — thay cho bảng checklist thủ công trong tài liệu gốc.

**Registry:** [`.cursor/agents/projects/financial-app/registry.md`](.cursor/agents/projects/financial-app/registry.md) — tra status trước khi làm bất cứ gì.
**Entry theo màn:** `.cursor/agents/projects/financial-app/screens/{screenId}/AGENT.md`

---

## Luật cứng (không được phá)

- **Cấm code trước khi user xác nhận BA OK.** In ra BA rồi tự tiếp tục luôn (không chờ trả lời) = vi phạm.
- **Chỉ sửa surgical** — "hỏng ở đâu sửa ở đó". Không rewrite method/class, không refactor màn chưa có bug, không "dọn tiện tay".
- Không đụng khối đánh dấu 🔒 trong `risk-matrix.md` / `workflow-coder-map.md`.
- Không đổi I/O contract (JSON/Blob) của API nếu BA không ghi rõ.
- **Chỉ user được kết luận "giao hàng"/"xong".** Sau Phase 4 PASS: báo "Phase 4 PASS — chờ user xác nhận giao hàng", **không** báo "task xong".
- Task phân loại `new-logic` (BA §8) → không tự code; dừng, chờ user tự làm hoặc hướng dẫn từng bước.
- **Task chạm UI** (`.vue`/`.vm.ts` render/binding, `.style.css`, `.scss`, component/layout, navigation) → bắt buộc research BA §10 trước khi code, kể cả bug 1 dòng CSS; UI re-engineering lớn (đổi navigation/grid/layout cross-screen) → bắt buộc thêm research 9 design system nguồn ngoài. Chi tiết: [`ui-research-standard.md`](.cursor/agents/framework/quality/ui-research-standard.md).
- Không tạo script `.py`/`.cjs`/`.mjs` rải ngoài `uk.vue/.../build/**` (trừ SSOT `finance-formulas/scripts/`).
- Không tạo `.md` one-off mới trong source product — kiến thức agent ghi vào `.cursor/skills/*/SKILL.md` hoặc `.cursor/agents/framework/`.
- Sửa bất kỳ rule/process nào ở đây hoặc trong `.cursor/agents/framework/` → đồng bộ đủ các điểm liệt kê ở [`agent-sync-and-delivery.md`](.cursor/agents/framework/quality/agent-sync-and-delivery.md) (S1–S13) — không sửa 1 file rồi báo xong.

---

## Quy ước code & comment

- Match style file đang sửa — indent, brace, import order. Không reformat dòng không liên quan.
- Comment nghiệp vụ: theo ngôn ngữ file xung quanh (VN/JA/EN) — [`code-style-rules.md`](.cursor/agents/framework/quality/code-style-rules.md).
- Python BE: `uk.core` (host + common) + `uk.fn/fn.ctx` feature modules — không JVM runtime.
- Vue/TS: `view/{module}/{screen}/a/` = riêng màn; `vue-ui/` = shared, diff tối thiểu, ghi rủi ro regression vào `risk-matrix.md`.
- **Component & layout FE: luôn dùng lại, không tạo mới.** Trước khi viết `.vue`/`.vm.ts` màn FN: (1) đọc **[09 UI Constitution](.cursor/fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md)** + rule `fn-uk-constitution.mdc`, (2) rồi `Skill(fn-screen-shell)` / contract `00`, (3) tra `Skill(vue-ui-components)` — catalog [README](.cursor/fn-sceen/vue-ui-components/README.md). Chỉ tạo component mới khi catalog không đáp ứng — dừng, hỏi user trước.
- **Màn dashboard/tổng quan (`app-dashboard-layout`, KPI/đèn tín hiệu, chart):** thêm bước tra [`07-financial-dashboard-visual-patterns.md`](.cursor/fn-sceen/vue-ui-components/07-financial-dashboard-visual-patterns.md) (tone màu SSOT, cấu trúc KPI card, chọn dạng biểu đồ theo dữ liệu) trước khi code — không tự nghĩ màu/layout dashboard mới. Nếu user cung cấp link file Figma cụ thể hoặc ảnh chụp mockup, đọc và bổ sung pattern thật vào file đó thay vì suy diễn.
- **Người Việt trước tiên**: mọi chữ user thấy qua `vue-ui/src/locale/vi.ts` hoặc i18n BE — không hardcode EN/JA trong template. Chi tiết: [`uk.vue/src/main/webapp/vue-ui/CLAUDE.md`](uk.vue/src/main/webapp/vue-ui/CLAUDE.md).
- Hygiene `screen-runtime` (MVVM boot/routing): [`uk.vue/src/main/webapp/screen-runtime/CLAUDE.md`](uk.vue/src/main/webapp/screen-runtime/CLAUDE.md).

---

## Lệnh dev thường dùng (Python + npm only)

| Khi nào | Lệnh |
|---|---|
| Dev hàng ngày (FE+BE) | T1 `cd uk.core && python manage.py runserver 8082` · T2 `cd uk.vue/src/main/webapp && npm run dev` |
| Chỉ FE (BE đã chạy) | `cd uk.vue/src/main/webapp && npm run dev` |
| Chỉ BE | `cd uk.core && python manage.py runserver 8082` (hoặc `npm run` → run-be) |
| Kill ports | `cd uk.vue/src/main/webapp && npm run uk -- kill-ports` |
| Test BE | `cd uk.core && python -m pytest` |
| Test FE / theo màn | `cd uk.vue/src/main/webapp && npm test` |
| Sync screen/routing | `cd uk.vue/src/main/webapp && npm run uk -- sync` |

Cheatsheet đầy đủ (port, env, kill script, MVVM pattern): `.cursor/skills/screen-agent/SKILL.md`.

---

## Tra cứu nhanh (SSOT — không nhân bản)

| Cần gì | File |
|---|---|
| **Tài liệu tổng hợp toàn dự án (SSOT mới, 15/07/2026)** | **`.cursor/fn-sceen/MASTER.md`** |
| **Kiến trúc monorepo, thêm webapp/màn mới, cạm bẫy đã xác minh** | **`.cursor/fn-sceen/ARCHITECTURE.md`** |
| Gate G1–G5, thứ tự phase | `.cursor/agents/framework/README.md` (tóm tắt: `.cursor/fn-sceen/PROCESS-FRAMEWORK.md`) |
| Quy trình đầy đủ | `.cursor/agents/framework/process/standard-fix-process.md` |
| Tinh thần test (baseline/predict, logic gate) | `.cursor/agents/framework/testing/test-case-philosophy.md` |
| Chống sửa ẩu / dự đoán bug | `.cursor/agents/framework/testing/bug-prediction-matrix-rule.md` |
| Quy ước stack (API, layer, port) | `.cursor/agents/framework/stack/uk-monorepo/uk-monorepo-api-conventions.md` |
| Pattern grep discovery | `.cursor/agents/framework/stack/uk-monorepo/discovery-patterns.md` |
| Component/layout FE có sẵn (dùng lại, không tạo mới) | `.cursor/fn-sceen/vue-ui-components/README.md` |
| **UI Constitution P1 (Articles I–XII)** | `.cursor/fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md` |
| UniversalK JSF evidence (không copy xhtml) | `.cursor/UniversalK-UI-Design-Constitution.md` |
| Research bắt buộc trước khi sửa UI (TGrid audit, component gate, external design-system) | `.cursor/agents/framework/quality/ui-research-standard.md` |
| Đăng ký màn vào menu (ProgramsManager, 4 file) | `.cursor/fn-sceen/vue-ui-components/06-program-manager-registration.md` |
| Thiết kế màn "Decision Analytics" mới nhất (~40 màn) | `.cursor/fn-sceen/financial-screens/README.md` |
| Thiết kế cũ module `fn` (32 màn tài chính `fov/frp/frs/fst/fse`, đã thay thế bởi dòng trên) | `.cursor/fn-sceen/legacy-fn-financial-analysis/README.md` |
| Registry màn | `.cursor/agents/projects/financial-app/registry.md` |
| Domain reference (công thức tài chính, pháp lý) | `.cursor/docs/` |

Copy sang repo mới: `.cursor/agents/framework/`, `.cursor/skills/`, `AGENTS.md`, `CLAUDE.md` này.
