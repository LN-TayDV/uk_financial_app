# UC-TAX-003: ViewWashSales

> **Screen**: TAX-001
> **Bounded Context**: Tax Management (Supporting — Domain Service)
> **Actor**: Portfolio Manager, KTT
> **Trigger**: Click Wash Sales tab on TAX-001

## Use Case Description

The actor views wash sale violations where substantially identical securities were purchased within 30 days before or after a sale at a loss, with disallowed loss amounts and carry-forward adjustments per TT 111/2013/TT-BTC Điều 10/11.

## Precondition

TAX-001 loaded; realized loss transactions exist.

## Postcondition

Wash sale violations displayed with disallowed amounts and adjustments.

## Flow

### Main Flow
1. User clicks the Wash Sales tab on TAX-001.
2. System scans all closed TaxLot entities for sales at a loss within the wash sale lookback period.
3. System identifies substantially identical securities purchased within 30 days before or after each loss sale.
4. System calculates the disallowed loss amount per wash sale event.
5. System creates WashSaleAdjustment records for each violation.
6. System displays the wash sales table with columns: Security Name, Sale Date, Loss Amount, Purchase Date (replacement), Disallowed Loss, Adjusted Cost Basis, Carry-Forward Amount.
7. System displays the total wash sale impact summary at the top of the page.

### Alternative Flows
- **AF-1**: No wash sale violations detected → System displays a confirmation message indicating no wash sale violations were found.
- **AF-2**: Multiple replacement purchases for a single sale → System lists each replacement separately with its pro-rated disallowed amount.

### Exception Flows
- **EF-1**: Insufficient transaction data to determine substantially identical → System flags the potential violation with a manual review indicator.
- **EF-2**: Wash sale calculation error → System displays available data with an error indicator on affected rows.

## Domain Events Emitted

| Event | When |
|---|---|
| WashSaleIdentified | When a wash sale violation is detected |
| WashSaleAdjustmentCreated | When a wash sale adjustment record is generated |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-TAX-001 | Calls: loads closed tax lots for wash sale analysis |
| UC-TAX-002 | Related: wash sale impact affects tax summary calculations |
| UC-ORD-001 | Feeds: order fills that are loss sales trigger wash sale checks |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-TAX-011 | Wash sale period is 30 days before and 30 days after a sale at a loss per TT 111/2013/TT-BTC Điều 10/11 |
| BR-TAX-012 | Disallowed loss is added to the cost basis of the replacement security |
| BR-TAX-013 | Carry-forward disallowed losses may be used to offset future gains on the same security |
| BR-TAX-014 | Substantially identical securities are determined by same issuer and same asset class |
| BR-TAX-015 | Treasury securities and options on the same underlying are treated as substantially identical |

## Notes

Wash sale adjustments affect the cost basis of replacement lots. The disallowed loss is deferred, not eliminated, and will be recognized when the replacement security is eventually sold at a gain. Per Thông tư 111/2013/TT-BTC Điều 10/11, wash sale rules apply to TNCN at 0.1% rate (on gross proceeds) where applicable.
