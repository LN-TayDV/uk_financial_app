# UC-HOM-004: NavigateToDetail

> **Screen**: HOM-001
> **Bounded Context**: Financial Decision Support (HOM)
> **Actor**: CFO, GD, KTT
> **Trigger**: Click on a KPI card or alert deep-link in HOM-001

## Use Case Description

The actor navigates from a summary card or alert in the Decision Center to the relevant detail screen, such as ACC-001 for cash flow, APA-001 for receivables, or CFN-001 for profitability analysis.

## Precondition

Detail screen data available for the selected period

## Postcondition

User navigated to the appropriate detail screen with context preserved

## Flow

### Main Flow
1. Actor clicks on a KPI card (DSO, DPO, CCC, cash position) or alert deep-link in HOM-001
2. System identifies the target screen based on clicked element:
   - DSO / CCC → APA-001 (Receivables / Working Capital)
   - Cash position / Liquidity alert → ACC-001 (Cash Flow)
   - Profitability KPI → CFN-001 (Profitability)
   - Covenant KPI → CFN-001 (Profitability)
   - Alert with specific mapping → mapped screen per alert config
3. System preserves current KyBaoCao period context
4. System navigates to target detail screen
5. Target screen loads with pre-filtered data for the current period
6. Actor can perform actions in detail screen and return to HOM-001

### Alternative Flows
- **AF-1**: Target screen data unavailable for current period → System navigates to target; displays empty state with prompt to enter data
- **AF-2**: Actor has no permission for target screen → System displays permission error; remains on HOM-001

### Exception Flows
- **EF-1**: Navigation target not configured → System navigates to HOM-001 root; displays error toast
- **EF-2**: Period context lost during navigation → System defaults to most recent available period; displays info message

## Domain Events Emitted

| Event | When |
|---|---|
| DetailNavigationTriggered | After navigation to target screen initiated |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-HOM-001 | Source screen; provides navigation context |
| UC-HOM-003 | Specific case of alert navigation |
| ACC-001 | Common navigation target for cash-related KPIs |
| APA-001 | Common navigation target for working capital KPIs |
| CFN-001 | Common navigation target for profitability KPIs |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-HOM-14 | Each KPI card and alert must have a configured navigation target |
| BR-HOM-15 | Period context must be passed to target screen on navigation |
| BR-HOM-16 | Return navigation from detail screen must land on HOM-001 |
| BR-HOM-17 | Permission to navigate implies permission to access target screen |

## Notes

Deep-link navigation is the primary interaction pattern from the Decision Center to detail screens. The hub pattern (R-fin-L-12) ensures single-click access to all related detail data.
