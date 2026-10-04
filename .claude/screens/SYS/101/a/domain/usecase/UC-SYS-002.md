# UC-SYS-002: UpdateGeneralSettings

> **Screen**: SYS-101
> **Bounded Context**: Data Governance (Supporting — Transaction Script)
> **Actor**: KTT, QTV
> **Trigger**: Click Edit on SYS-101

## Use Case Description

The actor updates company profile information and accounting regime settings. System validates tax ID format, industry code format, and saves changes with audit trail.

## Precondition

User has admin permission; valid data provided.

## Postcondition

Company settings updated; audit log entry created; affected screens reflect changes.

## Flow

### Main Flow
1. User clicks Edit on SYS-101.
2. System unlocks all editable fields for company profile, accounting regime, and entity type.
3. User modifies the desired fields.
4. User clicks Save.
5. System validates all input fields against business rules (BR-SYS-001 through BR-SYS-005).
6. System updates the Company entity in the database.
7. System creates an audit log entry recording the changed fields, old values, new values, and actor identity.
8. System displays a success notification.
9. System refreshes the form to read-only state with updated values.

### Alternative Flows
- **AF-1**: User clicks Cancel → System discards all changes and returns to read-only view with original values.

### Exception Flows
- **EF-1**: Validation failure (invalid MaSoThue, MaNganhKtqd, or other field) → System highlights invalid fields with error messages; changes are not saved.
- **EF-2**: Duplicate MaSoThue detected → System rejects the save with an error indicating the tax ID already exists.
- **EF-3**: Database write failure → System displays an error; no changes are persisted; user is returned to the edit form with data intact.

## Domain Events Emitted

| Event | When |
|---|---|
| GeneralSettingsUpdated | Upon successful save of company settings |
| AuditLogCreated | Upon every save operation |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SYS-001 | Extends: edit action initiated from the view use case |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SYS-001 | MaSoThue must conform to the 10-digit or 13-digit format per Vietnamese tax regulations |
| BR-SYS-002 | MaNganhKtqd must be a valid industry classification code from the national statistics system |
| BR-SYS-003 | CheDoKeToan must reference a valid Thong tu compliance regime (TT 200, TT 133, or TT 99) |
| BR-SYS-004 | LoaiHinhDN must be one of: CongTyTNHH, CongTyCoPhan, DoanhNghiepNhua, DoanhNghiepTam |
| BR-SYS-005 | ThangBatDau must be between 1 and 12 |
| BR-SYS-006 | Only users with admin role (KTT, QTV) may update general settings |
| BR-SYS-007 | All changes must be logged in the audit trail with timestamp and actor ID |

## Notes

Changing the accounting regime (CheDoKeToan) after financial data has been entered may require reclassification of accounts and should be reviewed by a qualified accountant. System warns the user when reclassification may be needed.
