# UC-HOM-003: HandleCashShortfall

> **Screen**: HOM-001
> **Bounded Context**: Financial Decision Support (HOM)
> **Actor**: CFO, GD
> **Trigger**: Click on a CRITICAL cash shortfall alert in HOM-001

## Use Case Description

The actor addresses a cash shortfall scenario by viewing the breach details (date, shortfall amount, threshold) and navigating to recommended actions such as adjusting payment timing or arranging financing.

## Precondition

Cash shortfall alert exists with BREACH status; ACC-001 data available

## Postcondition

Cash shortfall details displayed; recommended actions shown; navigation to ACC-001 available

## Flow

### Main Flow
1. Actor clicks on a CRITICAL cash shortfall alert in HOM-001
2. System retrieves alert details: breach date, shortfall amount, NguongAnToan threshold
3. System calculates shortfall as percentage of threshold breach
4. System displays cash shortfall detail panel with:
   - Breach date and amount
   - Safety threshold (NguongAnToan)
   - Duration of shortfall
   - Impact assessment
5. System generates recommended actions:
   - Adjust payment timing (DPO optimization)
   - Accelerate receivables collection (DSO reduction)
   - Arrange short-term financing
6. System enables navigation to ACC-001 for cash flow details
7. System enables navigation to APA-001 for receivables analysis
8. Actor can navigate to recommended action screens or dismiss panel

### Alternative Flows
- **AF-1**: Shortfall resolved in latest data → Alert auto-resolves; panel shows "Resolved" status with timeline
- **AF-2**: No specific shortfall breach (general CRITICAL alert) → Panel shows aggregated liquidity risk summary

### Exception Flows
- **EF-1**: ACC-001 data unavailable for breach period → Panel shows available data only; navigates to ACC-001 for data entry
- **EF-2**: Alert references deleted period → System removes stale alert; no panel opened

## Domain Events Emitted

| Event | When |
|---|---|
| CashShortfallViewed | After breach details displayed |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-HOM-001 | Alert originates from Decision Center dashboard |
| UC-HOM-004 | Navigation to ACC-001 follows this UC |
| ACC-001 | Cash flow data source; navigation target |
| APA-001 | Receivables data source; navigation target for DSO reduction |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-HOM-10 | Cash shortfall alert triggers CRITICAL severity |
| BR-HOM-11 | Shortfall must be quantified as both absolute amount and percentage over threshold |
| BR-HOM-12 | Recommended actions must be prioritized by speed of implementation |
| BR-HOM-13 | Navigation to ACC-001 preserves current period context |

## Notes

Cash shortfall is the most urgent liquidity scenario. Damodaran BC-14 governs liquidity management methodology. Recommended actions are ranked by time-to-implementation.
