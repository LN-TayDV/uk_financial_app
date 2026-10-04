# UC-FRM-005: ConfigureFormulaParameters

> **Screen**: FRM-101
> **Bounded Context**: Formula Management — Parameter Configuration
> **Actor**: KTT
> **Trigger**: Open FRM-101 screen

## Use Case Description

The actor configures default parameter values and data sources for formulas used across the system, including WACC inputs, risk-free rates, and market benchmark parameters. FormulaParameter values are used as defaults when formulas are calculated without explicit inputs.

## Precondition

User has configuration permission; formulas exist.

## Postcondition

Parameter defaults configured; used in formula calculations across all screens.

## Flow

### Main Flow
1. Actor opens FRM-101 screen.
2. System loads all FormulaParameter definitions (from FRM-001 formulas with declared parameters).
3. System loads current ParameterValue and ParameterSource assignments.
4. System renders parameter configuration grid with current defaults.
5. Actor sets DefaultValue for each parameter.
6. Actor specifies ParameterSource (manual input, GL data, API, or computed).
7. Actor saves configuration.
8. System validates parameter values and ranges; persists FormulaParameter records.
9. System notifies calculation engine of updated defaults.

### Alternative Flows
- **AF-1**: Reset to system defaults → Actor clicks reset; system restores built-in default values.
- **AF-2**: Import from external source → Actor triggers API fetch to update ParameterValue from live source.
- **AF-3**: Override for specific period → Actor sets KyPhanTich-specific override; used instead of default for that period.

### Exception Flows
- **EF-1**: Parameter value out of valid range → System rejects save; highlights parameter.
- **EF-2**: ParameterSource unavailable → System logs warning; falls back to DefaultValue.
- **EF-3**: Permission denied → System returns error; no changes saved.

## Domain Events Emitted

| Event | When |
|---|---|
| FormulaParameterConfigured | Parameter values saved |
| ParameterSourceUpdated | ParameterSource changed for a parameter |
| ParameterOverrideSet | Period-specific override created |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-FRM-003 | CalculateFormula — uses configured defaults when inputs not provided |
| UC-FRM-004 | ManageFormulaLibrary — parameter definitions come from formula catalog |
| UC-FRM-006 | ViewFormulaValidation — validation checks parameter value ranges |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-FRM-020 | ParameterValue must be within the declared valid range for that FormulaParameter |
| BR-FRM-021 | ParameterSource must be one of: MANUAL, GL_DATA, API, COMPUTED |
| BR-FRM-022 | KyPhanTich-specific overrides take precedence over global DefaultValue |
| BR-FRM-023 | Only KTT may configure formula parameters |
| BR-FRM-024 | Changes to ParameterValue take effect immediately in calculation engine |

## Notes

Common parameters requiring configuration include WACC components (cost of equity, cost of debt, tax rate, capital structure weights), risk-free rate (typically 10-year government bond yield), and market risk premium. These should be reviewed quarterly and updated for annual planning cycles.
