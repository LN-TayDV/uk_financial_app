# UC-SEC-003: AddToWatchlist

> **Screen**: SEC-001, SEC-002
> **Bounded Context**: Market Data
> **Actor**: Investor, Portfolio Manager
> **Trigger**: Click Add to Watchlist on a security in SEC-001 or SEC-002

## Use Case Description

The actor adds a security to their personal watchlist for quick monitoring. The system records the association and emits an event.

## Precondition

A security exists; user has the watchlist feature enabled.

## Postcondition

Security added to the user's watchlist; SecurityAddedToWatchlist event emitted.

## Flow

### Main Flow
1. Actor clicks the "Add to Watchlist" button/icon on a security row (SEC-001) or in the security header (SEC-002).
2. System checks whether the security is already on the user's watchlist.
3. If already on the watchlist, system displays an informational message and no action is taken.
4. If not on the watchlist, system creates a WatchlistItem entity linked to the user and the Security.
5. System persists the watchlist association.
6. System emits the SecurityAddedToWatchlist domain event.
7. System updates the UI: the button changes to "Remove from Watchlist" and a success toast is shown.

### Alternative Flows
- **AF-1**: Watchlist is full → System displays a message indicating the watchlist limit has been reached. Actor is prompted to remove some items first.
- **AF-2**: User removes the security from watchlist → Actor clicks "Remove from Watchlist"; system removes the WatchlistItem and emits SecurityRemovedFromWatchlist.

### Exception Flows
- **EF-1**: Watchlist feature is disabled for the user → System displays a message that watchlists are not available.
- **EF-2**: Security not found → System displays an error and the operation is aborted.

## Domain Events Emitted

| Event | When |
|---|---|
| SecurityAddedToWatchlist | After the security is successfully added to the user's watchlist |
| SecurityRemovedFromWatchlist | After the security is removed from the user's watchlist |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SEC-001 | Extends (watchlist action on search results) |
| UC-SEC-002 | Extends (watchlist action on security detail) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SEC-009 | A user can add the same security to their watchlist only once. |
| BR-SEC-010 | Watchlist items are ordered by the order they were added (most recent last). |
| BR-SEC-011 | Users can have a maximum of 100 securities in their watchlist. |
| BR-SEC-012 | Watchlist is private to each user; no sharing or multi-user watchlists. |

## Notes

The watchlist is accessible from the user's profile or a dedicated watchlist view. Real-time price updates are available for all watchlist items when the market data feed is connected.
