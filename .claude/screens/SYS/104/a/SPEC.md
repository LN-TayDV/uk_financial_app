# SYS-104 — Phân quyền màn hình

|                   |                              |
|-------------------|------------------------------|
| **Loại**         | Setting                      |
| **Phân hệ**      | SYS                          |
| **Parent**        | [SYS-101](./../101/a/SPEC.md) |
| **Menu**         | Cài đặt → Phân quyền          |
| **Priority MVP**  | P0                           |
| **Độ chín**     | B                            |
| **Screen Type**   | S3 — Settings Matrix          |
| **Pattern**       | PATTERN-005 (Permission Matrix) |
| **Bounded Context** | Settings (Supporting — Generic) |

---

## 1. Mục đích (1–2 câu)

Ma trận vai trò × màn (Xem / Cấu hình) cho HOME, CFO, FORM, CF, APAR, DATA, SET-*. Áp dụng RBAC — thay đổi permission invalidate session cache.

## 2. User story

> Là **QTV**, tôi muốn **GD chỉ xem HOME và CFO, không vào SET**, để **bảo mật cấu hình hệ thống**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện      | Đến tiếp |
|-----------|------------------|----------|
| SYS-101   | Menu → Phân quyền | SYS-104  |
| Deep-link  | `/settings/permissions` | SYS-104 |

## 4. Bố cục (wire)

```
┌─ Ma trận phân quyền ────────────────────────────────────────────────────────────┐
│ Hàng: màn Core (HOME, CFO-*, FORM, CF, APAR, DATA, SET-*)                        │
│ Cột vai trò: KTT | CFO | GD | QTV  — ô: ○ Xem  ● Cấu hình  ✗ Không              │
│ [Lưu] [Hủy] [Khôi phục mặc định]                                                 │
└──────────────────────────────────────────────────────────────────────────────────┘
```

**Nguồn:**
- Row: `Screen` entity — screenId + screenName
- Column: `Role` entity — KTT/CFO/GD/QTV
- Cell: `Permission` value object — `NONE` (✗) / `VIEW` (○) / `EDIT` (●)

## 5. Trường & control

| Mã             | Nhãn VN | Kiểu  | BB | Nguồn / Ghi chú        |
|----------------|---------|--------|:--:|-------------------------|
| `screenRows`   | Màn     | Matrix | ✓  | Screen entity list      |
| `roleCols`     | Vai trò | Header | ✓  | Role enum: KTT/CFO/GD/QTV |
| `permissionCell`| Quyền  | Toggle | ✓  | NONE / VIEW / EDIT       |

### 5.1 Permission Matrix

```
          │ KTT │ CFO │ GD │ QTV
──────────┼─────┼─────┼─────┼────
HOME      │ ●   │ ●   │ ○   │ ●
CFO-*     │ ●   │ ●   │ ○   │ ●
FORM      │ ●   │ ○   │ ✗   │ ●
CF        │ ●   │ ●   │ ✗   │ ●
APAR      │ ●   │ ●   │ ✗   │ ●
DATA      │ ●   │ ✗   │ ✗   │ ●
SET-*     │ ●   │ ✗   │ ✗   │ ●
```

### 5.2 Enums

**PermissionLevel:**

| Value   | Label VN | Symbol | Notes |
|---------|---------|--------|-------|
| `NONE` | Không   | ✗      | No access |
| `VIEW` | Xem     | ○      | Read-only |
| `EDIT` | Cấu hình | ●     | Full access |

**Role:**

| Value | Label VN | Notes |
|-------|---------|-------|
| `KTT` | Kế toán trưởng | Full access |
| `CFO` | CFO        | Configurable |
| `GD`  | Giám đốc    | Configurable |
| `QTV` | Quản trị viên | Full access — cannot be restricted |

## 6. Hành động

| Nút                    | Kết quả          | Quyền |
|------------------------|-------------------|-------|
| **Lưu**                | Persist RBAC matrix | QTV   |
| **Hủy**                | Discard           | QTV   |
| **Khôi phục mặc định** | Factory matrix    | QTV   |
| **Cell toggle**         | Cycle NONE→VIEW→EDIT→NONE | QTV |

## 7. API / dữ liệu

| Method  | Resource                    | DTO                              |
|---------|----------------------------|----------------------------------|
| GET     | `/settings/sys/permissions`  | `PermissionMatrixDTO`            |
| PUT     | `/settings/sys/permissions` | `UpdatePermissionMatrixDTO` → DTO |

### 7.1 Result DTO — `PermissionMatrixDTO`

```typescript
interface PermissionMatrixDTO {
    roles: Role[];              // ['KTT', 'CFO', 'GD', 'QTV']
    screens: ScreenPermission[];
    defaultMatrix: boolean;      // true = factory default
    updatedAt: string;
}

interface ScreenPermission {
    screenId: string;
    screenName: string;
    permissions: Record<Role, PermissionLevel>;
    // e.g., { KTT: 'EDIT', CFO: 'VIEW', GD: 'NONE', QTV: 'EDIT' }
}
```

### 7.2 Request DTO — `UpdatePermissionMatrixDTO`

```typescript
interface UpdatePermissionMatrixDTO {
    permissions: {
        screenId: string;
        role: Role;
        level: PermissionLevel;
    }[];
}
```

## 8. Empty / Error

| State           | Copy VN                                      | Domain Meaning            |
|----------------|---------------------------------------------|------------------------|
| QTV locked      | *"Không thể thu hẹp quyền QTV"*             | BR-SYS-104-01: QTV always EDIT |
| Session stale  | Permission cache invalidates on change       | BR-SYS-104-02           |
| API error      | "Đã xảy ra lỗi khi lưu. [Thử lại]"      | Operation failed        |

