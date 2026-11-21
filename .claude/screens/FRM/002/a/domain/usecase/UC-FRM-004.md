# UC-FRM-004: ManageFormulaLibrary

> **Screen**: FRM-002
> **Bounded Context**: Formula Management
> **Actor**: KTT, QTV
> **Trigger**: Open FRM-002 screen

## Use Case Description

The actor manages the formula library by creating new formulas, editing existing ones, deprecating outdated formulas, and managing version history. Each change creates a new PhienBan entry and is audit-logged. The actor controls TrangThai lifecycle from DRAFT through ACTIVE to DEPRECATED.

## Precondition

User has admin permission.

## Postcondition

Formula library updated; new version created on edit; deprecated formulas marked.

## Flow

### Main Flow
1. Actor opens FRM-002 screen in management mode.
2. System loads formula catalog with all versions.
3. Actor selects a formula to edit or clicks Create New.
4. Actor modifies BieuThuc, BienSo definitions, TheLoai, MoTa, or TrangThai.
5. System validates BieuThuc syntax and BienSo completeness.
6. Actor saves changes.
7. System creates new PhienBan entry; updates formula record.
8. System logs change with actor, timestamp, and delta.
9. System refreshes the formula card list.

### Alternative Flows
- **AF-1**: Deprecate formula → Actor sets TrangThai to DEPRECATED; system warns if formula is used in active calculations.
- **AF-2**: Restore deprecated formula → Actor sets TrangThai back to ACTIVE; PhienBan incremented.
- **AF-3**: Duplicate formula → Actor creates a copy of an existing formula with a new MaCongThuc for customization.

### Exception Flows
- **EF-1**: Syntax error in BieuThuc → System rejects save; highlights error position in expression.
- **EF-2**: Circular reference detected → System rejects save with circular reference path displayed.
- **EF-3**: Duplicate MaCongThuc → System rejects save; prompts actor to choose unique identifier.
- **EF-4**: Formula used in active analysis → System warns but allows deprecation with confirmation.

## Domain Events Emitted

| Event | When |
|---|---|
| FormulaCreated | New formula added to library |
| FormulaEdited | Existing formula modified; new PhienBan created |
| FormulaDeprecated | TrangThai changed to DEPRECATED |
| FormulaActivated | TrangThai changed from DRAFT to ACTIVE |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-FRM-001 | SearchFormulas — library changes reflected in search results |
| UC-FRM-002 | ViewFormulaDetail — detail page reflects current PhienBan |
| UC-FRM-003 | CalculateFormula — deprecation warning issued when calculating deprecated formulas |
| UC-FRM-006 | ViewFormulaValidation — validation run after formula edit |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-FRM-014 | MaCongThuc must be unique across the entire formula catalog |
| BR-FRM-015 | BieuThuc syntax validation must pass before save is allowed |
| BR-FRM-016 | Deprecating a formula triggers a warning if it is referenced by active calculations |
| BR-FRM-017 | PhienBan is immutable once created; rollback is achieved by editing to match a previous version |
| BR-FRM-018 | Only KTT or QTV may create, edit, or deprecate formulas |
| BR-FRM-019 | TrangThai lifecycle: DRAFT -> ACTIVE -> DEPRECATED (no reverse from DEPRECATED to ACTIVE without confirmation) |

## Notes

Before deprecating a formula, audit all active analyses and dashboards that reference it. Consider creating a replacement formula with a new MaCongThuc rather than directly deprecating a formula that is in active use.
