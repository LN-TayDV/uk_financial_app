# UC-CAS-001: ViewCashFlowSummary

> **Screen**: CAS-001
> **Bounded Context**: Cash Flow (CF) — Transactional sub-domain
> **Actor**: CFO, KTT, GD
> **Trigger**: Open CAS-001 screen

## Use Case Description

The actor views the cash flow summary dashboard showing total available balance across all linked bank accounts, net cash flow (inflows minus outflows) for the selected period, and liquidity ratios (quick ratio, cash ratio).

## Precondition

At least one bank account linked (SET-CF-01); transactions exist.

## Postcondition

Cash flow summary displayed with KPIs and balance overview.

## Flow

### Main Flow
1. Actor opens CAS-001 screen.
2. System retrieves all linked bank accounts (TaiKhoanNH) and their current balances.
3. System calculates TongSoDuKhaDung = sum of all account balances.
4. System retrieves all cash transactions for the selected period.
5. System classifies transactions into Operating, Investing, and Financing categories.
6. System calculates net cash flow = total inflows - total outflows.
7. System computes liquidity ratios: HeSoThanhToanNhanh (Quick Ratio) and HeSoTienMat (Cash Ratio).
8. System displays the cash flow summary dashboard with KPIs, balance overview, and net flow.

### Alternative Flows
- **AF-1**: No bank accounts linked → System shows onboarding prompt to link bank account (SET-CF-01).
- **AF-2**: No transactions in selected period → System shows zero balances; empty state for flows.

### Exception Flows
- **EF-1**: Bank account data unavailable → System displays last known balance with stale indicator.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CAS-002 | Extends; operating cash flow detail. |
| UC-CAS-003 | Extends; investing cash flow detail. |
| UC-CAS-004 | Extends; financing cash flow detail. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | Quick Ratio = (Current Assets - Inventory) / Current Liabilities. Cash Ratio = Cash / Current Liabilities. |

## Notes

The cash flow summary is the entry point for all three cash flow categories. Damodaran BC-14 (Portfolio NAV / liquidity position) informs the ratio calculations.
