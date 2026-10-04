# UC-TSX-007: ConfigurePeriodSpine

> **Screen**: TSX-102
> **Bounded Context**: Time Series Analytics — Horizon
> **Actor**: KTT, QTV
> **Trigger**: Open TSX-102 screen

## Use Case Description

The actor configures the period spine defining the time range available for time-series analysis, including the oldest period, newest period, and grain settings that drive all TSX screens.

## Precondition

User has admin permission; no certified periods outside the new range.

## Postcondition

Period spine updated; all TSX screens use the new range.

## Flow

### Main Flow
1. User opens TSX-102 from the system settings or analytics menu.
2. System loads the current PeriodSpine configuration.
3. System displays the horizon configuration form with: oldest period (OldestKy), newest period (NewestKy), and grain settings.
4. User modifies the horizon boundaries and grain.
5. User clicks Save.
6. System validates the proposed configuration against business rules.
7. System checks for certified periods outside the new range.
8. System regenerates the PeriodSpine with the new boundaries.
9. System updates the HorizonConfiguration entity.
10. System notifies all active TSX sessions to refresh their period context.
11. System creates an audit log entry.
12. System displays a success notification.

### Alternative Flows
- **AF-1**: User expands the oldest period backward → System extends the spine and marks the new historical periods as non-certified.
- **AF-2**: User reduces the newest period forward → System archives future periods; they can be reactivated if needed.

### Exception Flows
- **EF-1**: Certified periods exist outside the new boundaries → System blocks the save and displays a list of affected certified periods requiring QTV override.
- **EF-2**: Invalid boundary combination (oldest > newest) → System rejects the configuration and highlights the invalid fields.
- **EF-3**: Active TSX sessions in progress → System queues the update and notifies affected users to refresh their sessions.

## Domain Events Emitted

| Event | When |
|---|---|
| PeriodSpineConfigured | Upon successful configuration save |
| HorizonBoundaryChanged | When the oldest or newest period is modified |
| AuditLogCreated | Upon every configuration change |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SYS-008 | Related: current period settings depend on the period spine |
| UC-SYS-009 | Related: period update in SYS-105 may trigger spine validation |
| UC-TSX-001 | Extends: TSX-001 consumes the period spine |
| UC-TSX-008 | Extends: horizon reduction validation before spine change |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-TSX-031 | Only KTT and QTV roles may configure the period spine |
| BR-TSX-032 | OldestKy must be less than or equal to NewestKy |
| BR-TSX-033 | No certified period may exist outside the configured boundaries |
| BR-TSX-034 | Grain must be one of: MONTHLY, QUARTERLY, YEARLY |
| BR-TSX-035 | Expanding the oldest period backward may require data backfill |
| BR-TSX-036 | Reducing the newest period forward archives future projections |

## Notes

The period spine is a foundational configuration that affects all time-series analytics. Reducing the horizon (moving oldestKy forward) permanently excludes historical data. Ensure all stakeholders are informed before narrowing the analytical horizon.
