# ALGO-002 — createApiKey

**Service:** APIService
**File:** domain/service/ALGO-002_create-api-key.md
**Screen:** SYS-105

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| userId | string | current session | required, UUID format |
| name | string | form | required, 1-100 chars, unique per user |
| scopes | string[] | form | required, non-empty, valid scope values |
| expiresAt | string \| null | form | optional, ISO date, must be future if provided |

## Output

```typescript
interface CreateAPIKeyResult {
    id: string;                   // UUID of the key record
    name: string;
    key: string;                  // FULL key — shown ONCE only at creation
    keyPreview: string;           // masked: "uk_****_xxxx"
    scopes: string[];
    createdAt: string;            // ISO timestamp
    expiresAt: string | null;
    isActive: boolean;            // always true at creation
}
```

## Algorithm

```
FUNCTION createApiKey(input: { userId, name, scopes, expiresAt }): CreateAPIKeyResult

1. VALIDATE input:
   1a. IF userId is null/empty THEN throw ValidationError("userId required")
   1b. IF name is null/empty OR LEN(name) > 100
         THEN throw ValidationError("name is required (max 100 chars)")
   1c. IF scopes is empty OR null
         THEN throw ValidationError("At least one scope is required")
   1d. FOR each scope IN scopes:
         IF scope NOT IN validScopes (see below)
           THEN throw ValidationError("Invalid scope: ${scope}")
   1e. IF expiresAt IS NOT NULL:
         i.   Parse as ISO date
         ii.  IF date <= NOW()
                THEN throw ValidationError("expiresAt must be in the future")

   Valid scopes: [
     "read:financials", "write:financials",
     "read:reports", "write:reports",
     "read:settings", "write:settings",
     "read:users", "write:users",
     "admin"
   ]

2. CHECK name uniqueness per user:
   2a. SELECT COUNT(*) FROM api_keys
         WHERE user_id = input.userId AND name = input.name
   2b. IF count > 0
         THEN throw ValidationError("API key name already exists for this user")

3. GENERATE secure random key:
   3a. Generate 32 bytes of cryptographic random bytes (secure PRNG)
   3b. Encode as base64url → rawKey
   3c. keyPrefix = "uk_" + first_4_chars(base64url(rawKey))
   3d. fullKey = keyPrefix + "_" + rawKey (truncated to 64 chars max)
   3e. keyPreview = "uk_" + "****" + "_" + last_4_chars(keyPrefix)

4. COMPUTE key hash:
   4a. keyHash = SHA-256(fullKey)  (stored for future verification, never stored raw)
   4b. NOTE: fullKey shown to user ONCE in response, never stored in plaintext

5. SAVE to store:
   5a. INSERT INTO api_keys (
           id, user_id, name, key_hash, key_preview,
           scopes_json, created_at, expires_at, is_active
         ) VALUES (
           UUID(), input.userId, input.name, keyHash, keyPreview,
           JSON(input.scopes), NOW(), input.expiresAt, true
         )
   5b. Get auto-generated record id

6. PUBLISH domain event:
   6a. Publish APIKeyCreated(userId, id, name, createdAt)

7. RETURN CreateAPIKeyResult {
         id, name, key: fullKey (THE ONLY TIME full key is visible),
         keyPreview, scopes, createdAt: NOW(), expiresAt, isActive: true
     }
```

## Edge Cases

| Case | Handling |
|---|---|
| Duplicate key name for same user | ValidationError |
| Invalid scope value | ValidationError |
| expiresAt in the past | ValidationError |
| Scopes array has duplicates | Deduplicate before save |
| No expiry provided | expiresAt = null (never expires) |
| Database write fails after key generated | Log warning (key was generated but not stored — security audit) |

## Invariants

```
INV-001: fullKey is returned ONLY in this response — never stored or retrievable again
INV-002: keyHash = SHA-256(fullKey) is stored, never the plaintext key
INV-003: keyPreview is deterministic from the key prefix
INV-004: scopes are validated against the known scope catalog
INV-001: expiresAt = null → no expiration
INV-002: isActive = true at creation time
```

## Security Notes

- Full key is shown **once** and is never stored in plaintext
- Only SHA-256 hash is persisted
- Client must store the full key securely after creation
- If key is lost: delete and create a new one

## Data Lineage

```
Input:  SYS-105 API key creation form
Source: api_keys table (write)
Output: CreateAPIKeyResult → SYS-105 confirmation (full key shown ONCE)
Event:  APIKeyCreated → audit log
```
