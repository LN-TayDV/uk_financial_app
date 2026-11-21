# UC-SET-002: UpdateSettings

> **Screen**: SET-001
> **Bounded Context**: Data Governance
> **Actor**: KTT, QTV
> **Trigger**: Click Edit or Update on a settings section in SET-001

## Use Case Description

The actor updates system configuration settings such as company details, tax model parameters, bank account mappings, period spine, or locale preferences. Changes are validated and persisted.

## Precondition

User has admin permission on the settings section; required fields are provided.

## Postcondition

Settings updated and persisted; affected screens and calculations reflect new values.

## Flow

### Main Flow
1. Actor clicks the Edit button on a settings section in SET-001.
2. System validates that the actor has admin-level write permission for the selected settings category.
3. System loads the current values and displays an editable form with all configurable fields.
4. Actor modifies one or more settings fields.
5. Actor submits the changes (clicks Save or Update).
6. System validates all input values against field types, ranges, and cross-field dependencies.
7. For each changed setting, system checks whether the change requires downstream recalculation:
   - If recalculation is required (e.g., changing fiscal year start, tax rates), system prompts the actor to confirm.
   - System records a recalculation job in the background queue.
8. System persists the updated settings to the configuration store.
9. System invalidates the settings cache and notifies all connected application instances.
10. System emits the SettingsUpdated domain event with the list of changed settings.
11. System displays a success confirmation and closes the edit form.
12. Affected screens and calculations refresh with the new values.

### Alternative Flows
- **AF-1**: Batch update → Actor can modify settings across multiple categories before submitting; each category is validated independently.
- **AF-2**: Cancel before save → Actor cancels the edit form; no changes are persisted.
- **AF-3**: Recalculation required → Actor confirms the changes; system schedules background recalculation jobs and shows a progress indicator.

### Exception Flows
- **EF-1**: Actor lacks admin permission → System displays a permission error and blocks the edit form.
- **EF-2**: Validation failure → System highlights invalid fields with error messages and prevents submission.
- **EF-3**: Concurrent edit conflict → System detects that another user has modified the same settings; actor is prompted to review the conflicting changes and re-apply.
- **EF-4**: Critical setting change (e.g., base currency) → System requires an additional confirmation step and logs the change with elevated audit severity.

## Domain Events Emitted

| Event | When |
|---|---|
| SettingsUpdated | After the settings are persisted to the configuration store |
| SettingsRecalculationScheduled | When a settings change triggers a downstream recalculation |
| SettingsAuditLogCreated | After the audit log entry is created for the settings change |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SET-001 | Is-extended-by (parent screen) |
| UC-GOV-001 | References (permission changes affect user access) |
| UC-CAS-001 | Affected by (bank account settings) |
| UC-TAX-001 | Affected by (tax model settings) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SET-005 | All settings changes are logged in the audit log with actor, timestamp, old value, and new value. |
| BR-SET-006 | Sensitive settings changes (e.g., currency, tax model) require admin-level permission. |
| BR-SET-007 | Period settings changes cannot affect periods that are already locked. |
| BR-SET-008 | Changing the base currency triggers a revaluation of all monetary balances at the current exchange rate. |
| BR-SET-009 | Settings changes take effect for new transactions immediately; existing data is unaffected unless recalculation is explicitly triggered. |

## Notes

Settings are versioned; previous values are retained in the audit log for rollback purposes. Critical settings (currency, fiscal year, tax model) should be changed with care and ideally during a period close. Bank account changes do not affect existing reconciled transactions.
