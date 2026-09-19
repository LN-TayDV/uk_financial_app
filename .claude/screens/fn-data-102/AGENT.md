# Screen: fn-data-102 — Mapping chỉ tiêu & quy tắc validate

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
| Screen ID | `fn-data-102` |
| Mock SPA nguồn | [`fn-screen/spa/SET-DATA-02/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-DATA-02/SPEC.md) |
| Screen name | Mapping chỉ tiêu & quy tắc validate |
| Module DATA | màn 102 — xem [`fn-screen/spa/README.md`](../../../../../../skills/fn-screen/spa/README.md) (chưa có DATA/README.md riêng — SPEC.md từng màn tự tham chiếu `../../DATA/README.md` nhưng thư mục đó chưa tồn tại trong spa/) |
| Folder | `fn-data-102/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/102/a/` |
| VM chính (dự kiến) | `data102.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Lý do đánh số `102`:** khối Main của module DATA đánh `001`–`006` theo đúng thứ tự `MAIN-DATA-01`…`06` trong mock SPA; khối Setting đánh `101`–`103` (offset +100) để không đụng dải số Main tương lai của cùng module `data` — đúng convention đã dùng cho CF/SYS. Xem thêm registry.md ghi chú chung 9 màn DATA.

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain logic DATA là `new-logic` theo CLAUDE.md — không tạo ctx module BE mới.
- Nhiệm vụ Phase 0 hiện tại **CHỈ** là bootstrap tài liệu (bộ file này) — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`. Những việc đó là Phase 2 Coder, diễn ra sau khi user xác nhận BA.
- **Bài học đã gặp thật ở module CF/SYS (bắt buộc tuân thủ khi Coder sau này code màn này):**
  1. Chỉ dùng file style `.css`, KHÔNG BAO GIỜ `.scss` (build pipeline không có scss loader).
  2. KHÔNG tạo `*.prod-entry.ts` thủ công (build tool tự sinh/tự xoá file này).
  3. Golden pattern: `@Bean`/`defineScreenRegistration` + `class extends ScreenModel`, xem `view/cf/101/a/` hoặc `view/sys/101/a/` làm ví dụ thật đã build được.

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/102/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/102/a/data102.a.vm.ts` — pattern tham chiếu: `view/cf/101/a/cf101.a.vm.ts` hoặc `view/sys/101/a/sys101.a.vm.ts` (mock data + `ScreenModel`)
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
8. SPEC nguồn: [`fn-screen/spa/SET-DATA-02/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-DATA-02/SPEC.md)

## Đối chiếu SPA gốc (2026-07-29)

- **Thiếu:** Không phát hiện.
- **Thừa:** Không phát hiện.
- **Sai lệch:** `saveMapping()` khi phát hiện trùng `maNoiBo` (SPEC §8 rule 1 — "Mã nội bộ unique per TT") lại tái dùng copy "Hai mã trùng cột file." (copy này theo SPEC §10 đúng ra dành cho state "Xung đột cột" — trùng `cotFile`, đã có sẵn ở `duplicateColumnWarning`). Câu chữ dùng nhầm ngữ cảnh nhưng không sai chức năng — chưa đủ rõ ràng để tự sửa copy (SPEC không định nghĩa copy riêng cho lỗi trùng mã nội bộ). 2 tab (Bảng map BCTC + Pack field rules), 10 field Dupont+Z, checkbox WC auto và các nút đều khớp SPEC.
