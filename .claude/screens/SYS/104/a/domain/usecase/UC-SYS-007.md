# UC-SYS-007: ViewPermissionMatrix

> **Screen**: SYS-104
> **Bounded Context**: Data Governance — Access Control
> **Actor**: QTV, KTT
> **Trigger**: Open SYS-104 screen from SET-001

## Use Case Description

The actor views the permission matrix showing all system roles (CFO, KTT, QTV, GD, Portfolio Manager, Investor) and their access rights to each screen and function, enabling access control review.

## Precondition

User has admin permission.

## Postcondition

Permission matrix displayed with roles and their permissions.

## Flow

### Main Flow
1. User navigates to SET-001 and selects SYS-104.
2. System loads all Role entities and their associated Permission assignments.
3. System constructs the permission matrix table with roles as rows and screens/functions as columns.
4. System displays each intersection cell as: Full Access, Read-Only, No Access, or Conditional.
5. System renders the matrix in read-only mode.

### Alternative Flows
- **AF-1**: New role has been created but not yet configured → System displays the role row with all cells marked as No Access, with an Edit action available.
- **AF-2**: Conditional permissions exist → System shows the condition tooltip on hover.

### Exception Flows
- **EF-1**: User lacks admin permission → System denies access and displays an authorization error.

## Domain Events Emitted

| Event | When |
|---|---|
| PermissionMatrixViewed | When SYS-104 screen is loaded |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SYS-002 | Related: permission changes may affect which users can update SYS settings |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SYS-020 | PermissionMatrix must include all defined roles: CFO, KTT, QTV, GD, Portfolio Manager, Investor |
| BR-SYS-021 | QTV role must always have Full Access to SYS-104 |
| BR-SYS-022 | No role may grant permissions beyond its own scope (principle of least privilege) |
| BR-SYS-023 | Conditional permissions must document the triggering condition |

## Notes

The permission matrix is a read-only view in this use case. Editing of permissions is handled through a separate administration workflow (outside SYS-104 scope).
