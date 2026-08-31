# Screen: fn-form-002 — Soạn thảo Công thức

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
| Screen ID | `fn-form-002` |
| Mock SPA nguồn | [`fn-screen/spa/MAIN-FORM-02/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-FORM-02/SPEC.md) |
| Screen name | Soạn thảo Công thức |
| Folder | `fn-form-002/` |
| Status | **fe-built** (Coder xong — MVP THIN/DEFER, `npm run uk -- sync` + vue-tsc + build-layers PASS) |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/002/a/` |
| VM chính | `form002.a.vm.ts`, `index.vue`, `form002.a.style.css` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** FORM là `new-logic`.
- **SPEC đánh dấu THIN/DEFER P2** — MVP chỉ nhân bản + đổi nhãn, KHÔNG dựng editor kéo-thả đầy đủ.
- Bài học CF/SYS/DATA/GOV: chỉ `.css`; không tự tạo `*.prod-entry.ts`; golden pattern `view/cf/101/a/`;
  `npm run uk -- sync` bắt buộc sau khi thêm view mới.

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/002/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/002/a/form002.a.vm.ts`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/002/a/form002.a.style.css`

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
8. SPEC nguồn: [`fn-screen/spa/MAIN-FORM-02/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-FORM-02/SPEC.md)

## Trạng thái sau Coder (2026-07-29)

- `npm run uk -- sync`, `vue-tsc --noEmit`, `build-layers.cjs` PASS (cùng đợt với fn-form-001/101/102).
- Còn lại: Phase 4 Test hình thức và đăng ký `ProgramsManager` — xử lý riêng theo yêu cầu user.

## Đối chiếu SPA gốc (2026-07-29)

So `form002.a.vm.ts`/`index.vue` với `spa.html#MAIN-FORM-02` (mock gốc) và `SPEC.md`.

- **Thiếu (đã sửa):** `form002.a.vm.ts` đã có computed `bienDangDung` (regex `\{[A-Za-z0-9_]+\}` bóc
  biến từ `bieuThuc`, đã có test riêng ở `form002.a.vm.test.ts`) nhưng `index.vue` **không render**
  nó ở đâu cả — trong khi SPEC §5 field `BienSuDung` và mock gốc (`#form02-var-used` — badge
  `LNST/DoanhThu/TS/VCSH`) đều hiển thị danh sách này ngay dưới editor biểu thức. Đã thêm khối
  "Biến đang dùng" (badge list, class `.form002-a-badge--var`) vào `index.vue` ngay sau nút "Kiểm
  tra cú pháp", dùng lại style badge sẵn có. Không cần sửa test (hành vi computed không đổi, chỉ
  thêm render).
- **Sai lệch:** Không phát hiện thêm — MVP "THIN/DEFER P2" (SPEC portfolio note) đúng như BA đã ghi:
  nhân bản + đổi nhãn + kiểm tra cú pháp cơ bản (ngoặc khớp + biến whitelist), không dựng editor
  kéo-thả đầy đủ — khớp chủ đích giảm phạm vi trong SPEC §12.
- **Thừa:** Không phát hiện.
