# Screen: fn-form-001 — Thư viện Công thức

> Entry point màn hình. **Giao task vào đây → agent chạy [standard-fix-process.md](../../../../framework/process/standard-fix-process.md) theo [bareme.md](../../../../framework/process/bareme.md).**

---

## Nhận task

```
1. standard-fix-process.md + bareme.md
2. workflow.md Phần 1 + API scope (CHƯA có backend thật — xem §1.6)
3. BA → summary → ⛔ user OK (blanket auto đã cấp cho module FORM 2026-07-29)
4. Coder → workflow-coder-map.md § API (chỉ Vue hoá UI + mock data — KHÔNG code BE)
5. Review → Test (FE-only, xem test-matrix.md)
```

---

## Registry

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-form-001` |
| Mock SPA nguồn | [`fn-screen/spa/MAIN-FORM-01/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-FORM-01/SPEC.md) |
| Screen name | Thư viện Công thức |
| Module FORM | màn 001 — xem `fn-screen/spa/FORM/README.md` (chưa tồn tại thư mục riêng, SPEC.md tự tham chiếu) |
| Folder | `fn-form-001/` |
| Status | **fe-built** (Coder xong — mock data, catalog curated 39/510, `npm run uk -- sync` + vue-tsc + build-layers PASS) |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/001/a/` |
| VM chính | `form001.a.vm.ts`, `index.vue`, `form001.a.style.css` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Lý do đánh số `001`:** khối Main của module FORM đánh `001`–`002` theo đúng thứ tự
`MAIN-FORM-01`/`02` trong mock SPA; khối Setting đánh `101`–`102` (offset +100) — đúng convention
đã dùng cho CF/SYS/DATA.

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain logic FORM là `new-logic` theo CLAUDE.md.
- **Bài học đã gặp thật ở module CF/SYS/DATA/GOV (bắt buộc tuân thủ):**
  1. Chỉ dùng file style `.css`, KHÔNG BAO GIỜ `.scss`.
  2. KHÔNG tạo `*.prod-entry.ts` thủ công.
  3. Golden pattern: `@Bean`/`defineScreenRegistration` + `class extends ScreenModel`, xem
     `view/cf/101/a/` hoặc `view/gov/001/a/` làm ví dụ thật đã build được.
  4. Sau khi thêm `view/**/*.vm.ts` mới → **bắt buộc** `npm run uk -- sync` (từ
     `uk.vue/src/main/webapp`) trước khi `@Bean` resolve được trong `vue-tsc`/build.
- **Catalog công thức chỉ lấy từ `.claude/skills/fn-screen/catalog/formulas-map.md`** — không tự
  đặt tên/số công thức khác.

---

## 4 phase + GATE

| Phase | Skill |
|-------|-------|
| BA | [skills/ba-requirements/SKILL.md](./skills/ba-requirements/SKILL.md) |
| Coder | [skills/coder/SKILL.md](./skills/coder/SKILL.md) + **workflow-coder-map.md** |
| Review | [skills/code-review/SKILL.md](./skills/code-review/SKILL.md) |
| Test | [skills/unit-test/SKILL.md](./skills/unit-test/SKILL.md) |

---

## Phạm vi file

### Frontend
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/001/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/001/a/form001.a.vm.ts`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/001/a/form001.a.style.css`

### Backend
- **N/A — chưa có, không được tạo**

---

## Tài liệu

1. [workflow.md](./workflow.md)
2. [workflow-coder-map.md](./workflow-coder-map.md)
3. [workflow-fe-map.md](./workflow-fe-map.md)
4. [risk-matrix.md](./risk-matrix.md)
5. [test-matrix.md](./test-matrix.md)
6. [test-case-catalog.md](./test-case-catalog.md)
7. [business-analysis.md](./business-analysis.md)
8. SPEC nguồn: [`fn-screen/spa/MAIN-FORM-01/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-FORM-01/SPEC.md)

## Trạng thái sau Coder (2026-07-29)

- `npm run uk -- sync` PASS (79 screens, gồm `form/001,002,101,102`).
- `npx vue-tsc --noEmit -p build/typescript/ts-config-modules/fn.json` sạch trừ 4 lỗi pre-existing
  ở `DirectivesCatalogPage.vue` (không liên quan module FORM).
- `UK_SCREEN_MODULES="form/001,form/002,form/101,form/102" FORCE_SCREEN_BUILD=1 node build/cli/build-layers.cjs` → PASS (4 built).
- Còn lại: Phase 4 Test hình thức (checklist test-matrix.md, không có Gradle task riêng) và đăng ký
  `ProgramsManager` — xử lý riêng theo yêu cầu user (KHÔNG làm trong task này).

## Đối chiếu SPA gốc (2026-07-29)

So `form001.a.vm.ts`/`index.vue` với `spa.html#MAIN-FORM-01` (mock gốc) và `SPEC.md`.

- **Thiếu (đã sửa):** SPEC §4 wireframe liệt kê `[Tìm kiếm #___] [Lọc trạng thái ▼]` cạnh nhau trên
  toolbar; mock gốc có `<select id="form01-status-filter">` (Tất cả trạng thái/Hoạt động/Đóng băng).
  Vue chỉ có ô Tìm kiếm + tab Nhóm, thiếu hẳn dropdown lọc theo `TrangThai`. Đã thêm
  `locTrangThai`/`trangThaiOptions`/`setTrangThai()` vào `form001.a.vm.ts`, nối vào `filtered`
  computed, và thêm `nts-combo-box` "Lọc trạng thái" trong `index.vue` + CSS
  `.form001-a-toolbar__filter`. Thêm 1 test case (`setTrangThai — lọc "Đóng băng"...`), tổng
  27/27 file PASS.
- **Thiếu (đã ghi nhận, KHÔNG tự sửa):** "Xem lộ trình" (dependency graph, SPEC §6/§7) — mock gốc
  có nút `#form01-btn-roadmap` + tab "Lộ trình" vẽ cây phụ thuộc bằng CSS `.tree/.node`. Đây là
  quyết định BA đã ghi rõ ở `business-analysis.md §9`: "không dựng thư viện graph mới (vi phạm
  component luôn dùng lại)" — giữ nguyên, không code lại trong lần đối chiếu này.
- **Sai lệch:** Không phát hiện thêm (catalog 38/510, 5 nhóm P1–P5, Tính thử/Nhân bản/Đóng băng
  khớp SPEC và BA đã điều chỉnh hợp lý — xem business-analysis.md §9 cho các điểm mơ hồ đã xử lý).
- **Thừa:** Không phát hiện.
