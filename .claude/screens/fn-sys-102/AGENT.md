# Screen: fn-sys-102 — Thuế suất mô hình (TNDN / VAT tham chiếu)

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
| Screen ID | `fn-sys-102` |
| Mã màn cũ (mock SPA) | `SET-SYS-02` |
| Mock SPA nguồn | [`fn-screen/spa/SET-SYS-02/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-02/SPEC.md) |
| Screen name | Thuế suất mô hình (TNDN / VAT tham chiếu) |
| Module SYS | 2/6 (pilot, bootstrap 2026-07-28) |
| Folder | `fn-sys-102/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/102/a/` |
| VM chính (dự kiến) | `sys102.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../../framework/process/bareme.md) |

**Lý do đánh số `102`:** xem `fn-sys-101/AGENT.md` — dải `101`–`106` đánh liên tục theo thứ tự
`SET-SYS-01`→`07`, bỏ qua `06`.

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Mô hình thuế TNDN cho WACC là `new-logic` — không tạo ctx module.
- Phase 0 hiện tại **CHỈ** là bootstrap tài liệu — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`.
- "Feed SET-CFO-01" (SPEC §7) chỉ là ghi chú thiết kế tương lai — module **CFO chưa qua Discovery/Phase 0**. Phase 2 tới **không** kết nối gì cả, chỉ mock bảng riêng của màn này.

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/102/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/102/a/sys102.a.vm.ts` — pattern tham chiếu: `view/fov/001/a/fov001.a.vm.ts`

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
8. SPEC nguồn: [`fn-screen/spa/SET-SYS-02/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-02/SPEC.md)

---

## Ghi chú Phase 0 (bootstrap, 2026-07-28)

- SPEC §6 nâng cấp field `ThueSuatTNDN` từ 1 giá trị scalar (wire §4 gốc) thành **bảng lộ trình theo
  năm** (2 năm quá khứ readonly + năm hiện tại + 2 năm tới sửa được) — giữ nguyên quyết định này,
  KHÔNG lùi về scalar đơn.
- SPEC không ghi rõ số năm quá khứ hiển thị ngoài "2 năm" — Coder mock cứng 2 năm quá khứ + năm
  hiện tại + 2 năm tới (5 cột) nếu cần quyết định cụ thể khi dựng UI.
- SPEC §13 trỏ parent `../../SYS/README.md` — **không tồn tại** trong repo (dangling, giống mọi màn
  SYS khác) — dùng thẳng SPEC.md, không chờ tài liệu parent.
- Module **CFO chưa bootstrap** — mọi "feed SET-CFO-01" trong SPEC §7 chỉ là chú thích thiết kế,
  không phải yêu cầu nối liên kết chéo màn ở Phase 2 này.

## Đối chiếu SPA gốc (2026-07-28)

So sánh `sys102.a.vm.ts`/`index.vue` với `SET-SYS-02/SPEC.md` §4–§12.

- **Thiếu:** Không phát hiện — bảng lộ trình thuế TNDN đúng cấu trúc SPEC §6 (2 năm quá khứ
  readonly + năm hiện tại + 2 năm tới sửa được), validate 0–50% đúng SPEC §8 mục 1, đủ 2 field VAT
  tham chiếu (`PhuongPhapVAT`, `KyKeKhaiVAT`), đủ Lưu/Hủy.
- **Thừa:** Không phát hiện.
- **Sai lệch:** Nhẹ, không chặn — SPEC không liệt kê chi tiết option của `KyKeKhaiVAT`, chỉ ghi
  "Dropdown | Tuỳ chọn". Vue dựng 2 option (Theo tháng/Theo quý). Bản mock SPA gốc phong phú hơn
  (`_src/screens/SET-SYS-02/section.html`) còn có thêm option thứ 3 "— Không áp dụng", nhưng vì
  SPEC.md (nguồn đối chiếu chính thức của task này) không yêu cầu cụ thể option nào nên không tính
  là thiếu.

Kết quả xác nhận: `vue-tsc --noEmit` sạch (trừ 4 lỗi pre-existing `DirectivesCatalogPage.vue`);
`run-view-vm-tests.cjs` 13/13 file PASS. Không cần sửa code.
