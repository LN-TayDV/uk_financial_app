# fn-sys-103 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/SET-SYS-03/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-03/SPEC.md)

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-sys-103` |
| Tên | Tài khoản ngân hàng (nguồn thanh khoản) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/103/a/` |
| ScreenModel (VM, dự kiến) | `sys103.a.vm.ts` |
| Portfolio | **MERGE stub** → `fn-cf-101` (đã `fe-built`, CRUD đầy đủ) |

**Nghiệp vụ tóm tắt:** Điểm vào cấu hình thanh khoản — link tới `fn-cf-101` chi tiết + chọn TK
mặc định hiển thị trên `fn-cf-001`. **Không** CRUD tài khoản ở màn này.

## 1.3 Bố cục UI

```
┌─ Ngân hàng — nguồn thanh khoản ──────────────────────────────────────────────────┐
│ [Mở cấu hình chi tiết SET-CF-01]                                                 │
│ Tài khoản hiển thị mặc định trên CF-01: [VCB 1234… ▼]                            │
│ [Lưu] [Hủy]                                                                      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

→ ScreenModel state (Phase 2): `mockAccountOptions[]` (riêng, độc lập `fn-cf-101`),
`taiKhoanMacDinh`.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock danh sách TK hard-code trong sys103.a.vm.ts (độc lập với mock fn-cf-101)
[Chọn TK mặc định] → cập nhật client-side
[Lưu] → ghi mock state cục bộ
[Hủy] → khôi phục lựa chọn ban đầu
[Mở cấu hình chi tiết] → router.push tới route thật của fn-cf-101 (đã tồn tại)
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| ID | Method | Path | Nghiệp vụ | Trạng thái |
|----|--------|------|-----------|------------|
| 01 | GET/PUT | `/settings/sys/bank-default` | Đọc/lưu TK mặc định hiển thị CF-01 | Chưa tồn tại — new-logic |
| 02 | GET | `/settings/cf/accounts` (read-only, tham chiếu) | Danh sách TK cho dropdown | Chưa tồn tại (mock riêng ở Phase 0/2) |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE, mock danh sách TK **độc lập**
với mock của `fn-cf-101` (không share state runtime ở Phase 0/2 — chỉ khi có API thật hai màn mới
đọc chung 1 nguồn).

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method (dự kiến) | API |
|----------|-------------------------------|-----|
| Chọn TK mặc định | `selectDefaultAccount(id)` | Cập nhật `taiKhoanMacDinh` client-side |
| Lưu | `saveBankDefault()` | Ghi mock state |
| Hủy | `cancelEdit()` | Reset `taiKhoanMacDinh` về ban đầu |
| Mở cấu hình chi tiết | `openCf101()` | `router.push('/view/cf/101/a')` (route thật) |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/sys/103/a/index.vue`, `view/sys/103/a/sys103.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
# Chưa có task Gradle riêng — Phase 4: kiểm tra render theo test-matrix.md
```

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- **Không dựng lại CRUD** — đây là MERGE stub, chỉ 1 dropdown + 1 link (SPEC §12 mục 1 đã xác nhận).
- Link "Mở cấu hình chi tiết" trỏ route thật của `fn-cf-101` (đã `fe-built`).
- Không đăng ký `ProgramsManager` (Phase 2 riêng).

---

# Phần 2 — Chi tiết từng API (dự kiến)

## API-01: GET/PUT /settings/sys/bank-default

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | Đọc/lưu TK mặc định hiển thị trên `fn-cf-001` |
| Trạng thái | Chưa tồn tại — Phase 0 dùng mock local state |

*(API-02 tương tự — xem §1.5.)*

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `sys103.a.vm.ts` (mock dropdown + link) | TM-01-*, TM-02-* (test-matrix.md) |

## 3.3 Checklist E2E

- [ ] Load màn — dropdown TK mặc định hiển thị đúng mock list
- [ ] Lưu/Hủy hoạt động đúng trên mock state
- [ ] Link "Mở cấu hình chi tiết" navigate đúng tới `fn-cf-101`
- [ ] Test PASS (FE-only)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS (FE-only)
```
