# UC-PFL-008: AdjustPosition

> **Screen**: PFL-002
> **Bounded Context**: Portfolio Management
> **Actor**: Portfolio Manager
> **Trigger**: Click Adjust on a holding row in PFL-002

## Use Case Description

The actor adjusts a position's quantity or average cost basis to reflect corporate actions (splits, dividends reinvested) or manual corrections without triggering a trade.

## Precondition

A holding exists in the portfolio; user has admin permission; adjustment reason is provided.

## Postcondition

Position quantity and/or cost updated; audit log entry created; NAV recalculated.

## Flow

### Main Flow
1. Actor clicks "Adjust" on a holding row in PFL-002.
2. System validates that the user has admin-level write permission.
3. System opens an adjustment dialog with the following editable fields:
   - New Quantity (override current quantity)
   - New Cost Basis (override average cost basis per share)
   - Adjustment Reason (required): dropdown with options: Corporate Action (Stock Split), Corporate Action (Dividend Reinvested), Manual Correction, Correction of Trade Error, Other.
   - Notes (optional free text).
4. Actor enters the new quantity and/or cost basis values.
5. Actor selects the adjustment reason from the dropdown.
6. Actor optionally adds notes describing the adjustment.
7. Actor confirms the adjustment.
8. System validates the input: quantity >= 0, cost basis >= 0.
9. System creates an audit log entry recording: old quantity, new quantity, old cost basis, new cost basis, reason, notes, actor, timestamp.
10. System updates the Holding entity with the new quantity and cost basis.
11. System recalculates the portfolio's aggregate NAV and cost basis.
12. System emits PositionAdjusted domain event.
13. System refreshes the holding row on PFL-002.

### Alternative Flows
- **AF-1**: Adjustment of zero quantity → System treats this as equivalent to removing the holding (UC-PFL-007 Archive flow) after confirmation.
- **AF-2**: Bulk adjustment → Actor can select multiple holdings and apply a single adjustment (e.g., a 2-for-1 stock split affecting multiple positions).

### Exception Flows
- **EF-1**: User lacks admin permission → System displays a permission error; the Adjust button is hidden for non-admin users.
- **EF-2**: Adjustment reason not provided → System blocks submission and highlights the reason field as required.
- **EF-3**: Invalid values (negative, non-numeric) → System highlights invalid fields and prevents submission.
- **EF-4**: Holding is part of a pending order → System displays a warning: completing this adjustment may affect the pending order. Actor can proceed or cancel.

## Domain Events Emitted

| Event | When |
|---|---|
| PositionAdjusted | After the holding is updated with new quantity/cost basis |
| PositionAdjustmentLogged | After the audit log entry is created |
| PortfolioNAVUpdated | After the portfolio's NAV is recalculated |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-PFL-005 | Extends (parent screen) |
| UC-PFL-006 | Related (adding a position is the inverse of adjustment) |
| UC-PFL-007 | Related (removing a position; adjustment to zero is equivalent to archive) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-PFL-030 | Adjusting a holding does NOT create a trade in ORD-001; it is purely an administrative correction. |
| BR-PFL-031 | All adjustments must have a reason selected from the predefined list. |
| BR-PFL-032 | Audit log entries for adjustments are immutable and retained indefinitely. |
| BR-PFL-033 | Cost basis adjustments affect unrealized P&L calculations immediately but do not create realized P&L events. |
| BR-PFL-034 | Quantity adjustments are used to record stock splits: e.g., 2-for-1 split doubles quantity and halves cost basis per share. |

## Notes

Adjustments should be rare and require admin-level permission. For dividend reinvestments, the adjustment records the additional shares received at the reinvestment price. Stock splits and reverse splits use the quantity field to reflect the new share count while maintaining proportional cost basis.
