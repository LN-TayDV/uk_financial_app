# UC-SYS-011: UpdateLocaleSettings

> **Screen**: SYS-107
> **Bounded Context**: Data Governance — Internationalization
> **Actor**: any user (for personal preferences), KTT (for system defaults)
> **Trigger**: Click Edit on SYS-107

## Use Case Description

The actor updates locale preferences including language, currency, date/number format, and timezone. Personal preferences override system defaults for individual users.

## Precondition

User has preference change permission.

## Postcondition

Locale settings updated; UI refreshes with new format preferences.

## Flow

### Main Flow
1. User clicks Edit on SYS-107.
2. System unlocks locale preference fields.
3. User modifies one or more locale settings.
4. User clicks Save.
5. System validates inputs against business rules (BR-SYS-030 through BR-SYS-034).
6. System saves the preference as a personal override (for regular users) or as the system default (for KTT).
7. System refreshes the UI in the current session to reflect new format preferences.
8. System displays a success notification.
9. System refreshes to read-only mode.

### Alternative Flows
- **AF-1**: User clicks Cancel → System discards changes and returns to read-only view.
- **AF-2**: KTT updates system defaults → System propagates the new defaults to all users who have no personal override set.

### Exception Flows
- **EF-1**: Validation failure (unsupported format pattern) → System highlights invalid fields; changes are not saved.
- **EF-2**: User lacks preference change permission → System denies the edit action.
- **EF-3**: Session format refresh failure → System saves the preference; user is informed they may need to refresh the browser.

## Domain Events Emitted

| Event | When |
|---|---|
| LocaleSettingsUpdated | Upon successful save of locale preferences |
| SystemDefaultLocaleChanged | When KTT updates system-level locale defaults |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SYS-010 | Extends: edit action initiated from the view use case |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SYS-030 | Language must be one of the supported system languages |
| BR-SYS-031 | Currency must be a valid ISO 4217 currency code |
| BR-SYS-032 | DateFormat must conform to supported patterns (DD/MM/YYYY, MM/DD/YYYY, YYYY-MM-DD) |
| BR-SYS-033 | NumberFormat must specify valid thousands separator and decimal marker combinations |
| BR-SYS-034 | TimeZone must be a valid IANA timezone identifier |
| BR-SYS-035 | Only KTT may update system-level locale defaults |
| BR-SYS-036 | Personal preferences take precedence over system defaults for the individual user |
| BR-SYS-037 | Changing number format does not change the underlying numeric precision of stored data |

## Notes

Currency preference affects display only. All financial calculations continue to use the base currency defined in company settings. Users may reset to system defaults at any time.
