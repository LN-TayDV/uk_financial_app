# UC-DAT-010: ManageAlertRecipients

> **Screen**: DAT-102
> **Bounded Context**: Data Governance — Alerting
> **Actor**: KTT, QTV
> **Trigger**: Open DAT-102 screen

## Use Case Description

The actor manages alert notification subscriptions, adding or removing recipients for different alert types (stale data, import failure, reconciliation variance) and specifying notification channels (email, in-app). AlertSubscription links AlertRecipient to AlertType.

## Precondition

User has admin permission.

## Postcondition

Alert subscriptions updated; recipients configured for each alert type.

## Flow

### Main Flow
1. Actor opens DAT-102 screen.
2. System loads all AlertRecipient records.
3. System loads AlertSubscription records linking recipients to alert types.
4. System renders alert management grid by AlertType.
5. Actor adds a new AlertRecipient (name, email, NotificationChannel).
6. Actor creates AlertSubscription linking recipient to one or more AlertType.
7. Actor saves subscription changes.
8. System validates recipient contact information and persists subscriptions.
9. System triggers test notification to new recipient.

### Alternative Flows
- **AF-1**: Remove recipient → System removes AlertSubscription links; AlertRecipient record optionally retained.
- **AF-2**: Change notification channel → System updates AlertRecipient.NotificationChannel; existing subscriptions preserved.

### Exception Flows
- **EF-1**: Invalid email address → System rejects with validation error; no subscription saved.
- **EF-2**: Duplicate recipient → System warns and merges subscriptions for the same email.
- **EF-3**: Permission denied → System returns error; no changes saved.

## Domain Events Emitted

| Event | When |
|---|---|
| AlertRecipientAdded | New AlertRecipient created |
| AlertRecipientRemoved | AlertRecipient deleted or unsubscribed |
| AlertSubscriptionUpdated | AlertSubscription links changed |
| TestNotificationSent | Test alert dispatched to recipient |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-DAT-009 | ConfigureStaleThresholds — threshold alerts use these subscriptions |
| UC-DAT-011 | ConfigureStaleThresholds — DAT-103 combines both screens |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-DAT-038 | NotificationChannel must be one of: EMAIL, IN_APP, BOTH |
| BR-DAT-039 | AlertType must be one of: STALE_DATA, IMPORT_FAILURE, RECONCILIATION_VARIANCE |
| BR-DAT-040 | Each AlertRecipient must have a unique email address |
| BR-DAT-041 | At least one recipient must be subscribed to each active AlertType |
| BR-DAT-042 | Only KTT or QTV may manage alert recipients |

## Notes

In-app notifications are delivered to the user's notification center within the application. Email notifications use the configured SMTP server. Test notifications verify the delivery channel before alerts are active.
