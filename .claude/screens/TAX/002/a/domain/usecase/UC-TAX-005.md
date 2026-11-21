# UC-TAX-005: ViewIncomeClassification

> **Screen**: TAX-002
> **Bounded Context**: Tax Management — Income Reporting
> **Actor**: CFO, KTT
> **Trigger**: Open TAX-002 screen from TAX-001 or menu

## Use Case Description

The actor views the income classification report showing all income items categorized by type (dividend, interest, capital gain, other) for tax reporting purposes, with tax treatment for each category.

## Precondition

Financial data imported for the period; tax lots reconciled.

## Postcondition

Income classification displayed with categories and tax treatment.

## Flow

### Main Flow
1. User navigates to TAX-002 from TAX-001 or the main menu.
2. System loads all income-related transactions for the selected period.
3. System classifies each income item by IncomeType: Dividend, Interest, CapitalGain, Other.
4. System determines the tax treatment for each IncomeType based on current tax regulations.
5. System calculates totals per IncomeType and the overall taxable income.
6. System displays the income classification report with: Income Source, Income Type, Gross Amount, Tax Treatment, Taxable Amount, and Withholding Tax.
7. System renders the report with subtotals per IncomeType and a grand total.

### Alternative Flows
- **AF-1**: No income items for the period → System displays an empty report with zero values and a note that no income was recorded.
- **AF-2**: User selects a different period → System reloads the classification for the new period.

### Exception Flows
- **EF-1**: Income transaction missing classification → System flags the item as Unclassified and excludes it from totals pending manual review.
- **EF-2**: Tax treatment not defined for an IncomeType → System applies the default tax treatment and displays a warning for manual verification.

## Domain Events Emitted

| Event | When |
|---|---|
| IncomeClassificationViewed | When TAX-002 screen is loaded |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-TAX-001 | Related: tax lots reconciled for capital gain calculations |
| UC-TAX-002 | Related: tax summary provides context for income classification |
| UC-ORD-001 | Feeds: order fills generate capital gains/losses for classification |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-TAX-022 | IncomeType must be one of: Dividend, Interest, CapitalGain, Other |
| BR-TAX-023 | Dividend income is subject to withholding tax per current PIT regulations |
| BR-TAX-024 | Interest income from deposits and bonds is taxable per applicable regulations |
| BR-TAX-025 | Capital gains are classified as short-term or long-term per HoldingStatus |
| BR-TAX-026 | ExemptIncome items are flagged separately and excluded from taxable income |
| BR-TAX-027 | IncomeSource must reference the originating transaction or security |
| BR-TAX-028 | Withholding tax calculations must comply with current Vietnamese tax regulations |

## Notes

Income classification forms the basis for periodic tax reporting. The report should be reviewed by KTT before submission. Exempt income items require supporting documentation.
