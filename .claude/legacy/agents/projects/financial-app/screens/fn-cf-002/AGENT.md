# Screen: fn-cf-002 — Dự báo Dòng tiền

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
| Screen ID | `fn-cf-002` |
| Mock SPA nguồn | [`fn-screen/spa/MAIN-CF-02/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-02/SPEC.md) (FIN003) |
| Screen name | Dự báo Dòng tiền |
| Module CF | 2/7 (pilot) — parent [`fn-screen/spa/CF/README.md`](../../../../../skills/fn-screen/spa/CF/README.md) |
| Folder | `fn-cf-002/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/002/a/` |
| VM chính (dự kiến) | `cf002.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../framework/process/bareme.md) |

**Lý do đánh số `002`:** khối Main CF đánh `001`–`004` theo đúng thứ tự `MAIN-CF-01`…`04`; đây là màn thứ 2 (`MAIN-CF-02`). Setting đánh `101`–`103` (xem `fn-cf-101`).

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain logic CF là `new-logic` theo CLAUDE.md — không tạo ctx module, không đụng `uk.fn/fn.ctx/ffr` hiện có.
- Phase 0 hiện tại **CHỈ** là bootstrap tài liệu — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`. Đó là Phase 2 Coder, sau khi user xác nhận BA.
- Màn này có cơ chế **E2 (HOME alert khi khóa phiên bản + breach)** — Phase 0 chỉ mô tả contract `HomeAlertPayload` (SPEC §8.2) dưới dạng tài liệu, KHÔNG code cơ chế publish thật (thuộc BE new-logic).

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/002/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/002/a/cf002.a.vm.ts` — pattern tham chiếu: `view/fov/001/a/fov001.a.vm.ts`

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
8. SPEC nguồn: [`fn-screen/spa/MAIN-CF-02/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-02/SPEC.md)

---

## Đối chiếu SPA gốc (2026-07-28)

Đối chiếu `cf002.a.vm.ts` + `index.vue` với `spa/MAIN-CF-02/SPEC.md`. Cơ chế E2 (HOME alert chỉ
khi `LockStatus=Đã khóa` **và** `NgayChamNguong≠null`) và rule "không trộn Actual 12M vào Fwd"
được cài đúng 1:1.

**Thiếu:**
- Field `ScenarioRunId` (Hidden, §5, GOV §4) — không có ở đâu trong VM (chấp nhận được vì GOV/HOME thật ngoài phạm vi Phase 0, đã ghi rõ trong comment code).
- Field `FeedFromApAr` (Badge "📡 Feed APAR…", §5 + wireframe §4) — không có badge nào hiển thị trên màn; lineage AR/AP chỉ xuất hiện dưới dạng text ẩn trong khối "Giải thích" khi bấm mở, không phải badge thường trực như SPEC mô tả.
- Hành động "Link Xem trên HOME" (§7, preview alert E2) — không có, nhưng có lý do đã ghi rõ trong code (HOME là module ngoài phạm vi Phase 0, không publish alert thật).

**Thừa:**
- Nút "← Tiền & thanh khoản hiện tại" (goToCashPosition → CF001_A) — điều hướng tiện dụng không có trong SPEC §7, không hại nhưng ngoài phạm vi liệt kê.

**Sai lệch:**
- Banner cảnh báo breach: SPEC §4 mô tả 2 tín hiệu tách biệt — banner "⚠ Cảnh báo chạm ngưỡng" hiện ngay khi phát hiện breach (kể cả chưa khóa, trạng thái "○ nháp") và chỉ báo riêng "● đang phát" khi đã khóa. Vue gộp làm một: chỉ hiện `ui-notification` khi `homeAlertActive` (tức đã khóa + có breach) — nếu có breach nhưng chưa khóa, màn không hiện cảnh báo nào (chỉ có tone màu "down" âm thầm trên KPI "Ngày chạm ngưỡng").
- Badge "Version" (số phiên bản hiện tại, §5) không hiển thị cạnh trạng thái khóa — chỉ có badge "Đã khóa"/không, số phiên bản chỉ xuất hiện trong bảng "Phiên bản đã lưu" sau khi bấm Lưu.
