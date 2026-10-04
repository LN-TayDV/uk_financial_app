# UC-CFN-004: ViewDupontAnalysis

> **Screen**: CFN-001
> **Bounded Context**: CFO Analytics — Profitability Analysis (BC-3 sub-domain)
> **Actor**: CFO, KTT
> **Trigger**: Click Dupont tab on CFN-001

## Use Case Description

The actor views the Dupont decomposition of ROE into profit margin, asset turnover, and financial leverage components across multiple periods, with trend and peer comparison.

## Precondition

CFN-001 loaded; financial statements for multiple periods.

## Postcondition

Dupont tree displayed with ROE decomposition and trends.

## Flow

### Main Flow
1. Actor clicks the Dupont tab on CFN-001.
2. System retrieves income statement and balance sheet data for multiple periods.
3. System decomposes ROE using the extended Dupont formula:
   - BienLoiNhuanRong (Net Profit Margin) = Net Income / Revenue
   - VongQuayTaiSan (Asset Turnover) = Revenue / Average Total Assets
   - HeSoDonBay (Financial Leverage) = Average Total Assets / Average Equity
4. System displays the Dupont tree: ROE = Margin * Turnover * Leverage, with each component as a node.
5. System adds DeltaQoQ and DeltaYoY for each component to show period-over-period change.
6. System overlays peer comparison when peer data is available.

### Alternative Flows
- **AF-1**: Select only two periods → System shows comparison mode with delta columns.
- **AF-2**: Peer data unavailable → System hides peer comparison section.

### Exception Flows
- **EF-1**: Average equity = 0 or negative → ROE shown as N/A; decomposition cannot proceed.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CFN-001 | Parent; entry via Dupont tab. |

## Business Rules

| Rule ID | Rule |
|---|---|
| BC-3 #30 | ROE = Net Income / Average Equity. |
| BC-3 #22-25 | Net Profit Margin = Net Income / Revenue. |
| BC-3 | Asset Turnover = Revenue / Average Total Assets. |
| BC-3 | Financial Leverage = Average Total Assets / Average Equity. |
| BC-3 | ROE = Margin * Turnover * Leverage. |

## Notes

Damodaran refs: #30 (ROE), #22-25 (profit margin). DeltaYoY = (current - prior year) / prior year.
