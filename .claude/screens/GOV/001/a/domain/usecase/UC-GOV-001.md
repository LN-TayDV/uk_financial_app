# UC-GOV-001: ViewCertification

> **Screen**: GOV-001
> **Bounded Context**: Governance — Period Certification
> **Actor**: CFO, KTT, QTV, GD
> **Trigger**: Open GOV-001 screen

## Use Case Description

The actor views the certification timeline showing all reporting periods with their CERT status (DRAFT/CERTIFIED/REOPENED), hash verification results, and certification history with who certified each period.

## Precondition

System initialized; period spine loaded from SET-SYS-05

## Postcondition

Certification timeline displayed with status badges and hash verification

## Flow

### Main Flow
1. Actor opens GOV-001 from menu
2. System loads period spine from SET-SYS-05
3. System retrieves all reporting periods with their current TrangThai
4. System displays certification timeline with period list and status badges
5. System shows hash verification results (paramHash, dataHash) for each period
6. System displays certification history (NgayChot, NguoiChot, ChuKySo) for certified periods

### Alternative Flows
- **AF-1**: No periods configured → System displays empty state with prompt to configure in SET-SYS-05

### Exception Flows
- **EF-1**: Period spine load failure → System displays error banner; retry option available

## Domain Events Emitted

| Event | When |
|---|---|
| PeriodTimelineViewed | GOV-001 screen opened |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-GOV-002 | Precedes submission of a DRAFT period |
| UC-GOV-003 | Accessible from DRAFT periods for submission |
| UC-GOV-004 | Accessible from submitted periods for rejection |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-GOV-1 | Only DRAFT periods can be submitted for certification |
| BR-GOV-2 | Only CERTIFIED periods display ChuKySo (digital signature) |
| BR-GOV-3 | Hash values (paramHash, dataHash) must be displayed for all DRAFT and CERTIFIED periods |
| BR-GOV-4 | Reopened periods revert to DRAFT status |

## Notes

Tamper-evident audit trail per Damodaran BC-3. Hash chain ensures data integrity across reporting periods.
