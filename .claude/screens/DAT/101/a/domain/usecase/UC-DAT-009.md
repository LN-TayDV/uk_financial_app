# UC-DAT-009: ConfigureStaleThresholds

> **Screen**: DAT-101
> **Bounded Context**: Data Governance — Monitoring
> **Actor**: KTT, QTV
> **Trigger**: Open DAT-101 screen

## Use Case Description

The actor configures stale data thresholds for each data source, setting the number of business days after which data is considered WARNING, STALE, or FAILED, and enabling or disabling alerts. StaleThreshold values drive the TrangThaiO coloring in DAT-001 and alert generation.

## Precondition

User has admin permission; data sources exist.

## Postcondition

Stale thresholds configured; alert system updated; events saved.

## Flow

### Main Flow
1. Actor opens DAT-101 screen.
2. System loads existing StaleThreshold configurations for all data sources.
3. System renders threshold configuration grid with DataFreshness indicators.
4. Actor selects a data source and sets WARNING threshold (business days).
5. Actor sets STALE threshold (business days).
6. Actor sets FAILED threshold (business days).
7. Actor toggles alert enable/disable per source.
8. Actor saves configuration.
9. System validates thresholds (WARNING < STALE < FAILED) and persists StaleThreshold.
10. System triggers alert configuration update for affected sources.

### Alternative Flows
- **AF-1**: Thresholds already configured → System pre-fills current values; actor may modify.
- **AF-2**: Disable alerts → System removes alert subscriptions for that source but retains threshold values.

### Exception Flows
- **EF-1**: WARNING threshold >= STALE threshold → System rejects save with validation error.
- **EF-2**: Permission denied → System displays error; no changes saved.
- **EF-3**: No data sources exist → System displays empty state; configuration deferred.

## Domain Events Emitted

| Event | When |
|---|---|
| StaleThresholdConfigured | Thresholds saved for a source |
| AlertConfigurationUpdated | Alert subscriptions modified based on threshold changes |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-DAT-001 | ViewDataSources — thresholds drive TrangThaiO coloring |
| UC-DAT-010 | ManageAlertRecipients — thresholds trigger alerts to configured recipients |
| UC-DAT-011 | ConfigureStaleThresholds — DAT-103 combines this with alert management |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-DAT-033 | StaleThreshold values are in business days; must be non-negative integers |
| BR-DAT-034 | WARNING threshold must be less than STALE threshold |
| BR-DAT-035 | STALE threshold must be less than FAILED threshold |
| BR-DAT-036 | Only KTT or QTV may configure stale thresholds |
| BR-DAT-037 | Threshold changes apply immediately to active monitoring |

## Notes

Thresholds should be set conservatively to avoid alert fatigue. Consider data source update frequency when setting WARNING thresholds (e.g., monthly BCTC sources can tolerate longer thresholds than daily NH sources).
