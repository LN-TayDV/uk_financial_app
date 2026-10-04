# ALGO-001 — getApiKeys

**Service:** APIService
**File:** domain/service/ALGO-001_get-api-keys.md
**Screen:** SYS-105

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| userId | string | current session | required, UUID format |

## Output

```typescript
interface APIKeys {
    items: APIKeyItem[];
    count: number;
}

interface APIKeyItem {
    id: string;                   // UUID of the key record
    name: string;                 // user-provided label
    keyPreview: string;           // masked: "uk_****_xxxx" (last 4 chars visible)
    scopes: string[];             // e.g. ["read:financials", "write:reports"]
    createdAt: string;            // ISO timestamp
    lastUsedAt: string | null;   // ISO timestamp
    expiresAt: string | null;     // ISO timestamp, null = never expires
    isActive: boolean;           // true if not revoked
}
```

## Algorithm

```
FUNCTION getApiKeys(input: { userId: string }): APIKeys

1. VALIDATE input.userId:
   1a. IF userId is null/empty
         THEN throw ValidationError("userId is required")

2. LOAD API keys:
   2a. SELECT id, name, key_hash, key_preview, scopes_json, created_at,
              last_used_at, expires_at, is_active
         FROM api_keys
         WHERE user_id = input.userId
         ORDER BY created_at DESC
   2b. keys = map to raw records

3. MASK actual key value (show preview only):
   3a. keyPreview = "uk_" + "****" + "_" + last_4_chars(key.key_preview)
   3b. NEVER return the full key value or the key hash to the client

4. PARSE scopes:
   4a. scopes = JSON.parse(key.scopes_json) as string[]

5. COMPUTE isActive:
   5a. isActive = key.is_active = true
         AND (key.expires_at IS NULL OR key.expires_at > NOW())
   5b. IF expired → isActive = false

6. SORT and paginate:
   6a. Sort by createdAt DESC (most recent first)
   6b. count = keys.length

7. RETURN APIKeys { items: [keyPreview items], count }
```

## Edge Cases

| Case | Handling |
|---|---|
| No API keys exist for user | items = [], count = 0 |
| Expired key | isActive = false (still returned, grayed out in UI) |
| Revoked key | isActive = false, keyPreview still shown |
| keyPreview is null/empty | Show "uk_****_****" |
| Scopes array is empty | scopes = [] |

## Invariants

```
INV-001: keyPreview NEVER reveals full key value
INV-002: isActive = (is_active = true) AND (expires_at IS NULL OR expires_at > NOW())
INV-003: count = items.length
INV-004: All returned keys are owned by input.userId
INV-005: keyPreview format: "uk_****_<last4>" where last4 = last 4 chars of preview
```

## Data Lineage

```
Input:  SYS-105 screen load / current session
Source: api_keys table
Output: APIKeys → SYS-105 display
Security: Full key value is NEVER returned after creation
```
