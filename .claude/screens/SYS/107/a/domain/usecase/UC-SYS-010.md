# UC-SYS-010: ViewLocaleSettings

> **Screen**: SYS-107
> **Bounded Context**: Data Governance — Internationalization
> **Actor**: KTT, QTV, any user
> **Trigger**: Open SYS-107 screen from SET-001

## Use Case Description

The actor views the locale configuration settings showing language preference, display currency, date format, number format, and timezone settings.

## Precondition

System initialized.

## Postcondition

Locale settings displayed with current preferences.

## Flow

### Main Flow
1. User navigates to SET-001 and selects SYS-107.
2. System loads the locale configuration for the current user (or system defaults if no personal preference is set).
3. System displays: Language, Currency, DateFormat, NumberFormat, and TimeZone.
4. System distinguishes between system-level defaults and personal overrides.
5. System renders the view in read-only mode.

### Alternative Flows
- **AF-1**: No personal locale preference set → System displays system defaults with an indicator that personal overrides are not configured.

### Exception Flows
- **EF-1**: User lacks basic access → System denies access and displays an authorization error (rare; locale viewing is typically available to all authenticated users).

## Domain Events Emitted

| Event | When |
|---|---|
| LocaleSettingsViewed | When SYS-107 screen is loaded |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SYS-011 | Extends: user can update locale preferences |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SYS-030 | Language must be one of the supported system languages |
| BR-SYS-031 | Currency must be a valid ISO 4217 currency code |
| BR-SYS-032 | DateFormat must conform to supported patterns (DD/MM/YYYY, MM/DD/YYYY, YYYY-MM-DD) |
| BR-SYS-033 | NumberFormat must specify valid thousands separator and decimal marker combinations |
| BR-SYS-034 | TimeZone must be a valid IANA timezone identifier |

## Notes

Locale settings affect how financial data is displayed (number formatting, currency symbols) but do not affect underlying data values or calculations.
