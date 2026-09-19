# Screen: fn-sys-105 — Kỳ phân tích & báo cáo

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
| Screen ID | `fn-sys-105` |
| Mã màn cũ (mock SPA) | `SET-SYS-05` |
| Mock SPA nguồn | [`fn-screen/spa/SET-SYS-05/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-05/SPEC.md) |
| Screen name | Kỳ phân tích & báo cáo |
| Module SYS | 5/6 (pilot, bootstrap 2026-07-28) |
| Folder | `fn-sys-105/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/105/a/` |
| VM chính (dự kiến) | `sys105.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Lý do đánh số `105`:** xem `fn-sys-101/AGENT.md` — dải `101`–`106` đánh liên tục theo thứ tự
`SET-SYS-01`→`07`, bỏ qua `06`.

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Đồng bộ `periodId` toàn hệ thống là `new-logic` — không tạo ctx module.
- Phase 0 hiện tại **CHỈ** là bootstrap tài liệu — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`.
- Badge `TrangThaiDuLieuKy` (nguồn `MAIN-DATA-01`) chỉ là **mock cố định** — module `DATA` chưa qua
  Discovery/Phase 0.
- SPEC §12 mục 1 ghi rõ: không sửa quick period-switch topbar toàn hệ thống ở màn riêng lẻ này —
  Phase 2 tới **chỉ** dựng form Setting độc lập, **không đụng** `UI-PERIOD-BAR`.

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/105/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/105/a/sys105.a.vm.ts` — pattern tham chiếu: `view/fov/001/a/fov001.a.vm.ts`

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
8. SPEC nguồn: [`fn-screen/spa/SET-SYS-05/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-05/SPEC.md)

---

## Ghi chú Phase 0 (bootstrap, 2026-07-28)

- Module **HOME, CFO, DATA đều chưa bootstrap** — mọi "ảnh hưởng" trong SPEC §8 mục 3 (đồng bộ
  `periodId` toàn hệ thống) chỉ là ghi chú thiết kế tương lai; Phase 2 chỉ mock cập nhật cục bộ
  1 màn này.
- SPEC §13 trỏ parent `../../SYS/README.md` — **không tồn tại** trong repo (dangling, giống mọi
  màn SYS khác) — dùng thẳng SPEC.md.

## Đối chiếu SPA gốc (2026-07-28)

So sánh `sys105.a.vm.ts`/`index.vue` với `SET-SYS-05/SPEC.md` §4–§12.

- **Thiếu:** Không phát hiện — đủ 3 field (`KyHienTai`, `TrangThaiDuLieuKy` badge readonly,
  `HanNopBCTCNam` optional), validate `KyHienTai` phải nằm trên period spine mock đúng SPEC §8 mục
  1, copy lỗi *"Kỳ chưa được khởi tạo — nạp DATA hoặc mở MAIN-DATA-06"* khớp nguyên văn SPEC §10.
- **Thừa:** Không phát hiện.
- **Sai lệch:** Không phát hiện — SPEC §12 mục 1 (quick period-switch topbar) là quyết định xử lý
  ở lượt chuẩn hoá topbar toàn hệ thống, không phải phạm vi màn này (đã ghi đúng ở Ghi chú Phase 0).

Kết quả xác nhận: `vue-tsc --noEmit` sạch (trừ 4 lỗi pre-existing `DirectivesCatalogPage.vue`);
`run-view-vm-tests.cjs` 13/13 file PASS. Không cần sửa code.
