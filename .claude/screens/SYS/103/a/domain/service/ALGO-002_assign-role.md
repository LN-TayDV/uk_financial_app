# ALGO-002 — assignRole

**Service:** UserManagementService
**File:** domain/service/ALGO-002_assign-role.md
**Screen:** SYS-103

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| userId | string | form / current session | required, UUID format |
| roleId | string | form dropdown | required, must exist |
| assignedBy | string | current session user | required, UUID format |

## Output

```typescript
interface AssignResult {
    userId: string;
    roleId: string;
    assignedAt: string;             // ISO timestamp
    permissionsAdded: PermissionVO[];  // permissions granted by this role
    validationErrors: string[];     // [] if success
}
```

## Algorithm

```
FUNCTION assignRole(input: { userId, roleId, assignedBy }): AssignResult

1. VALIDATE input:
   1a. IF userId is null/empty THEN throw ValidationError("userId is required")
   1b. IF roleId is null/empty THEN throw ValidationError("roleId is required")
   1c. IF assignedBy is null/empty THEN throw ValidationError("assignedBy is required")

2. VALIDATE user exists:
   2a. SELECT * FROM users WHERE id = input.userId
   2b. IF NOT FOUND
         THEN RETURN AssignResult {
                   validationErrors: ["User not found"],
                   permissionsAdded: [], ...
               }
         AND STOP

3. VALIDATE role exists:
   3a. SELECT * FROM roles WHERE id = input.roleId
   3b. IF NOT FOUND
         THEN RETURN AssignResult {
                   validationErrors: ["Role not found"],
                   permissionsAdded: [], ...
               }
         AND STOP

4. CHECK for existing assignment (prevent duplicate):
   4a. SELECT * FROM user_roles
         WHERE user_id = input.userId AND role_id = input.roleId
   4b. IF EXISTS
         THEN RETURN AssignResult {
                   validationErrors: ["Role already assigned to this user"],
                   permissionsAdded: [], ...
               }
         AND STOP

5. CHECK for permission conflicts:
   5a. Load user's current effectivePermissions
   5b. Load role's permissions
   5c. IF any role permission conflicts with existing (e.g., EDIT vs NONE)
         THEN log warning (do not block assignment)
         NOTE: SYS-104 invariant QTV always EDIT is enforced at matrix level

6. ASSIGN role:
   6a. INSERT INTO user_roles (user_id, role_id, assigned_by, assigned_at)
         VALUES (input.userId, input.roleId, input.assignedBy, NOW())
   6b. Get auto-generated assignment record ID

7. LOAD permissions added:
   7a. SELECT p.* FROM role_permissions rp
         JOIN permissions p ON rp.permission_id = p.id
         WHERE rp.role_id = input.roleId
   7b. permissionsAdded = map to PermissionVO[]

8. PUBLISH domain event:
   8a. Publish UserRoleAssigned(userId, roleId, assignedBy, assignedAt)

9. RETURN AssignResult {
         userId, roleId, assignedAt, permissionsAdded, validationErrors: []
     }
```

## Edge Cases

| Case | Handling |
|---|---|
| User already has this role | Return validationErrors: ["Role already assigned"] |
| Role does not exist | Return validationErrors: ["Role not found"] |
| Permission conflict | Assign anyway, log warning (matrix-level conflict) |
| User not found | Return validationErrors: ["User not found"] |
| No permissions on role | permissionsAdded = [] — valid scenario |

## Invariants

```
INV-001: userId and roleId must reference existing entities
INV-002: No duplicate user_role records (userId, roleId) UNIQUE
INV-003: assignedAt = NOW() at assignment time
INV-004: permissionsAdded ⊆ permissions(roleId)
INV-005: validationErrors = [] iff all validations pass
```

## Data Lineage

```
Input:  SYS-103 role assignment form
Source: identity store (users, roles, permissions tables)
Output: AssignResult → SYS-103 confirmation
Event:  UserRoleAssigned → identity audit log
```
