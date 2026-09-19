# Screen: fn-cf-004 — Phòng ngừa Rủi ro Tỷ giá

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
| Screen ID | `fn-cf-004` |
| Mock SPA nguồn | [`fn-screen/spa/MAIN-CF-04/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-04/SPEC.md) (FIN005) |
| Screen name | Phòng ngừa Rủi ro Tỷ giá |
| Module CF | 4/7 (pilot) — parent [`fn-screen/spa/CF/README.md`](../../../../../skills/fn-screen/spa/CF/README.md) |
| Folder | `fn-cf-004/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/004/a/` |
| VM chính (dự kiến) | `cf004.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../framework/process/bareme.md) |

**Lý do đánh số `004`:** thứ tự Main CF 001–004; đây là màn thứ 4 và cuối cùng của khối Main (`MAIN-CF-04`).

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain phái sinh ngoại hối là `new-logic` — không tạo ctx module, không đụng `uk.fn/fn.ctx/ffr`.
- Phase 0 hiện tại **CHỈ** là bootstrap tài liệu — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`.
- Màn có ràng buộc pháp lý **VB-17** (TCTD phải nằm trong danh sách được NHNN cấp phép, cấu hình ở `fn-cf-103`) — Phase 0 chỉ ghi lại quy tắc, không tự diễn giải/nới lỏng quy tắc này khi Vue hoá.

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/004/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/004/a/cf004.a.vm.ts` — pattern tham chiếu: `view/fov/001/a/fov001.a.vm.ts`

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
8. SPEC nguồn: [`fn-screen/spa/MAIN-CF-04/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-04/SPEC.md)

---

## Đối chiếu SPA gốc (2026-07-28)

Đối chiếu `cf004.a.vm.ts` + `index.vue` với `spa/MAIN-CF-04/SPEC.md`. KPI, bảng hợp đồng, banner
VB-17 (TCTD chưa xác minh) khớp SPEC; test `cf004.a.vm.test.ts` xác nhận đúng 1/4 hợp đồng mock cố
ý sai đối tác.

**Thiếu:**
- Hành động "→ MAIN-CF-01" (§7, "Xem dòng tiền tổng") — method `goToCashPosition()` tồn tại trong VM nhưng **không có nút nào gọi nó** trong `index.vue` (dead code, toolbar chỉ có "Xuất Excel" + "Danh sách TCTD được cấp phép").
- Quy tắc §8.3 "Tỷ giá kỳ hạn phải nằm trong biên độ giao dịch SET-CF-03, lệch lớn → flag rà soát" — không có field/computed/badge nào triển khai rule này; bảng hợp đồng không có cột hay chỉ báo lệch tỷ giá kỳ hạn.

**Thừa:** Không phát hiện.

**Sai lệch:**
- Thứ tự cột bảng hợp đồng: SPEC §4 wireframe là `Loại | TCTD | Ngoại tệ | Số tiền | Tỷ giá | Đáo hạn | TT`; Vue render `Loại | TCTD | Đáo hạn | Giá trị | Đơn vị | Tỷ giá | Trạng thái` — đủ field nhưng đổi thứ tự cột (đưa "Đáo hạn" lên trước "Giá trị/Đơn vị"). Không ảnh hưởng dữ liệu, chỉ khác cách đọc.
- UAT-CF04-02 (hedge ratio 45% < mục tiêu 60% → KPI cảnh báo vàng) không tái hiện được bằng dữ liệu mock mặc định: `exposureRong=1.250.000` / `daHedge=750.000` cho đúng **60,0%** (biên, không phải <60%) nên tone luôn là "up", nhánh "warn" chỉ xảy ra nếu người dùng tự đổi số — cả code lẫn test đều không có kịch bản mock nào rơi vào nhánh cảnh báo.
