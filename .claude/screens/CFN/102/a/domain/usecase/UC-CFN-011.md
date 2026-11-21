# UC-CFN-011: ViewWorkingCapitalConsolidation

> **Screen**: CFN-102
> **Bounded Context**: CFO Analytics — Working Capital
> **Actor**: CFO, KTT
> **Trigger**: Open CFN-102 screen

## Use Case Description

The actor views the consolidated working capital analysis across all entities showing DSO, DIO, DPO, and Cash Conversion Cycle (CCC) with entity-level drill-down.

## Precondition

AR, Inventory, and AP data available across entities.

## Postcondition

CCC displayed per entity and consolidated; component breakdown shown.

## Flow

### Main Flow
1. Actor opens CFN-102 screen.
2. System retrieves AR data (open receivables, credit sales) per entity for DSO calculation.
3. System retrieves inventory data (average inventory, COGS) per entity for DIO calculation.
4. System retrieves AP data (open payables, cost of sales) per entity for DPO calculation.
5. System calculates DSO per entity: DSO = avg_AR / credit_sales * days.
6. System calculates DIO per entity: DIO = avg_Inventory / COGS * days.
7. System calculates DPO per entity: DPO = avg_AP / cost_of_sales * days.
8. System calculates CCC per entity: CCC = DSO + DIO - DPO.
9. System aggregates DSO, DIO, DPO, and CCC at the consolidated level.
10. System displays the working capital consolidation with per-entity breakdown and consolidated CCC.

### Alternative Flows
- **AF-1**: Select specific entity → System drills down to that entity's individual invoices/items behind the DSO/DIO/DPO figures.
- **AF-2**: Compare periods → System shows period-over-period change in CCC and its components.

### Exception Flows
- **EF-1**: COGS unavailable → DIO shown as N/A.
- **EF-2**: Credit sales unavailable → DSO shown as N/A.
- **EF-3**: Cost of sales unavailable → DPO shown as N/A.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CFN-010 | Related; intercompany eliminations affect AR/AP balances. |
| UC-APA-001 | Related; DSO from APA-001 feeds into CFN-102. |
| UC-APA-002 | Related; DPO from APA-002 feeds into CFN-102. |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-008 | DSO = avg_AR / credit_sales * days. |
| (per Vo definitions) | DIO = avg_Inventory / COGS * days. DPO = avg_AP / cost_of_sales * days. CCC = DSO + DIO - DPO. |

## Notes

CCC is a key measure of operational efficiency. A declining CCC means the company is converting cash more quickly. CCC components are sourced from APA-001 (DSO) and APA-002 (DPO).
