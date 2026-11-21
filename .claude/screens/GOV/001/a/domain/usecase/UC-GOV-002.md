# UC-GOV-002: SubmitForCertification

> **Screen**: GOV-001
> **Bounded Context**: Governance — Period Certification
> **Actor**: KTT
> **Trigger**: Click Submit for CERT on a DRAFT period in GOV-001

## Use Case Description

The actor submits a reporting period for certification. System computes and stores SHA-256 hashes of WACC parameters (paramHash) and packed data (dataHash) for tamper-evident verification.

## Precondition

Period status is DRAFT; all required packs have Du status in DAT-001

## Postcondition

Period status remains DRAFT; hashes computed and staged for certification

## Flow

### Main Flow
1. Actor selects a DRAFT period and clicks Submit for CERT
2. System validates that all required packs have Du status (via DAT-001)
3. System computes SHA-256 hash of WACC parameters (paramHash)
4. System computes SHA-256 hash of all packed data (dataHash)
5. System stores computed paramHash and dataHash against the KyBaoCao
6. System sets stage to STAGED_FOR_CERT
7. System displays confirmation with hash values for review
8. Actor confirms submission
9. System records submission timestamp and NgayChot (staged)

### Alternative Flows
- **AF-1**: Not all packs have Du status → System blocks submission; displays missing pack list
- **AF-2**: Actor cancels before confirmation → System discards computed hashes; period remains DRAFT

### Exception Flows
- **EF-1**: Hash computation failure → System displays error; actor can retry
- **EF-2**: Pack status query failure (DAT-001 unavailable) → System retries up to 3 times; then displays error

## Domain Events Emitted

| Event | When |
|---|---|
| PeriodSubmittedForCertification | After actor confirms submission with hashes computed |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-GOV-001 | Accessed from to select period for submission |
| UC-GOV-003 | Follows successful submission; enables approval action |
| UC-GOV-004 | Follows successful submission; enables rejection action |
| DAT-001 | Validates pack completeness before submission |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-GOV-5 | All packs must have Du status before submission is allowed |
| BR-GOV-6 | paramHash must reflect WACC parameters at time of submission |
| BR-GOV-7 | dataHash must reflect all pack data snapshots at time of submission |
| BR-GOV-8 | Hashes are immutable once submitted; recomputation requires new submission |

## Notes

Hash values are staged (not yet committed) until CFO approval (UC-GOV-003). Damodaran BC-3 tamper-evident audit trail requires hash commitment at certification approval, not at submission.
