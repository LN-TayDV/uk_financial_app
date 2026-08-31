# Screen: fn-cf-102 — Kịch bản Dự báo Dòng tiền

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
| Screen ID | `fn-cf-102` |
| Mock SPA nguồn | [`fn-screen/spa/SET-CF-02/SPEC.md`](../../../../../skills/fn-screen/spa/SET-CF-02/SPEC.md) (FIN028) |
| Screen name | Kịch bản Dự báo Dòng tiền |
| Module CF | 6/7 (pilot, Setting 2/3) — parent [`fn-screen/spa/CF/README.md`](../../../../../skills/fn-screen/spa/CF/README.md) |
| Folder | `fn-cf-102/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/102/a/` |
| VM chính (dự kiến) | `cf102.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../framework/process/bareme.md) |

**Lý do đánh số `102`:** khối Setting CF đánh `101`–`103` theo thứ tự `SET-CF-01`…`03`; đây là màn thứ 2 (`SET-CF-02`).

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Kịch bản dự báo là `new-logic` — không tạo ctx module, không đụng `uk.fn/fn.ctx/ffr`.
- Phase 0 hiện tại **CHỈ** là bootstrap tài liệu — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`.
- Trường `NguongGoiYMillerOrr`/`NguongGoiYBaumol` (công thức #180–182/#105) chỉ là field readonly hiển thị số đã tính sẵn trong mock — **không implement công thức tài chính thật** (thuộc phạm vi khác nếu cần chính xác, xem `fn-func`).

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/102/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/102/a/cf102.a.vm.ts` — pattern tham chiếu: `view/fov/001/a/fov001.a.vm.ts`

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
8. SPEC nguồn: [`fn-screen/spa/SET-CF-02/SPEC.md`](../../../../../skills/fn-screen/spa/SET-CF-02/SPEC.md)

---

## Đối chiếu SPA gốc (2026-07-28)

Đối chiếu `cf102.a.vm.ts` + `index.vue` với `spa/SET-CF-02/SPEC.md`. CRUD kịch bản wire thật đúng
SPEC §12.3; validate ngưỡng > 0 + tên unique + chỉ 1 `MacDinh=true` đều khớp §8. Miller-Orr/Baumol
giữ readonly mock đúng quyết định §12.4 (không tự chế công thức thật ở Phase 0).

**Thiếu:**
- Empty/Error §10 "Không mặc định → Warn — dùng Cơ sở đầu tiên" chưa cài: nếu user sửa đúng kịch bản đang là mặc định và bỏ tick `macDinh` rồi Lưu, `saveScenario()` ghi đè thẳng (điều kiện "unset các dòng khác" chỉ chạy khi `saved.macDinh === true`) → có thể tạo trạng thái **0 kịch bản mặc định** mà không có cảnh báo nào.

**Thừa:**
- Nút "Xóa kịch bản" — SPEC §7 chỉ liệt kê Thêm/Lưu/Đặt mặc định/Hủy, không có hành động xóa cho màn này (khác SET-CF-01 nơi Xóa có trong spec).

**Sai lệch:**
- "Đặt mặc định" (§7, hành động riêng ở toolbar) không phải nút độc lập — được gộp vào checkbox `macDinh` trong form Sửa/Thêm rồi bấm Lưu mới có hiệu lực. Chức năng tương đương nhưng khác luồng thao tác so với wireframe §4.
