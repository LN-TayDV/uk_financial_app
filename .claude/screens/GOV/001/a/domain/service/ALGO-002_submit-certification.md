# ALGO-002 — submitCertification

**Service:** CertificationService
**File:** domain/service/ALGO-002_submit-certification.md
**Screen:** GOV-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| periodId | string | period selector | required |
| signoffItems | SignoffInput[] | form | required |

## Output

```typescript
interface SubmitResult {
    periodId: string;
    status: 'SUBMITTED' | 'REJECTED';
    submittedAt: string;         // ISO timestamp
    validationErrors: string[];   // VN language errors
    blockersRemaining: string[]; // VN language reasons
}
```

## Algorithm

```
FUNCTION submitCertification(input: {
    companyId, periodId, signoffItems
}): SubmitResult

1. VALIDATE inputs:
   1a. companyId, periodId required
   1b. signoffItems required (from form)

2. RUN validation checks (same as ALGO-GOV001-001):
   2a. CALL getCertificationStatus({ companyId, periodId })
   2b. Extract validationChecks and blockers from the result

3. VALIDATE all required signoff items are present:
   3a. Load required signoff items for this periodId
   3b. FOR each requiredSignoff IN requiredSignoffs:
         i.   Find matching item in input.signoffItems by itemId
         ii.  IF not found → validationErrors.push("Thiếu: ${requiredSignoff.name}")
   3c. FOR each providedSignoff IN input.signoffItems:
         i.   Verify status is 'SIGNED' or 'REJECTED'
         ii.  IF PENDING → validationErrors.push("Mục '${name}' chưa được ký")

4. VALIDATE user has certifier role:
   4a. currentUser = getCurrentSessionUser()
   4b. IF currentUser.role NOT IN {KTT, QTV}:
         → validationErrors.push("Bạn không có quyền chốt kỳ báo cáo")

5. CHECK if can certify:
   5a. blockersRemaining = []
   5b. Add all blockers from step 2 (validation check failures)
   5c. Add all blockers from step 3 (signoff missing/pending)

   5d. IF blockersRemaining.length > 0:
         → RETURN SubmitResult {
               status: 'REJECTED',
               submittedAt: NOW(),
               validationErrors,
               blockersRemaining
             }
         AND STOP

6. COMPUTE hashes (tamper-evident):
   6a. dataHash = SHA-256(sorted(
         BCTC_hash(periodId) ⊕
         NH_hash(periodId) ⊕
         AR_hash(periodId) ⊕
         AP_hash(periodId) ⊕
         VAY_hash(periodId)
       ))

   6b. paramHash = SHA-256(sorted(
         Rf, (Rm-Rf), Beta, D/V, Rd, T from SET-CFN-101
       ))

7. COMPUTE hash chain:
   7a. prevCert = SELECT currentHash FROM period_certifications
         WHERE period_id < input.periodId
         ORDER BY period_id DESC LIMIT 1
   7b. IF prevCert exists → prevHash = prevCert.currentHash
         ELSE → prevHash = SHA-256("GENESIS" + periodId + NOW())
   7c. currentHash = SHA-256(prevHash ⊕ dataHash ⊕ paramHash)

8. SAVE certification record:
   8a. certId = UUID()
   8b. INSERT INTO period_certifications (
           id, company_id, period_id, status, certified_by, certified_at,
           data_hash, param_hash, prev_hash, current_hash, signoff_data_json,
           created_at
         ) VALUES (
           certId, input.companyId, input.periodId,
           'CERTIFIED', currentUser.id, NOW(),
           dataHash, paramHash, prevHash, currentHash,
           JSON(input.signoffItems), NOW()
         )

9. UPDATE signoff items:
   9a. FOR each signoff IN input.signoffItems:
         UPDATE cert_signoffs SET
           status = signoff.status,
           certified_by = currentUser.id,
           certified_at = NOW()
         WHERE item_id = signoff.itemId AND period_id = input.periodId

10. PUBLISH domain events:
    10a. Publish CertificationSubmitted(periodId, certId, certifiedBy)
    10b. Publish PeriodCertified(periodId, dataHash, paramHash)
    10c. Trigger DATA-01 certification badge update

11. RETURN SubmitResult {
        periodId: input.periodId,
        status: 'SUBMITTED',
        submittedAt: NOW().toISOString(),
        validationErrors: [],
        blockersRemaining: []
      }
```

## Edge Cases

| Case | Handling |
|---|---|
| Missing signoff item | blockersRemaining includes missing item name |
| Signoff still PENDING | blockersRemaining includes item name |
| User not KTT/QTV | validationErrors includes permission message |
| Any FAIL check | status = REJECTED, no save |
| First certification ever | prevHash = GENESIS hash |
| Hash mismatch detected | blockersRemaining includes "Dữ liệu đã thay đổi" |

## Invariants

```
INV-001: status = 'SUBMITTED' iff blockersRemaining.length = 0
INV-002: status = 'REJECTED' iff blockersRemaining.length > 0
INV-003: dataHash and paramHash are computed at cert time
INV-004: currentHash = SHA-256(prevHash ⊕ dataHash ⊕ paramHash)
INV-005: All signoff items must be SIGNED or REJECTED before submit
INV-006: certId is a new UUID, unique per certification
```

## Data Lineage

```
Input:  GOV-001 submit button / signoff form
Source: DATA-01 (data integrity), SET-CFN-101 (WACC params), cert_signoffs
Output: SubmitResult → GOV-001 confirmation
Event:  CertificationSubmitted + PeriodCertified → DATA-01, HOME, all screens
```