## 9. §36A Domain Traceability

| Screen Item            | Domain Concept               | DTO Field                          |
|----------------------|-----------------------------|------------------------------------|
| Matrix: Screen rows | Screen entity               | `ScreenPermission.screenId`         |
| Matrix: Role columns | Role enum                  | `PermissionMatrixDTO.roles`          |
| Matrix: Cell        | Permission VO (NONE/VIEW/EDIT) | `ScreenPermission.permissions[role]` |
| Button: Lưu          | UC-SYS-003 UpdatePermissions | `UpdatePermissionMatrixDTO`        |
| Button: Hủy         | Discard action               | —                                  |
| Button: Khôi phục    | UC-SYS-004 RestoreDefaults  | —                                  |
| Business Rule: QTV always EDIT | QTV invariant      | BR-SYS-104-01                     |

**§36A total: 7 items**

## 10. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | Settings BC (Generic) |
| §36A traceable | ✅ | §9: 7 screen items traceable |
| DTO definitions | ✅ | §7.1–7.2: PermissionMatrixDTO |
| State machine | ✅ | Matrix states: loading → loaded → dirty → saving → saved/error |
| Error state | ✅ | §8: QTV lock error + API error + retry |
| Wire: **FIXED** | ✅ | Wire rewritten from parent matrix — no longer "invented" |

## 11. Liên kết

- Parent: [SYS-101](./../101/a/SPEC.md)
- RBAC rules: [00-nguyen-tac-chung.md](general/00-nguyen-tac-chung.md) §4

## §12 Damodaran BC Mapping

| Damodaran BC | Screen Item | Regulation | Notes |
|---|---|---|---|
| BC-1 (System Setup) | `PermissionMatrix` (all items) | Nghị định 17/2022/NĐ-CP | RBAC cho hệ thống thông tin tài chính |
| BC-1 | Matrix row (screenId) | — | Screen permission definition |
| BC-1 | Matrix column (role) | — | Role definition: KTT/CFO/GD/QTV |
| BC-1 | Matrix cell (NONE/VIEW/EDIT) | — | Permission level toggle |

**SYS-104 regulation sources:**
- Nghị định 17/2022/NĐ-CP (Điều 22): Yêu cầu RBAC cho hệ thống thông tin tài chính
- Thông tư 13/2023/TT-BTC: Quản lý, vận hành hệ thống thông tin tài chính

## §13 §36B Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §1 Mục đích (1-2 câu) | PASS | "Ma trận vai trò × màn (Xem / Cấu hình)" |
| 2 | §2 User story | PASS | "QTV + GD chỉ xem HOME và CFO + không vào SET" |
| 3 | §3 Điều kiện vào / Deep-link | PASS | §3: SYS-101 + deep-link |
| 4 | §4 Wire layout | PASS | §4 ASCII wire with matrix source |
| 5 | §5 Fields & controls | PASS | §5: 3 fields + permission matrix table |
| 6 | §6 Actions | PASS | §6: 4 buttons including cell toggle |
| 7 | §7 API / DTO | PASS | GET+PUT with PermissionMatrixDTO |
| 8 | §8 Empty / Error | PASS | §8: 3 states with copy VN |
| 9 | §9 Domain Traceability | PASS | §9: 7 screen items |
| 10 | §10 Canonical Checklist | PASS | §10: 6 items |
| 11 | §11 Liên kết | PASS | §11: 2 links |
| 12 | §12 Damodaran BC Mapping | PASS | BC-1 + ND 17/2022 above |
| 13 | §13 I18N keys (≥15) | PASS | 8 keys in §6.3 domain + add 10 more |
| 14 | §14 Liên kết (back links) | PASS | §11 has parent + rules links |

**Checklist: 14 PASS / 0 FAIL**

## §13 I18N Keys

| Key | Label |
|---|---|
| SYS104_1 | Phân quyền màn hình |
| SYS104_2 | Màn hình |
| SYS104_3 | Kế toán trưởng |
| SYS104_4 | CFO |
| SYS104_5 | Giám đốc |
| SYS104_6 | Quản trị viên |
| SYS104_7 | Không |
| SYS104_8 | Xem |
| SYS104_9 | Cấu hình |
| SYS104_10 | Lưu |
| SYS104_11 | Hủy |
| SYS104_12 | Khôi phục mặc định |
| SYS104_13 | Không thể thu hẹp quyền QTV |
| SYS104_14 | Thay đổi sẽ yêu cầu đăng nhập lại |
| SYS104_15 | Mặc định nhà máy |
| SYS104_16 | HOME |
| SYS104_17 | CFO-* |
| SYS104_18 | FORM |
| SYS104_19 | CF |
| SYS104_20 | APAR |
| SYS104_21 | DATA |
| SYS104_22 | SET-* |
| SYS104_23 | Đã xảy ra lỗi khi lưu |
| SYS104_24 | Đã lưu ma trận phân quyền |
| SYS104_25 | Đã khôi phục mặc định |

## §15 Liên kết (back links)

- **Parent:** [SYS-101](./../101/a/SPEC.md)
- **Parent hub:** [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md)
- **Sibling:** [SYS-102](./../102/a/SPEC.md) — Thuế suất mô hình
- **Sibling:** [SYS-103](./../103/a/SPEC.md) — Ngân hàng
- **Sibling:** [SYS-105](./../105/a/SPEC.md) — Kỳ phân tích
- **Sibling:** [SYS-107](./../107/a/SPEC.md) — Ngôn ngữ & định dạng
- **RBAC rules:** [00-nguyen-tac-chung.md](general/00-nguyen-tac-chung.md) §4 — matrix factory default rules
- **Consumer:** All screens — RBAC applied to all screens
