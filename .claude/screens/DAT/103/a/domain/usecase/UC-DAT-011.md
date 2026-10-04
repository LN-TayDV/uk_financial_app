# UC-DAT-011: ConfigureStaleThresholds

> **Screen**: DAT-103
> **Bounded Context**: Data Governance — Monitoring
> **Actor**: KTT, QTV
> **Trigger**: Open DAT-103 screen

## Use Case Description

The actor configures data freshness thresholds for each analysis pack and data source, setting business day thresholds for WARNING and STALE status, and manages alert notification recipients and channels. This combines the threshold configuration of DAT-101 with alert recipient management of DAT-102 on a single unified screen.

## Precondition

User has admin permission; data sources exist.

## Postcondition

Stale thresholds and alert configurations saved; monitoring active.

## Flow

### Main Flow
1. Actor opens DAT-103 screen.
2. System loads StaleThreshold configurations and AlertSubscription records.
3. System renders the combined view: threshold grid (left) and alert recipient panel (right).
4. Actor configures WARNING and STALE thresholds per analysis pack x data source.
5. Actor enables or disables alerts per source.
6. Actor adds or removes AlertRecipient entries.
7. Actor links recipients to AlertType via AlertSubscription.
8. Actor saves all changes.
9. System validates thresholds and subscription data; persists all.
10. System updates monitoring engine and alert dispatcher with new configuration.

### Alternative Flows
- **AF-1**: Quick threshold edit from DAT-001 → System opens DAT-103 at the relevant source row.
- **AF-2**: Test alert → Actor clicks test on a recipient; system dispatches test notification.
- **AF-3**: No changes made → System detects no delta; no save or event triggered.

### Exception Flows
- **EF-1**: Threshold validation failure → System highlights invalid rows; save blocked.
- **EF-2**: Duplicate email on add → System warns; offer to merge with existing recipient.
- **EF-3**: Permission denied → System returns error; no changes saved.

## Domain Events Emitted

| Event | When |
|---|---|
| StaleThresholdConfigured | Thresholds saved |
| AlertRecipientAdded | New recipient created |
| AlertRecipientRemoved | Recipient deleted |
| AlertSubscriptionUpdated | Subscription links changed |
| MonitoringConfigurationUpdated | Combined configuration applied to monitoring engine |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-DAT-009 | ConfigureStaleThresholds — equivalent threshold logic |
| UC-DAT-010 | ManageAlertRecipients — equivalent alert subscription logic |
| UC-DAT-001 | ViewDataSources — thresholds affect readiness cell coloring |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-DAT-043 | WARNING threshold < STALE threshold must hold for all source-pack combinations |
| BR-DAT-044 | Each active AlertType must have at least one subscribed AlertRecipient |
| BR-DAT-045 | NotificationChannel must be valid (EMAIL, IN_APP, or BOTH) |
| BR-DAT-046 | Only KTT or QTV may configure combined thresholds and alerts |
| BR-DAT-047 | Changes to StaleThreshold take effect immediately; AlertSubscription changes require alert dispatcher restart |

## Notes

DAT-103 unifies the threshold and alert management into a single workflow, reducing context switching for administrators. The left panel handles DataFreshness configuration; the right panel handles AlertRecipient and AlertSubscription management.
