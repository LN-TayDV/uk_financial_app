# UC-UID-005: ApplyPreset

> **Screen**: UID-002
> **Bounded Context**: Analytics Intelligence — Period Navigation
> **Actor**: CFO, KTT
> **Trigger**: Click a preset button (YTD, QTD, MTD, CAGR, 1Y, 3Y, ALL) on any screen

## Use Case Description

The actor applies a period preset that automatically sets the analysis period range and grain according to the selected preset definition, recalculating all KPIs for the new context.

## Precondition

Presets configured in the system

## Postcondition

Period range set according to preset; all KPIs recalculated; chart and table updated

## Flow

### Main Flow
1. Actor clicks a preset button (YTD, QTD, MTD, CAGR, 1Y, 3Y, ALL) on any screen
2. System identifies the selected PresetPack and its corresponding preset definition
3. System determines the effective period range based on the preset type relative to the current fiscal date
4. System constructs the appropriate PeriodQuery with the computed start date, end date, and period grain
5. System emits the PeriodQuery broadcast (as per UC-UID-004) to all open screens
6. All dependent screens recalculate their KPIs using the new period range
7. Charts and tables refresh to reflect the new period context
8. System highlights the active preset button and dims others to indicate the current selection
9. System logs the preset application with actor, preset type, and effective date range

### Alternative Flows
- **AF-1**: CAGR preset selected → system computes the compound annual growth rate over the longest available data window; sets period range to the maximum contiguous data range
- **AF-2**: Actor applies a preset that returns the same period as currently active → system still emits the PeriodQuery to ensure UI consistency and recalculation of derived values
- **AF-3**: Comparison mode active when preset applied → system retains comparison settings and re-applies them to the new base period range

### Exception Flows
- **EF-1**: Preset requires more data than available (e.g., 3Y CAGR on 18 months of data) → display a warning with available range; apply the longest feasible period instead
- **EF-2**: Preset conflicts with active fiscal lock (e.g., locked to a specific fiscal year) → display "Period locked — unlock fiscal settings to apply preset"; do not change the period
- **EF-3**: Preset not found in PresetPack → display "Preset not available" and list available presets

## Domain Events Emitted

| Event | When |
|---|---|
| PresetApplied | When a preset button is clicked and the period range is computed |
| PeriodQueryEmitted | When the constructed PeriodQuery is broadcast (via UC-UID-004) |
| KPIRecalculationTriggered | When all KPIs are instructed to recalculate for the new period |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-UID-004 | calls — ApplyPreset constructs and emits a PeriodQuery as part of its flow |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-UID-015 | Preset definitions must be stored in PresetPack and must cover: YTD, QTD, MTD, CAGR, 1Y, 3Y, ALL |
| BR-UID-016 | CAGR preset must use XIRR-equivalent calculation for the period window and report the effective date range used |
| BR-UID-017 | Period grain (daily, weekly, monthly, quarterly, annual) must be set automatically based on the preset type and the effective period range |
| BR-UID-018 | Applying a preset must not override fiscal lock settings unless the actor explicitly requests it |
| BR-UID-019 | ALL preset must set the period range to the maximum contiguous available data range |

## Notes

- Preset button labels should be consistent across all screens; the PresetPack defines the canonical label and behaviour
- YTD/QTD/MTD are relative to the current fiscal period; 1Y/3Y are calendar-relative; ALL spans the full data range
- The preset system should support custom presets defined by the organisation in addition to the standard presets
