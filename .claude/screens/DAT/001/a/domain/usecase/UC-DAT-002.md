# UC-DAT-002: ConfigureSource

> **Screen**: DAT-001
> **Bounded Context**: Data Governance — Data Readiness
> **Actor**: KTT, QTV
> **Trigger**: Click on a source cell or Configure button in DAT-001

## Use Case Description

The actor configures a data source connection or mapping, specifying parameters such as file format, import frequency, and field mapping to the GL system. This is a prerequisite for data import and determines how source data is interpreted and mapped to the GL.

## Precondition

Source cell exists in matrix; user has configuration permission.

## Postcondition

Source configuration saved; cell status updated after next import.

## Flow

### Main Flow
1. Actor clicks on a source cell or Configure button in DAT-001.
2. System displays source configuration panel with current settings.
3. Actor specifies file format (CSV, Excel, XML, API).
4. Actor sets import frequency (manual, daily, weekly, monthly).
5. Actor maps source fields to GL account fields using field mapping interface.
6. Actor saves configuration.
7. System validates mapping rules and saves to GLMapping.
8. System confirms save and returns to DAT-001 matrix.

### Alternative Flows
- **AF-1**: Source already configured → System pre-fills current values; actor may override.
- **AF-2**: Partial mapping → System warns about unmapped required fields before saving.

### Exception Flows
- **EF-1**: Invalid mapping rule → System displays validation error; prevents save until corrected.
- **EF-2**: Permission denied → System returns error message; no configuration saved.

## Domain Events Emitted

| Event | When |
|---|---|
| SourceConfigurationSaved | Configuration successfully saved |
| MappingRuleCreated | New GLMapping rules persisted |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-DAT-001 | ViewDataSources — parent; configuration affects matrix cell status |
| UC-DAT-003 | ImportData — depends on this configuration being complete |
| UC-DAT-005 | ViewGLMapping — shares GLMapping data; config must respect existing mappings |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-DAT-005 | All required GL fields must be mapped before import is allowed |
| BR-DAT-006 | Import frequency must be one of: MANUAL, DAILY, WEEKLY, MONTHLY |
| BR-DAT-007 | Only QTV or KTT role may configure data sources |
| BR-DAT-008 | Source configuration changes invalidate any previously imported data for that source |

## Notes

Field mapping uses the AccountCategory VO to categorize GL accounts. Circular references in mapping rules must be detected and rejected.
