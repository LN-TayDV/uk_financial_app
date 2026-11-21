# UC-HOM-002: ChangePeriod

> **Screen**: HOM-001
> **Bounded Context**: Financial Decision Support (HOM)
> **Actor**: CFO, KTT
> **Trigger**: Select a different period from the period dropdown on HOM-001

## Use Case Description

The actor changes the analysis period on the Decision Center, and the system recalculates all KPIs, alerts, and decision points for the newly selected period.

## Precondition

Period spine configured; data available for selected period

## Postcondition

All decision points, alerts, and KPIs updated to reflect the new period

## Flow

### Main Flow
1. Actor selects a different KyBaoCao from the period dropdown
2. System validates selected period is in the configured period spine
3. System retrieves ViTheTienMat for the new period from ACC-001
4. System recalculates DSO, DPO, CCC for the new period
5. System re-evaluates covenant compliance from CFN-001
6. System recomputes Headroom for the new period
7. System regenerates MucDoCanhBao alerts for the new period
8. System re-determines KichBan scenario for the new period
9. System updates all dashboard components with new period data
10. System updates the current period context

### Alternative Flows
- **AF-1**: Selected period has no data → System displays empty state for that period; allows selection of another period
- **AF-2**: Selected period is future projection → System calculates forward-looking KPIs; displays "Projected" badge

### Exception Flows
- **EF-1**: Period spine not configured → System displays error; prompts configuration in SET-SYS-05
- **EF-2**: Data retrieval timeout → System displays loading indicator; retries up to 2 times; shows error if persistent

## Domain Events Emitted

| Event | When |
|---|---|
| AnalysisPeriodChanged | After all KPIs and alerts recalculated for new period |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-HOM-001 | Reuses the same display flow after recalculation |
| UC-HOM-003 | Cash shortfall alert context updates based on new period |
| UC-HOM-004 | Deep-link navigation target may change based on new period |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-HOM-6 | Period dropdown must only show periods in the configured spine |
| BR-HOM-7 | Period change triggers full recalculation; no cached values from other periods |
| BR-HOM-8 | CERTIFIED periods can be selected; DRAFT periods show provisional indicator |
| BR-HOM-9 | Current period context persists across screen navigation |

## Notes

Period context is shared state. Changing period here also updates the context for downstream screens navigated from HOM-001.
