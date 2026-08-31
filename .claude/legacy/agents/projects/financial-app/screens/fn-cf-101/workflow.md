# fn-cf-101 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/SET-CF-01/SPEC.md`](../../../../../skills/fn-screen/spa/SET-CF-01/SPEC.md)

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-cf-101` |
| Tên | Cấu hình Nguồn dữ liệu Dòng tiền |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/101/a/` |
| ScreenModel (VM, dự kiến) | `cf101.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Liên kết tài khoản ngân hàng (API/ánh xạ TK kế toán) — bắt buộc cấu hình
trước khi `fn-cf-001` (Bảng điều khiển Dòng tiền) có dữ liệu để hiển thị. KTT/QTV thêm/sửa/xóa
tài khoản, kiểm tra kết nối API (mock), ánh xạ sang TK kế toán (1111/1121...).

## 1.3 Bố cục UI

```
┌─ Danh sách tài khoản liên kết ─────────────────────────────────────────────┐
│ NH | Số TK | TK KT | Trạng thái | Đồng bộ cuối | [Sửa][Xóa]                │
├──────────────────────────────────────────────────────────────────────────────┤
│ Form thêm/sửa: Ngân hàng* | Số TK* | Tên chủ TK* | Mã API* | TK KT ánh xạ* │
│ [Kiểm tra kết nối] [Lưu] [Hủy]                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

→ ScreenModel state (Phase 2): `accounts[]`, `formModel{tenNganHang, soTaiKhoan, tenChuTK, maApi, taiKhoanKeToan}`, `editingId`, `connectionTestState`.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock danh sách tài khoản hard-code trong cf101.a.vm.ts
[Sửa] → nạp đúng dòng vào form (client-side)
[Xóa liên kết] → modal xác nhận → xóa dòng khỏi mock list
[Kiểm tra kết nối] → mock mô phỏng loading → thành công (không gọi API Open Banking thật)
[Lưu] → ghi đè/thêm dòng vào mock list; TenChuTK mặc định = TenDoanhNghiep (mock từ SET-SYS-01, cho phép sửa)
[Hủy] → khôi phục form ban đầu
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| ID | Method | Path | Nghiệp vụ | Trạng thái |
|----|--------|------|-----------|------------|
| 01 | GET/PUT | `/settings/cf/accounts` | Danh sách/lưu tài khoản liên kết | Chưa tồn tại — new-logic |
| 02 | POST | `/settings/cf/accounts/test-connection` | Test kết nối Open Banking | Chưa tồn tại — new-logic |
| 03 | DELETE | `/settings/cf/accounts/{id}` | Xóa liên kết | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE (giống pattern `fov001.a.vm.ts`
hiện có tại `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/fov/001/a/`), API thật sẽ nối sau khi
user duyệt thiết kế BE riêng (new-logic, ngoài phạm vi Phase 0 này). "Kiểm tra kết nối" chỉ mô
phỏng loading→thành công cố định, không thật sự có Open Banking client.

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method (dự kiến) | API |
|----------|-------------------------------|-----|
| Sửa | `editAccount(id)` | Nạp dòng vào form (client-side) |
| Xóa liên kết | `deleteAccount(id)` | Xóa khỏi mock list sau confirm modal |
| Kiểm tra kết nối | `testConnection()` | Mock loading → success (setTimeout demo) |
| Lưu | `saveAccount()` | Ghi đè/thêm dòng mock list |
| Hủy | `cancelEdit()` | Reset form về trạng thái ban đầu |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/cf/101/a/index.vue`, `view/cf/101/a/cf101.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
# Chưa có task Gradle riêng — Phase 4: kiểm tra render theo test-matrix.md
```

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- `TenChuTK` mặc định = tên doanh nghiệp (mock, tham chiếu field `SET-SYS-01.TenDoanhNghiep`), cho
  phép sửa tay (case hiếm: TK đứng tên chi nhánh/công ty con) — theo ghi nhận SPEC §12 mục 3.
- Không đăng ký `ProgramsManager` (Phase 2 riêng).

---

# Phần 2 — Chi tiết từng API (dự kiến)

## API-01: GET/PUT /settings/cf/accounts

### 1.1 Tổng quan API

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | CRUD danh sách tài khoản NH liên kết |
| Trạng thái | Chưa tồn tại — Phase 0 dùng mock local state |

*(API-02, 03 tương tự — xem §1.5.)*

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `cf101.a.vm.ts` (mock CRUD) | TM-01-*, TM-02-* (test-matrix.md) |

## 3.3 Checklist E2E

- [ ] Load màn — danh sách tài khoản hiển thị đúng
- [ ] Sửa/Xóa/Lưu/Hủy hoạt động đúng trên mock list
- [ ] Test PASS (FE-only)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS (FE-only)
```
