# UC-SYS-001: ViewGeneralSettings

> **Screen**: SYS-101
> **Bounded Context**: Data Governance (Supporting — Transaction Script)
> **Actor**: KTT, QTV
> **Trigger**: Open SYS-101 screen from SET-001 or settings menu

## Use Case Description

The actor views the general system settings showing company profile (name, tax ID, address, industry code), accounting regime (Thong tu compliance), and entity type.

## Precondition

System initialized; user has settings access.

## Postcondition

General settings displayed with current company configuration.

## Flow

### Main Flow
1. User navigates to SET-001 or settings menu and selects SYS-101.
2. System loads company entity from the database.
3. System displays general settings form populated with: Company name, MaSoThue, address fields, industry code (MaNganhKtqd), accounting regime (CheDoKeToan), entity type (LoaiHinhDN), and fiscal year start month (ThangBatDau).
4. System shows the read-only view of all settings.

### Alternative Flows
- **AF-1**: No company record exists → System displays an empty form with required fields highlighted for initial setup.

### Exception Flows
- **EF-1**: User lacks settings access permission → System denies access and displays an authorization error message.

## Domain Events Emitted

| Event | When |
|---|---|
| GeneralSettingsViewed | When SYS-101 screen is loaded |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SYS-002 | Extends: user can edit settings from this view |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SYS-001 | MaSoThue must conform to the 10-digit or 13-digit format per Vietnamese tax regulations |
| BR-SYS-002 | MaNganhKtqd must be a valid industry classification code from the national statistics system |
| BR-SYS-003 | CheDoKeToan must reference a valid Thong tu compliance regime (TT 200, TT 133, or TT 99) |
| BR-SYS-004 | LoaiHinhDN must be one of: CongTyTNHH, CongTyCoPhan, DoanhNghiepNhua, DoanhNghiepTam |
| BR-SYS-005 | ThangBatDau must be between 1 and 12 |

## Notes

Company entity is the aggregate root for all organizational settings. Changes to general settings may affect tax calculation, reporting, and regulatory compliance downstream.
