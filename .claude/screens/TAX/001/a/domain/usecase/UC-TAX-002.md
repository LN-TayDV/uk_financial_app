# UC-TAX-002: ViewTaxSummary

> **Screen**: TAX-001
> **Bounded Context**: Tax Management (Supporting — Domain Service)
> **Actor**: Investor, Portfolio Manager, CFO
> **Trigger**: Click Tax Summary tab on TAX-001

## Use Case Description

The actor views the tax summary showing realized gains/losses, estimated tax liability, and tax-efficient ranking of holdings to identify tax loss harvesting opportunities.

## Precondition

TAX-001 loaded; tax lots exist with cost basis.

## Postcondition

Tax summary displayed with realized/unrealized gains and estimated tax.

## Flow

### Main Flow
1. User clicks the Tax Summary tab on TAX-001.
2. System loads all closed TaxLot entities (lots with partial or full sales) for the current period.
3. System calculates RealizedGain for each closed lot, separating short-term and long-term gains.
4. System applies the applicable tax rates to compute estimated tax liability.
5. System calculates UnrealizedGain for all open lots.
6. System ranks holdings by tax efficiency (lowest unrealized gain to highest) to surface harvesting candidates.
7. System displays the tax summary panel showing: Total Realized Gain/Loss (short-term and long-term separately), Estimated Tax Liability, Unrealized Gain/Loss, Net Tax Position, and Top Tax Loss Harvesting Candidates.
8. System renders the summary with period-to-date and year-to-date views.

### Alternative Flows
- **AF-1**: No realized transactions in the current period → System displays the summary with zero realized gains and all open lot data.
- **AF-2**: User selects a different reporting period → System recalculates the summary for the selected period.

### Exception Flows
- **EF-1**: Tax rates not configured → System uses the default rates from SYS-102 and displays a warning that custom rates are not applied.
- **EF-2**: Tax lot data missing cost basis → System excludes the affected lots from the summary and displays a data quality warning.

## Domain Events Emitted

| Event | When |
|---|---|
| TaxSummaryLoaded | When Tax Summary tab is activated |
| TaxLotClosed | When a tax lot is fully or partially closed by a sale |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-TAX-001 | Calls: loads tax lot data for summary calculation |
| UC-TAX-004 | Extends: user can initiate harvesting from the summary |
| UC-TAX-005 | Related: income classification for tax reporting |
| UC-SYS-004 | Feeds: tax rates from tax model configuration |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-TAX-006 | Estimated tax on short-term gains uses the applicable PIT rate per current tax regulations |
| BR-TAX-007 | Estimated tax on long-term gains uses the preferential rate per current tax regulations |
| BR-TAX-008 | Tax loss harvesting candidates are ranked by: unrealized loss magnitude, holding period (short-term preferred), and wash sale eligibility |
| BR-TAX-009 | Net Tax Position equals RealizedGain minus UnrealizedGain |
| BR-TAX-010 | Estimated tax liability is for informational purposes only and does not constitute tax advice |

## Notes

The tax summary provides an overview for planning purposes. Actual tax reporting must be performed by a qualified tax professional using official forms. Thông tư 111/2013/TT-BTC Điều 10/11 governs holding period classification and tax rates.
