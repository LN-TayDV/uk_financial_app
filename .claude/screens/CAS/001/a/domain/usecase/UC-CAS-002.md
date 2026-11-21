# UC-CAS-002: ViewOperatingCF

> **Screen**: CAS-001
> **Bounded Context**: Cash Flow (CF) — Transactional sub-domain
> **Actor**: CFO, KTT
> **Trigger**: Click Operating tab on CAS-001

## Use Case Description

The actor views the operating cash flow section showing all cash movements classified under the Operating category, with breakdown by description code and trend over the selected period.

## Precondition

CAS-001 loaded; operating movements exist.

## Postcondition

Operating cash flow breakdown displayed with category totals.

## Flow

### Main Flow
1. Actor clicks the Operating tab on CAS-001.
2. System retrieves all cash transactions classified as Operating category.
3. System groups transactions by description code (NoiDungGD) and date (NgayGiaoDich).
4. System calculates DongTienThuanLuyKe for the operating category.
5. System displays the operating cash flow breakdown with per-code subtotals, individual transaction rows (date, description, amount, running balance), and period total.

### Alternative Flows
- **AF-1**: Filter by date range within the period → System recalculates totals for the filtered window.

### Exception Flows
- **EF-1**: No operating transactions → System displays empty state with zero total.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CAS-001 | Parent; entry via Operating tab. |
| UC-CAS-003 | Related; investing flows side-by-side. |
| UC-CAS-004 | Related; financing flows side-by-side. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | Operating cash flows include receipts from customers, payments to suppliers, payments to employees, and other operating cash movements. |

## Notes

Operating cash flow classification follows the indirect or direct method as configured in system settings.
