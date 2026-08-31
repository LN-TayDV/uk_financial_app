# Screen: fn-apar-003 — Phân tích Hàng tồn kho

> Entry point màn hình. **Giao task vào đây → agent chạy [standard-fix-process.md](../../../../framework/process/standard-fix-process.md) theo [bareme.md](../../../../framework/process/bareme.md).**

---

## Nhận task

```
1. standard-fix-process.md + bareme.md
2. workflow.md Phần 1 + API scope (CHƯA có backend thật — xem §1.6)
3. BA → summary → ⛔ user OK (business-analysis.md §9 có 4 điểm cần xác nhận riêng)
4. Coder → workflow-coder-map.md § API (chỉ Vue hoá UI + mock data — KHÔNG code BE)
   ⚠️ Coder sửa 3 file, không phải 1 — xem business-analysis.md §1.3
5. Review → Test (FE-only, xem test-matrix.md)
```

---

## Registry

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-apar-003` |
| Nguồn | không có SPEC.md mock SPA (màn mới) — xem `docs/excel-analysis/06-aggregate-roots.md` §2, `10-ui-gap-analysis.md`, `11-screen-mapping.md` |
| Screen name | Phân tích Hàng tồn kho |
| Module APAR | màn 003 — 3 màn Main (`001` AR, `002` AP, `003` Inventory) + 1 màn Setting (`101`) |
| Folder | `fn-apar-003/` |
| Status | **planned** (Discovery + BA soạn xong, chờ GATE user OK trước Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/003/a/` |
| VM chính (dự kiến) | `apar003.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Scan report | [scan-report.md](./scan-report.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Lý do đánh số `003`:** tiếp nối `001`(AR)/`002`(AP) trong module APAR — Inventory là mảnh còn thiếu
của Working Capital theo `docs/excel-analysis/10-ui-gap-analysis.md` MISSING row.

---

## ⚠️ Giới hạn cứng (đã chốt với user qua 3 câu hỏi trước Phase 0 — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain logic APAR là `new-logic` theo CLAUDE.md.
- **Task này sửa 3 file đã tồn tại** (`data002.a.vm.ts`, `data102.a.vm.ts`, `apar001.a.vm.ts`) ngoài
  việc tạo màn mới — user đã xác nhận cho phép (xem business-analysis.md §1.3). Đây là **ngoại lệ có
  chủ đích** so với luật "chỉ sửa surgical trong scope 1 màn" — phạm vi đã được BA ghi rõ và user OK.
- **Tồn kho/GVHB 2 kỳ thật bắt buộc khớp `data002.a.vm.ts`** sau khi thêm field `TON_KHO`/`GVHB` vào
  flat union — không tự bịa số khác (2026-Q1: 38 tỷ/199,5 tỷ; 2026-Q2: 40 tỷ/210 tỷ).
- **CCC ở `fn-apar-001` phải đổi từ "N/A" sang số thật = 32,9 ngày** (DSO 52 + DIO 16,9 − DPO 36) —
  đây là mục tiêu chính khiến task này đáng làm (đóng gap CCC toàn hệ thống).
- **DIO là công thức tự thiết kế** (không tồn tại canonical ở đâu, kể cả Excel nguồn) — quy ước
  91 ngày/quý, không annualize ×4 (xem business-analysis.md §9 điểm 1).
- **6/8 kỳ trong bảng xu hướng là minh hoạ**, phải ghi rõ nhãn "Minh hoạ" trên UI — không giả vờ là số
  liệu thật (business-analysis.md §9 điểm 2).
- **3 bài học đã gặp thật ở module CF/SYS/DATA/APAR (bắt buộc tuân thủ Coder):**
  1. Chỉ dùng file style `.css`, KHÔNG BAO GIỜ `.scss`.
  2. KHÔNG tạo `*.prod-entry.ts` thủ công.
  3. Golden pattern: `@Bean`/`defineScreenRegistration` + `class extends ScreenModel`, xem
     `view/apar/001/a/` hoặc `view/apar/002/a/` (cùng module, gần nhất) làm ví dụ.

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

### Frontend — file mới
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/003/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/003/a/apar003.a.vm.ts`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/003/a/apar003.a.style.css`

### Frontend — file đã tồn tại, được phép sửa (ngoại lệ đã duyệt, xem §1.3 BA)
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/002/a/data002.a.vm.ts` — thêm field `TON_KHO`/`GVHB`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/102/a/data102.a.vm.ts` — thêm 2 dòng mapping
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/001/a/apar001.a.vm.ts` — sửa CCC tính thật

### Backend
- **N/A — chưa có, không được tạo** (xem workflow.md §1.6)

---

## Tài liệu

1. [scan-report.md](./scan-report.md) — Phase 0 discovery
2. [workflow.md](./workflow.md)
3. [workflow-coder-map.md](./workflow-coder-map.md)
4. [workflow-fe-map.md](./workflow-fe-map.md)
5. [risk-matrix.md](./risk-matrix.md)
6. [test-matrix.md](./test-matrix.md)
7. [test-case-catalog.md](./test-case-catalog.md)
8. [business-analysis.md](./business-analysis.md)
9. Nguồn Excel: [`docs/excel-analysis/06-aggregate-roots.md`](../../../../../../docs/excel-analysis/06-aggregate-roots.md) §2,
   [`07-kpi-registry.md`](../../../../../../docs/excel-analysis/07-kpi-registry.md),
   [`10-ui-gap-analysis.md`](../../../../../../docs/excel-analysis/10-ui-gap-analysis.md)
