# UC-SYS-009: UpdateCurrentPeriodSettings

> **Screen**: SYS-105
> **Bounded Context**: Data Governance — Period Configuration
> **Actor**: KTT, QTV
> **Trigger**: Click Edit on SYS-105

## Use Case Description

The actor updates the current period and fiscal year start configuration. System validates the change does not invalidate existing certified periods and updates the period spine accordingly.

## Precondition

User has admin permission; certified periods not affected.

## Postcondition

Period settings updated; period spine regenerated; all screens reflect new period.

## Flow

### Main Flow
1. User clicks Edit on SYS-105.
2. System unlocks the period configuration fields.
3. User modifies the CurrentPeriod and/or FiscalYearStart (ThangBatDau).
4. User clicks Save.
5. System validates the proposed change against business rules (BR-SYS-024 through BR-SYS-027).
6. System checks whether any certified periods fall outside the new CurrentPeriod range.
7. System regenerates the PeriodSpine based on the new configuration.
8. System updates the CurrentPeriod and FiscalYearStart entities.
9. System creates an audit log entry.
10. System notifies all dependent screens to refresh their time-series data.
11. System displays a success notification.
12. System refreshes to read-only mode.

### Alternative Flows
- **AF-1**: User clicks Cancel → System discards changes and returns to read-only view.
- **AF-2**: No certified periods exist → System proceeds directly to period spine regeneration without the certified period check.

### Exception Flows
- **EF-1**: Certified periods outside new range → System displays a warning listing affected certified periods; user must resolve conflicts before saving.
- **EF-2**: Validation failure (invalid ThangBatDau) → System highlights invalid fields; changes are not saved.
- **EF-3**: User lacks admin permission → System denies the edit action.

## Domain Events Emitted

| Event | When |
|---|---|
| CurrentPeriodUpdated | Upon successful update of period settings |
| PeriodSpineRegenerated | Upon regeneration of the period spine |
| AuditLogCreated | Upon every configuration change |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SYS-008 | Extends: edit action initiated from the view use case |
| UC-TSX-007 | Calls: period spine update delegates to TSX-102 configuration |
| UC-TSX-002 | Triggers: period range changes cause chart/table recalculation |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SYS-024 | ThangBatDau must be between 1 and 12 |
| BR-SYS-025 | CurrentPeriod must fall within the PeriodSpine boundaries |
| BR-SYS-026 | PeriodSpine must have at least 1 period defined |
| BR-SYS-027 | FiscalYearStart combined with CurrentPeriod must produce a valid fiscal year |
| BR-SYS-028 | Only KTT and QTV roles may update period settings |
| BR-SYS-029 | Certified periods may not be made inactive without explicit QTV override |

## Notes

Moving the CurrentPeriod forward closes the previous period. Ensure all pending transactions for the prior period have been posted and certified before advancing the period.
