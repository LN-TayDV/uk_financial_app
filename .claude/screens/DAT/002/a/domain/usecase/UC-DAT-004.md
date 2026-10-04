# UC-DAT-004: ViewPeriodSpine

> **Screen**: DAT-002
> **Bounded Context**: Data Governance — Period Management
> **Actor**: KTT, CFO, QTV
> **Trigger**: Open DAT-002 screen

## Use Case Description

The actor views the financial period spine showing all periods (months/quarters/years) that drive the entire system's time-series analysis, with certification status per period. The period spine is the master timeline against which all financial data is anchored.

## Precondition

Period spine configured in SET-SYS-05.

## Postcondition

Period spine displayed with all periods and CERT status.

## Flow

### Main Flow
1. Actor opens DAT-002 screen.
2. System loads period spine configuration including ThangBatDau and LoaiKy (MONTHLY, QUARTERLY, YEARLY).
3. System generates the full period list from start date to current period.
4. System evaluates certification status for each KyPhanTich.
5. System renders period spine with CERT indicators.
6. Actor may scroll or filter the period list by type (month/quarter/year).

### Alternative Flows
- **AF-1**: LoaiKy = MONTHLY → System displays 12 periods per year with quarterly and yearly rollups.
- **AF-2**: LoaiKy = QUARTERLY → System displays 4 periods per year with yearly rollups.
- **AF-3**: No periods configured → System prompts actor to configure period spine in SET-SYS-05.

### Exception Flows
- **EF-1**: ThangBatDau in the future → System renders empty spine with informational message.

## Domain Events Emitted

| Event | When |
|---|---|
| PeriodSpineViewed | DAT-002 screen opened |
| PeriodCertificationStatusChanged | CERT status updated for any period |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-DAT-001 | ViewDataSources — period spine selection affects readiness matrix |
| UC-DAT-003 | ImportData — imported data is associated with KyPhanTich |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-DAT-014 | KyPhanTich format follows period type: YYYY-MM for MONTHLY, YYYY-QN for QUARTERLY, YYYY for YEARLY |
| BR-DAT-015 | Period spine is read-only from DAT-002; configuration occurs in SET-SYS-05 |
| BR-DAT-016 | Certified periods may not be modified after data has been imported for that period |

## Notes

The period spine is the backbone of time-series analysis across all modules. Changes to the spine (via SET-SYS-05) cascade to all screens that depend on period selection.
