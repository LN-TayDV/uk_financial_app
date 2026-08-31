# Screen: com-demo-001 — UI Component Catalog

> **Giao task vào đây** hoặc dùng `/screen-agent` — agent đọc file này làm entry màn.

---

## Thông tin màn

| Mục | Giá trị |
|-----|---------|
| Screen key | `com-demo-001` |
| Status | **ready** |
| View | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/demo/001/a/` (chuyển từ `uk.com` sang `uk.fn` ngày 2026-07-27) |
| VM chính | `demo001.a.vm.ts`, `index.vue` |
| Shared UI | `uk.vue/src/main/webapp/vue-ui/src/` |
| Dev URL | `http://localhost:8085/nts.uk.fn.web/view/demo/001/a/` |

---

## Quy trình task

```
1. standard-fix-process + barem (framework/process/)
2. workflow.md — phạm vi FE / catalog pages
3. BA → summary → ⛔ user OK
4. Coder — surgical fix (vue-ui + catalog page nếu cần)
5. Review → Test (npm run uk -- test ui / tgrid)
```

---

## Phạm vi file thường gặp

### Catalog pages (demo)
- `view/demo/001/a/pages/editors/` — Datepicker, Daterange, Datetime, …
- `view/demo/001/a/catalog/` — nav, state, theme

### Shared components (fix gốc)
- `uk.vue/.../vue-ui/src/vue/datepicker/`
- `uk.vue/.../vue-ui/src/vue/controls/forms/`
- `uk.vue/.../vue-ui/src/vue/tgrid/`

### Finance Formula Calculator (510 công thức)
- `view/demo/001/a/pages/finance-formulas/` — catalog, i18n, LaTeX + KaTeX (`FormulaMath.vue`)
- **Rà soát 20 group (G1–G10 = 26, G11–G20 = 25):** `data/formula-i18n-review-phases.ts` + `docs/FORMULA_I18N_REVIEW.md`
- **LaTeX canonical:** `data/formula-equation-canonical.ts` + `scripts/audit-equation-latex-render.mjs` + `scripts/audit-formula-katex-quality.mjs`
- **Tab Lộ trình:** xem § *Tab Lộ trình* bên dưới.
- Pipeline QA: `scripts/run-formula-i18n-review-pipeline.mjs`

---

## Tab Lộ trình (finance-formulas)

Mỗi **IN** trong `formula-calculation-paths*.ts` phải có `dataOrigin` — user biết **lấy số ở đâu** (BCTC dòng/kỳ, bước trước, nhập tay).

| Field | Ý nghĩa |
|-------|---------|
| `dataOrigin` | Câu tiếng Việt: báo cáo + dòng + kỳ, hoặc *dùng kết quả bước X* |
| `from` | `'user'` hoặc step id chain |
| `meaning` | Diễn giải nghiệp vụ, không jargon dev |

**Mẫu:** `p1-ross-fcf-chain` trong `formula-calculation-paths-extended.ts`

**Copy UI:** `formula-path-fetch-origin.ts` (`buildUserFetchNote`), `PATH_ROADMAP_UI` — không hard-code câu dài trong Vue.

**Giọng:** tiếng Việt thuận mắt; giữ APV/WACC/…; cấm calque (*điểm vô tư*, *stress test* trong câu Việt). Chi tiết copy → skill `screen-agent` § UI hub + file i18n trong `finance-formulas/utils/`.

---

## Tài liệu màn

| File | Mục đích |
|------|----------|
| [workflow.md](./workflow.md) | Tổng quan màn + map catalog |
| [business-analysis.md](./business-analysis.md) | Ngữ cảnh nghiệp vụ (catalog = demo, không backend phức tạp) |
| [workflow-fe-map.md](./workflow-fe-map.md) | FE routing catalog |
| Framework | `.claude/skills/agents/framework/` |

---

## Skills phase

| Phase | Skill |
|-------|-------|
| BA | `.claude/legacy/screen-ba/SKILL.md` |
| Coder | `.claude/legacy/screen-coder/SKILL.md` |
| Review | `.claude/legacy/screen-review/SKILL.md` |
| Test | `.claude/legacy/screen-unit-test/SKILL.md` |
