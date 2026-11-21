# UC-CAS-003: ViewInvestingCF

> **Screen**: CAS-001
> **Bounded Context**: Cash Flow (CF) — Transactional sub-domain
> **Actor**: CFO, KTT
> **Trigger**: Click Investing tab on CAS-001

## Use Case Description

The actor views the investing cash flow section showing all cash movements classified under the Investing category (CAPEX, acquisitions, asset sales) with period totals.

## Precondition

CAS-001 loaded; investing movements exist.

## Postcondition

Investing cash flow breakdown displayed.

## Flow

### Main Flow
1. Actor clicks the Investing tab on CAS-001.
2. System retrieves all cash transactions classified as Investing category.
3. System groups transactions by description code (NoiDungGD) and sub-category (CAPEX, acquisitions, asset sales).
4. System calculates the net investing cash flow (inflows - outflows).
5. System displays the investing cash flow breakdown with per-sub-category totals, individual transaction rows, and period total.

### Alternative Flows
- **AF-1**: Filter by date range within the period → System recalculates totals for the filtered window.
- **AF-2**: Filter by sub-category (e.g., CAPEX only) → System shows only that subset.

### Exception Flows
- **EF-1**: No investing transactions → System displays empty state with zero total.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CAS-001 | Parent; entry via Investing tab. |
| UC-CAS-002 | Related; operating flows context. |
| UC-CAS-004 | Related; financing flows context. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | Investing cash flows include capital expenditures, acquisitions, proceeds from asset sales, and other long-term investment activities. |

## Notes

CAPEX is a major component of investing cash flow and feeds into FCFF calculations (see UC-CFN-003).
