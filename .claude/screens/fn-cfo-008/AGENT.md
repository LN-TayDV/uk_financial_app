# Screen: fn-cfo-008 — Hoạch định tăng trưởng & Dự phóng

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
| Screen ID | `fn-cfo-008` |
| Mock SPA nguồn | [`fn-screen/spa/MAIN-CFO-08/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-CFO-08/SPEC.md) |
| Screen name | Hoạch định tăng trưởng & Dự phóng |
| Module CFO | màn `MAIN-CFO-08` — xem [`fn-screen/spa/README.md`](../../../../../../skills/fn-screen/spa/README.md) |
| Folder | `fn-cfo-008/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/008/a/` |
| VM chính (dự kiến) | `cfo008.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Lý do đánh số:** khối Main của module CFO đánh `001`–`009` theo đúng thứ tự `MAIN-CFO-01`…`09` trong
mock SPA; khối Setting đánh `101`–`104` (offset +100) để không đụng dải số Main tương lai của cùng
module `cfo` — đúng convention đã dùng cho CF/SYS/DATA/FORM. Xem thêm registry.md ghi chú chung 13 màn CFO.

---

## ⚠ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain logic CFO là `new-logic` theo CLAUDE.md — không tạo ctx module BE mới.
- Nhiệm vụ Phase 0 hiện tại **CHỈ** là bootstrap tài liệu (bộ file này) — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`. Những việc đó là Phase 2 Coder, diễn ra sau khi user xác nhận BA.
- **Bài học đã gặp thật ở module CF/SYS/DATA/GOV/FORM (bắt buộc tuân thủ khi Coder sau này code màn này):**
  1. Chỉ dùng file style `.css`, KHÔNG BAO GIỜ `.scss` (build pipeline không có scss loader).
  2. KHÔNG tạo `*.prod-entry.ts` thủ công (build tool tự sinh/tự xoá file này).
  3. Golden pattern: `@Bean`/`defineScreenRegistration` + `class extends ScreenModel`, xem `view/cf/101/a/` hoặc `view/sys/101/a/` làm ví dụ thật đã build được.
- **Không tự bịa số liệu độc lập** — CFO là module phân tích dùng lại số liệu đã "chốt" xuyên suốt các
  SPEC (WACC 11.15% từ SET-CFO-01, thuế suất 20% từ `fn-sys-102`, TS/NV 420 tỷ từ `fn-data-002`…) — xem
  business-analysis.md §10 để biết đúng số cross-reference giữa các màn CFO và các module đã bootstrap trước.

---

## 4 phase + GATE

| Phase | Skill |
|-------|-------|
| BA | [skills/ba-requirements/SKILL.md](./skills/ba-requirements/SKILL.md) |
| Coder | [skills/coder/SKILL.md](./skills/coder/SKILL.md) + **workflow-coder-map.md** |
| Review | [skills/code-review/SKILL.md](./skills/code-review/SKILL.md) |
| Test | [skills/unit-test/SKILL.md](./skills/unit-test/SKILL.md) |

---

## Phạm vi file (dự kiến — điền lại chính xác ở Phase 2 sau khi tạo view thật)

### Frontend
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/008/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/008/a/cfo008.a.vm.ts` — pattern tham chiếu: `view/cf/101/a/cf101.a.vm.ts` hoặc `view/sys/101/a/sys101.a.vm.ts` (mock data + `ScreenModel`)
- `uk.vue/src/main/webapp/vue-ui/src/` (component dùng chung — chỉ nếu catalog thiếu, phải hỏi user trước)

### Backend
- **N/A — chưa có, không được tạo trong Phase 2 tới** (xem workflow.md §1.6)

---

## Tài liệu

1. [workflow.md](./workflow.md)
2. [workflow-coder-map.md](./workflow-coder-map.md)
3. [workflow-fe-map.md](./workflow-fe-map.md)
4. [risk-matrix.md](./risk-matrix.md)
5. [test-matrix.md](./test-matrix.md)
6. [test-case-catalog.md](./test-case-catalog.md)
7. [business-analysis.md](./business-analysis.md)
8. SPEC nguồn: [`fn-screen/spa/MAIN-CFO-08/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-CFO-08/SPEC.md)

---

## Đối chiếu SPA gốc (2026-07-30)

So `cfo008.a.vm.ts` / `index.vue` với `MAIN-CFO-08/SPEC.md`.

**Gap "thiếu" — đã sửa:** field `BienDieuChinh` (The Plug, SPEC §5, BB ✓ — "Vay ngắn hạn bổ sung /
Giảm tiền mặt") hoàn toàn vắng mặt trong implementation gốc (không có trong vm.ts lẫn index.vue).
Đã thêm: type `BienDieuChinh`, `readonly bienDieuChinh = ref<BienDieuChinh>('Vay ngắn hạn bổ sung')`
trong `cfo008.a.vm.ts`; dropdown `nts-combo-box` trong section "Tham số Pro forma" của `index.vue`;
2 banner EFN dương/âm nay có ghi thêm giá trị biến điều chỉnh đã chọn. Cập nhật
`cfo008.a.vm.test.ts` thêm assertion giá trị mặc định. Files: `cfo008.a.vm.ts`, `index.vue`,
`cfo008.a.vm.test.ts` (cả 3 trong `view/cfo/008/a/`).

**Đã kiểm, khớp SPEC — không có gap khác:** công thức EFN Ross Ch.4 đủ 3 số hạng, không rút gọn
(rule §8.1); tại `TangTruongDuKien=SGR=7,4%` → EFN ≈ −107 triệu ₫ (~0, sai số làm tròn chấp nhận
được — rule §8.2); banner dương/âm đúng rule §8.4; hint "chỉ chiếu 1 kỳ tới" đúng rule §8.5; `d=60%`
khớp `fn-cfo-009` (test cross-file `cfo008.a.vm.test.ts` xác nhận). Bảng độ nhạy 5 dòng, Dupont 8 kỳ
+ cột Dự kiến, chart line + điểm nét đứt đều đúng §6.
