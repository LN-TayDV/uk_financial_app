# Screen: fn-apar-001 — Phân tích Phải thu & Tuổi nợ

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
| Screen ID | `fn-apar-001` |
| Mock SPA nguồn | [`fn-screen/spa/MAIN-APAR-01/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-APAR-01/SPEC.md) |
| Screen name | Phân tích Phải thu & Tuổi nợ |
| Module APAR | màn 001 — 2 màn Main (`001` AR, `002` AP) + 1 màn Setting (`101`, offset +100, cùng convention CF/SYS/DATA) |
| Folder | `fn-apar-001/` |
| Status | **fe-built** (Phase 0+BA+Coder+Review xong, mock data; Phase 4 Test chưa chạy) |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/001/a/` |
| VM chính | `apar001.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Lý do đánh số `001`:** khối Main module APAR đánh `001`/`002` theo đúng thứ tự `MAIN-APAR-01`/`02`
trong mock SPA; khối Setting đánh `101` (offset +100) — cùng convention đã dùng cho CF/SYS/DATA.

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain logic APAR là `new-logic` theo CLAUDE.md — không tạo ctx module BE mới.
- **Số liệu AR bắt buộc tái dùng từ `fn-data-004`** (`view/data/004/a/data004.a.vm.ts`) — Tổng phải thu
  hợp lệ = 50 tỷ ₫ (5 hoá đơn `AR_INVOICES`, loại trừ dòng lỗi validate `INV-AR-2026-115`), cùng công
  thức `dpd = asOf − hạn thanh toán` và cùng 5 bucket chuẩn. **Không tự bịa số liệu AR khác.**
- **DSO kỳ hiện tại = 52 ngày** — khớp giá trị đã dùng ở `fn-cfo-007` (`cfo007.a.vm.ts` dòng
  `{id: 'dso', giaTriCongTy: 52, ...}`, ghi chú "nguồn deep-link MAIN-APAR-01 chưa bootstrap — mock độc
  lập"). Nay APAR-01 bootstrap thật → dùng đúng 52 để đóng vòng lặp canonical, không đặt số khác.
- **CCC (#97 = DSO+DIO−DPO) không thể tính đầy đủ** — DIO (vòng quay tồn kho) chưa tồn tại ở bất kỳ
  màn nào trong hệ thống (gap toàn hệ thống, không riêng màn này — đã grep `form001.a.vm.ts` chỉ có
  công thức catalog, không có DIO thật). Hiển thị CCC strip ở trạng thái "N/A — thiếu DIO", **không**
  bịa số DIO để tính ra CCC giả.
- **Bài học đã gặp thật ở module CF/SYS/DATA (bắt buộc tuân thủ Coder):**
  1. Chỉ dùng file style `.css`, KHÔNG BAO GIỜ `.scss`.
  2. KHÔNG tạo `*.prod-entry.ts` thủ công.
  3. Golden pattern: `@Bean`/`defineScreenRegistration` + `class extends ScreenModel`, xem `view/data/004/a/` hoặc `view/cfo/007/a/` làm ví dụ thật đã build được (bảng đa kỳ + chart + CAGR).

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/001/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/001/a/apar001.a.vm.ts`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/001/a/apar001.a.style.css`
- `uk.vue/src/main/webapp/vue-ui/src/` (component dùng chung — chỉ nếu catalog thiếu, phải hỏi user trước; catalog đã đủ, không tạo mới)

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
8. SPEC nguồn: [`fn-screen/spa/MAIN-APAR-01/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-APAR-01/SPEC.md)

## Đối chiếu SPA gốc (2026-07-30)

**Thiếu:** Peer IND trên chart (SPEC §12 mục 1) — Out P1, ngoài phạm vi FE-only hiện tại.
**Thừa:** Không phát hiện.
**Sai lệch có chủ đích (ghi rõ lý do):** CCC hiển thị "N/A" thay vì số — SPEC ghi CCC là "strip"
hiển thị, nhưng DIO chưa tồn tại trong hệ thống (xem "Giới hạn cứng" ở trên) — quyết định minh bạch,
không bịa số.

Đã kiểm tra: field/control chính, danh sách hành động (§7 SPEC.md), validation/quy tắc chính (§8),
copy empty/error (§10) đều có mặt.
