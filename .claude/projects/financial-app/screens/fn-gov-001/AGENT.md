# Screen: fn-gov-001 — Chốt số kỳ phân tích

> Entry point màn hình. **Giao task vào đây → agent chạy [standard-fix-process.md](../../../framework/process/standard-fix-process.md) theo [bareme.md](../../../framework/process/bareme.md).**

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
| Screen ID | `fn-gov-001` |
| Mock SPA nguồn | [`fn-screen/spa/MAIN-GOV-01/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-GOV-01/SPEC.md) |
| Screen name | Chốt số kỳ phân tích |
| Module GOV | 1/1 (chỉ 1 màn — wizard chốt dải kỳ là tab trên chính màn này, không có GOV-02) — parent [`fn-screen/spa/GOV/README.md`](../../../../../skills/fn-screen/spa/GOV/README.md) |
| Folder | `fn-gov-001/` |
| Status | **fe-built** (Phase 0 + BA + Coder xong — mock data; Phase 4 Test chưa chạy) |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/gov/001/a/` |
| VM chính | `gov001.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../framework/process/bareme.md) |

**Lý do đánh số `001`:** GOV chỉ có 1 màn Main (`MAIN-GOV-01`), không có khối Setting riêng — SPEC §8
rule 8 đã chốt "Không tạo màn MAIN-GOV-02 — wizard = tab trên GOV-01". Đánh `001` theo đúng convention
Main 001–004 của các module trước (CF/DATA).

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain logic GOV (certification/chốt số) là `new-logic` theo
  CLAUDE.md — không tạo ctx module `uk.fn/fn.ctx/gov` hay tương đương.
- Coder Phase 2 **CHỈ** viết `index.vue` + `gov001.a.vm.ts` (+ `.style.css`) với mock data — KHÔNG
  gọi API thật, KHÔNG đăng ký `ProgramsManager` (bước đó xử lý riêng theo yêu cầu user).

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/gov/001/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/gov/001/a/gov001.a.vm.ts` — pattern tham chiếu:
  `view/data/001/a/data001.a.vm.ts` (mock data + `ScreenModel`, `defineScreenRegistration`)
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/gov/001/a/gov001.a.style.css`
- `uk.vue/src/main/webapp/vue-ui/src/` (component dùng chung — chỉ nếu catalog thiếu, phải hỏi user trước)

### Backend
- **N/A — chưa có, không được tạo trong Phase 2** (xem workflow.md §1.6)

---

## Tài liệu

1. [workflow.md](./workflow.md)
2. [workflow-coder-map.md](./workflow-coder-map.md)
3. [workflow-fe-map.md](./workflow-fe-map.md)
4. [risk-matrix.md](./risk-matrix.md)
5. [test-matrix.md](./test-matrix.md)
6. [test-case-catalog.md](./test-case-catalog.md)
7. [business-analysis.md](./business-analysis.md)
8. SPEC nguồn: [`fn-screen/spa/MAIN-GOV-01/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-GOV-01/SPEC.md)

---

## Liên kết chéo màn đã xác nhận

- `fn-data-001` (`data001.a.vm.ts` → `confirmAndCloseCert()`) đã điều hướng `navigateToScreenId('GOV001_A')`
  từ trước — xác nhận đúng screen ID `GOV001_A` khi bootstrap màn này.
- Ma trận sẵn sàng theo kỳ trong wizard G5 dùng lại đúng 10-quý spine của `fn-data-001`
  (2024-Q1 → 2026-Q2, `2024-Q3` cố ý "Trống") — không bịa số độc lập.
- "Mở DATA-01" / preset "Theo DATA-06 spine" → `navigateToScreenId('DATA001_A' | 'DATA006_A')` thật
  (module DATA đã bootstrap `fe-built`).

## Đối chiếu SPA gốc (2026-07-29)

**Thiếu:** Không phát hiện gap rõ ràng. SPEC §7 ghi hành động "Mở DATA-01 / 06" — code có nút "Mở DATA-01"
(`goToSource('DATA001_A')`) trực tiếp, còn DATA-06 tiếp cận gián tiếp qua DATA-01 (màn đó đã có nút "Nạp
lịch sử (bulk)" → DATA006_A) — chấp nhận được, không phải thiếu action.

**Thừa:** Không phát hiện.
**Sai lệch:** Không phát hiện.

Đã kiểm tra: Chốt số kỳ, Chốt hàng loạt, Mở lại kỳ/dải (kèm lý do bắt buộc), Xuất biên bản PDF (1 kỳ/dải),
quy tắc §8 (chỉ KTT/QTV chốt; block kỳ Lỗi/thiếu V-BCTC-02; Warn cần AcceptStale; partial success không rollback).
