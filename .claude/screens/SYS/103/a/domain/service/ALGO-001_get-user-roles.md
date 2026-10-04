# ALGO-001 — getUserRoles

**Service:** UserManagementService
**File:** domain/service/ALGO-001_get-user-roles.md
**Screen:** SYS-103

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| userId | string | URL param / current session | required, UUID format |

## Output

```typescript
interface UserRoles {
    userId: string;
    roles: RoleVO[];              // direct role assignments
    permissions: PermissionVO[];   // direct user-level permissions
    effectivePermissions: PermissionVO[];  // merged from roles + direct
    lastLogin: string | null;     // ISO timestamp
    sessionCount: number;         // active sessions
}
```

## Algorithm

```
FUNCTION getUserRoles(input: { userId: string }): UserRoles

1. VALIDATE input.userId:
   1a. IF userId is null or empty
         THEN throw ValidationError("userId is required")
   1b. IF userId not UUID format
         THEN throw ValidationError("userId must be UUID")

2. LOAD user from identity store:
   2a. SELECT * FROM users WHERE id = input.userId
   2b. IF user NOT FOUND
         THEN throw EntityNotFoundError("User", input.userId)

3. LOAD user roles:
   3a. SELECT role.* FROM user_roles ur
         JOIN roles role ON ur.role_id = role.id
         WHERE ur.user_id = input.userId
   3b. roles = map to RoleVO[]

4. EXPAND permissions from roles:
   4a. SELECT DISTINCT p.* FROM role_permissions rp
         JOIN permissions p ON rp.permission_id = p.id
         WHERE rp.role_id IN (SELECT role_id FROM user_roles WHERE user_id = input.userId)
   4b. rolePermissions = map to PermissionVO[]

5. LOAD direct user permissions:
   5a. SELECT p.* FROM user_permissions up
         JOIN permissions p ON up.permission_id = p.id
         WHERE up.user_id = input.userId
   5b. directPermissions = map to PermissionVO[]

6. MERGE effectivePermissions:
   6a. effectivePermissions = UNION(rolePermissions, directPermissions)
   6b. IF duplicate permission_id → keep higher level (EDIT > VIEW > NONE)
   6c. Sort by permission category then name

7. LOAD session metadata:
   7a. SELECT MAX(last_login) as lastLogin, COUNT(*) as sessionCount
         FROM user_sessions
         WHERE user_id = input.userId AND status = 'ACTIVE'

8. RETURN UserRoles {
         userId, roles, permissions: directPermissions,
         effectivePermissions, lastLogin, sessionCount
     }
```

## Edge Cases

| Case | Handling |
|---|---|
| User has no roles | roles = [], effectivePermissions = directPermissions only |
| User has no direct permissions | permissions = [], effectivePermissions = rolePermissions |
| User not found | EntityNotFoundError |
| Multiple sessions | sessionCount = all ACTIVE sessions |
| lastLogin = null | Never logged in |

## Invariants

```
INV-001: effectivePermissions = permissions(rolePermissions) UNION permissions(directPermissions)
INV-002: INV-002: ∀ effectivePermission: level ∈ {NONE, VIEW, EDIT}
INV-003: roles ⊆ {KTT, CFO, GD, QTV}
INV-004: effectivePermissions is deduplicated and sorted
```

## Data Lineage

```
Input:  SYS-103 screen load / drill-down
Source: identity store (users, roles, permissions tables)
Output: UserRoles → SYS-103 display
```
