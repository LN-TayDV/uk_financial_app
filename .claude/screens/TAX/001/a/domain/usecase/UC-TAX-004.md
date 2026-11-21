# UC-TAX-004: ProcessHarvesting

> **Screen**: TAX-001
> **Bounded Context**: Tax Management (Supporting — Domain Service)
> **Actor**: Portfolio Manager
> **Trigger**: Click Harvest Losses button on TAX-001

## Use Case Description

The actor initiates tax loss harvesting by identifying positions with unrealized losses that can be sold to offset realized gains, while maintaining portfolio exposure through replacement securities.

## Precondition

Holdings with unrealized losses exist; user has trading permission.

## Postcondition

Harvesting candidates identified; sell/rebuy recommendations generated; ORD orders created.

## Flow

### Main Flow
1. User clicks the Harvest Losses button on TAX-001.
2. System analyzes all open TaxLot entities with unrealized losses.
3. System applies wash sale rules to filter out positions within the 30-day wash sale window.
4. System calculates the maximum harvestable loss that can offset the current period's realized gains.
5. System generates a list of harvesting candidates ranked by tax efficiency.
6. System generates replacement security recommendations that maintain similar market exposure while avoiding wash sale violations.
7. System displays the harvesting recommendation panel with: candidate securities, quantities to sell, estimated loss harvested, replacement securities, and projected net tax savings.
8. User reviews and adjusts the recommendations.
9. User clicks Confirm to execute.
10. System creates HarvestingRecord entities for audit trail.
11. System generates ORD orders for the sale of harvested positions and purchase of replacement securities.
12. System displays confirmation with order references.

### Alternative Flows
- **AF-1**: No realized gains in the current period → System displays harvesting candidates but notes that harvested losses will be carried forward.
- **AF-2**: User modifies recommended quantities → System recalculates tax impact and replacement recommendations in real time.
- **AF-3**: User cancels the harvesting process → System discards recommendations and returns to the tax lots view.

### Exception Flows
- **EF-1**: Insufficient liquidity for replacement purchases → System highlights funding gaps and suggests partial harvesting.
- **EF-2**: Wash sale conflict detected after user adjustment → System warns the user and blocks the conflicting selections.
- **EF-3**: Trading permission revoked during session → System cancels the operation and displays an authorization error.
- **EF-4**: ORD order creation failure → System records the harvesting intent but marks orders as pending; user must retry from ORD-001.

## Domain Events Emitted

| Event | When |
|---|---|
| HarvestingRecordCreated | When a harvesting session is confirmed |
| TaxLotClosed | When harvested lots are sold |
| ORD-001 | Calls: creates order entities for harvest execution |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-TAX-001 | Calls: loads tax lot data for harvesting analysis |
| UC-TAX-003 | Related: wash sale rules applied during candidate selection |
| UC-ORD-001 | Calls: creates sell and buy orders for harvest execution |
| UC-SYS-004 | Related: tax rates affect harvest calculations |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-TAX-016 | Harvesting candidates must have unrealized losses; gains are excluded |
| BR-TAX-017 | Securities within the 30-day wash sale window are excluded from harvesting candidates |
| BR-TAX-018 | Replacement securities must maintain a minimum diversification standard relative to the sold position |
| BR-TAX-019 | Harvested losses first offset realized gains; excess losses carry forward per applicable tax rules |
| BR-TAX-020 | All harvesting transactions require Portfolio Manager role authorization |
| BR-TAX-021 | Minimum harvestable loss threshold applies to avoid excessive transaction costs |

## Notes

Tax loss harvesting should be coordinated with the overall portfolio strategy and tax planning calendar. The replacement security must be carefully selected to maintain the intended market exposure while avoiding wash sale violations. Consult with a tax advisor before executing large harvesting transactions.
