# Screen: fn-form-101 — Quản lý Biến số Hệ thống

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
| Screen ID | `fn-form-101` |
| Mock SPA nguồn | [`fn-screen/spa/SET-FORM-01/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-FORM-01/SPEC.md) |
| Screen name | Quản lý Biến số Hệ thống |
| Folder | `fn-form-101/` |
| Status | **fe-built** (Coder xong — CRUD mock 14 biến, `npm run uk -- sync` + vue-tsc + build-layers PASS) |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/101/a/` |
| VM chính | `form101.a.vm.ts`, `index.vue`, `form101.a.style.css` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Lý do đánh số `101`:** khối Setting của module FORM đánh `101`–`102` (offset +100 so khối Main
`001`–`002`) — đúng convention CF/SYS/DATA.

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** FORM là `new-logic`.
- 14 biến seed phải khớp field flat thật của `data002.a.vm.ts`/`sys102.a.vm.ts` — không tự bịa mã chỉ tiêu khác.
- Bài học CF/SYS/DATA/GOV: chỉ `.css`; không tự tạo `*.prod-entry.ts`; golden pattern `view/cf/101/a/`
  (CRUD list+form); `npm run uk -- sync` bắt buộc sau khi thêm view mới.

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/101/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/101/a/form101.a.vm.ts`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/101/a/form101.a.style.css`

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
8. SPEC nguồn: [`fn-screen/spa/SET-FORM-01/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-FORM-01/SPEC.md)

## Trạng thái sau Coder (2026-07-29)

- `npm run uk -- sync`, `vue-tsc --noEmit`, `build-layers.cjs` PASS (cùng đợt với fn-form-001/002/102).
- Còn lại: Phase 4 Test hình thức và đăng ký `ProgramsManager` — xử lý riêng theo yêu cầu user.

## Đối chiếu SPA gốc (2026-07-29)

So `form101.a.vm.ts`/`index.vue` với `spa.html#SET-FORM-01` (mock gốc) và `SPEC.md`.

- **Thiếu:** Không phát hiện gap đáng kể — grid CRUD (Mã biến/Tên hiển thị/Kiểu/Nguồn/Chỉ tiêu
  BCTC/Mô tả), form thêm/sửa, validate SPEC §8 (format `{Name}` unique, BCTC bắt buộc
  DuongDanBCTC, chặn xóa biến đang dùng công thức Hoạt động qua `dungBoiCongThuc`) đều đã cài đủ.
  SPEC §12 đã tự đánh dấu "Grid CRUD layout ✅ Done".
- **Sai lệch:** Không phát hiện.
- **Thừa (không đáng kể, không tự xóa):** Mock gốc có thêm ô tìm kiếm `#setform01-search` ("Lọc
  mã/tên biến…") không nằm trong SPEC §4/§5 — SPEC không yêu cầu, Vue không có cũng không sai vì
  danh mục biến chỉ 14 dòng (mock cũng chỉ hiển thị 4). Ghi nhận, không phải gap ưu tiên.
