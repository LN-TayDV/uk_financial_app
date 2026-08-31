# Screen: fn-form-102 — Môi trường Kiểm thử Công thức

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
| Screen ID | `fn-form-102` |
| Mock SPA nguồn | [`fn-screen/spa/SET-FORM-02/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-FORM-02/SPEC.md) |
| Screen name | Môi trường Kiểm thử Công thức |
| Folder | `fn-form-102/` |
| Status | **fe-built** (Coder xong — chạy thử 5 công thức mẫu + log từng bước + lưu test case, `npm run uk -- sync` + vue-tsc + build-layers PASS) |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/102/a/` |
| VM chính | `form102.a.vm.ts` (`Form102A`, đăng ký `FORM102_A`), `index.vue`, `form102.a.style.css` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Lý do đánh số `102`:** khối Setting của module FORM đánh `101`–`102` (offset +100 so khối Main
`001`–`002`) — đúng convention CF/SYS/DATA. `102` là màn Setting thứ 2 (SET-FORM-02).

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** FORM là `new-logic`.
- Danh mục 5 công thức test (`#1` NWC, `#4` OCF, `#11` Current ratio, `#17` DSO, `#30` Dupont ROE)
  phải là tập con của `view/form/001/a/form001.a.vm.ts` (chỉ những công thức đã có `compute()` thật) —
  không tự thêm công thức nào ngoài danh mục đó.
- Giá trị mặc định của biến phải khớp `data002.a.vm.ts` `PERIOD_VALUES['2026-Q2']` — không tự bịa số khác.
- Bài học CF/SYS/DATA/GOV/FORM-101: chỉ `.css`; không tự tạo `*.prod-entry.ts`;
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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/102/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/102/a/form102.a.vm.ts`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/102/a/form102.a.style.css`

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
8. SPEC nguồn: [`fn-screen/spa/SET-FORM-02/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-FORM-02/SPEC.md)

## Trạng thái sau Coder (2026-07-29)

- `npm run uk -- sync`, `vue-tsc --noEmit`, `build-layers.cjs` PASS (cùng đợt với fn-form-001/002/101).
- Còn lại: Phase 4 Test hình thức và đăng ký `ProgramsManager` — xử lý riêng theo yêu cầu user.

## Đối chiếu SPA gốc (2026-07-29)

So `form102.a.vm.ts`/`index.vue` với `spa.html#SET-FORM-02` (mock gốc) và `SPEC.md`.

- **Thiếu:** Không phát hiện — Chọn công thức (dropdown), Giá trị biến (dynamic form theo
  `bienList`), Kết quả kỳ vọng, Chạy thử → Thực tế/Kỳ vọng/PASS-FAIL badge, Nhật ký từng bước, Lưu
  test case + lịch sử test case đã lưu đều đủ theo SPEC §5/§7. Rule PASS `|thực tế − kỳ vọng| <
  epsilon` (SPEC §8) cài đúng bằng `EPSILON_PERCENT = 0.5%`.
- **Sai lệch:** Không phát hiện — 5 công thức test (#1, #4, #11, #17, #30) là tập con hợp lệ của
  catalog `form001.a.vm.ts` (chỉ những công thức có `compute()` thật), đúng như comment đầu file đã
  ghi rõ nguồn.
- **Thừa:** Không phát hiện.
