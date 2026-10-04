# SEC-003 — Domain Design

**Screen:** SEC-003 — Watchlist
**Bounded Context:** Market Data (Supporting — Core Reference Data)
**Parent screen:** Menu → Securities → Watchlist

---

## Ubiquitous Language

| Term             | Definition                          |
|-----------------|-------------------------------------|
| Watchlist       | Danh sách theo dõi chứng khoán    |
| WatchlistItem   | Chứng khoán trong danh sách         |
| DefaultList     | Danh sách mặc định của user        |

---

## Use Cases

### UC-SEC-002: Create Watchlist
**Actor:** Investor
**Trigger:** Click "+ Tạo mới" on SEC-003
**Precondition:** User logged in
**Flow:**
1. User enters watchlist name
2. System validates (name required, unique per user)
3. System creates watchlist
4. Emit `WatchlistCreated`
5. Refresh list

### UC-SEC-003: Add Security to Watchlist
**Actor:** Investor
**Trigger:** Click "★" on SEC-001/SEC-002
**Precondition:** Security exists
**Flow:**
1. System adds security to user's default watchlist
2. Emit `SecurityAddedToWatchlist`
3. Update watchlist count

### UC-SEC-004: Remove Security from Watchlist
**Actor:** Investor
**Trigger:** Click remove on watchlist row
**Flow:**
1. System removes security from watchlist
2. Emit `SecurityRemovedFromWatchlist`
3. Refresh list

### UC-SEC-005: Delete Watchlist
**Actor:** Investor
**Trigger:** Click delete on watchlist tab
**Precondition:** Not default watchlist
**Flow:**
1. Confirm dialog
2. Delete watchlist + all items
3. Emit `WatchlistDeleted`
4. Switch to default watchlist

---

## Domain Service

```typescript
class WatchlistService {
    getWatchlists(userId: string): WatchlistDTO[];
    createWatchlist(cmd: CreateWatchlistCommand): WatchlistDTO;
    deleteWatchlist(id: string): void;
    addSecurity(watchlistId: string, securityId: string): void;
    removeSecurity(watchlistId: string, securityId: string): void;
}
```

---

## API Contract

| Method | Resource                          | DTO                              |
|--------|-----------------------------------|----------------------------------|
| GET    | `/api/watchlists`                 | `WatchlistDTO[]`                 |
| POST   | `/api/watchlists`                 | `CreateWatchlistDTO` → `WatchlistDTO` |
| PUT    | `/api/watchlists/:id`             | `UpdateWatchlistDTO` → `WatchlistDTO` |
| DELETE | `/api/watchlists/:id`             | void                             |
| POST   | `/api/watchlists/:id/securities`  | `AddSecurityDTO` → void          |
| DELETE | `/api/watchlists/:id/securities/:sid` | void                        |

---

## Domain Events

| Event                     | Trigger                          |
|---------------------------|----------------------------------|
| `WatchlistCreated`        | New watchlist created            |
| `WatchlistDeleted`        | Watchlist deleted                |
| `SecurityAddedToWatchlist` | Security added to watchlist     |
| `SecurityRemovedFromWatchlist` | Security removed              |

**Event consumers:** SEC-001, SEC-002 (star icon state)
