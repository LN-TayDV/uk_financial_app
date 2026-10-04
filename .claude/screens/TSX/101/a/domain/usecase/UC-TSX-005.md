# UC-TSX-005: ManageFavoriteMetrics

> **Screen**: TSX-101
> **Bounded Context**: Time Series Analytics — Customization
> **Actor**: CFO, KTT
> **Trigger**: Click Manage Favorites on TSX-001 or open TSX-101

## Use Case Description

The actor manages their personal list of favorite KPI metrics, adding or removing metrics for quick access in the multi-period workspace. Favorites appear in a dedicated quick-select panel.

## Precondition

User has personalized workspace.

## Postcondition

Favorite metrics list updated; quick-select panel reflects changes.

## Flow

### Main Flow
1. User opens TSX-101 or clicks Manage Favorites on TSX-001.
2. System loads the user's current favorite metrics list.
3. System displays the full available metric catalog alongside the user's current favorites.
4. User adds or removes metrics from the favorites list.
5. User clicks Save.
6. System updates the FavoriteMetric entities for the current user.
7. System refreshes the quick-select panel in TSX-001 with the updated list.
8. System displays a success notification.

### Alternative Flows
- **AF-1**: User adds a metric already in favorites → System ignores the duplicate and displays a notification.
- **AF-2**: User removes all favorites → System allows an empty favorites list; quick-select panel displays a prompt to add metrics.
- **AF-3**: User cancels without saving → System discards all changes and returns to the previous state.

### Exception Flows
- **EF-1**: Metric no longer available in catalog → System marks the favorite as deprecated and prompts the user to remove or replace it.

## Domain Events Emitted

| Event | When |
|---|---|
| FavoriteMetricsUpdated | When user's favorite metrics list is saved |
| FavoriteMetricAdded | When a single metric is added to favorites |
| FavoriteMetricRemoved | When a single metric is removed from favorites |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-TSX-001 | Extends: favorites are managed from and consumed by TSX-001 |
| UC-TSX-006 | Related: preset packs may include favorite metric configurations |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-TSX-021 | FavoriteMetric associations are user-specific |
| BR-TSX-022 | Metrics in the favorites list must be valid and active in the metric catalog |
| BR-TSX-023 | Maximum 50 favorite metrics per user |
| BR-TSX-024 | Favorites are sorted by the order in which they were added (most recent last) |

## Notes

Favorite metrics are personal to each user and do not affect other users' workspaces. They are loaded as default selections when opening TSX-001.
