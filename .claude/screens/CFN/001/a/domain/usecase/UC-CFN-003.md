# UC-CFN-003: CalculateFCFF

> **Screen**: CFN-001
> **Bounded Context**: CFO Analytics — Profitability Analysis (BC-3 sub-domain)
> **Actor**: CFO, KTT
> **Trigger**: Click FCFF calculation on CFN-001

## Use Case Description

The actor calculates Free Cash Flow to Firm (FCFF) using NOPAT plus depreciation minus capital expenditures and change in working capital, supporting valuation analysis.

## Precondition

CFN-001 loaded; income statement and balance sheet available.

## Postcondition

FCFF calculated and displayed with component breakdown.

## Flow

### Main Flow
1. Actor clicks FCFF calculation on CFN-001.
2. System retrieves income statement: EBIT, tax rate.
3. System calculates NOPAT = EBIT * (1 - tax rate).
4. System retrieves depreciation and amortization from income statement or cash flow statement.
5. System retrieves capital expenditures (CAPEX) from investing cash flows.
6. System retrieves change in working capital from balance sheet (current period vs prior period).
7. System calculates FCFF = NOPAT + D&A - CAPEX - Change in WC.
8. System displays FCFF with component breakdown and period-over-period change.

### Alternative Flows
- **AF-1**: Actor adjusts the discount rate → System recalculates DCF valuation using new WACC (from UC-CFN-002).

### Exception Flows
- **EF-1**: CAPEX data unavailable → System displays partial FCFF; flags CAPEX as estimated or zero.
- **EF-2**: Change in WC cannot be derived → System omits WC component with note.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | Calculation-only; FCFF is a computed value. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CFN-001 | Parent; FCFF is part of consolidated financials. |
| UC-CFN-002 | Related; WACC is the discount rate for DCF. |

## Business Rules

| Rule ID | Rule |
|---|---|
| BC-3 | FCFF = NOPAT + D&A - CAPEX - Change in Working Capital. NOPAT = EBIT * (1 - tax rate). |

## Notes

FCFF is a key input to DCF valuation. The FCFF result feeds into enterprise value: EV = sum of discounted FCFF + terminal value.
