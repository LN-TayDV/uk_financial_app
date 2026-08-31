# Screen: fn-cf-003 — Báo cáo Lưu chuyển Tiền tệ (B03)

> Entry point màn hình. **Giao task vào đây → agent chạy [standard-fix-process.md](../../../framework/process/standard-fix-process.md) theo [bareme.md](../../../framework/process/bareme.md).**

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
| Screen ID | `fn-cf-003` |
| Mock SPA nguồn | [`fn-screen/spa/MAIN-CF-03/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-03/SPEC.md) (FIN004) |
| Screen name | Báo cáo Lưu chuyển Tiền tệ (B03) |
| Module CF | 3/7 (pilot) — parent [`fn-screen/spa/CF/README.md`](../../../../../skills/fn-screen/spa/CF/README.md) |
| Folder | `fn-cf-003/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/003/a/` |
| VM chính (dự kiến) | `cf003.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../framework/process/bareme.md) |

**Lý do đánh số `003`:** thứ tự Main CF 001–004; đây là màn thứ 3 (`MAIN-CF-03`).

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** BCTC B03 là `new-logic` theo CLAUDE.md — không tạo ctx module, không đụng `uk.fn/fn.ctx/ffr`.
- Phase 0 hiện tại **CHỈ** là bootstrap tài liệu — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`.
- Màn có **dual view** `RANGE_5Y`/`FILING_2COL` (SPEC §5.1, chốt G4) — Phase 0 chỉ ghi lại quyết định thiết kế này trong tài liệu, Coder Phase 2 phải giữ đúng cả 2 view, không rút gọn.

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/003/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/003/a/cf003.a.vm.ts` — pattern tham chiếu: `view/fov/001/a/fov001.a.vm.ts`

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
8. SPEC nguồn: [`fn-screen/spa/MAIN-CF-03/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-03/SPEC.md)

---

## Đối chiếu SPA gốc (2026-07-28)

Đối chiếu `cf003.a.vm.ts` + `index.vue` với `spa/MAIN-CF-03/SPEC.md`. Chốt G4 (dual view
`RANGE_5Y`/`FILING_2COL`, giữ nguyên `kyBaoCao` khi đổi view, PDF luôn build `FILING_2COL`) được
cài đúng và có comment code trích dẫn lại đúng quyết định G4.

**Thiếu:**
- Hành động "Tạo / tải báo cáo" (§7, "Từ DATA B03 hoặc tính GT") — không có nút nào trên màn; chỉ có "Xuất PDF" và "Đối chiếu CF-01". Dữ liệu bảng luôn có sẵn từ mock, không có thao tác tạo/tải riêng.
- Badge "Thiếu" (năm 2022 trong dải 5Y) không có deep-link "[Nạp DATA-06]" như SPEC §10 mô tả — chỉ là `<span>` tĩnh, không click được.

**Thừa:** Không phát hiện.

**Sai lệch:**
- Cảnh báo lệch CF-01 (§8.1, §10): `lechCf001` hardcode tĩnh = 0.5, luôn > 0 nên banner đỏ luôn hiển thị bất kể dữ liệu — không có nhánh "không lệch" để kiểm chứng cả 2 trạng thái. Code đã tự ghi chú trong UI ("2 nguồn mock độc lập, chỉ mang tính demo") nên đây là giới hạn mock đã công bố, không phải lỗi ẩn.
