# Screen: fn-apar-002 — Phân tích Phải trả & Lịch đến hạn

> Entry point màn hình. **Giao task vào đây → agent chạy [standard-fix-process.md](../../../../framework/process/standard-fix-process.md) theo [bareme.md](../../../../framework/process/bareme.md).**

---

## Nhận task

```
1. standard-fix-process.md + bareme.md
2. workflow.md Phần 1 + API scope (CHƯA có backend thật — xem §1.6)
3. BA → summary → ⛔ user OK
4. Coder → workflow-coder-map.md § API (chỉ Vue hoá UI + mock data — KHÔNG code BE)
5. Review → Test (FE-only, xem test-matrix.md)
```

---

## Registry

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-apar-002` |
| Mock SPA nguồn | [`fn-screen/spa/MAIN-APAR-02/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-APAR-02/SPEC.md) |
| Screen name | Phân tích Phải trả & Lịch đến hạn |
| Module APAR | màn 002 — cùng module với `fn-apar-001`/`fn-apar-101` |
| Folder | `fn-apar-002/` |
| Status | **fe-built** (Phase 0+BA+Coder+Review xong, mock data; Phase 4 Test chưa chạy) |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/002/a/` |
| VM chính | `apar002.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain logic APAR là `new-logic` theo CLAUDE.md.
- **Số liệu AP bắt buộc tái dùng từ `fn-data-004`** (`view/data/004/a/data004.a.vm.ts`) — Tổng phải trả
  = 45 tỷ ₫ (4 hoá đơn `AP_INVOICES`), cùng công thức `dpd`/bucket như `fn-apar-001`. **Không tự bịa
  số liệu AP khác.**
- **Tiết kiệm CK sớm** và **%CK sớm/SoNgayChoNo mỗi NCC** không có canonical toàn hệ thống — Coder
  chọn số minh hoạ hợp lý (khớp `fn-apar-101` SET-APAR-01, ghi rõ trong code comment, giống cách
  `cfo004.a.vm.ts` chọn baseline DSO/DPO minh hoạ khi SPEC không cho số cụ thể).
- **Bài học đã gặp thật (bắt buộc tuân thủ Coder):**
  1. Chỉ dùng file style `.css`, KHÔNG BAO GIỜ `.scss`.
  2. KHÔNG tạo `*.prod-entry.ts` thủ công.
  3. Golden pattern: `@Bean`/`defineScreenRegistration` + `class extends ScreenModel`, xem `view/data/004/a/` hoặc `view/cfo/001/a/` (bảng đa kỳ + CAGR).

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/002/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/002/a/apar002.a.vm.ts`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/002/a/apar002.a.style.css`

### Backend
- **N/A — chưa có, không được tạo** (xem workflow.md §1.6)

---

## Tài liệu

1. [workflow.md](./workflow.md)
2. [workflow-coder-map.md](./workflow-coder-map.md)
3. [workflow-fe-map.md](./workflow-fe-map.md)
4. [risk-matrix.md](./risk-matrix.md)
5. [test-matrix.md](./test-matrix.md)
6. [test-case-catalog.md](./test-case-catalog.md)
7. [business-analysis.md](./business-analysis.md)
8. SPEC nguồn: [`fn-screen/spa/MAIN-APAR-02/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-APAR-02/SPEC.md)

## Đối chiếu SPA gốc (2026-07-30)

**Thiếu:** Không phát hiện (đã bổ sung Grid aging AP theo đúng SPEC §12 mục 2 — dùng lại `fn-data-004`).
**Thừa:** Không phát hiện.
**Sai lệch có chủ đích (ghi rõ lý do):** Tổng phải trả dùng 45 tỷ ₫ (khớp `fn-data-004`), khác con số
19,68 tỷ ₫ trong SPA mock HTML gốc — vì user yêu cầu tái dùng số liệu thật của `fn-data-004` thay vì số
của SPA mock độc lập.

Đã kiểm tra: field/control chính, danh sách hành động (§7 SPEC.md), validation/quy tắc chính (§8),
copy empty/error (§10) đều có mặt.
