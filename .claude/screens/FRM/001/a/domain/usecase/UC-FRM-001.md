# UC-FRM-001: SearchFormulas

> **Screen**: FRM-001
> **Bounded Context**: Formula Management — Formula Library
> **Actor**: CFO, KTT, QTV
> **Trigger**: Open FRM-001 screen or type in search field

## Use Case Description

The actor searches and filters the formula library by name (TenCongThuc), category (TheLoai), or expression content (BieuThuc), viewing a card list of matching formulas with descriptions. The search is incremental and supports partial matching across all indexed fields.

## Precondition

System initialized; formulas catalog loaded.

## Postcondition

Filtered formula list displayed with matching results.

## Flow

### Main Flow
1. Actor opens FRM-001 screen or types in the search field.
2. System loads formula catalog from FormulaCatalog.
3. System applies search criteria against TenCongThuc, TheLoai, BieuThuc, and MoTa fields.
4. System renders formula card list with MaCongThuc, TenCongThuc, TheLoai, and TrangThai badge.
5. Actor refines search using category filters (RATIO, GROWTH, LEVERAGE, CASH_FLOW, CUSTOM).
6. System updates filtered results in real time.
7. Actor clicks on a formula card to navigate to FRM-002 detail view.

### Alternative Flows
- **AF-1**: No search term → System displays all formulas sorted by MaCongThuc.
- **AF-2**: No results → System displays empty state with suggested search terms.
- **AF-3**: Filter by TrangThai = DEPRECATED → System displays only deprecated formulas with warnings.

### Exception Flows
- **EF-1**: Formula catalog loading failure → System displays error; partial results shown if available.

## Domain Events Emitted

| Event | When |
|---|---|
| FormulaLibraryAccessed | FRM-001 opened |
| FormulaSearchPerformed | Search query submitted |
| FormulaFilterApplied | Category or status filter changed |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-FRM-002 | ViewFormulaDetail — click on card navigates to detail |
| UC-FRM-003 | CalculateFormula — calculated from FRM-001 card or FRM-002 detail |
| UC-FRM-004 | ManageFormulaLibrary — QTV manages library entries |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-FRM-001 | TheLoai must be one of: RATIO, GROWTH, LEVERAGE, CASH_FLOW, CUSTOM |
| BR-FRM-002 | TrangThai must be one of: ACTIVE, DEPRECATED, DRAFT |
| BR-FRM-003 | DRAFT formulas are visible only to KTT and QTV roles |
| BR-FRM-004 | Search must match partial strings (substring match) on TenCongThuc and BieuThuc |

## Notes

Formula cards should display a truncated BieuThuc preview (first 80 characters) to give users context. Full expression is shown in FRM-002.
