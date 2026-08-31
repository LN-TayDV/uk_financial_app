# Screen: fn-apar-101 — Hạn mức tín dụng & kỳ hạn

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
| Screen ID | `fn-apar-101` |
| Mock SPA nguồn | [`fn-screen/spa/SET-APAR-01/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-APAR-01/SPEC.md) |
| Screen name | Hạn mức tín dụng & kỳ hạn |
| Module APAR | màn Setting (offset +100, cùng module với `fn-apar-001`/`fn-apar-002`) |
| Folder | `fn-apar-101/` |
| Status | **fe-built** (Phase 0+BA+Coder+Review xong, mock data, CRUD wire thật; Phase 4 Test chưa chạy) |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/101/a/` |
| VM chính | `apar101.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain logic APAR là `new-logic` theo CLAUDE.md.
- **Danh sách đối tác phải khớp tên chính xác với `fn-data-004`** (AR: Cty CP ABC / Cty TNHH XYZ /
  Cty CP Đại Nam / Cty TNHH Miền Đông / Cty CP Sao Mai — AP: NCC Vật tư Miền Bắc / NCC Thép Miền
  Trung / NCC Bao bì ABC / NCC Vận tải Miền Nam) — dùng `<input list>` + `<datalist>` (không phải
  input tự do), đúng như SPEC §12 mục 5 đã ghi (tránh lệch tên "Cty ABC" vs "Công ty ABC").
- **Hạn mức tín dụng AR** phải chọn để demo đúng UAT-APAR01-02 (≥1 KH vượt ngưỡng cảnh báo 80%) — xem
  business-analysis.md §2.2 bảng số cụ thể, không tự đặt số khác không kiểm chứng.
- **Bài học đã gặp thật (bắt buộc tuân thủ Coder):**
  1. Chỉ dùng file style `.css`, KHÔNG BAO GIỜ `.scss`.
  2. KHÔNG tạo `*.prod-entry.ts` thủ công.
  3. Golden pattern CRUD grid + form: xem `view/cf/101/a/` (list + `app-form-layout` sửa/thêm/xóa/lưu/hủy).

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/101/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/101/a/apar101.a.vm.ts`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/101/a/apar101.a.style.css`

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
8. SPEC nguồn: [`fn-screen/spa/SET-APAR-01/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-APAR-01/SPEC.md)

## Đối chiếu SPA gốc (2026-07-30)

**Thiếu:** Import master từ ERP (SPEC §12 mục 1, P1) — Out phạm vi FE-only hiện tại, giữ nút flash ghi chú P1.
**Thừa:** Không phát hiện.
**Sai lệch:** Không phát hiện — 2 tab (Hạn mức đối tác / Chuẩn aging readonly) tách panel rõ ràng
ngay từ đầu, không lặp lại bug "Tier 0" (2 panel hiện cùng lúc) từng gặp ở SPA mock gốc.

Đã kiểm tra: field/control chính, danh sách hành động (§7 SPEC.md), validation/quy tắc chính (§8),
copy empty/error (§10) đều có mặt.
