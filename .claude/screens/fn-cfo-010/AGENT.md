# Screen: fn-cfo-010 — CAPEX & Tài sản cố định

> Entry point màn hình. **Giao task vào đây → agent chạy [standard-fix-process.md](../../../../framework/process/standard-fix-process.md) theo [bareme.md](../../../../framework/process/bareme.md).**

---

## Nhận task

```
1. standard-fix-process.md + bareme.md
2. workflow.md Phần 1 + API scope (CHƯA có backend thật — xem §1.6)
3. BA → summary → ⛔ user OK (business-analysis.md §9 có 4 điểm cần xác nhận riêng, đọc kỹ §1.3)
4. Coder → workflow-coder-map.md § API (chỉ Vue hoá UI + mock data — KHÔNG code BE)
   ⚠️ Coder sửa 3 file: 1 màn mới + 2 file cross-screen (data002/data102)
5. Review → Test (FE-only, xem test-matrix.md)
```

---

## Registry

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-cfo-010` |
| Nguồn | không có SPEC.md mock SPA (màn mới) — xem `docs/excel-analysis/06-aggregate-roots.md` §3, `08-table-registry.md` TBL-09/10, `09-chart-registry.md`, `10-ui-gap-analysis.md` |
| Screen name | CAPEX & Tài sản cố định |
| Module CFO | màn 010 — tiếp nối `001`-`009` (Main) trong module CFO |
| Folder | `fn-cfo-010/` |
| Status | **planned** (Discovery + BA soạn xong, chờ GATE user OK trước Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/010/a/` |
| VM chính (dự kiến) | `cfo010.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Scan report | [scan-report.md](./scan-report.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Lý do đánh số `010`:** tiếp nối `001`-`009` (Main) trong module CFO — CAPEX/Fixed Asset là màn phân
tích chiến lược kết nối 3 báo cáo tài chính, cùng tinh thần với các màn CFO khác (DuPont nối IS+BS,
Z-Score nối IS+BS, đầu tư/M&A nối cả 3), theo lựa chọn module đã được user xác nhận.

---

## ⚠️ Giới hạn cứng (đã chốt với user qua 3 câu hỏi trước Phase 0 — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain logic CAPEX là `new-logic` theo CLAUDE.md.
- **Task này sửa 2 file đã tồn tại** (`data002.a.vm.ts`, `data102.a.vm.ts`) ngoài việc tạo màn mới —
  user đã xác nhận cho phép (xem business-analysis.md §1.3). Chỉ **thêm**, không đổi dòng "TSCĐ (nguyên
  giá − hao mòn)" hiện có, không đổi giá trị EBIT/LNST khi thêm dòng memo.
- **KHÔNG sửa `fn-cfo-004`** — chỉ thêm nút điều hướng 1 chiều TỪ màn mới, user đã xác nhận không cần
  sửa Tab3 "Thuê vs Mua" của `cfo004`.
- **Toàn bộ Gross PP&E/Hao mòn lũy kế là SUY DIỄN có kiểm chứng toán học** (§1.3 business-analysis.md)
  — không phải dữ liệu quan sát được như Net PP&E/CAPEX (2 số đó THẬT, khớp `data002`). Đây là rủi ro
  lớn nhất của màn này — Coder phải verify công thức roll-forward khớp CHÍNH XÁC cho cả 8 dòng, không
  chỉ 2 dòng thật.
- **Khấu hao 3,0 tỷ/quý KHÔNG cố khớp với `fn-cfo-004`'s D&A 3,0 tỷ/năm** — 2 baseline độc lập có chủ
  đích, ghi rõ trong UI (tooltip `? Khấu hao`), không âm thầm sửa để khớp nhau.
- **3 bài học đã gặp thật ở module CF/SYS/DATA/APAR (bắt buộc tuân thủ Coder):**
  1. Chỉ dùng file style `.css`, KHÔNG BAO GIỜ `.scss`.
  2. KHÔNG tạo `*.prod-entry.ts` thủ công.
  3. Golden pattern: `@Bean`/`defineScreenRegistration` + `class extends ScreenModel`, xem
     `view/apar/003/a/` (bảng roll-forward + badge minh hoạ, gần nhất về hình dạng) làm ví dụ.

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/010/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/010/a/cfo010.a.vm.ts`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/010/a/cfo010.a.style.css`

### Frontend — file đã tồn tại, được phép sửa (ngoại lệ đã duyệt, xem §1.3 BA)
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/002/a/data002.a.vm.ts` — thêm 4 field phẳng + 2 dòng memo B02/B03
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/102/a/data102.a.vm.ts` — thêm 4 dòng mapping + pack `CAPEX-PPE`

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
9. Nguồn Excel: [`docs/excel-analysis/06-aggregate-roots.md`](../../../../../../docs/excel-analysis/06-aggregate-roots.md) §3,
   [`08-table-registry.md`](../../../../../../docs/excel-analysis/08-table-registry.md),
   [`09-chart-registry.md`](../../../../../../docs/excel-analysis/09-chart-registry.md),
   [`10-ui-gap-analysis.md`](../../../../../../docs/excel-analysis/10-ui-gap-analysis.md)
