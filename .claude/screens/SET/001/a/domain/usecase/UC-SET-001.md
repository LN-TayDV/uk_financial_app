# UC-SET-001: ViewSettings

> **Screen**: SET-001
> **Bounded Context**: Data Governance
> **Actor**: KTT, QTV, CFO
> **Trigger**: Open SET-001 screen from menu

## Use Case Description

The actor views the system settings categories showing all configurable options including general settings, tax model, bank accounts, permissions, current period, and locale settings.

## Precondition

User has access to settings; the system is initialized.

## Postcondition

Settings categories displayed with current configuration values for all editable settings.

## Flow

### Main Flow
1. Actor opens SET-001 from the application menu.
2. System validates that the actor has at least read access to system settings.
3. System retrieves all settings categories and their current values from the configuration store.
4. System loads the settings metadata: field types, valid ranges, dependencies between settings.
5. System displays the settings dashboard with a category navigation panel (left sidebar or tabs):
   - General: company name, fiscal year start, base currency, reporting currency.
   - Tax Model: tax regime, VAT rate, withholding tax rates, capital gains tax rates.
   - Bank Accounts: list of configured bank accounts with account numbers, currencies, and balances.
   - Permissions: user roles, role-to-permission mappings.
   - Current Period: active accounting period, period lock status.
   - Locale: language, date format, number format, timezone.
6. Actor can click on any category to expand and view the full settings form.

### Alternative Flows
- **AF-1**: Actor has read-only access → The Edit/Update buttons are hidden; actor can view but not modify settings.
- **AF-2**: Some settings are dependent → When a parent setting changes, dependent settings update their available options dynamically.

### Exception Flows
- **EF-1**: Configuration store unavailable → System displays a warning banner and shows cached settings where available.
- **EF-2**: Actor lacks access to settings → System displays an "Access Denied" message.

## Domain Events Emitted

| Event | When |
|---|---|
| SettingsViewed | After the settings dashboard is loaded and displayed |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SET-002 | Extends (updating settings) |
| UC-GOV-001 | References (permission model is configured here) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SET-001 | Settings are scoped to the organization; multi-tenant systems isolate settings per organization. |
| BR-SET-002 | Some settings (e.g., fiscal year start) require period recalculation when changed. |
| BR-SET-003 | Period lock settings affect the ability to post transactions in past periods. |
| BR-SET-004 | Currency settings affect all financial calculations and reporting; changing reporting currency triggers a revaluation. |

## Notes

Settings are cached at the application level. Settings changes take effect immediately for new transactions but may require a cache refresh for existing in-memory state. Sensitive fields (e.g., bank account numbers) may be partially masked in the display.
