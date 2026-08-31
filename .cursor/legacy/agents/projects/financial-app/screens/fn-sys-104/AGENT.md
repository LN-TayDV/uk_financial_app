# Screen: fn-sys-104 — Phân quyền màn hình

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
| Screen ID | `fn-sys-104` |
| Mã màn cũ (mock SPA) | `SET-SYS-04` |
| Mock SPA nguồn | [`fn-screen/spa/SET-SYS-04/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-04/SPEC.md) |
| Screen name | Phân quyền màn hình |
| Module SYS | 4/6 (pilot, bootstrap 2026-07-28) |
| Folder | `fn-sys-104/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/104/a/` |
| VM chính (dự kiến) | `sys104.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Lý do đánh số `104`:** xem `fn-sys-101/AGENT.md` — dải `101`–`106` đánh liên tục theo thứ tự
`SET-SYS-01`→`07`, bỏ qua `06`.

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** RBAC thật (`invalidate session permission cache`, SPEC §8 mục 3)
  là `new-logic` — không tạo ctx module, không đụng cơ chế phân quyền thật của `uk.core`.
- Phase 0 hiện tại **CHỈ** là bootstrap tài liệu — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`.
- Ma trận phân quyền Phase 2 chỉ là **mock cấp module** (7 màn Core: HOME/CFO-*/FORM/CF/APAR/DATA/SET-*)
  — **không** map tới granularity 41 screen thật (gap P1, SPEC §12 mục 1, ngoài phạm vi task này).

---

## 4 phase + GATE

| Phase | Skill |
|-------|-------|
| BA | [skills/ba-requirements/SKILL.md](./skills/ba-requirements/SKILL.md) |
| Coder | [skills/coder/SKILL.md](./skills/coder/SKILL.md) + **workflow-coder-map.md** |
| Review | [skills/code-review/SKILL.md](./skills/code-review/SKILL.md) |
| Test | [skills/unit-test/SKILL.md](./skills/unit-test/SKILL.md) |

---

## Phạm vi file (dự kiến)

### Frontend
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/104/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/104/a/sys104.a.vm.ts` — pattern tham chiếu: `view/fov/001/a/fov001.a.vm.ts`

### Backend
- **N/A — chưa có, không được tạo trong Phase 2 tới**

---

## Tài liệu

1. [workflow.md](./workflow.md)
2. [workflow-coder-map.md](./workflow-coder-map.md)
3. [workflow-fe-map.md](./workflow-fe-map.md)
4. [risk-matrix.md](./risk-matrix.md)
5. [test-matrix.md](./test-matrix.md)
6. [test-case-catalog.md](./test-case-catalog.md)
7. [business-analysis.md](./business-analysis.md)
8. SPEC nguồn: [`fn-screen/spa/SET-SYS-04/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-04/SPEC.md)

---

## Ghi chú Phase 0 (bootstrap, 2026-07-28)

- SPEC §12 mục 2 đã bổ sung dòng **APAR** vào ma trận (19/07/2026, giá trị: KTT Xem / CFO Cấu hình
  / GD Xem / QTV Cấu hình) — Coder Phase 2 dùng đúng 8 dòng module (HOME, CFO-*, FORM, CF, APAR,
  DATA, SET-*) theo SPEC hiện tại, **không** tự suy diễn thêm dòng module khác.
- SPEC §13 trỏ parent `../../SYS/README.md` — **không tồn tại** trong repo. Giá trị mặc định ma
  trận (KTT DATA Full; CFO CFO Full; GD Xem; QTV Full) chỉ có trong SPEC §5 hiện tại (parent gốc
  dùng để tham chiếu §5 "ma trận" cũng không có trong repo) — Coder mock đúng những gì SPEC.md liệt
  kê, không bịa thêm giá trị.
- QTV luôn "Cấu hình" toàn bộ — validation *"Không thể thu hẹp QTV"* là rule cứng bắt buộc dựng ở
  Phase 2, không phải optional.

## Đối chiếu SPA gốc (2026-07-28)

So sánh `sys104.a.vm.ts`/`index.vue` với `SET-SYS-04/SPEC.md` §4–§12.

- **Thiếu:** Không phát hiện — validate chặn thu hẹp QTV đúng SPEC §8 mục 1, nút "Khôi phục mặc
  định" reset đúng factory, Hủy khôi phục đúng baseline đã lưu gần nhất.
- **Thừa:** Có 1 mục — ma trận Vue có **8 dòng module** (`HOME, CFO, FORM, CF, APAR, DATA, GOV,
  SET`), nhưng `SET-SYS-04/SPEC.md` §1/§4/§5 chỉ liệt kê đúng **7 module**: `HOME, CFO-*, FORM, CF,
  APAR, DATA, SET-*` — không có `GOV` ở bất kỳ đâu trong SPEC.md. Ngay cả bản mock SPA gốc phong phú
  hơn (`_src/screens/SET-SYS-04/section.html`) cũng chỉ dựng 6 dòng (không có GOV, không có cả dòng
  SET). Gốc rễ: `business-analysis.md` §1.1/§5 của chính màn này tự mâu thuẫn — ghi "8 module Core"
  nhưng liệt kê tên chỉ ra 7 — Coder có vẻ đã thêm `GOV` (Tuân thủ & Quản trị) để khớp con số "8"
  trong BA thay vì đối chiếu lại danh sách tên. Đây là gap tài liệu có sẵn từ Phase 0/BA, không phải
  lỗi Coder tự ý bịa. Không tự xoá dòng GOV trong lượt này — nằm ngoài phạm vi "thiếu" được cho phép
  tự sửa (chỉ thiếu field/validation/nút mới được tự sửa), cần user xác nhận có giữ `GOV` (đổi BA +
  SPEC cho khớp) hay bỏ dòng này (đổi code + test `sys104.a.vm.test.ts` đang assert `length === 8`).
- **Sai lệch:** Không phát hiện khác ngoài mục Thừa ở trên.

Kết quả xác nhận: `vue-tsc --noEmit` sạch (trừ 4 lỗi pre-existing `DirectivesCatalogPage.vue`);
`run-view-vm-tests.cjs` 13/13 file PASS (bao gồm assertion `matrix.value.length === 8` — nếu sau
này quyết định bỏ dòng GOV thì phải sửa test này cùng lúc). Không tự sửa code lượt này — chờ user
quyết định hướng xử lý mục Thừa.
