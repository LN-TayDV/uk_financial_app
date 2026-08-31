# Screen: fn-cf-101 — Cấu hình Nguồn dữ liệu Dòng tiền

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
| Screen ID | `fn-cf-101` |
| Mock SPA nguồn | [`fn-screen/spa/SET-CF-01/SPEC.md`](../../../../../skills/fn-screen/spa/SET-CF-01/SPEC.md) (FIN027) |
| Screen name | Cấu hình Nguồn dữ liệu Dòng tiền |
| Module CF | 5/7 (pilot, Setting 1/3) — parent [`fn-screen/spa/CF/README.md`](../../../../../skills/fn-screen/spa/CF/README.md) |
| Folder | `fn-cf-101/` |
| Status | **planned-fe-only** (Phase 0 xong, BA đã soạn — chờ GATE user, chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/101/a/` |
| VM chính (dự kiến) | `cf101.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../framework/process/bareme.md) |

**Lý do đánh số `101`:** khối Setting của module CF đánh `101`–`103` theo đúng thứ tự `SET-CF-01`…`03`
trong mock SPA; offset +100 so với khối Main (`001`–`004`) để 2 khối không đụng số khi module `cf`
sau này có thêm màn Main mới (`005`+).

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Liên kết tài khoản ngân hàng thật (Open Banking API) là `new-logic` — không tạo ctx module, không đụng `uk.fn/fn.ctx/ffr`.
- Phase 0 hiện tại **CHỈ** là bootstrap tài liệu — KHÔNG viết `index.vue`/`*.vm.ts`/`*Test.java`, KHÔNG sửa `ProgramsManager`.
- Trường `MaAPI` (Password) là placeholder UI cho Open Banking — Phase 2 chỉ dựng input password, **không** implement kết nối API ngân hàng thật.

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/101/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/101/a/cf101.a.vm.ts` — pattern tham chiếu: `view/fov/001/a/fov001.a.vm.ts`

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
8. SPEC nguồn: [`fn-screen/spa/SET-CF-01/SPEC.md`](../../../../../skills/fn-screen/spa/SET-CF-01/SPEC.md)

---

## Đối chiếu SPA gốc (2026-07-28)

Đối chiếu `cf101.a.vm.ts` + `index.vue` với `spa/SET-CF-01/SPEC.md`. CRUD 5 nút (Thêm/Sửa/Xóa/Kiểm
tra kết nối/Lưu/Hủy) đều wire thật — đúng yêu cầu sửa ở SPEC §12.2 (bản SPA gốc trước đó 0 script).
`TenChuTK` mặc định = tên doanh nghiệp — đúng quyết định SPEC §12.3.

**Thiếu:**
- 3/5 field bắt buộc theo SPEC §5 (`TenChuTK`, `MaAPI`, `TaiKhoanKeToan` đều đánh dấu ✓ BB) không được đánh dấu `required` trên UI và không bị chặn khi Lưu — `saveAccount()` chỉ validate `tenNganHang` + `soTaiKhoan`.
- `SoTaiKhoan` chỉ giới hạn `maxLength=20` (đúng biên trên của SPEC "10–20 số") nhưng không có ràng buộc tối thiểu 10 ký tự hoặc chỉ-số, có thể lưu số tài khoản 1 ký tự.

**Thừa:** Không phát hiện.

**Sai lệch:** Không phát hiện đáng kể.
