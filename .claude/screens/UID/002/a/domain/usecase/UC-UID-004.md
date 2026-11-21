# UC-UID-004: EmitPeriodQuery

> **Screen**: UID-002
> **Bounded Context**: Analytics Intelligence — Period Navigation
> **Actor**: CFO, KTT, GD
> **Trigger**: Select a period or period range on any screen and emit query

## Use Case Description

The actor emits a period query from any screen's period selector, and the system broadcasts the selected period context to all open screens ensuring consistent data navigation across the application.

## Precondition

Period spine configured; user has navigation access

## Postcondition

Period query broadcast; all dependent screens refresh with new period context

## Flow

### Main Flow
1. Actor selects a period or period range using the period selector on any screen
2. System constructs a PeriodQuery value object containing: start date, end date, fiscal year, quarter, month, and comparison flag
3. System validates the selected period against the configured period spine (ensuring it falls within available data boundaries)
4. System emits the PeriodQuery as a cross-screen broadcast event
5. All subscribed screens receive the PeriodQuery event and extract the relevant period parameters
6. Each dependent screen recalculates its KPIs and reloads data for the new period context
7. System updates the global period context indicator (e.g., in the application header) to reflect the active period
8. Actor observes updated data across all screens simultaneously

### Alternative Flows
- **AF-1**: Actor selects a comparison period in addition to the base period → system constructs both a base PeriodQuery and a ComparisonPeriod; both are broadcast and comparison views are activated
- **AF-2**: Actor selects a partial period range that overlaps fiscal boundaries → system normalises the range to align with the configured fiscal year

### Exception Flows
- **EF-1**: Selected period falls outside available data boundaries → display a warning with the valid range and offer to adjust to the nearest available period
- **EF-2**: Period spine not configured → display "Period configuration unavailable" and disable period selection; use system default period (current fiscal year)
- **EF-3**: Broadcast fails (no screens subscribed) → log the event but do not show an error to the actor; the query is still considered valid

## Domain Events Emitted

| Event | When |
|---|---|
| PeriodQueryEmitted | When a valid period selection is made and broadcast |
| ComparisonPeriodSelected | When a comparison period is included in the query |
| GlobalPeriodContextUpdated | When the application-wide period context is updated |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-UID-005 | is-extended by — preset application triggers this UC with a pre-defined period |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-UID-011 | PeriodQuery must conform to the configured fiscal calendar (e.g., April-March for UK fiscal year) |
| BR-UID-012 | ComparisonPeriod cannot span a fiscal year boundary unless the fiscal calendar explicitly supports it |
| BR-UID-013 | Period selection must respect data availability windows; no data may be requested outside the available window without a warning |
| BR-UID-014 | The broadcast mechanism must deliver the PeriodQuery to all screens within the same render cycle |

## Notes

- The PeriodQuery VO captures: TimeRange, fiscal year, quarter, month, and optional ComparisonPeriod
- All screens that display time-sensitive data must subscribe to the PeriodQuery broadcast
- The PresetPack defines the set of available presets; selecting a preset triggers UC-UID-005 which then emits a PeriodQuery
