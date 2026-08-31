# Screen: fn-sys-106 — Ngôn ngữ & định dạng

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
| Screen ID | `fn-sys-106` |
| Mã màn cũ (mock SPA) | `SET-SYS-07` |
| Mock SPA nguồn | [`fn-screen/spa/SET-SYS-07/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-07/SPEC.md) |
| Screen name | Ngôn ngữ & định dạng |
| Module SYS | 6/6 (pilot, bootstrap 2026-07-28) |
| Folder | `fn-sys-106/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/106/a/` |
| VM chính (dự kiến) | `sys106.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Lý do đánh số `106`:** xem `fn-sys-101/AGENT.md` — dải `101`–`106` đánh liên tục theo thứ tự
`SET-SYS-01`→`07` (`SET-SYS-07` là màn cuối, đánh `106` vì bỏ qua khoảng trống `06`).

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Locale VN cố định là `new-logic` — không tạo ctx module.
- Phase 0 hiện tại **CHỈ** là bootstrap tài liệu — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`.
- **MVP lock**: `NgonNgu`/`DinhDangNgay`/`DinhDangTien` là **label readonly**, KHÔNG dựng thành input
  cho phép đổi sang EN/kiểu Mỹ (SPEC §8 mục 1). Chỉ `DonViTienMacDinh` là dropdown thật sự chỉnh được.
- Đây **không phải** bộ lọc tiền tệ đa dòng của `fn-cf-001` (USD tab) — 2 khái niệm khác nhau, Phase 2
  **không** cần đồng bộ 2 field này (SPEC §12 mục 1, gap P1 riêng).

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/106/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/106/a/sys106.a.vm.ts` — pattern tham chiếu: `view/fov/001/a/fov001.a.vm.ts`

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
8. SPEC nguồn: [`fn-screen/spa/SET-SYS-07/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-07/SPEC.md)

---

## Ghi chú Phase 0 (bootstrap, 2026-07-28)

- Module **HOME chưa bootstrap** — "ảnh hưởng hiển thị toàn app" (SPEC §8 mục 2) và "HOME header
  tên DN từ SYS-01" (SPEC §8 mục 3, tức `fn-sys-101.TenDoanhNghiep`) chỉ là ghi chú thiết kế; Phase
  2 không nối liên kết chéo màn thật (2 mock độc lập).
- SPEC §13 trỏ parent `../../SYS/README.md` — **không tồn tại** trong repo (dangling, giống mọi
  màn SYS khác) — dùng thẳng SPEC.md.

## Đối chiếu SPA gốc (2026-07-28)

So sánh `sys106.a.vm.ts`/`index.vue` (screen key `fn-sys-106`, map SPA `SET-SYS-07`) với
`SET-SYS-07/SPEC.md` §4–§12.

- **Thiếu:** Không phát hiện — đủ 4 field (`NgonNgu`/`DinhDangNgay`/`DinhDangTien` label readonly
  MVP-lock, `DonViTienMacDinh` dropdown required), đúng SPEC §8 mục 1 (không cho sửa 3 field khoá).
- **Thừa:** Không phát hiện — `DonViTienMacDinh` có 3 option (VND/USD/EUR) trong khi SPEC chỉ ghi
  "VND default", nhưng SPEC không giới hạn danh sách option nên đây không phải scope creep.
- **Sai lệch:** Không phát hiện.

Kết quả xác nhận: `vue-tsc --noEmit` sạch (trừ 4 lỗi pre-existing `DirectivesCatalogPage.vue`);
`run-view-vm-tests.cjs` 13/13 file PASS. Không cần sửa code.
