# Screen: fn-cfo-011 — Lịch sử Gọi vốn & Cơ cấu Sở hữu

> Entry point màn hình. **Giao task vào đây → agent chạy [standard-fix-process.md](../../../../framework/process/standard-fix-process.md) theo [bareme.md](../../../../framework/process/bareme.md).**

---

## Nhận task

```
1. standard-fix-process.md + bareme.md
2. workflow.md Phần 1 + API scope (CHƯA có backend thật — xem §1.6)
3. BA → summary → ⛔ user OK (business-analysis.md §9 có 3 điểm cần xác nhận, đọc kỹ §1.2)
4. Coder → workflow-coder-map.md § API (chỉ Vue hoá UI + mock data — KHÔNG code BE)
   Màn này KHÔNG cross-screen — chỉ 3 file mới, không sửa file nào khác
5. Review → Test (FE-only, xem test-matrix.md)
```

---

## Registry

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-cfo-011` |
| Nguồn | không có SPEC.md mock SPA — số liệu **cached thật** trích từ `FIN-VALUE_DB`/`FIN-VALUE_CWS` trong Excel gốc, xem `docs/excel-analysis/06-aggregate-roots.md` §11 |
| Screen name | Lịch sử Gọi vốn & Cơ cấu Sở hữu |
| Module CFO | màn 011 — tiếp nối `001`-`010` (Main) trong module CFO |
| Folder | `fn-cfo-011/` |
| Status | **planned** (Discovery + BA soạn xong, chờ GATE user OK trước Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/011/a/` |
| VM chính (dự kiến) | `cfo011.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Bối cảnh đặc biệt:** đây là màn duy nhất trong 3 màn phái sinh từ Excel-analysis có toàn bộ số liệu
**EVIDENCED 100%** (copy nguyên từ cached values của Excel, không suy diễn) — nhưng đổi lại phải **diễn
giải lại ngữ cảnh** (khung "lịch sử sáng lập" thay vì "định giá hiện tại") để không mâu thuẫn với phần
còn lại của app — xem business-analysis.md §1.2 TRƯỚC KHI viết bất kỳ dòng text nào lên UI.

---

## ⚠️ Giới hạn cứng (KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain logic là `new-logic` theo CLAUDE.md.
- **KHÔNG sửa file nào khác** — khác `fn-apar-003`/`fn-cfo-010`, màn này tự đứng độc lập, không đọc/ghi
  `data002`/`data102`/bất kỳ VM màn nào khác. Chỉ điều hướng 1 chiều tới `fn-cfo-009` (không sửa file đó).
- **Toàn bộ số liệu $ giữ nguyên như Excel — không quy đổi VNĐ, không làm tròn khác, không tự tính lại.**
- **Mọi nơi hiển thị số USD phải có ghi chú ngữ cảnh** ("thời điểm sáng lập — không phải định giá hiện
  tại") — đây là rủi ro hiểu-nhầm lớn nhất của màn này (xem risk-matrix.md).
- **"Exit" luôn kèm nhãn "(giả định)"** — không trình bày như đã xảy ra.
- **3 bài học bắt buộc:** chỉ `.css` (không `.scss`); không tự tạo `*.prod-entry.ts`; golden pattern
  `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` theo `view/apar/003/a/` hoặc `view/cfo/010/a/`.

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

### Frontend — file mới (CHỈ 3 file, không sửa file nào khác)
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/011/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/011/a/cfo011.a.vm.ts`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/011/a/cfo011.a.style.css`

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
8. Nguồn Excel: [`docs/excel-analysis/06-aggregate-roots.md`](../../../../../../docs/excel-analysis/06-aggregate-roots.md) §11
