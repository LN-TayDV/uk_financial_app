# UC-HOM-001: ViewDecisionCenter

> **Screen**: HOM-001
> **Bounded Context**: Financial Decision Support (HOM)
> **Actor**: CFO, GD, KTT
> **Trigger**: Open HOM-001 from menu

## Use Case Description

The actor views the Decision Center dashboard showing financial decision points, alerts (CRITICAL/WARNING/INFO), cash position, key KPIs (DSO/DPO/CCC), covenant headroom, and a summary of financial health with drill-down navigation to detail screens.

## Precondition

System initialized; at least one company configured; current period set

## Postcondition

Decision Center displayed with all decision points, alerts, and navigation options

## Flow

### Main Flow
1. Actor opens HOM-001 from menu
2. System retrieves current KyBaoCao period
3. System loads ViTheTienMat (cash position) from ACC-001
4. System calculates DSO, DPO, CCC from financial data
5. System evaluates covenant compliance from CFN-001
6. System computes Headroom against thresholds
7. System generates MucDoCanhBao alerts (CRITICAL/WARNING/INFO)
8. System identifies KichBan (scenario) based on financial position
9. System displays Decision Center dashboard with:
   - Cash position summary card
   - KPI cards (DSO, DPO, CCC)
   - Covenant headroom gauge
   - Alert list sorted by severity
   - Scenario indicator (Đa khoa v1 / v2 / Toi uu)
10. System enables drill-down navigation from each card and alert

### Alternative Flows
- **AF-1**: No financial data available for current period → System displays empty state; prompts data entry in ACC-001
- **AF-2**: All KPIs within thresholds → System displays green status; no alerts

### Exception Flows
- **EF-1**: ACC-001 data unavailable → System displays partial dashboard; missing data sections show "Data unavailable"
- **EF-2**: KPI calculation overflow/underflow → System clamps values; displays warning badge

## Domain Events Emitted

| Event | When |
|---|---|
| DecisionCenterViewed | HOM-001 screen opened |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-HOM-002 | Period change recalculates all displayed data |
| UC-HOM-003 | Triggered by clicking CRITICAL cash shortfall alert |
| UC-HOM-004 | Triggered by clicking any KPI card or alert deep-link |
| ACC-001 | Provides cash flow and position data |
| CFN-001 | Provides covenant compliance data |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-HOM-1 | Alerts must be sorted by severity: CRITICAL before WARNING before INFO |
| BR-HOM-2 | KPI values must be recalculated on every period change |
| BR-HOM-3 | Scenario (KichBan) determination follows pre-configured threshold rules |
| BR-HOM-4 | Headroom must be displayed as percentage and absolute value |
| BR-HOM-5 | Damodaran BC-14 (liquidity) and BC-5 (KPIs) govern calculation methodology |

## Notes

Dashboard pattern R-fin-L-01 (Decision Dashboard) combined with R-fin-L-12 (Hub). Screen type S1 — Decision + Hub. This is the strategic command center for financial decision-making.
