# UC-CAS-006: ViewMultiples

> **Screen**: CAS-002
> **Bounded Context**: Cash Flow Analysis
> **Actor**: CFO, KTT
> **Trigger**: Click Multiples tab on CAS-002

## Use Case Description

The actor views valuation and performance multiples (EV/EBITDA, P/E, P/B) alongside solvency metrics to assess the company's market valuation relative to financial health.

## Precondition

CAS-002 loaded; market cap data available.

## Postcondition

Multiples displayed alongside solvency metrics.

## Flow

### Main Flow
1. Actor clicks the Multiples tab on CAS-002.
2. System retrieves market capitalization data.
3. System retrieves EV components (market cap + net debt).
4. System retrieves EBITDA and net income from income statement.
5. System retrieves book value of equity from balance sheet.
6. System calculates EV/EBITDA, P/E, P/B ratios.
7. System displays the multiples alongside existing solvency ratios on a single view.

### Alternative Flows
- **AF-1**: No market cap data available → System displays N/A for market-based multiples; shows enterprise value-based multiples only.

### Exception Flows
- **EF-1**: EBITDA = 0 → EV/EBITDA shown as N/A.
- **EF-2**: Net income = 0 or negative → P/E shown as N/A.
- **EF-3**: Book value of equity <= 0 → P/B shown as N/A.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CAS-005 | Parent; solvency ratios on CAS-002. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | EV/EBITDA = Enterprise Value / EBITDA. P/E = Market Cap / Net Income. P/B = Market Cap / Book Value of Equity. |

## Notes

Multiples are displayed with peer comparison when available, sourced from Damodaran references.
