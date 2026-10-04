# SYS-104 — Entity Design

**Screen:** Phân quyền màn hình
**Bounded Context:** Settings (Supporting — Generic / RBAC)
**Spec:** `../SPEC.md` §5, §7

---

## Entities

### ScreenPermission (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| screenId | string | PK | Mã màn hình | system |
| screenName | string | required | Tên màn hình | screen registry |
| permissions | Record<Role, PermissionLevel> | required | Ma trận quyền per role | UI matrix |

### PermissionMatrix (View Model)

| Field | Type | Description | Source |
|---|---|---|---|
| roles | Role[] | Danh sách vai trò | Role enum |
| screens | ScreenPermission[] | Danh sách màn × quyền | Permission matrix |
| defaultMatrix | boolean | true = factory default | system |

---

## Value Objects

### RoleVO

| Field | Type | Description | Notes |
|---|---|---|---|
| value | RoleEnum | Mã vai trò | KTT/CFO/GD/QTV |
| label | string | Tên hiển thị | i18n |

### PermissionLevelVO

| Field | Type | Description | Notes |
|---|---|---|---|
| value | PermissionLevelEnum | Mức quyền | NONE/VIEW/EDIT |
| symbol | string | Biểu tượng | ✗/○/● |

---

## Enums

### RoleEnum

| Value | i18n | Description |
|---|---|---|
| KTT | Kế toán trưởng | Full access |
| CFO | CFO | Configurable |
| GD | Giám đốc | Configurable |
| QTV | Quản trị viên | Full access — cannot be restricted |

### PermissionLevelEnum

| Value | i18n | Symbol | Description |
|---|---|---|---|
| NONE | Không | ✗ | No access |
| VIEW | Xem | ○ | Read-only |
| EDIT | Cau hinh | ● | Full access |

---

## Relationships

```
PermissionMatrix (aggregate root)
  1──n ScreenPermission
        └── permissions: Record<Role, PermissionLevel>
  1──n RoleVO
  1──n PermissionLevelVO
```

---

## DTOs (from SPEC.md §7)

| DTO | Fields | Source |
|---|---|---|
| `PermissionMatrixDTO` | roles[], screens[], defaultMatrix, updatedAt | GET /settings/sys/permissions |
| `UpdatePermissionMatrixDTO` | permissions[] {screenId, role, level} | PUT /settings/sys/permissions |

---

## Business Rules

| Rule ID | Description | Constraint |
|---|---|---|
| BR-SYS-104-01 | QTV always EDIT | QTV permission cannot be reduced below EDIT |
| BR-SYS-104-02 | Session cache invalidates on change | RBAC change requires session re-auth |

---

## Default Permission Matrix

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

---

## Data Source

- **Persistence:** System-level RBAC matrix
- **BC Reference:** RBAC — cross-cutting concern
- **Side effect:** Session cache invalidation on save
