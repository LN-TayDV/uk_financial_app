# Screen: fn-sys-103 — Tài khoản ngân hàng (nguồn thanh khoản)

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
| Screen ID | `fn-sys-103` |
| Mã màn cũ (mock SPA) | `SET-SYS-03` |
| Mock SPA nguồn | [`fn-screen/spa/SET-SYS-03/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-03/SPEC.md) |
| Screen name | Tài khoản ngân hàng (nguồn thanh khoản) |
| Module SYS | 3/6 (pilot, bootstrap 2026-07-28) |
| Portfolio | **MERGE → `fn-cf-101`** (SET-CF-01, đã build `fe-built`) — màn này chỉ là stub 1 field + link |
| Folder | `fn-sys-103/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/103/a/` |
| VM chính (dự kiến) | `sys103.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Lý do đánh số `103`:** xem `fn-sys-101/AGENT.md` — dải `101`–`106` đánh liên tục theo thứ tự
`SET-SYS-01`→`07`, bỏ qua `06`.

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Đây vẫn là stub FE — không tạo ctx module.
- Phase 0 hiện tại **CHỈ** là bootstrap tài liệu — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`.
- **SPEC đã xác nhận (§12 mục 1, 16/07/2026): màn này là MERGE stub** — CRUD tài khoản đầy đủ chỉ
  còn ở `SET-CF-01`/`fn-cf-101`. Coder Phase 2 **không** được dựng lại CRUD ở đây — chỉ 1 field
  dropdown "TK mặc định" + 1 link.
- Danh sách tài khoản hiển thị trong dropdown là **mock riêng của `fn-sys-103`**, KHÔNG chia sẻ
  state runtime thật với mock của `fn-cf-101` (2 màn = 2 mock độc lập ở Phase 0/2, đúng nguyên tắc
  đã áp dụng cho `fn-cf-101` — xem ghi chú R-CF101-04 tại `fn-cf-101/risk-matrix.md`).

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/103/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/103/a/sys103.a.vm.ts` — pattern tham chiếu: `view/fov/001/a/fov001.a.vm.ts`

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
8. SPEC nguồn: [`fn-screen/spa/SET-SYS-03/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-03/SPEC.md)
9. Màn đích merge: [`fn-cf-101/AGENT.md`](../fn-cf-101/AGENT.md) (đã `fe-built`)

---

## Ghi chú Phase 0 (bootstrap, 2026-07-28)

- SPEC §12 mục 2 ghi nhận gap P1: 2 mục menu riêng (Cài đặt·SYS→Ngân hàng và Cài đặt·CF→Nguồn dữ
  liệu) trỏ 2 màn khác nhau cho cùng 1 khái niệm, có thể gây rối điều hướng — đây là **quyết định
  IA đã biết, chưa xử lý**, Coder Phase 2 **không tự gộp menu**, chỉ dựng đúng 2 field theo SPEC §5.
- Nút "Mở cấu hình chi tiết" (SPEC §7) navigate tới `fn-cf-101` (đã có route thật, `fe-built`) —
  đây là link nội bộ hợp lệ (khác với `fn-sys-101`/`fn-sys-102` nơi đích đến chưa bootstrap).
- SPEC §13 trỏ parent `../../SYS/README.md` — **không tồn tại** trong repo (dangling, giống mọi màn
  SYS khác) — dùng thẳng SPEC.md.

## Đối chiếu SPA gốc (2026-07-28)

So sánh `sys103.a.vm.ts`/`index.vue` với `SET-SYS-03/SPEC.md` §4–§12.

- **Thiếu:** Không phát hiện — đủ 2 field (`LinkSetCf01`, `TaiKhoanHienThiMacDinh`), đủ 3 hành động
  (Mở SET-CF-01/Lưu/Hủy), validate TK mặc định phải tồn tại trong danh sách đúng SPEC §8 mục 1, copy
  empty-state *"Chưa có tài khoản — [Cấu hình CF]"* khớp nguyên văn SPEC §10.
- **Thừa:** Không phát hiện.
- **Sai lệch:** Không phát hiện — SPEC §12 mục 2 (2 mục menu riêng SYS/CF trỏ cùng khái niệm) là gap
  IA cấp hệ thống, ngoài phạm vi Vue hoá 1 màn này, đã ghi nhận đúng ở Ghi chú Phase 0 phía trên.

Kết quả xác nhận: `vue-tsc --noEmit` sạch (trừ 4 lỗi pre-existing `DirectivesCatalogPage.vue`);
`run-view-vm-tests.cjs` 13/13 file PASS. Không cần sửa code.
