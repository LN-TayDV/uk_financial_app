# UC-TAX-001: ViewTaxLots

> **Screen**: TAX-001
> **Bounded Context**: Tax Management (Supporting — Domain Service)
> **Actor**: Investor, Portfolio Manager
> **Trigger**: Open TAX-001 screen, or click Tax Lots tab

## Use Case Description

The actor views the tax lot detail for each security position showing acquisition date, quantity, cost basis, holding period (long-term/short-term), and unrealized gain/loss.

## Precondition

Portfolio selected; holdings exist; tax lots created from fills.

## Postcondition

Tax lot list displayed with cost basis and holding period per lot.

## Flow

### Main Flow
1. User opens TAX-001 screen or clicks the Tax Lots tab.
2. System loads the current portfolio's holdings.
3. System retrieves all TaxLot entities for each security position.
4. System calculates HoldingStatus for each lot based on acquisition date (long-term: held > 12 months per TT 111/2013; short-term: held <= 12 months).
5. System calculates TaxCostBasis, UnrealizedGain, and RealizedGain for each lot.
6. System displays the tax lot table with columns: Security Name, Acquisition Date, Quantity, Cost Basis, Current Market Value, Unrealized Gain/Loss, Holding Period, Holding Status.
7. System renders the table sorted by security name, then by acquisition date.

### Alternative Flows
- **AF-1**: No tax lots exist for the portfolio → System displays an empty state with a message indicating no positions have been recorded.
- **AF-2**: Portfolio has no holdings → System displays an empty state prompting the user to create positions through ORD-001.

### Exception Flows
- **EF-1**: Portfolio load failure → System displays an error message; tax lots cannot be displayed.
- **EF-2**: Tax lot calculation error → System displays available lot data and marks the affected rows with a calculation error indicator.

## Domain Events Emitted

| Event | When |
|---|---|
| TaxSummaryLoaded | When TAX-001 screen is fully loaded |
| TaxLotViewed | When user views tax lots list |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-TAX-002 | Extends: user can navigate to Tax Summary from Tax Lots view |
| UC-TAX-003 | Extends: user can navigate to Wash Sales from Tax Lots view |
| UC-TAX-004 | Extends: user can initiate harvesting from Tax Lots view |
| UC-ORD-001 | Feeds: fills from order execution create tax lots |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-TAX-001 | Long-term holding period is defined as greater than 12 months from acquisition date per TT 111/2013/TT-BTC |
| BR-TAX-002 | TaxCostBasis is calculated using FIFO method unless specific lot identification is selected |
| BR-TAX-003 | UnrealizedGain equals CurrentMarketValue minus TaxCostBasis |
| BR-TAX-004 | TaxLot is created when an order fill (ORD-001) is posted |
| BR-TAX-005 | TaxLot is closed (realized) when the entire lot quantity is sold |

## Notes

Tax lot data is foundational for all downstream tax reporting. Cost basis calculations must comply with Thông tư 111/2013/TT-BTC. Wash sale adjustments may affect the cost basis of replacement lots.
