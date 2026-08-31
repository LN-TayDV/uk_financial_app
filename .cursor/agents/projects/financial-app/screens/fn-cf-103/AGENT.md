# Screen: fn-cf-103 — TCTD được cấp phép giao dịch phái sinh ngoại hối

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
| Screen ID | `fn-cf-103` |
| Mock SPA nguồn | [`fn-screen/spa/SET-CF-03/SPEC.md`](../../../../../skills/fn-screen/spa/SET-CF-03/SPEC.md) (FIN029) |
| Screen name | TCTD được cấp phép giao dịch phái sinh ngoại hối |
| Module CF | 7/7 (pilot, Setting 3/3 — màn cuối cùng của module CF) — parent [`fn-screen/spa/CF/README.md`](../../../../../skills/fn-screen/spa/CF/README.md) |
| Folder | `fn-cf-103/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/103/a/` |
| VM chính (dự kiến) | `cf103.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../framework/process/bareme.md) |

**Lý do đánh số `103`:** khối Setting CF đánh `101`–`103` theo thứ tự `SET-CF-01`…`03`; đây là màn thứ 3 và cuối (`SET-CF-03`).

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Danh sách TCTD VB-17 là `new-logic` — không tạo ctx module, không đụng `uk.fn/fn.ctx/ffr`.
- Phase 0 hiện tại **CHỈ** là bootstrap tài liệu — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`.
- Danh sách TCTD do QTV nhập tay (không đồng bộ tự động từ NHNN, SPEC §12 mục 1 ghi rõ đây là gap P3) — Phase 2 chỉ dựng form nhập tay, không tự ý thêm tích hợp nguồn dữ liệu ngoài.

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/103/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/103/a/cf103.a.vm.ts` — pattern tham chiếu: `view/fov/001/a/fov001.a.vm.ts`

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
8. SPEC nguồn: [`fn-screen/spa/SET-CF-03/SPEC.md`](../../../../../skills/fn-screen/spa/SET-CF-03/SPEC.md)

---

## Đối chiếu SPA gốc (2026-07-28)

Đối chiếu `cf103.a.vm.ts` + `index.vue` với `spa/SET-CF-03/SPEC.md`. Modal Thêm/Sửa TCTD wire thật
đúng SPEC §12.2 (bản SPA gốc trước đó không có form add/edit nào). Rule §8.3 "Xóa TCTD không xóa
hợp đồng, chỉ đổi badge cảnh báo bên MAIN-CF-04" — đúng ý đồ nhưng thực tế **không thể xảy ra** vì
`fn-cf-004` dùng danh sách TCTD hợp lệ hardcode cục bộ riêng, độc lập hoàn toàn với `counterparties`
ở màn này (đã tự ghi rõ trong comment code cả 2 phía — chấp nhận là giới hạn mock Phase 0 đã biết,
không tính vào Thiếu).

**Thiếu:**
- `LoaiHinhDuocPhep` (SPEC §5 đánh dấu ✓ bắt buộc) không có `required` trên UI modal và không bị chặn khi Lưu — có thể lưu TCTD với mảng loại hình rỗng.
- Không có nút "Hủy" độc lập cho khối "Biên độ giao dịch" như wireframe §4 (`[Lưu] [Hủy] [→ Xem MAIN-CF-04]`) — chỉ có "Lưu biên độ", không có cách phục hồi giá trị đã gõ nếu đổi ý trước khi lưu.

**Thừa:** Không phát hiện.

**Sai lệch:** Không phát hiện đáng kể.

---

## Ghi chú hoàn tất module CF (pilot)

Đây là màn thứ 7/7 của module pilot CF. Sau khi user xác nhận GATE cho cả 7 màn (`fn-cf-001`…`004`,
`fn-cf-101`…`103`), Phase 2 Coder có thể bắt đầu theo đúng thứ tự ưu tiên MVP (P0 trước: `fn-cf-001`,
`fn-cf-002`, `fn-cf-101`, `fn-cf-102`; P1: `fn-cf-003`; P2: `fn-cf-004`, `fn-cf-103`).
