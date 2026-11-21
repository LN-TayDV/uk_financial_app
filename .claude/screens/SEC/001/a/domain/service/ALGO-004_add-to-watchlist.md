# ALGO-004 — addToWatchlist

**Service:** SecurityService
**File:** domain/service/ALGO-004_add-to-watchlist.md
**Screen:** SEC-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| userId | string | auth context | required, UUID format |
| securityId | string | watchlistBtn click | required, UUID format |

## Output

```typescript
interface WatchlistResponse {
    watchlistId: string;
    securityId: string;
    symbol: string;
    addedAt: string;               // ISO 8601
    totalWatchlistCount: number;
    success: boolean;
    message: string;
}
```

## Algorithm

```
FUNCTION addToWatchlist(input: AddToWatchlistInput): WatchlistResponse

1. VALIDATE securityId:
   1a. LOAD security from SecurityRepository WHERE id = input.securityId
   1b. IF NOT FOUND
         THEN RETURN success = false, message = "Security not found"

2. CHECK if already in watchlist (prevent duplicates):
   2a. LOAD existing entry from WatchlistRepository
       WHERE userId = input.userId AND securityId = input.securityId
   2b. IF FOUND
         THEN RETURN success = true, message = "Already in watchlist"
               (no duplicate created)

3. CHECK watchlist size limit:
   3a. LOAD current watchlist count for user
       WHERE userId = input.userId
   3b. IF count >= MAX_WATCHLIST_SIZE (default 50)
         THEN RETURN success = false, message = "Watchlist is full. Remove items to add more."

4. CREATE watchlist entry:
   4a. watchlistId = GENERATE_UUID
   4b. addedAt = NOW
   4c. SAVE to WatchlistRepository

5. COMPUTE updated totalWatchlistCount

6. PUBLISH SecurityAddedToWatchlist event with userId, securityId, symbol

7. RETURN WatchlistResponse with success = true, message = "Added to watchlist"
```

## Edge Cases

| Case | Handling |
|---|---|
| Security already in watchlist | Return success = true, message = "Already in watchlist", no duplicate |
| Security not found | Return success = false, message = "Security not found" |
| Watchlist at max size | Return success = false, message = "Watchlist is full" |
| User not authenticated | Return success = false, message = "Unauthorized" |
| Empty securityId | Reject at validation step |

## Invariants

```
INV-001: Each (userId, securityId) pair is unique in WatchlistRepository
INV-002: SecurityAddedToWatchlist event is published on successful add
INV-003: Duplicate entries are idempotent (no error, success returned)
INV-004: totalWatchlistCount reflects current count after operation
```
