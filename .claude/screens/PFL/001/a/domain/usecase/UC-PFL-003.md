# UC-PFL-003: ViewAllocation

> **Screen**: PFL-001 (Allocation section)
> **Bounded Context**: Portfolio Management
> **Actor**: Portfolio Manager, CFO
> **Trigger**: Click Allocation section on PFL-001

## Use Case Description

The actor views the portfolio allocation breakdown by sector, asset class, and geography showing current weights versus target weights and drift percentages.

## Precondition

A portfolio is selected from PFL-001; holdings have been loaded.

## Postcondition

Allocation breakdown displayed with sector, asset class, and geographic weights along with drift analysis.

## Flow

### Main Flow
1. Actor clicks the Allocation section tab on PFL-001.
2. System retrieves the selected Portfolio entity and its holdings.
3. System classifies each holding by sector (from security master data), asset class, and geography (issuer country).
4. System calculates current weight for each category as a percentage of total portfolio NAV.
5. System retrieves target weight allocations configured for the portfolio (if any).
6. System calculates drift = current weight - target weight for each category.
7. System displays allocation views: pie chart by asset class, treemap by sector, map by geography.
8. System highlights categories where drift exceeds the configured threshold (default 5%).

### Alternative Flows
- **AF-1**: No target weights configured → System displays current weights only without drift indicators.
- **AF-2**: Security has no sector classification → System categorizes it as "Unclassified" and excludes from drift calculation.

### Exception Flows
- **EF-1**: Holdings not loaded → System triggers UC-PFL-002 to load holdings first.

## Domain Events Emitted

| Event | When |
|---|---|
| AllocationViewed | After allocation breakdown is calculated and displayed |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-PFL-001 | Extends (parent screen) |
| UC-PFL-002 | Depends on (holdings data) |
| UC-PFL-005 | Extends (drill-down into portfolio detail) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-PFL-009 | Allocation weights must sum to 100% across all categories within each dimension. |
| BR-PFL-010 | Drift threshold is configurable per portfolio (default 5%). |
| BR-PFL-011 | Asset class classification follows the SecurityType VO from SEC-001. |
| BR-PFL-012 | Geographic classification uses issuer country, not listing exchange. |

## Notes

Drift alerts are color-coded: green (<3%), amber (3-5%), red (>5%). Target weights can be configured per portfolio via PFL-002.
