# Screen: fn-sys-101 — Doanh nghiệp & chế độ BCTC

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
| Screen ID | `fn-sys-101` |
| Mã màn cũ (mock SPA) | `SET-SYS-01` |
| Mock SPA nguồn | [`fn-screen/spa/SET-SYS-01/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-01/SPEC.md) |
| Screen name | Doanh nghiệp & chế độ BCTC |
| Module SYS | 1/6 (pilot, bootstrap 2026-07-28) |
| Folder | `fn-sys-101/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/101/a/` |
| VM chính (dự kiến) | `sys101.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Lý do đánh số `101`:** module SYS toàn bộ là màn Setting (không có Main) nên đánh số liên tục
`101`–`106` theo đúng thứ tự `SET-SYS-01`→`07` trong mock SPA, bỏ qua khoảng trống `06` (SPA gốc
không có SET-SYS-06).

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Cấu hình DN/BCTC là `new-logic` — không tạo ctx module.
- Phase 0 hiện tại **CHỈ** là bootstrap tài liệu — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`.
- Modal "nhắc remap SET-DATA-02" khi đổi Thông tư (`CheDoKeToan`) chỉ hiển thị **text tĩnh** — module `DATA` chưa qua Discovery/Phase 0, Phase 2 tới **không** được tự tạo link/navigate thật tới màn chưa tồn tại.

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/101/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/101/a/sys101.a.vm.ts` — pattern tham chiếu: `view/fov/001/a/fov001.a.vm.ts`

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
8. SPEC nguồn: [`fn-screen/spa/SET-SYS-01/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-01/SPEC.md)

---

## Ghi chú Phase 0 (bootstrap, 2026-07-28)

- SPEC §13 trỏ parent `../../SYS/README.md` — file này **không tồn tại** trong `fn-screen/spa/`
  (không có thư mục `spa/SYS/`). Dangling reference có sẵn trong SPEC gốc, không phải lỗi bootstrap
  này — Coder dùng thẳng nội dung `SET-SYS-01/SPEC.md`, không cần chờ tài liệu parent.
- `NamTaiChinhBatDau` đã được SPEC §12 mục 1 xác nhận dùng `<input type="number" min="1" max="12">`
  (không phải text tự do) — giữ nguyên khi Vue hoá.
- Đổi `CheDoKeToan` (TT200/133/99) ảnh hưởng domino tới `fn-cf-003` (header PDF B03) và module
  `DATA`/`CFO` — cả hai đều **chưa bootstrap**, nên Phase 2 chỉ cần đúng UI/mock, không nối liên kết
  chéo màn thật.

## Đối chiếu SPA gốc (2026-07-28)

So sánh `sys101.a.vm.ts`/`index.vue` với `SET-SYS-01/SPEC.md` §4–§12.

- **Thiếu:** Không phát hiện — đủ 7 field (`TenDoanhNghiep`, `MaSoThue`, `DiaChiTruSo`, `NganhNghe`,
  `LoaiHinhDN`, `CheDoKeToan`, `NamTaiChinhBatDau`), đủ 2 hành động (Lưu/Hủy), validate đủ field bắt
  buộc + range 1–12 cho `NamTaiChinhBatDau`, modal cảnh báo remap khi đổi Thông tư đúng SPEC §8 mục 1.
- **Thừa:** Không phát hiện — `LoaiHinhDN` có 4 option (thêm "Doanh nghiệp nhỏ" ngoài SPEC liệt kê
  "Lớn/vừa/siêu nhỏ") nhưng đây là superset hợp lý theo phân loại DN thật, không phải scope creep.
- **Sai lệch:** Không phát hiện đáng kể — SPEC wire mô tả banner cảnh báo remap tĩnh, Vue dùng modal
  dialog (`getDialogService().info`) thay vì banner inline; tương đương về nghiệp vụ (đều là cảnh
  báo chặn trước khi tiếp tục), không phải gap.

Kết quả xác nhận: `vue-tsc --noEmit` sạch (trừ 4 lỗi pre-existing `DirectivesCatalogPage.vue`);
`run-view-vm-tests.cjs` 13/13 file PASS. Không cần sửa code.
