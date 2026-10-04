# SYS-104 — Domain Design

**Screen:** SYS-104 — Ma trận phân quyền màn hình
**Bounded Context:** Identity & Access (Core — RBAC Service)
**Damodaran Refs:** BC-1 (System Setup)

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `MaTranQuyen` | Ma trận vai trò × màn |
| `VaiTro` | Vai trò: KTT, CFO, GD, QTV |
| `QuyenXem` | Quyền VIEW (○) |
| `QuyenCauHinh` | Quyền EDIT (●) |
| `KhongQuyen` | NONE (✗) |

### UC-SYS-003: Edit Permission Matrix
**Actor:** QTV
**Flow:** Load matrix → toggle cells → save

### UC-SYS-004: Restore Default Matrix
**Flow:** Reset về default template

## Business Rules

| Rule | Constraint | BC |
|------|-----------|-----|
| BR-SYS-104-01 | QTV luôn EDIT mọi màn — không thể thu hẹp | BC-1 |
| BR-SYS-104-02 | Thay đổi permission → invalidate session cache toàn hệ thống | BC-1 |

## API Contract

```typescript
enum VaiTro {
  KTT = 1,     // Kế toán trưởng
  CFO = 2,
  GD = 3,      // Giám đốc
  QTV = 4,     // Quản trị viên
}

enum PermissionLevel {
  None = 0,
  View = 1,
  Edit = 2,
}

interface ScreenPermission {
  screenId: string;
  screenName: string;
  permissions: Record<VaiTro, PermissionLevel>;
}

interface PermissionMatrixDTO {
  roles: VaiTro[];
  screens: ScreenPermission[];
  defaultMatrix: boolean;
  updatedAt: string;
}

interface UpdatePermissionMatrixDTO {
  permissions: {
    screenId: string;
    role: VaiTro;
    level: PermissionLevel;
  }[];
}
```

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/settings/sys/permissions` | `PermissionMatrixDTO` |
| PUT | `/settings/sys/permissions` | `UpdatePermissionMatrixDTO` → `PermissionMatrixDTO` |
| POST | `/settings/sys/permissions/restore-defaults` | → `PermissionMatrixDTO` |