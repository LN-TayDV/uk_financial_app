# SYS-104 — Entity Design

**Screen:** SYS-104 — Phân quyền màn hình
**Bounded Context:** SYS — System Configuration (shared platform)
**Spec:** `../SPEC.md` §5, §7
**Contract:** `uk.core/fixtures/api_registry/sys-rbac.json`

---

## Value Objects

### PermissionLevelVO (enum theo contract)

| Value | Nghĩa | Ghi chú |
|---|---|---|
| `none` | Không có quyền | Đầu chu kỳ |
| `view` | Chỉ xem | |
| `config` | Cấu hình (đọc + ghi) | Cuối chu kỳ |
| `partial` | Cấu hình một phần | **Ngoài chu kỳ** (màn `SET-*`) |
| `partial-cfo` | Cấu hình một phần, giới hạn CFO | **Ngoài chu kỳ** (màn `SET-*`) |

> ⚠ Domain cũ dùng `NONE | VIEW | EDIT` → **sai với contract**. Đã sửa theo `sys-rbac.json`.

### RbacRowVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| screen | string | required, unique | Nhóm màn hình (HOME, CFO-*, SET-*…) | `matrix[].screen` |
| KTT | PermissionLevelVO | required | Quyền của Kế toán trưởng | `matrix[].KTT` |
| CFO | PermissionLevelVO | required | Quyền của CFO | `matrix[].CFO` |
| GD | PermissionLevelVO | required | Quyền của Giám đốc | `matrix[].GD` |
| QTV | PermissionLevelVO | **luôn `config`**, không sửa (BR-SYS104-01) | Quyền của Quản trị viên | `matrix[].QTV` |

### RbacMatrixVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| roles | string[] | required, ≥ 1 | Danh sách vai trò | `roles[]` |
| matrix | RbacRowVO[] | required, ≥ 1 dòng | Ma trận quyền | `matrix[]` |

---

## Entity (Aggregate Root)

### PermissionMatrix

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| matrixId | string | PK, cố định `'default'` | Định danh singleton | system |
| roles | string[] | required | Vai trò hệ thống | contract |
| rows | RbacRowVO[] | required | Ma trận quyền | contract |
| updatedAt | string | read-only | Thời điểm sửa | system (chưa có trong contract) |
| updatedBy | string | read-only | Người sửa | system (chưa có trong contract) |

**Invariants**
- Ô của vai trò `QTV` luôn bằng `config` — BR-SYS104-01 (fixture: `ERR_QTV_SELF_LOCK`).
- Chu kỳ ô quyền: `none → view → config` — BR-SYS104-04.
- Nhóm `HOME` luôn `view` cho mọi vai trò — BR-SYS104-05.
- Mức `partial` / `partial-cfo` nằm ngoài chu kỳ → khi sửa ô khác phải giữ nguyên.

---

## DTOs (SPEC §7 — contract thật)

### Response DTO

| DTO | Fields | Source |
|---|---|---|
| `RbacResponse` | sourceClass, source, how, roles[], matrix[], links | `GET /api/v1/sys/rbac` |

### Request DTO

| DTO | Fields | Usage |
|---|---|---|
| `RbacUpdateRequest` | matrix[] | `PUT /api/v1/sys/rbac` |

> ⚠ `PUT` là fixture passthrough (overlay in-memory, không persist, không validate) — GAP-01.
> ⚠ **Không có endpoint invalidate session** → sau khi lưu, UI chỉ **cảnh báo** người dùng
> đăng nhập lại (BR-SYS104-02 **UNVERIFIED**, GAP-07).

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|---|---|---|
| `ERROR` (load) | "Đã xảy ra lỗi. [Thử lại]" | `GET` thất bại |
| `ERROR` (save) | "Không lưu được ma trận phân quyền." | `PUT` thất bại |
| sau khi lưu | "Các phiên đang mở cần đăng nhập lại để áp dụng quyền mới." | BR-SYS104-02 — **chưa có endpoint** (GAP-07) |
| hint | "Cột QTV luôn ở mức Cấu hình và không thể sửa." | BR-SYS104-01 |

---

## Data Source

- **Ma trận:** `GET /api/v1/sys/rbac` → `roles[]` + `matrix[]`.
- **BC Reference:** — (hạ tầng truy cập, không thuộc bài toán Damodaran).
- **Consumed by:** RBAC runtime — mọi màn hình kiểm tra `(role, screenGroup) → level`.
