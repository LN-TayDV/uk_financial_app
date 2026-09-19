# Screen: fn-cf-001 — Bảng điều khiển Dòng tiền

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
| Screen ID | `fn-cf-001` |
| Mock SPA nguồn | [`fn-screen/spa/MAIN-CF-01/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-01/SPEC.md) (FIN002) |
| Screen name | Bảng điều khiển Dòng tiền |
| Module CF | 1/7 (pilot) — parent [`fn-screen/spa/CF/README.md`](../../../../../skills/fn-screen/spa/CF/README.md) |
| Folder | `fn-cf-001/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/001/a/` |
| VM chính (dự kiến) | `cf001.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../framework/process/bareme.md) |

**Lý do đánh số `001`:** khối Main của module CF đánh `001`–`004` theo đúng thứ tự `MAIN-CF-01`…`MAIN-CF-04` trong mock SPA; khối Setting đánh `101`–`103` (offset +100) để không đụng dải số Main tương lai (`005`+) của cùng module `cf`. Xem thêm registry.md ghi chú chung 7 màn CF.

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain logic CF là `new-logic` theo CLAUDE.md — không tạo ctx module, không đụng `uk.fn/fn.ctx/ffr` hiện có (đã quyết KHÔNG tái sử dụng `ffr` cũ).
- Nhiệm vụ Phase 0 hiện tại **CHỈ** là bootstrap tài liệu (bộ file này) — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`. Những việc đó là Phase 2 Coder, diễn ra sau khi user xác nhận BA.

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/001/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/001/a/cf001.a.vm.ts` — pattern tham chiếu: `view/fov/001/a/fov001.a.vm.ts` (mock data + `ScreenModel`)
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
8. SPEC nguồn: [`fn-screen/spa/MAIN-CF-01/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-01/SPEC.md)

---

## Đối chiếu SPA gốc (2026-07-28)

Đối chiếu `cf001.a.vm.ts` + `index.vue` với `spa/MAIN-CF-01/SPEC.md` (SPEC §5/§7/§8/§10). Ghi chú:
SPEC đã đảo quyết định "mỗi Tab = Sub Screen độc lập" (§12.1) — Vue triển khai đúng hướng này
(tab Tổng quan danh mục + tab/tài khoản + tab Thêm tài khoản), khớp thiết kế đã chốt.

**Thiếu:**
- Validation §8.3 "TuNgay ≤ DenNgay ≤ hôm nay" chưa enforce — `nts-date-picker` không có `min`/`max` bind theo cặp, không có thông báo lỗi khi chọn sai thứ tự.
- Hành động "Nguồn dữ liệu" (§7, quyền KTT/QTV) không có nút riêng ở toolbar chính — chỉ tồn tại gián tiếp qua link "Cấu hình đầy đủ tại Nguồn dữ liệu" trong tab "+Thêm tài khoản".
- Empty state "Chưa liên kết tài khoản ngân hàng. [Cấu hình ngay]" (§10) không có code path nào tạo ra được vì mock luôn có sẵn 4 tài khoản.

**Thừa:** Không phát hiện.

**Sai lệch:**
- `BoLocTienTe` (Loại tiền VND/USD, §5) có control nhưng không được dùng trong bất kỳ computed nào (`tongSoDuKhaDungDanhMuc`, `filteredTransactions`, …) — chọn USD không lọc gì, dead binding.
- Chart thứ 2 ở tab "Tổng quan danh mục": SPEC §4 wireframe yêu cầu "Cột: Thu/Chi theo tuần (4 tuần gần nhất)" (bar chart), Vue lại vẽ line chart "Số dư tiền theo kỳ" 13 tuần (theo đúng mock `section.html` cũ nhưng lệch với SPEC.md).
