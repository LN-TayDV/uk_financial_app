# UC-CAS-007: ViewRiskMetrics

> **Screen**: CAS-003
> **Bounded Context**: Cash Flow Analysis — Risk
> **Actor**: CFO, KTT
> **Trigger**: Open CAS-003 screen

## Use Case Description

The actor views liquidity risk metrics including coverage ratios, liquidity gap analysis, and counterparty exposure summaries derived from cash flow and financial statement data.

## Precondition

Cash flow data and financial statements available.

## Postcondition

Risk metrics displayed with severity indicators.

## Flow

### Main Flow
1. Actor opens CAS-003 screen.
2. System retrieves cash flow data, balance sheet, and financial statement data.
3. System calculates LiquidityRisk: mismatch between short-term cash inflows and outflows.
4. System calculates CoverageRatio: ability to meet debt service from operating cash flows.
5. System performs liquidity gap analysis: buckets assets/liabilities by maturity.
6. System aggregates counterparty exposure from all financial positions.
7. System assigns severity indicators (LOW/MEDIUM/HIGH/CRITICAL) based on thresholds.
8. System displays all risk metrics with severity indicators.

### Alternative Flows
- **AF-1**: Select specific scenario → System recalculates risk metrics under that scenario (see UC-CAS-008).

### Exception Flows
- **EF-1**: Insufficient data for gap analysis → System shows partial metrics with available data; gaps flagged.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CAS-008 | Extends; scenario analysis feeds into risk metrics. |
| UC-CAS-010 | Extends; stress test results inform risk severity. |
| UC-CAS-005 | Related; solvency ratios are inputs to coverage ratio. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | LiquidityRisk = short-term obligations - liquid assets. CoverageRatio = operating cash flow / total debt service. |

## Notes

Stress scenarios (UC-CAS-010) override normal-case inputs to risk metrics for adverse condition assessment.
