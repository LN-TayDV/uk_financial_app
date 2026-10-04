# UC-ACC-001: ViewCashFlowMovements

> **Screen**: ACC-001
> **Bounded Context**: Cash Flow & Liquidity Management (Financial Decision Support)
> **Actor**: CFO, KTT, GD
> **Trigger**: Open ACC-001 screen, or navigate from HOM-001 Decision Center

## Use Case Description

The actor views the cash flow movement table showing inflows and outflows grouped by category (Operating/Investing/Financing) for a selected period, with cumulative balance and breach indicators. The system presents an aggregated view of all cash movements, enabling the actor to understand liquidity trends and identify potential breaches of treasury thresholds.

## Precondition

Cash position data is available for the selected period; at least one bank account is linked (SET-CF-01).

## Postcondition

Cash flow movements displayed with correct categorization, cumulative totals, and breach indicators.

## Flow

### Main Flow
1. Actor opens ACC-001 or navigates from HOM-001 Decision Center.
2. System loads available bank accounts linked to the organization.
3. Actor selects the period (date range or predefined period).
4. System retrieves cash movements for the selected period grouped by category.
5. System calculates cumulative balance for each movement and running totals per category.
6. System evaluates each movement against treasury thresholds to determine BREACH status.
7. System displays the cash flow movement table with category grouping, cumulative balance, and breach indicators.

### Alternative Flows
- **AF-1**: No bank accounts linked → System shows empty state with prompt to link an account (SET-CF-01).
- **AF-2**: No movements in selected period → System displays empty table with informational message.
- **AF-3**: Navigate from HOM-001 with pre-selected period → System uses the pre-selected period from context.

### Exception Flows
- **EF-1**: Data retrieval failure → System displays error banner; actor may retry or select a different period.
- **EF-2**: Bank account connection lost → System shows stale-data indicator and prompts to refresh account linking.

## Domain Events Emitted

| Event | When |
|---|---|
| CashPositionUpdated | After cash movements are loaded and cumulative balance is recalculated |
| CashMovementCreated | When a new movement is added to the system while ACC-001 is open |
| BreachDetected | When a cumulative balance falls below the treasury threshold for a period |
| FlowCategoryChanged | When a movement's category is updated via UC-ACC-004 |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ACC-002 | Extends |
| UC-ACC-003 | Extends |
| UC-ACC-004 | Extends |
| UC-ACC-005 | Extends |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ACC-001 | Cash movements must be categorized as OPERATING, INVESTING, or FINANCING |
| BR-ACC-002 | Cumulative balance = prior cumulative balance + current movement amount |
| BR-ACC-003 | BREACH status is set when cumulative balance falls below defined treasury threshold |
| BR-ACC-004 | Movements are sorted chronologically within each category |

## Notes

Breach indicators are visual flags (red highlight) on rows where cumulative balance drops below the minimum threshold. The threshold level is configurable per account. Cumulative balance is always shown as a running total from period start.
