# ALGO-002 — createRecAdjustment

**Service:** BankReconciliationService
**File:** domain/service/ALGO-002_create-rec-adjustment.md
**Screen:** CAS-003

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| reconciliationId | string | form | required, UUID format |
| transactionId | string | selected row | required |
| adjustmentType | 'WRITE_OFF' \| 'RECLASSIFY' \| 'CUTOFF' | form selector | required |
| amount | number | form | required, > 0 |
| note | string | form | required, non-empty |

## Output

```typescript
interface AdjustmentResult {
    id: string;                  // UUID of the adjustment
    status: 'CREATED' | 'POSTED';
    postedAt: string;            // ISO timestamp
}
```

## Algorithm

```
FUNCTION createRecAdjustment(input: {
    reconciliationId, transactionId, adjustmentType, amount, note
}): AdjustmentResult

1. VALIDATE inputs:
   1a. All fields required
   1b. IF amount <= 0 THEN throw ValidationError("amount must be > 0")
   1c. IF note is empty THEN throw ValidationError("note is required")
   1d. adjustmentType ∈ {WRITE_OFF, RECLASSIFY, CUTOFF}

2. VALIDATE reconciliation exists:
   2a. SELECT * FROM bank_reconciliations WHERE id = input.reconciliationId
   2b. IF NOT FOUND THEN throw EntityNotFoundError

3. VALIDATE transactionId:
   3a. SELECT * FROM reconciliation_items
         WHERE reconciliation_id = input.reconciliationId
           AND transaction_id = input.transactionId
   3b. IF NOT FOUND THEN throw EntityNotFoundError("Transaction", input.transactionId)

4. VALIDATE adjustment type:
   4a. WRITE_OFF: Allowed for UNMATCHED_BANK items only. Amount must match bank amount.
   4b. RECLASSIFY: Allowed for any item. Creates a reclassification GL entry.
   4c. CUTOFF: Allowed for items near period boundary. Adjusts GL date.

5. CREATE GL entry (for RECLASSIFY and CUTOFF):
   5a. IF adjustmentType = 'WRITE_OFF':
         i.   Create a suspense/write-off GL entry
         ii.  Dr: Miscellaneous Expenses / Bank Discrepancy
             Cr: Bank Account
         iii. amount = input.amount
   5b. IF adjustmentType = 'RECLASSIFY':
         i.   Create reclassification GL entry
         ii.  Dr: [Current GL Account] | Cr: [Target Account]
         iii. amount = input.amount
   5c. IF adjustmentType = 'CUTOFF':
         i.   Create cutoff adjustment GL entry
         ii.  Dr/Cr: appropriate account
         iii. Adjusts the glDate to the correct period

6. CREATE adjustment record:
   6a. adjustmentId = UUID()
   6b. INSERT INTO reconciliation_adjustments (
           id, reconciliation_id, transaction_id, adjustment_type,
           amount, note, created_at, gl_entry_id
         ) VALUES (
           adjustmentId, input.reconciliationId, input.transactionId,
           input.adjustmentType, input.amount, input.note,
           NOW(), glEntryId
         )

7. UPDATE reconciliation item status:
   7a. UPDATE reconciliation_items
         SET status = 'ADJUSTED', adjustment_id = adjustmentId
         WHERE reconciliation_id = input.reconciliationId
           AND transaction_id = input.transactionId

8. PUBLISH domain event:
   8a. Publish AdjustmentCreated(adjustmentId, reconciliationId, adjustmentType, amount)

9. RETURN AdjustmentResult {
         id: adjustmentId,
         status: 'CREATED',
         postedAt: NOW().toISOString()
     }
```

## Edge Cases

| Case | Handling |
|---|---|
| WRITE_OFF amount != bank amount | ValidationError |
| WRITE_OFF on already-matched item | ValidationError — matched items cannot be written off |
| CUTOFF on mid-period item | ValidationError — cutoff only for period boundary |
| Note empty | ValidationError |
| Reconciliation already finalized | ValidationError — cannot adjust finalized reconciliation |

## Invariants

```
INV-001: Every adjustment creates a corresponding GL entry
INV-002: adjustmentId is a new UUID
INV-003: status = 'CREATED' on creation (may be updated to 'POSTED' after GL posting)
INV-004: Reconciliation item status changes to ADJUSTED after adjustment
INV-005: Note is mandatory and stored for audit trail
```

## Data Lineage

```
Input:  CAS-003 adjustment form
Source: bank_reconciliations, reconciliation_items, gl_entries
Output: AdjustmentResult → CAS-003 confirmation
Event:  AdjustmentCreated → accounting system, audit log
```
