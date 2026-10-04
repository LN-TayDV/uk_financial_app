# UC-FRM-002: ViewFormulaDetail

> **Screen**: FRM-002
> **Bounded Context**: Formula Management — Formula Library
> **Actor**: CFO, KTT
> **Trigger**: Click on a formula card in FRM-001

## Use Case Description

The actor views the detailed formula page showing the full expression (BieuThuc), variable definitions (BienSo), calculation methodology, source references, and version history. Each formula revision is tracked by PhienBan for audit and rollback.

## Precondition

Formula exists in catalog; selected from FRM-001.

## Postcondition

Formula detail displayed with expression and all variable definitions.

## Flow

### Main Flow
1. Actor clicks on a formula card in FRM-001.
2. System loads formula record including all BienSo definitions.
3. System loads version history (PhienBan list) for the formula.
4. System renders the detail page with full BieuThuc, variable list, MoTa, and source references.
5. Actor views step-by-step calculation breakdown.
6. Actor browses version history and compares previous PhienBan entries.
7. Actor may initiate calculation with current values (triggers UC-FRM-003).

### Alternative Flows
- **AF-1**: Formula is DRAFT → System displays draft watermark; calculation blocked.
- **AF-2**: Formula has source reference → System displays linked source document or VAS reference.
- **AF-3**: Compare versions → Actor selects two PhienBan entries; system renders side-by-side diff.

### Exception Flows
- **EF-1 | Formula not found** → System returns to FRM-001 with error message.
- **EF-2**: Circular variable reference detected → System displays warning badge on affected BienSo.

## Domain Events Emitted

| Event | When |
|---|---|
| FormulaDetailViewed | FRM-002 detail page opened |
| FormulaVersionCompared | Actor compares two PhienBan entries |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-FRM-001 | SearchFormulas — parent; navigation from card list |
| UC-FRM-003 | CalculateFormula — can be triggered from detail page |
| UC-FRM-004 | ManageFormulaLibrary — QTV may edit from detail page |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-FRM-005 | BienSo definitions must include name, type, unit, and description |
| BR-FRM-006 | BieuThuc must pass syntax validation before being saved |
| BR-FRM-007 | PhienBan is auto-incremented on every save |
| BR-FRM-008 | DRAFT formulas cannot be used in calculations until set to ACTIVE |

## Notes

BienSo variable types should be clearly distinguished (input, computed, constant). Source references should link to the VAS/Thông tư document or academic paper that justifies the formula methodology.
