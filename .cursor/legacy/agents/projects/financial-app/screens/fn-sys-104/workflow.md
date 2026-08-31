# fn-sys-104 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/SET-SYS-04/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-04/SPEC.md)

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-sys-104` |
| Tên | Phân quyền màn hình |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/104/a/` |
| ScreenModel (VM, dự kiến) | `sys104.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Ma trận vai trò × màn (Xem / Cấu hình) cho 8 module Core (HOME, CFO-*,
FORM, CF, APAR, DATA, SET-*) — mock cấp module, chưa xuống 41 màn thật.

## 1.3 Bố cục UI

```
┌─ Ma trận phân quyền ────────────────────────────────────────────────────────────┐
│ Hàng: màn Core (HOME, CFO-*, FORM, CF, APAR, DATA, SET-*)                        │
│ Cột vai trò: KTT | CFO | GD | QTV  — ô: ○ Xem  ● Cấu hình  ✗ Không              │
│ [Lưu] [Hủy] [Khôi phục mặc định]                                                 │
└──────────────────────────────────────────────────────────────────────────────────┘
```

→ ScreenModel state (Phase 2): `matrix[]{module, ktt, cfo, gd, qtv}`, `originalMatrix[]` (snapshot
để Hủy), `defaultMatrix[]` (snapshot factory để Khôi phục mặc định).

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock ma trận 8 dòng theo default SPEC §5 (kèm APAR §12 mục 2)
[Đổi ô] → cập nhật client-side, chặn nếu thu hẹp quyền QTV
[Lưu] → ghi mock state
[Khôi phục mặc định] → reset toàn bộ về defaultMatrix (factory)
[Hủy] → khôi phục originalMatrix (trước khi sửa lần này)
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| ID | Method | Path | Nghiệp vụ | Trạng thái |
|----|--------|------|-----------|------------|
| 01 | GET/PUT | `/settings/sys/permissions` | Đọc/lưu ma trận phân quyền | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE. "Invalidate session permission
cache" (SPEC §8 mục 3) và RBAC runtime thật đều **chưa tồn tại** trong `uk.core` cho module này —
Phase 2 chỉ mock UI ma trận, không đụng cơ chế phân quyền thật của platform.

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method (dự kiến) | API |
|----------|-------------------------------|-----|
| Đổi ô ma trận | `updatePermission(module, role, value)` | Chặn nếu `role==='qtv'` bị thu hẹp |
| Lưu | `savePermissionMatrix()` | Ghi mock state |
| Khôi phục mặc định | `restoreDefaultMatrix()` | Reset về `defaultMatrix` |
| Hủy | `cancelEdit()` | Reset về `originalMatrix` |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/sys/104/a/index.vue`, `view/sys/104/a/sys104.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
# Chưa có task Gradle riêng — Phase 4: kiểm tra render theo test-matrix.md
```

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- Ma trận đủ 8 dòng module (gồm APAR — SPEC §12 mục 2), 4 cột vai trò.
- QTV không thể bị thu hẹp — validate + thông báo lỗi khi cố sửa.
- Không đăng ký `ProgramsManager` (Phase 2 riêng).

---

# Phần 2 — Chi tiết từng API (dự kiến)

## API-01: GET/PUT /settings/sys/permissions

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | Đọc/lưu ma trận phân quyền theo module × vai trò |
| Trạng thái | Chưa tồn tại — Phase 0 dùng mock local state |

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `sys104.a.vm.ts` (mock ma trận) | TM-01-*, TM-02-*, TM-03-* (test-matrix.md) |

## 3.3 Checklist E2E

- [ ] Load màn — ma trận 8 dòng × 4 cột hiển thị đúng default
- [ ] Đổi ô → chặn thu hẹp QTV
- [ ] Lưu/Khôi phục mặc định/Hủy hoạt động đúng trên mock state
- [ ] Test PASS (FE-only)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS (FE-only)
```
