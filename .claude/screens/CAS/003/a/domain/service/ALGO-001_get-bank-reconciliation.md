# ALGO-001 — getBankReconciliation

**Service:** BankReconciliationService
**File:** domain/service/ALGO-001_get-bank-reconciliation.md
**Screen:** CAS-003

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param / session | required, UUID format |
| accountId | string | account selector | required, UUID format |
| periodId | string | period selector | required |

## Output

```typescript
interface BankRec {
    items: ReconciliationItem[];
    matched: number;               // count of matched items
    unmatchedBank: number;         // count of bank-only items
    unmatchedGL: number;          // count of GL-only items
    totalDifference: number;      // net difference between bank and GL (VND)
}

interface ReconciliationItem {
    transactionId: string;
    bankDate: string;             // ISO date from bank statement
    glDate: string;             // ISO date from GL entry
    bankAmount: number;         // VND
    glAmount: number;           // VND
    difference: number;         // bankAmount - glAmount (VND)
    status: 'MATCHED' | 'UNMATCHED_BANK' | 'UNMATCHED_GL' | 'AMOUNT_MISMATCH' | 'DATE_MISMATCH';
}
```

## Algorithm

```
FUNCTION getBankReconciliation(input: { companyId, accountId, periodId }): BankRec

1. VALIDATE inputs:
   1a. All required fields present

2. LOAD bank statement entries:
   2a. SELECT * FROM bank_statement_entries
         WHERE account_id = input.accountId
           AND statement_date BETWEEN period.start AND period.end
         ORDER BY statement_date ASC
   2b. bankEntries = map to items[]

3. LOAD GL entries:
   3a. SELECT * FROM gl_entries
         WHERE account_id = input.accountId
           AND posting_date BETWEEN period.start AND period.end
         ORDER BY posting_date ASC
   3b. glEntries = map to items[]

4. MATCH by date + amount:
   4a. Create a lookup map: glLookup[date][amount] = glEntry
   4b. FOR each bankEntry IN bankEntries:
         i.   Search glLookup for exact match on (date, amount)
         ii.  IF match found:
               → status = 'MATCHED'
               → glDate = glEntry.glDate
               → difference = 0
               → Mark glEntry as matched
         iii. IF no exact match:
               → status = 'UNMATCHED_BANK'
               → glAmount = null
               → difference = bankAmount
               → glDate = null
   4c. FOR each glEntry (remaining unmatched):
         → status = 'UNMATCHED_GL'
         → bankDate = null
         → bankAmount = null
         → difference = -glAmount  (shows as GL-only amount)

5. DETECT amount mismatches:
   5a. FOR each bankEntry with same date in both:
         i.   IF bankAmount ≠ glAmount
               THEN status = 'AMOUNT_MISMATCH'
               → difference = bankAmount - glAmount

6. COMPUTE totals:
   6a. matched = COUNT(items WHERE status = 'MATCHED')
   6b. unmatchedBank = COUNT(items WHERE status = 'UNMATCHED_BANK')
   6c. unmatchedGL = COUNT(items WHERE status = 'UNMATCHED_GL')
   6d. totalDifference = SUM(items.difference)

7. RETURN BankRec { items, matched, unmatchedBank, unmatchedGL, totalDifference }
```

## Edge Cases

| Case | Handling |
|---|---|
| No bank entries for period | bankEntries = [], all GL entries = UNMATCHED_GL |
| No GL entries for period | glEntries = [], all bank entries = UNMATCHED_BANK |
| Same amount, different dates | AMOUNT_MISMATCH → check date tolerance (e.g., ±2 days) |
| Multiple matches possible | Use exact date + exact amount first, then closest date |
| totalDifference = 0 | Reconciliation is balanced |

## Invariants

```
INV-001: matched + unmatchedBank + unmatchedGL = total items (bank + GL)
INV-002: totalDifference = SUM(items.difference)
INV-003: MATCHED items always have difference = 0
INV-004: UNMATCHED_BANK items have bankAmount > 0, glAmount = null
INV-005: UNMATCHED_GL items have glAmount > 0, bankAmount = null
```

## Data Lineage

```
Input:  CAS-003 screen / account + period selector
Source: bank_statement_entries (bank feed), gl_entries (accounting system)
Output: BankRec → CAS-003 reconciliation table
```
