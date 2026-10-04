# UC-SYS-008: ViewCurrentPeriodSettings

> **Screen**: SYS-105
> **Bounded Context**: Data Governance — Period Configuration
> **Actor**: KTT, CFO
> **Trigger**: Open SYS-105 screen from SET-001

## Use Case Description

The actor views the current period configuration showing the active reporting period, fiscal year start month, and the period spine that drives all time-series analyses across the system.

## Precondition

System initialized.

## Postcondition

Current period settings displayed with spine preview.

## Flow

### Main Flow
1. User navigates to SET-001 and selects SYS-105.
2. System loads the CurrentPeriod entity and the PeriodSpine.
3. System displays: CurrentPeriod (active period), FiscalYearStart (ThangBatDau), and a preview of the period spine showing all periods from the configured oldest to newest.
4. System renders the view in read-only mode.

### Alternative Flows
- **AF-1**: Period spine not yet configured → System displays an empty spine preview and prompts for initial configuration.

### Exception Flows
- **EF-1**: User lacks settings access → System denies access and displays an authorization error.

## Domain Events Emitted

| Event | When |
|---|---|
| CurrentPeriodSettingsViewed | When SYS-105 screen is loaded |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SYS-009 | Extends: user can edit current period settings |
| UC-TSX-007 | Related: period spine management in TSX-102 |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SYS-024 | ThangBatDau must be between 1 and 12 |
| BR-SYS-025 | CurrentPeriod must fall within the PeriodSpine boundaries |
| BR-SYS-026 | PeriodSpine must have at least 1 period defined |
| BR-SYS-027 | FiscalYearStart combined with CurrentPeriod must produce a valid fiscal year |

## Notes

The period spine drives all time-series analyses across TSX screens. Any change to the spine may affect existing reports and should be communicated to all stakeholders.
