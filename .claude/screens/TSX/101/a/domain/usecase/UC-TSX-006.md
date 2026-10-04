# UC-TSX-006: ManagePresetPacks

> **Screen**: TSX-101
> **Bounded Context**: Time Series Analytics — Customization
> **Actor**: KTT, QTV
> **Trigger**: Open TSX-101 preset management

## Use Case Description

The actor manages preset metric packs that bundle a curated set of KPIs with pre-configured period ranges and display settings, enabling quick switching between different analytical views.

## Precondition

User has admin permission.

## Postcondition

Preset packs created/updated/deleted; available to all users.

## Flow

### Main Flow
1. User opens TSX-101 preset management section.
2. System loads all existing PresetPack entities.
3. System displays the preset pack list with name, description, included metrics, and usage count.
4. User creates a new preset pack:
   a. User enters pack name and description.
   b. User selects the bundled metrics from the catalog.
   c. User configures the default period range and grain.
   d. User sets display preferences (chart type, KpiTomTat configuration).
   e. User clicks Save.
   f. System validates the preset configuration.
   g. System creates the PresetPack entity.
5. User edits an existing preset pack:
   a. User selects the preset pack.
   b. User modifies name, metrics, period range, or display settings.
   c. User clicks Save.
   d. System validates and updates the PresetPack entity.
6. User deletes a preset pack:
   a. User selects the preset pack and clicks Delete.
   b. System prompts for confirmation.
   c. User confirms.
   d. System deactivates the PresetPack entity (soft delete).

### Alternative Flows
- **AF-1**: User duplicates an existing preset → System creates a copy with " (Copy)" appended to the name for further customization.
- **AF-2**: User with non-admin role attempts to manage presets → System denies access; presets are admin-only.

### Exception Flows
- **EF-1**: Duplicate preset pack name → System rejects the save and prompts for a unique name.
- **EF-2**: Preset pack in use by other users during deletion → System warns about impact and allows force delete with confirmation.

## Domain Events Emitted

| Event | When |
|---|---|
| PresetPackCreated | When a new preset pack is saved |
| PresetPackUpdated | When an existing preset pack is modified |
| PresetPackDeactivated | When a preset pack is deleted |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-TSX-001 | Extends: preset packs are applied from TSX-001 |
| UC-TSX-005 | Related: favorite metrics are personal; preset packs are shared |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-TSX-025 | Only KTT and QTV roles may create, edit, or delete preset packs |
| BR-TSX-026 | PresetPack name must be unique across the system |
| BR-TSX-027 | PresetPack must contain at least 1 metric |
| BR-TSX-028 | Default period range must fall within the PeriodSpine boundaries |
| BR-TSX-029 | PresetPacks are available to all users in the system |
| BR-TSX-030 | Deactivated preset packs are retained in the database for audit purposes |

## Notes

Preset packs represent shared analytical configurations. Changes to a preset pack affect all users who have applied it. Communicate preset changes to users in advance when modifying widely-used packs.
