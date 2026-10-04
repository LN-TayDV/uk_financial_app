# UC-CAS-004: ViewFinancingCF

> **Screen**: CAS-001
> **Bounded Context**: Cash Flow (CF) — Transactional sub-domain
> **Actor**: CFO, KTT
> **Trigger**: Click Financing tab on CAS-001

## Use Case Description

The actor views the financing cash flow section showing all cash movements classified under the Financing category (debt repayment, equity issuance, dividends) with period totals.

## Precondition

CAS-001 loaded; financing movements exist.

## Postcondition

Financing cash flow breakdown displayed.

## Flow

### Main Flow
1. Actor clicks the Financing tab on CAS-001.
2. System retrieves all cash transactions classified as Financing category.
3. System groups transactions by description code and sub-category (debt repayment, equity issuance, dividends).
4. System calculates the net financing cash flow.
5. System displays the financing cash flow breakdown with per-sub-category totals, individual transaction rows, and period total.

### Alternative Flows
- **AF-1**: Filter by date range within the period → System recalculates totals for the filtered window.
- **AF-2**: Filter by sub-category (e.g., dividends only) → System shows only that subset.

### Exception Flows
- **EF-1**: No financing transactions → System displays empty state with zero total.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CAS-001 | Parent; entry via Financing tab. |
| UC-CAS-002 | Related; operating flows context. |
| UC-CAS-003 | Related; investing flows context. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | Financing cash flows include debt issuance/repayment, equity issuance/repurchase, and dividend payments. |

## Notes

Net cash flow = Operating + Investing + Financing. This reconciles to the change in cash balance.
